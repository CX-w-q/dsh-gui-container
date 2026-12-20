/**
 * Safe ZIP helpers for snapshot export/import.
 *
 * - Writing: fflate streaming Zip/ZipDeflate/ZipPassThrough, written straight
 *   to a temp file next to the destination and renamed on success.
 * - Reading: the ZIP central directory is parsed and validated *before* any
 *   byte is extracted (zip-slip / absolute paths / Windows-invalid names,
 *   symlinks and other special entries, encryption, unsupported compression,
 *   entry-count / size / ratio limits, duplicate entries). Extraction then
 *   streams each entry through fflate Inflate while checking declared size
 *   and CRC32, so a lying header cannot write more than the limits allow.
 * - Credential files (`.credentials*`) are never written or read unless
 *   `includeCredentials` is explicitly set.
 */
import fs from 'node:fs';
import path from 'node:path';
import { Zip, ZipDeflate, ZipPassThrough, Inflate } from './vendor/fflate/index.js';

const EOCD_SIG = 0x06054b50;
const CD_SIG = 0x02014b50;
const LOCAL_SIG = 0x04034b50;
const MAX_COMMENT = 0xffff;
const MAX_CD_BYTES = 256 * 1024 * 1024;
const READ_CHUNK = 512 * 1024;
const WINDOWS_RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i;

/** Limits enforced while reading an untrusted ZIP. */
export const ZIP_LIMITS = Object.freeze({
  maxEntries: 50000,
  maxTotalBytes: 8 * 1024 ** 3,
  maxEntryBytes: 2 * 1024 ** 3,
  maxDepth: 64,
  maxRatio: 200,
  minRatioBytes: 64 * 1024 * 1024,
});

/** Limits enforced while writing a ZIP (classic ZIP format caps). */
export const EXPORT_LIMITS = Object.freeze({
  maxEntries: 60000,
  maxTotalBytes: 4 * 1024 ** 3 - 64 * 1024 * 1024,
  maxEntryBytes: 2 * 1024 ** 3,
  maxNameBytes: 60000,
});

// Already-compressed payloads are stored instead of deflated again.
const STORED_EXTS = new Set([
  '.zip', '.gz', '.zst', '.zstd', '.xz', '.br', '.7z', '.rar', '.png', '.jpg', '.jpeg', '.webp', '.gif',
  '.mp4', '.mov', '.mkv', '.webm', '.mp3', '.ogg', '.flac', '.woff2', '.woff', '.pdf', '.asar', '.ico',
]);

/** Same rule as lib/store.js: `.credentials*` / `credentials.*` (and `credentials-*` backups) are secret. */
export function isCredentialName(name) {
  return /^\.?credentials([._-]|$)/i.test(String(name ?? ''));
}

// ── CRC32 (IEEE) ───────────────────────────────────────────────────────────

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32Update(crc, bytes) {
  let c = crc;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return c >>> 0;
}

// ── small helpers ──────────────────────────────────────────────────────────

function isInside(parent, child) {
  const rel = path.relative(path.resolve(parent), path.resolve(child));
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function readExact(fd, buf, offset, length, position) {
  let done = 0;
  while (done < length) {
    const n = fs.readSync(fd, buf, offset + done, length - done, position + done);
    if (n <= 0) throw new Error('zip 文件不完整或已损坏');
    done += n;
  }
}

function decodeEntryName(bytes, utf8Flag) {
  if (utf8Flag) return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    /* not UTF-8 without the flag: many Chinese Windows tools write GBK */
  }
  try {
    return new TextDecoder('gbk', { fatal: false }).decode(bytes);
  } catch {
    return new TextDecoder('latin1').decode(bytes);
  }
}

/**
 * Turn a raw ZIP entry name into a safe relative POSIX path.
 * Rejects absolute paths, drive letters, `..`, NUL and `:` segments;
 * collapses `.`/empty segments. `rel` is '' for the archive root entry.
 */
