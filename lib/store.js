import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import {
  ensureDir,
  findDataHomes,
  isDir,
  isFile,
  isPathInside,
  listDirs,
  pickProfile,
  randomId,
  readJson,
  safeBasename,
  writeJsonAtomic,
} from './util.js';
import { ZIP_LIMITS, extractZipSafe, zipDirectorySafe } from './zip.js';

// Legacy aggregate record id: older versions registered the inbox folder itself
// as one `kind: 'inbox'` environment. It is migrated away by syncInboxEnvs().
export const INBOX_ID = 'inbox';
const STATE_FILE = 'environments.json';
const SNAPSHOT_MARKER = 'dsh-container.snapshot.json';
const SNAPSHOT_PRESETS = new Set(['sessions', 'essential', 'full']);

export function storePaths(dataDir) {
  return {
    dataDir,
    stateFile: path.join(dataDir, STATE_FILE),
    inbox: path.join(dataDir, 'inbox'),
    snapshots: path.join(dataDir, 'snapshots'),
    homes: path.join(dataDir, 'homes'),
    runs: path.join(dataDir, 'runs'),
    tmp: path.join(dataDir, 'tmp'),
  };
}

/** Is `child` a direct child folder of `parent` (not nested deeper, not equal)? */
function isDirectChild(parent, child) {
  const rel = path.relative(path.resolve(parent), path.resolve(child));
  return Boolean(rel) && !rel.startsWith('..') && !path.isAbsolute(rel) && !rel.includes(path.sep);
}

/**
 * Keep the environment registry in sync with the managed inbox folder:
 * - drop the legacy aggregate "inbox" record and any stale inbox entry whose
 *   folder disappeared or was moved out;
 * - register every direct child folder of inbox/ that contains DSH data as its
 *   own independent `kind: 'inbox'` environment, so inbox contents show up as
 *   separate entries in the list (never as one aggregate "收件箱" item).
 * Titles/ids of existing entries are preserved. Returns true when state changed.
 */
function syncInboxEnvs(paths, state) {
  let changed = false;
  const kept = [];
  for (const env of state.environments) {
    const legacyAggregate =
      env.id === INBOX_ID || (env.kind === 'inbox' && comparable(env.root) === comparable(paths.inbox));
    if (legacyAggregate) {
      changed = true;
      continue;
    }
    if (env.kind === 'inbox') {
      const fresh =
        isDirectChild(paths.inbox, env.root) && isDir(env.root) && findDataHomes(env.root).length > 0;
      if (!fresh) {
        changed = true;
        continue;
      }
    }
    kept.push(env);
  }
  const known = new Set(kept.map((env) => comparable(env.root)));
  for (const name of listDirs(paths.inbox)) {
    const child = path.join(paths.inbox, name);
    const key = comparable(child);
    if (known.has(key)) continue;
    if (findDataHomes(child).length === 0) continue;
    kept.push({
      id: randomId('inbox'),
      title: normalizeTitle(name, '收件箱'),
      kind: 'inbox',
      root: child,
      profile: pickProfile(child),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    known.add(key);
    changed = true;
  }
  if (changed) state.environments = kept;
  return changed;
}

export function initStore(dataDir) {
  const paths = storePaths(dataDir);
  for (const dir of [paths.dataDir, paths.inbox, paths.snapshots, paths.homes, paths.runs, paths.tmp]) {
    ensureDir(dir);
  }
  let state = readJson(paths.stateFile, null);
  if (!state || typeof state !== 'object') state = { version: 1, environments: [] };
  if (!Array.isArray(state.environments)) state.environments = [];
  if (syncInboxEnvs(paths, state)) {
    writeJsonAtomic(paths.stateFile, state);
  }
  return { paths, state };
}

export function loadEnvs(dataDir) {
  const { paths, state } = initStore(dataDir);
  return { paths, environments: state.environments };
}

export function saveEnvs(dataDir, environments) {
  const { paths } = initStore(dataDir);
  writeJsonAtomic(paths.stateFile, { version: 1, environments });
}

export function envById(dataDir, id) {
  const { environments } = loadEnvs(dataDir);
  return environments.find((env) => env.id === id) || null;
}

function normalizeTitle(value, fallback) {
  const title = String(value ?? '').trim().replace(/\s+/g, ' ').slice(0, 80);
  return title || fallback;
}

function comparable(p) {
  return path.resolve(p).replace(/[\\/]+$/, '').toLowerCase();
}

function assertRootUsable(root) {
  const resolved = path.resolve(root);
  if (!isDir(resolved)) throw new Error('目录不存在或不是文件夹：' + resolved);
  const homes = findDataHomes(resolved);
  if (homes.length === 0) {
    throw new Error('这个目录里没有找到 DSH 数据（sessions / profiles / storages / skills）');
  }
  return { resolved, homes };
}

export function addEnv(dataDir, input) {
  const kind = input.kind === 'live' ? 'live' : 'reference';
  const rawRoot = typeof input.root === 'string' ? input.root.trim() : '';
  if (!rawRoot) throw new Error('请填写 DSH 数据目录的绝对路径');
  if (!path.isAbsolute(rawRoot)) throw new Error('请填写绝对路径');
  const { paths, environments } = loadEnvs(dataDir);
  if (comparable(path.resolve(rawRoot)) === comparable(paths.inbox)) {
    throw new Error('收件箱由插件统一管理，其中的 .dsh 文件夹会自动出现在列表，无需整体添加');
  }
  const { resolved, homes } = assertRootUsable(rawRoot);
  if (kind === 'live' && homes.length > 1) {
    throw new Error('一个隔离环境只能对应一个 DSH 数据目录；该路径下发现了多个数据目录');
  }
  const root = kind === 'live' ? homes[0] : resolved;
  if (environments.some((env) => comparable(env.root) === comparable(root))) {
    throw new Error('该目录已经在环境列表中');
  }
  const profile = pickProfile(root, typeof input.profile === 'string' ? input.profile : undefined);
  const env = {
    id: randomId(kind === 'live' ? 'live' : 'ref'),
    title: normalizeTitle(input.title, safeBasename(root)),
    kind,
    root,
    profile,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  environments.push(env);
  saveEnvs(dataDir, environments);
  return env;
}

export function addEmptyLiveEnv(dataDir, input = {}) {
  const { paths, environments } = loadEnvs(dataDir);
  const id = randomId('live');
  const root = path.join(paths.homes, id);
  ensureDir(root);
  const env = {
    id,
    title: normalizeTitle(input.title, '新环境'),
    kind: 'live',
    root,
    profile: 'web',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    empty: true,
  };
  environments.push(env);
  saveEnvs(dataDir, environments);
  return env;
}

export function updateEnv(dataDir, id, patch) {
  const { environments } = loadEnvs(dataDir);
  const env = environments.find((item) => item.id === id);
  if (!env) throw new Error('找不到该环境');
  if (typeof patch.title === 'string') env.title = normalizeTitle(patch.title, env.title);
  if (typeof patch.profile === 'string' && env.kind === 'live') {
    const profile = patch.profile.trim();
    if (!/^[A-Za-z0-9._-]{1,64}$/.test(profile)) throw new Error('profile 名称不合法');
    env.profile = profile;
  }
  env.updatedAt = Date.now();
  saveEnvs(dataDir, environments);
  return env;
}

/**
 * Remove an environment from the list.
 * - Inbox-managed entries (`kind: 'inbox'`) are physically deleted from the
 *   managed inbox folder (they were moved there for management; the UI asks for
 *   a second confirmation before calling this).
 * - Every other kind only leaves the registry; its folder is never deleted.
 */
export async function removeEnv(dataDir, id) {
  const { paths, environments } = loadEnvs(dataDir);
  const env = environments.find((item) => item.id === id);
  if (!env) throw new Error('找不到该环境');
  if (env.kind === 'inbox') {
    if (!isDirectChild(paths.inbox, env.root)) {
      throw new Error('收件箱条目路径异常，已取消删除');
    }
    let stat;
    try {
      stat = fs.lstatSync(env.root);
    } catch {
      stat = null;
    }
    if (stat && !stat.isSymbolicLink() && stat.isDirectory()) {
      try {
        await fsp.rm(env.root, { recursive: true, force: false });
      } catch (error) {
        throw new Error('删除收件箱文件夹失败：' + (error?.message || error));
      }
    }
    const next = environments.filter((item) => item.id !== id);
    saveEnvs(dataDir, next);
    return { removed: true, deleted: true };
  }
  const next = environments.filter((env) => env.id !== id);
  saveEnvs(dataDir, next);
  return { removed: true, deleted: false };
}

/**
 * Move a local .dsh data folder into the managed inbox. The source folder is
 * moved (not copied): on success it no longer exists at its original path.
 * - Same-volume moves use fs.rename; cross-volume moves copy then remove the
 *   source (a failed copy cleans up the partial destination and keeps source).
 * - Name collisions auto-suffix `-2`, `-3`, … inside inbox/.
 * - An existing environment whose root was the moved folder (or inside it) has
 *   its root relocated, so no stale entry is left behind.
 * Returns the inbox environment plus move details.
 */
export async function moveIntoInbox(dataDir, input = {}) {
  const raw = typeof input.source === 'string' ? input.source.trim() : '';
  if (!raw) throw new Error('请选择要移入收件箱的 .dsh 文件夹');
  if (!path.isAbsolute(raw)) throw new Error('请提供文件夹的绝对路径');
  const source = path.resolve(raw);
  let stat;
  try {
    stat = fs.lstatSync(source);
  } catch {
    throw new Error('文件夹不存在：' + source);
  }
  if (stat.isSymbolicLink()) throw new Error('不能移入符号链接，请选择真实的 .dsh 文件夹');
  if (!stat.isDirectory()) throw new Error('只能移入文件夹，不能移入文件：' + source);

  const { paths, environments } = loadEnvs(dataDir);
  if (isPathInside(paths.inbox, source)) {
    const existing = environments.find((env) => comparable(env.root) === comparable(source));
    if (existing && existing.kind === 'inbox' && isDirectChild(paths.inbox, source)) {
      return { env: existing, moved: false, already: true, renamed: false, destination: source, movedFrom: source };
    }
    throw new Error('该文件夹已在收件箱中');
  }
  if (isPathInside(source, paths.dataDir)) {
    throw new Error('不能移动插件数据目录或其上级目录（例如 DSH_HOME）');
  }
  if (findDataHomes(source).length === 0) {
    throw new Error('这个文件夹里没有找到 DSH 数据（sessions / profiles / storages / skills）');
  }

  const baseName = safeBasename(source);
  const ext = path.extname(baseName);
  const stem = ext && ext !== baseName ? baseName.slice(0, -ext.length) : baseName;
  let name = baseName;
  let destination = path.join(paths.inbox, name);
  let suffix = 2;
  while (fs.existsSync(destination)) {
    name = `${stem}-${suffix}${ext}`;
    destination = path.join(paths.inbox, name);
    suffix += 1;
  }

  try {
    await fsp.rename(source, destination);
  } catch (error) {
    if (error?.code !== 'EXDEV') {
      throw new Error('移动失败：' + (error?.message || error));
    }
    // Cross-volume: copy into inbox first, then remove the source only after the
    // copy fully succeeded. Any failure rolls the destination back.
    let copied = false;
    try {
      await fsp.cp(source, destination, { recursive: true, force: false, errorOnExist: true, preserveTimestamps: true });
      copied = true;
      await fsp.rm(source, { recursive: true, force: false, maxRetries: 2 });
    } catch (copyError) {
      if (copied) await fsp.rm(destination, { recursive: true, force: true }).catch(() => {});
      throw new Error('移动失败：' + (copyError?.message || copyError));
    }
  }

  let relocated = false;
  for (const env of environments) {
    if (env.kind === 'inbox') continue;
    if (comparable(env.root) === comparable(source)) {
      env.root = destination;
      env.kind = 'inbox';
      env.updatedAt = Date.now();
      relocated = true;
    } else if (isPathInside(source, env.root)) {
      env.root = path.join(destination, path.relative(source, env.root));
      env.updatedAt = Date.now();
      relocated = true;
    }
  }
  const renamed = name !== baseName;
  let env = environments.find((item) => comparable(item.root) === comparable(destination));
  if (!env) {
    env = {
      id: randomId('inbox'),
      title: normalizeTitle(input.title, name),
      kind: 'inbox',
      root: destination,
      profile: pickProfile(destination),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    environments.push(env);
  } else if (typeof input.title === 'string' && input.title.trim()) {
    env.title = normalizeTitle(input.title, env.title);
    env.updatedAt = Date.now();
  }
  saveEnvs(dataDir, environments);
  return { env, moved: true, already: false, relocated, renamed, destination, movedFrom: source };
}

function timestampTitle(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function isCredentialName(name) {
  // `.credentials*`, `credentials.*`, and credential backups like `credentials-backup.*`.
  return /^\.?credentials([._-]|$)/i.test(name);
}

function skipForCopy(src, includeCredentials) {
  let st;
  try {
    st = fs.lstatSync(src);
  } catch {
    return true;
  }
  if (st.isSymbolicLink()) return true;
  if (!includeCredentials && isCredentialName(path.basename(src))) return true;
  return false;
}

async function copyFileIfExists(src, dest) {
  if (!isFile(src)) return false;
  await fsp.mkdir(path.dirname(dest), { recursive: true });
  await fsp.copyFile(src, dest);
  return true;
}

async function copyDirIfExists(src, dest, includeCredentials) {
  if (!isDir(src)) return false;
  await fsp.mkdir(path.dirname(dest), { recursive: true });
  await fsp.cp(src, dest, {
    recursive: true,
    force: false,
    errorOnExist: false,
    filter: (source) => !skipForCopy(source, includeCredentials),
  });
  return true;
}

async function copyPreset(sourceRoot, dest, preset, includeCredentials, dataDir) {
  const homes = findDataHomes(sourceRoot);
  if (homes.length === 0) throw new Error('源目录里没有找到 DSH 数据');
  const relBase = (home) => {
    const rel = path.relative(sourceRoot, home);
    if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return dest;
    return path.join(dest, rel);
  };

  if (preset === 'full') {
    await fsp.cp(sourceRoot, dest, {
      recursive: true,
      force: false,
      errorOnExist: false,
      filter: (source) => !skipForCopy(source, includeCredentials),
    });
    return;
  }

  for (const home of homes) {
    const base = relBase(home);
    if (preset === 'sessions' || preset === 'essential') {
      await copyDirIfExists(path.join(home, 'sessions'), path.join(base, 'sessions'), includeCredentials);
      await copyDirIfExists(
        path.join(home, 'storages', 'session_projcache', 'sessions'),
        path.join(base, 'storages', 'session_projcache', 'sessions'),
        includeCredentials,
      );
      await copyFileIfExists(
        path.join(home, 'storages', 'workspace.json'),
        path.join(base, 'storages', 'workspace.json'),
      );
    }
    if (preset === 'essential') {
      await copyDirIfExists(path.join(home, 'attachments'), path.join(base, 'attachments'), includeCredentials);
      await copyDirIfExists(path.join(home, 'skills'), path.join(base, 'skills'), includeCredentials);
      await copyDirIfExists(path.join(home, '.agent-presets'), path.join(base, '.agent-presets'), includeCredentials);
      await copyFileIfExists(
        path.join(home, 'skills-manager', 'state.json'),
        path.join(base, 'skills-manager', 'state.json'),
      );
      const profilesDir = path.join(home, 'profiles');
      let profiles = [];
      try {
        profiles = fs
          .readdirSync(profilesDir, { withFileTypes: true })
          .filter((entry) => entry.isDirectory())
          .map((entry) => entry.name)
          .sort();
      } catch {
        profiles = [];
      }
      for (const profile of profiles) {
        const from = path.join(profilesDir, profile);
        const to = path.join(base, 'profiles', profile);
        for (const file of ['package.json', 'cordis.patch.yml', 'cordis.yml', 'pnpm-lock.yaml', 'pnpm-workspace.yaml']) {
          await copyFileIfExists(path.join(from, file), path.join(to, file));
        }
      }
    }
  }
}

function snapshotRootIsUsable(dataDir, sourceRoot, destination) {
  if (isPathInside(sourceRoot, destination)) throw new Error('导出目录不能位于源目录内部');
  if (isPathInside(destination, sourceRoot)) throw new Error('导出目录不能包含源目录');
  const snapshotsDir = path.join(dataDir, 'snapshots');
  if (isPathInside(dataDir, destination) && !isPathInside(snapshotsDir, destination)) {
    throw new Error('导出目录不能放在插件数据目录内部（快照目录除外）');
  }
}

function snapshotManifest(sourceEnv, sourceRoot, preset, includeCredentials, format) {
  const manifest = {
    kind: 'dsh-gui-container-snapshot',
    version: 1,
    createdAt: new Date().toISOString(),
    preset,
    includeCredentials,
  };
  if (format === 'zip') manifest.format = 'zip';
  manifest.source = { id: sourceEnv.id, title: sourceEnv.title, root: sourceRoot, kind: sourceEnv.kind };
  return manifest;
}

/**
 * Export a snapshot as a single .zip file. The snapshot is staged under the
 * plugin data tmp/ folder using the exact same preset/credential filtering and
 * marker as a folder snapshot, zipped to `destination`, and the staging folder
 * is always removed. No environment is appended: env roots are folders, so a
 * .zip export must never create a fake snapshot entry.
 */
async function createZipSnapshot({ dataDir, paths, sourceEnv, sourceRoot, preset, includeCredentials, options }) {
  const rawDest = typeof options.destination === 'string' ? options.destination.trim() : '';
  if (!rawDest) throw new Error('请填写 .zip 导出文件的绝对路径');
  if (!path.isAbsolute(rawDest)) throw new Error('导出文件请填写绝对路径');
  const destination = path.resolve(rawDest);
  if (!/\.zip$/i.test(destination)) throw new Error('导出文件请使用 .zip 扩展名');
  if (isPathInside(sourceRoot, destination)) throw new Error('导出文件不能位于源目录内部');
  if (isPathInside(destination, sourceRoot)) throw new Error('导出文件不能包含源目录');
  const snapshotsDir = path.join(dataDir, 'snapshots');
  if (isPathInside(dataDir, destination) && !isPathInside(snapshotsDir, destination)) {
    throw new Error('导出文件不能放在插件数据目录内部（快照目录除外）');
  }
  if (fs.existsSync(destination)) throw new Error('导出文件已存在：' + destination);
  if (findDataHomes(sourceRoot).length === 0) throw new Error('源目录里没有找到 DSH 数据');

  const id = randomId('snap');
  const manifest = snapshotManifest(sourceEnv, sourceRoot, preset, includeCredentials, 'zip');
  const tmpRoot = path.join(dataDir, 'tmp');
  await fsp.mkdir(tmpRoot, { recursive: true });
  const stage = path.join(tmpRoot, `${id}-zip-stage`);
  if (fs.existsSync(stage)) throw new Error('临时打包目录已存在：' + stage);
  let zipped;
  try {
    await fsp.mkdir(stage, { recursive: true });
    await copyPreset(sourceRoot, stage, preset, includeCredentials, dataDir);
    await fsp.writeFile(path.join(stage, SNAPSHOT_MARKER), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    zipped = await zipDirectorySafe(stage, destination, { includeCredentials });
  } finally {
    await fsp.rm(stage, { recursive: true, force: true }).catch(() => {});
  }
  return {
    env: null,
    format: 'zip',
    file: destination,
    manifest,
    stats: { files: zipped.files, bytes: zipped.bytes },
  };
}

export async function createSnapshot(dataDir, sourceEnv, options = {}) {
  const format =
    options.format === undefined || options.format === null || options.format === '' ? 'folder' : String(options.format);
  if (format !== 'folder' && format !== 'zip') throw new Error('未知的快照导出格式');
  const preset = SNAPSHOT_PRESETS.has(options.preset) ? options.preset : 'sessions';
  const includeCredentials = Boolean(options.includeCredentials);
  const { paths, environments } = loadEnvs(dataDir);
  const sourceRoot = path.resolve(sourceEnv.root);
  if (!isDir(sourceRoot)) throw new Error('源环境目录不存在');
  if (format === 'zip') {
    return createZipSnapshot({ dataDir, paths, sourceEnv, sourceRoot, preset, includeCredentials, options });
  }

  const id = randomId('snap');
  let destination;
  if (typeof options.destination === 'string' && options.destination.trim()) {
    destination = path.resolve(options.destination.trim());
    if (!path.isAbsolute(options.destination.trim())) throw new Error('导出目录请填写绝对路径');
  } else {
    destination = path.join(paths.snapshots, id);
  }
  snapshotRootIsUsable(paths.dataDir, sourceRoot, destination);
  if (destination === sourceRoot) throw new Error('导出目录不能与源目录相同');
  if (fs.existsSync(destination)) {
    let entries = [];
    try {
      entries = fs.readdirSync(destination);
    } catch {
      entries = null;
    }
    if (entries === null || entries.length > 0) throw new Error('导出目录已存在且不是空目录：' + destination);
  } else {
    await fsp.mkdir(destination, { recursive: true });
  }

  await copyPreset(sourceRoot, destination, preset, includeCredentials, paths.dataDir);

  const now = new Date();
  const manifest = {
    kind: 'dsh-gui-container-snapshot',
    version: 1,
    createdAt: now.toISOString(),
    preset,
    includeCredentials,
    source: { id: sourceEnv.id, title: sourceEnv.title, root: sourceRoot, kind: sourceEnv.kind },
  };
  await fsp.writeFile(path.join(destination, SNAPSHOT_MARKER), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  const title = normalizeTitle(
    options.title,
    `${sourceEnv.title || safeBasename(sourceRoot)} · 快照 ${timestampTitle(now)}`,
  );
  const env = {
    id,
    title,
    kind: 'snapshot',
    root: destination,
    profile: sourceEnv.profile || '',
    sourceEnvId: sourceEnv.id,
    preset,
    createdAt: now.getTime(),
    updatedAt: now.getTime(),
  };
  environments.push(env);
  saveEnvs(dataDir, environments);
  return { env, manifest };
}

/**
 * Copy a folder tree for import: rejects symlinks and special files, skips
 * `.credentials*` unless opted in, and enforces the same entry/size limits as
 * ZIP import. `dest` must be a fresh directory. Returns stats.
 */
function copyTreeForImport(source, dest, includeCredentials) {
  const limits = ZIP_LIMITS;
  const stats = { kind: 'folder', files: 0, dirs: 0, skippedCredentials: 0, bytes: 0, entryCount: 0 };
  const walk = (srcDir, destDir, rel, depth) => {
    if (depth > limits.maxDepth) throw new Error(`导入源目录层级过深（上限 ${limits.maxDepth}）`);
    let entries;
    try {
      entries = fs.readdirSync(srcDir, { withFileTypes: true });
    } catch (error) {
      throw new Error('无法读取导入源目录：' + srcDir + '（' + error.message + '）');
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const ent of entries) {
      const abs = path.join(srcDir, ent.name);
      const relPath = rel ? `${rel}/${ent.name}` : ent.name;
      let st;
      try {
        st = fs.lstatSync(abs);
      } catch {
        throw new Error('无法读取导入源条目：' + abs);
      }
      if (st.isSymbolicLink()) throw new Error('导入源包含符号链接，已拒绝：' + relPath);
      stats.entryCount++;
      if (stats.entryCount > limits.maxEntries) {
        throw new Error(`导入源条目过多（上限 ${limits.maxEntries}）`);
      }
      if (!includeCredentials && isCredentialName(ent.name)) {
        stats.skippedCredentials++;
        continue;
      }
      if (st.isDirectory()) {
        const nextDest = path.join(destDir, ent.name);
        fs.mkdirSync(nextDest, { recursive: true });
        stats.dirs++;
        walk(abs, nextDest, relPath, depth + 1);
        continue;
      }
      if (!st.isFile()) {
        throw new Error('导入源包含不支持的条目类型（非普通文件/文件夹），已拒绝：' + relPath);
      }
      if (st.size > limits.maxEntryBytes) {
        throw new Error(`导入源内单个文件过大（上限 ${limits.maxEntryBytes} 字节）：${relPath}`);
      }
      stats.bytes += st.size;
      if (stats.bytes > limits.maxTotalBytes) {
        throw new Error(`导入源总大小超过上限（${limits.maxTotalBytes} 字节）`);
      }
      fs.copyFileSync(abs, path.join(destDir, ent.name));
      stats.files++;
    }
  };
  fs.mkdirSync(dest, { recursive: true });
  walk(source, dest, '', 0);
  return stats;
}

/**
 * Import a snapshot from an absolute folder path or .zip file path.
 * The content is copied/extracted into snapshots/<id>/, credentials are
 * excluded unless `includeCredentials`, symlinks / zip-slip / encryption are
 * rejected, DSH data must be detectable (root or nested), an import marker
 * manifest is written, and a read-only `kind: 'snapshot'` env is appended.
 * Returns { env, manifest, stats } (env is not public-shaped; the route
 * wraps it with publicEnv).
 */
export async function importSnapshot(dataDir, input = {}) {
  const rawSource = typeof input.source === 'string' ? input.source.trim() : '';
  if (!rawSource) throw new Error('请填写要导入的文件夹或 .zip 文件路径');
  if (!path.isAbsolute(rawSource)) throw new Error('导入源请填写绝对路径');
  const source = path.resolve(rawSource);
  let sourceStat;
  try {
    sourceStat = fs.lstatSync(source);
  } catch {
    throw new Error('导入源不存在：' + source);
  }
  if (sourceStat.isSymbolicLink()) throw new Error('导入源不能是符号链接：' + source);
  let kind;
  if (sourceStat.isDirectory()) kind = 'folder';
  else if (sourceStat.isFile()) {
    if (!/\.zip$/i.test(source)) throw new Error('导入源必须是文件夹或 .zip 文件');
    kind = 'zip';
  } else throw new Error('导入源必须是文件夹或 .zip 文件');

  const includeCredentials = Boolean(input.includeCredentials);
  const { paths, environments } = loadEnvs(dataDir);
  const id = randomId('snap');
  const dest = path.join(paths.snapshots, id);
  if (isPathInside(source, dest) || isPathInside(dest, source)) {
    throw new Error('导入源不能包含插件快照目录或数据目录，请先把要导入的内容复制到其他位置');
  }
  if (fs.existsSync(dest)) throw new Error('目标快照目录已存在：' + dest);
  await fsp.mkdir(paths.snapshots, { recursive: true });

  try {
    const stats =
      kind === 'zip'
        ? await extractZipSafe(source, dest, { includeCredentials })
        : copyTreeForImport(source, dest, includeCredentials);
    const homes = findDataHomes(dest);
    if (homes.length === 0) {
      throw new Error('导入内容里没有找到 DSH 数据（sessions / profiles / storages / skills）');
    }
    const now = new Date();
    const profile = pickProfile(homes.length === 1 ? homes[0] : dest, '');
    const manifest = {
      kind: 'dsh-gui-container-import',
      version: 1,
      origin: 'import',
      createdAt: now.toISOString(),
      source: { kind, path: source, name: safeBasename(source) },
      includeCredentials,
      profile,
      homes: homes.map((home) => path.relative(dest, home).replace(/\\/g, '/') || '.'),
    };
    await fsp.writeFile(path.join(dest, SNAPSHOT_MARKER), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    const title = normalizeTitle(
      input.title,
      safeBasename(source).replace(/\.zip$/i, '') || '导入的快照',
    );
    const env = {
      id,
      title,
      kind: 'snapshot',
      root: dest,
      profile,
      preset: 'imported',
      importedFrom: kind,
      createdAt: now.getTime(),
      updatedAt: now.getTime(),
    };
    environments.push(env);
    saveEnvs(dataDir, environments);
    return { env, manifest, stats };
  } catch (error) {
    await fsp.rm(dest, { recursive: true, force: true }).catch(() => {});
    throw error;
  }
}

export { SNAPSHOT_MARKER, SNAPSHOT_PRESETS, timestampTitle };