function normalizeEntryName(raw, dirHint) {
  let name = String(raw ?? '').replace(/\\/g, '/');
  if (name.includes('\0')) throw new Error('压缩包包含非法条目名（空字节），已拒绝');
  const isDir = Boolean(dirHint) || name.endsWith('/');
  if (name.startsWith('/') || /^[A-Za-z]:/.test(name)) {
    throw new Error('压缩包包含绝对路径条目，已拒绝：' + name);
  }
  const segments = [];
  for (const seg of name.split('/')) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') throw new Error('压缩包包含路径穿越条目（..），已拒绝：' + name);
    if (seg.includes(':')) throw new Error('压缩包条目名包含非法字符（:），已拒绝：' + name);
    segments.push(seg);
  }
  return { rel: segments.join('/'), isDir, segments };
}

/** Windows-specific unsafe names: reserved devices, trailing dots/spaces, wildcards. */
function assertWindowsSafe(segments, name) {
  if (process.platform !== 'win32') return;
  for (const seg of segments) {
    if (/[<>"|?*]/.test(seg) || /[ .]$/.test(seg) || WINDOWS_RESERVED.test(seg)) {
      throw new Error('压缩包条目名在 Windows 上不合法，已拒绝：' + name);
    }
  }
}

// ── central-directory reader / validator ───────────────────────────────────

function readEocd(fd, size) {
  const tailLen = Math.min(size, 22 + MAX_COMMENT);
  const tail = Buffer.allocUnsafe(tailLen);
  readExact(fd, tail, 0, tailLen, size - tailLen);
  for (let i = tailLen - 22; i >= 0; i--) {
    if (tail.readUInt32LE(i) !== EOCD_SIG) continue;
    const commentLen = tail.readUInt16LE(i + 20);
    if (i + 22 + commentLen !== tailLen) continue;
    return {
      pos: size - tailLen + i,
      diskNo: tail.readUInt16LE(i + 4),
      cdDisk: tail.readUInt16LE(i + 6),
      entriesDisk: tail.readUInt16LE(i + 8),
      entriesTotal: tail.readUInt16LE(i + 10),
      cdSize: tail.readUInt32LE(i + 12),
      cdOffset: tail.readUInt32LE(i + 16),
    };
  }
  return null;
}

/**
 * Parse and validate a ZIP file without extracting anything.
 * @returns {{entries: Array<object>, entryCount: number, totalUncompressed: number,
 *   totalCompressed: number, cdOffset: number, size: number, limits: object}}
 */
export function inspectZip(zipPath, options = {}) {
  const limits = { ...ZIP_LIMITS, ...(options.limits || {}) };
  const resolved = path.resolve(zipPath);
  let stat;
  try {
    stat = fs.statSync(resolved);
  } catch {
    throw new Error('zip 文件不存在：' + resolved);
  }
  if (!stat.isFile()) throw new Error('不是 .zip 文件：' + resolved);
  if (stat.size < 22) throw new Error('不是有效的 zip 文件（文件过小）');
  const size = stat.size;
  const fd = fs.openSync(resolved, 'r');
  try {
    const eocd = readEocd(fd, size);
    if (!eocd) throw new Error('不是有效的 zip 文件（找不到中央目录结尾）');
    if (eocd.diskNo !== 0 || eocd.cdDisk !== 0 || eocd.entriesDisk !== eocd.entriesTotal) {
      throw new Error('不支持分卷 zip 文件');
    }
    if (
      eocd.entriesTotal === 0xffff ||
      eocd.cdSize === 0xffffffff ||
      eocd.cdOffset === 0xffffffff
    ) {
      throw new Error('暂不支持 ZIP64 格式的压缩包');
    }
    if (eocd.cdOffset + eocd.cdSize > eocd.pos) throw new Error('zip 中央目录位置异常，文件可能已损坏');
    if (eocd.cdSize > MAX_CD_BYTES) throw new Error('zip 中央目录过大，已拒绝');
    if (eocd.entriesTotal > limits.maxEntries) {
      throw new Error(`压缩包条目过多（${eocd.entriesTotal} 个，上限 ${limits.maxEntries}）`);
    }
    if (eocd.entriesTotal > 0 && eocd.cdSize < 46) throw new Error('zip 中央目录损坏');
    const cd = Buffer.allocUnsafe(eocd.cdSize);
    if (eocd.cdSize > 0) readExact(fd, cd, 0, eocd.cdSize, eocd.cdOffset);

    const entries = [];
    const seen = new Map();
    let totalUncompressed = 0;
    let totalCompressed = 0;
    let p = 0;
    for (let index = 0; index < eocd.entriesTotal; index++) {
      if (p + 46 > cd.length || cd.readUInt32LE(p) !== CD_SIG) {
        throw new Error('zip 中央目录损坏（第 ' + (index + 1) + ' 个条目）');
      }
      const versionMadeBy = cd.readUInt16LE(p + 4);
      const flags = cd.readUInt16LE(p + 8);
      const method = cd.readUInt16LE(p + 10);
      const crc = cd.readUInt32LE(p + 16);
      const compSize = cd.readUInt32LE(p + 20);
      const uncompSize = cd.readUInt32LE(p + 24);
      const nameLen = cd.readUInt16LE(p + 28);
      const extraLen = cd.readUInt16LE(p + 30);
      const commentLen = cd.readUInt16LE(p + 32);
      const diskStart = cd.readUInt16LE(p + 34);
      const extAttrs = cd.readUInt32LE(p + 38);
      const localOffset = cd.readUInt32LE(p + 42);
      const next = p + 46 + nameLen + extraLen + commentLen;
      if (next > cd.length) throw new Error('zip 中央目录损坏（条目长度越界）');
      const rawNameBytes = cd.subarray(p + 46, p + 46 + nameLen);
      p = next;

      if (compSize === 0xffffffff || uncompSize === 0xffffffff || localOffset === 0xffffffff) {
        throw new Error('暂不支持 ZIP64 格式的压缩包');
      }
      if (diskStart !== 0) throw new Error('不支持分卷 zip 文件');
      // bit 0: traditional encryption; bit 6: strong encryption; bit 13: masked header values.
      if (flags & 0x1 || flags & 0x40 || flags & 0x2000) {
        throw new Error('压缩包已加密，暂不支持导入加密 zip；请先解压或移除密码后再导入');
      }
      if (method !== 0 && method !== 8) {
        throw new Error(`压缩包使用了不支持的压缩方式（method ${method}）`);
      }

      const unixMode = (extAttrs >>> 16) & 0xffff;
      const fileType = unixMode & 0o170000;
      let isDir = false;
      if (fileType === 0o120000) {
        throw new Error('压缩包包含符号链接条目，已拒绝导入');
      }
      // Reject FIFOs, sockets, devices, ... regardless of the "made by" host:
      // Unix high bits in external attrs are only ever a file mode in practice,
      // and Windows-created archives leave them zero.
      if (fileType !== 0 && fileType !== 0o100000 && fileType !== 0o040000) {
        throw new Error('压缩包包含不支持的条目类型（非普通文件/文件夹），已拒绝导入');
      }
      if (fileType === 0o040000 || (fileType === 0 && ((extAttrs & 0x10) !== 0 || rawNameBytes[rawNameBytes.length - 1] === 0x2f))) {
        isDir = true;
      }

      const rawName = decodeEntryName(rawNameBytes, Boolean(flags & 0x800));
      const parsed = normalizeEntryName(rawName, isDir);
      if (!parsed.rel) continue; // archive root entry, nothing to extract
      if (parsed.segments.length > limits.maxDepth) {
        throw new Error(`压缩包目录层级过深（上限 ${limits.maxDepth}）：${parsed.rel}`);
      }

      const credential = parsed.segments.some((seg) => isCredentialName(seg));
      const key = parsed.rel.toLowerCase();
      if (seen.has(key)) throw new Error('压缩包包含重复条目，已拒绝：' + parsed.rel);
      seen.set(key, parsed.isDir);

      if (uncompSize > limits.maxEntryBytes) {
        throw new Error(`压缩包内单个文件过大（${parsed.rel}，上限 ${limits.maxEntryBytes} 字节）`);
      }
      if (
        uncompSize > limits.minRatioBytes &&
        uncompSize > limits.maxRatio * Math.max(compSize, 1)
      ) {
        throw new Error('压缩包解压比例异常（疑似压缩炸弹），已拒绝：' + parsed.rel);
      }
      totalUncompressed += uncompSize;
      totalCompressed += compSize;
      if (totalUncompressed > limits.maxTotalBytes) {
        throw new Error(`压缩包解压后总大小超过上限（${limits.maxTotalBytes} 字节）`);
      }
      if (
        totalUncompressed > limits.minRatioBytes &&
        totalUncompressed > limits.maxRatio * Math.max(totalCompressed, 1)
      ) {
        throw new Error('压缩包解压比例异常（疑似压缩炸弹），已拒绝');
      }
      if (localOffset + 30 > eocd.cdOffset) throw new Error('zip 条目本地头位置异常：' + parsed.rel);

      entries.push({
        index,
        name: parsed.rel,
        segments: parsed.segments,
        isDir: parsed.isDir,
        credential,
        method,
        flags,
        crc,
        compSize,
        uncompSize,
        localOffset,
      });
    }
    return {
      entries,
      entryCount: entries.length,
      totalUncompressed,
      totalCompressed,
      cdOffset: eocd.cdOffset,
      size,
      limits,
    };
  } finally {
    try {
      fs.closeSync(fd);
    } catch {
      /* ignore */
    }
  }
}

// ── extraction ─────────────────────────────────────────────────────────────

function extractEntry(fd, entry, target, limits, dataLimit) {
  const header = Buffer.alloc(30);
  readExact(fd, header, 0, 30, entry.localOffset);
  if (header.readUInt32LE(0) !== LOCAL_SIG) throw new Error('zip 条目本地头损坏：' + entry.name);
  const localFlags = header.readUInt16LE(6);
  if (localFlags & 0x1 || localFlags & 0x40 || localFlags & 0x2000) {
    throw new Error('压缩包已加密，暂不支持导入加密 zip');
  }
  const localMethod = header.readUInt16LE(8);
  if (localMethod !== entry.method) throw new Error('zip 条目压缩方式不一致：' + entry.name);
  const dataStart = entry.localOffset + 30 + header.readUInt16LE(26) + header.readUInt16LE(28);
  if (dataStart + entry.compSize > dataLimit) throw new Error('zip 条目数据越界：' + entry.name);

  let outFd = -1;
  let ok = false;
  try {
    outFd = fs.openSync(target, 'wx');
    if (entry.method === 0) {
      if (entry.compSize !== entry.uncompSize) throw new Error('zip 条目大小不一致：' + entry.name);
      const buf = Buffer.allocUnsafe(READ_CHUNK);
      let remaining = entry.compSize;
      let pos = dataStart;
      let crc = 0xffffffff;
      while (remaining > 0) {
        const n = Math.min(buf.length, remaining);
        readExact(fd, buf, 0, n, pos);
        fs.writeSync(outFd, buf, 0, n);
        crc = crc32Update(crc, buf.subarray(0, n));
        pos += n;
        remaining -= n;
      }
      crc = (crc ^ 0xffffffff) >>> 0;
      if (crc !== entry.crc) throw new Error('zip 条目 CRC 校验失败：' + entry.name);
    } else {
      let outBytes = 0;
      let crc = 0xffffffff;
      let sawEnd = false;
      const inflater = new Inflate((chunk, final) => {
        if (chunk && chunk.length) {
          outBytes += chunk.length;
          if (outBytes > entry.uncompSize || outBytes > limits.maxEntryBytes) {
            throw new Error('zip 条目解压后超出声明大小：' + entry.name);
          }
          fs.writeSync(outFd, chunk);
          crc = crc32Update(crc, chunk);
        }
        if (final) sawEnd = true;
      });
      let remaining = entry.compSize;
      let pos = dataStart;
      if (remaining === 0) {
        inflater.push(new Uint8Array(0), true);
      } else {
        while (remaining > 0) {
          const n = Math.min(READ_CHUNK, remaining);
          const buf = Buffer.allocUnsafe(n);
          readExact(fd, buf, 0, n, pos);
          pos += n;
          remaining -= n;
          inflater.push(new Uint8Array(buf.buffer, buf.byteOffset, n), remaining === 0);
        }
      }
      if (!sawEnd) throw new Error('zip 条目数据不完整：' + entry.name);
      if (outBytes !== entry.uncompSize) throw new Error('zip 条目解压大小与声明不符：' + entry.name);
      crc = (crc ^ 0xffffffff) >>> 0;
      if (crc !== entry.crc) throw new Error('zip 条目 CRC 校验失败：' + entry.name);
    }
    ok = true;
  } catch (error) {
    if (error && /^(zip 条目|压缩包)/.test(String(error.message))) throw error;
    throw new Error(`解压 zip 条目失败（${entry.name}）：${error?.message || error}`);
  } finally {
    if (outFd >= 0) {
      try {
        fs.closeSync(outFd);
      } catch {
        /* ignore */
      }
    }
    if (!ok) {
      try {
        fs.unlinkSync(target);
      } catch {
        /* ignore */
      }
    }
  }
}

/**
 * Validate and extract a ZIP into `destDir` (created if missing).
 * Credential entries are skipped unless `includeCredentials`. Any error leaves
 * the caller responsible for removing `destDir` (importSnapshot does).
 */
export async function extractZipSafe(zipPath, destDir, options = {}) {
  const includeCredentials = Boolean(options.includeCredentials);
  const info = inspectZip(zipPath, { limits: options.limits });
  const { limits } = info;
  const root = path.resolve(destDir);
  fs.mkdirSync(root, { recursive: true });
  const fd = fs.openSync(path.resolve(zipPath), 'r');
  const stats = { kind: 'zip', files: 0, dirs: 0, skippedCredentials: 0, bytes: 0, entryCount: info.entryCount };
  try {
    for (const entry of info.entries) {
      if (entry.credential && !includeCredentials) {
        stats.skippedCredentials++;
        continue;
      }
      assertWindowsSafe(entry.segments, entry.name);
      const target = path.resolve(root, ...entry.segments);
      if (!isInside(root, target) || target === root) throw new Error('zip 条目路径越界，已拒绝：' + entry.name);
      if (entry.isDir) {
        fs.mkdirSync(target, { recursive: true });
        stats.dirs++;
        continue;
      }
      fs.mkdirSync(path.dirname(target), { recursive: true });
      extractEntry(fd, entry, target, limits, info.cdOffset);
      stats.files++;
      stats.bytes += entry.uncompSize;
    }
  } finally {
    try {
      fs.closeSync(fd);
    } catch {
      /* ignore */
    }
  }
  return { ...stats, totalUncompressed: info.totalUncompressed, totalCompressed: info.totalCompressed };
}

// ── writing ────────────────────────────────────────────────────────────────

function collectFiles(root, includeCredentials) {
  const files = [];
  let totalBytes = 0;
  const walk = (dir, rel) => {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (error) {
      throw new Error('无法读取待打包目录：' + dir + '（' + error.message + '）');
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const ent of entries) {
      const abs = path.join(dir, ent.name);
      const relPath = rel ? `${rel}/${ent.name}` : ent.name;
      let st;
      try {
        st = fs.lstatSync(abs);
      } catch {
        continue;
      }
      // Never follow or archive symlinks (staging copies already skip them).
      if (st.isSymbolicLink()) continue;
      if (!includeCredentials && isCredentialName(ent.name)) continue;
      if (st.isDirectory()) {
        walk(abs, relPath);
        continue;
      }
      if (!st.isFile()) continue;
      files.push({ abs, name: relPath, size: st.size, mtime: st.mtimeMs });
      totalBytes += st.size;
    }
  };
  walk(root, '');
  return { files, totalBytes };
}

/**
 * Zip every regular file under `sourceDir` into `zipPath` (absolute path).
 * Writes to a temp file in the destination folder and renames on success, so
 * a failed export never leaves a half-written `.zip` at `zipPath`.
 * Empty directories are not represented (ZIP has no data for them).
 */
export async function zipDirectorySafe(sourceDir, zipPath, options = {}) {
  const sourceRoot = path.resolve(sourceDir);
  const target = path.resolve(zipPath);
  let rootStat;
  try {
    rootStat = fs.statSync(sourceRoot);
  } catch {
    throw new Error('待打包目录不存在：' + sourceRoot);
  }
  if (!rootStat.isDirectory()) throw new Error('待打包路径不是文件夹：' + sourceRoot);
  if (isInside(sourceRoot, target)) throw new Error('导出文件不能位于源目录内部');
  if (fs.existsSync(target)) throw new Error('导出文件已存在：' + target);

  const includeCredentials = Boolean(options.includeCredentials);
  const limits = { ...EXPORT_LIMITS, ...(options.limits || {}) };
  const { files, totalBytes } = collectFiles(sourceRoot, includeCredentials);
  if (files.length === 0) throw new Error('待打包目录中没有可导出的文件');
  if (files.length > limits.maxEntries) {
    throw new Error(`待打包文件过多（${files.length} 个，ZIP 最多支持 ${limits.maxEntries} 个）；请改用“导出到指定文件夹”`);
  }
  if (totalBytes > limits.maxTotalBytes) {
    throw new Error('待打包内容超过 4 GB，ZIP 格式无法容纳；请改用“导出到指定文件夹”');
  }
  for (const file of files) {
    if (file.size > limits.maxEntryBytes) throw new Error('单个文件超过 2 GB，ZIP 格式无法容纳：' + file.name);
    if (Buffer.byteLength(file.name, 'utf8') > limits.maxNameBytes) throw new Error('文件路径过长，无法写入 ZIP：' + file.name);
  }

  const dir = path.dirname(target);
  fs.mkdirSync(dir, { recursive: true });
  const temp = path.join(dir, `.${path.basename(target)}.${process.pid}.${Date.now().toString(36)}.tmp`);
  let fd = -1;
  let failure = null;
  try {
    fd = fs.openSync(temp, 'wx');
    const zip = new Zip((err, data) => {
      if (err) {
        failure = failure || err;
        return;
      }
      if (data && data.length) {
        try {
          fs.writeSync(fd, data);
        } catch (error) {
          failure = failure || error;
        }
      }
    });
    const level = Number.isFinite(options.level) ? options.level : 6;
    for (const file of files) {
      const stored = STORED_EXTS.has(path.extname(file.name).toLowerCase());
      const entry = stored ? new ZipPassThrough(file.name) : new ZipDeflate(file.name, { level });
      entry.mtime = new Date(file.mtime);
      zip.add(entry);
      if (failure) throw failure;
      const inFd = fs.openSync(file.abs, 'r');
      try {
        let remaining = file.size;
        if (remaining === 0) {
          entry.push(new Uint8Array(0), true);
          if (failure) throw failure;
          continue;
        }
        while (remaining > 0) {
          const want = Math.min(READ_CHUNK, remaining);
          const chunk = Buffer.allocUnsafe(want);
          const n = fs.readSync(inFd, chunk, 0, want, null);
          if (n <= 0) throw new Error('读取文件失败：' + file.abs);
          remaining -= n;
          entry.push(new Uint8Array(chunk.buffer, chunk.byteOffset, n), remaining === 0);
          if (failure) throw failure;
        }
      } finally {
        try {
          fs.closeSync(inFd);
        } catch {
          /* ignore */
        }
      }
    }
    zip.end();
    if (failure) throw failure;
    try {
      fs.closeSync(fd);
    } finally {
      fd = -1;
    }
    if (fs.existsSync(target)) throw new Error('导出文件已存在：' + target);
    fs.renameSync(temp, target);
    return { file: target, files: files.length, bytes: totalBytes };
  } catch (error) {
    if (fd >= 0) {
      try {
        fs.closeSync(fd);
      } catch {
        /* ignore */
      }
    }
    try {
      fs.unlinkSync(temp);
    } catch {
      /* ignore */
    }
    const message = String(error?.message || error);
    if (/^zip 文件|^导出文件|^待打包|^无法读取|^单个文件|^文件路径|^读取文件/.test(message)) throw error;
    throw new Error('打包 zip 失败：' + message);
  }
}

export { isInside };
