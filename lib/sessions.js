import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {
  findDataHomes,
  isDir,
  isFile,
  listDirs,
  pickProfile,
  readJson,
} from './util.js';

const ZSTD_MAGIC = Buffer.from([0x28, 0xb5, 0x2f, 0xfd]);
const SESSION_FILE_RE = /^session(?:\.v(\d+))?\.jsonl(?:\.(zstd|zst))?$/;

function isCompressed(file) {
  return /\.(zstd|zst)$/i.test(file);
}

function splitZstdFrames(buf) {
  const starts = [];
  for (let at = 0; ;) {
    const hit = buf.indexOf(ZSTD_MAGIC, at);
    if (hit < 0) break;
    starts.push(hit);
    at = hit + ZSTD_MAGIC.length;
  }
  return starts;
}

/** Decode a (possibly multi-frame) DSH session log into UTF-8 text. */
export function decodeSessionText(file) {
  const buf = fs.readFileSync(file);
  if (!isCompressed(file)) return { text: buf.toString('utf8'), frames: 0, badFrames: 0 };
  let text = '';
  let badFrames = 0;
  const starts = splitZstdFrames(buf);
  if (starts.length === 0) {
    try {
      text = zlib.zstdDecompressSync(buf).toString('utf8');
      return { text, frames: 1, badFrames: 0 };
    } catch {
      return { text: '', frames: 0, badFrames: 1 };
    }
  }
  for (let i = 0; i < starts.length; i += 1) {
    const end = i + 1 < starts.length ? starts[i + 1] : buf.length;
    try {
      text += zlib.zstdDecompressSync(buf.subarray(starts[i], end)).toString('utf8');
    } catch {
      badFrames += 1;
    }
  }
  return { text, frames: starts.length, badFrames };
}

/** Decode all JSONL events of a session log. */
export function decodeSessionEvents(file) {
  const { text, frames, badFrames } = decodeSessionText(file);
  const events = [];
  for (const line of text.split('\n')) {
    if (!line.trim()) continue;
    try {
      const value = JSON.parse(line);
      if (value && typeof value === 'object') events.push(value);
    } catch {
      /* skip a damaged line */
    }
  }
  return { events, frames, badFrames };
}

/** Read only the first zstd frame (the session header) without decoding the whole log. */
export function readSessionHeader(file) {
  try {
    if (!isCompressed(file)) {
      const fd = fs.openSync(file, 'r');
      try {
        const chunk = Buffer.alloc(64 * 1024);
        const read = fs.readSync(fd, chunk, 0, chunk.length, 0);
        const firstLine = chunk.subarray(0, read).toString('utf8').split('\n')[0];
        const value = JSON.parse(firstLine);
        return value?.type === 'session' ? value : null;
      } finally {
        fs.closeSync(fd);
      }
    }
    const fd = fs.openSync(file, 'r');
    let buf;
    try {
      const size = fs.fstatSync(fd).size;
      let readSize = Math.min(size, 64 * 1024);
      buf = Buffer.alloc(readSize);
      fs.readSync(fd, buf, 0, readSize, 0);
      let starts = splitZstdFrames(buf);
      // A pathological header larger than 64 KiB: read up to 4 MiB once.
      if (starts.length < 2 && size > readSize) {
        readSize = Math.min(size, 4 * 1024 * 1024);
        buf = Buffer.alloc(readSize);
        fs.readSync(fd, buf, 0, readSize, 0);
        starts = splitZstdFrames(buf);
      }
      if (starts.length === 0) return null;
      const end = starts.length > 1 ? starts[1] : buf.length;
      const frame = buf.subarray(starts[0], end);
      const text = zlib.zstdDecompressSync(frame).toString('utf8');
      const value = JSON.parse(text.split('\n')[0]);
      return value?.type === 'session' ? value : null;
    } finally {
      fs.closeSync(fd);
    }
  } catch {
    return null;
  }
}

function walkFiles(dir, out, depth = 0) {
  if (depth > 8) return;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(p, out, depth + 1);
    else if (entry.isFile()) out.push(p);
  }
}

/** Choose the newest generation when one session dir holds several session.vN files. */
function sessionFilesByDir(files) {
  const grouped = new Map();
  for (const file of files) {
    const name = path.basename(file);
    const match = SESSION_FILE_RE.exec(name);
    if (!match) continue;
    const version = match[1] === undefined ? 0 : Number(match[1]);
    const dir = path.dirname(file);
    const entry = { file, dir, version, compressed: Boolean(match[2]), mtimeMs: 0, size: 0 };
    try {
      const st = fs.statSync(file);
      entry.mtimeMs = st.mtimeMs;
      entry.size = st.size;
    } catch {
      continue;
    }
    const prev = grouped.get(dir);
    if (!prev || entry.version > prev.version || (entry.version === prev.version && entry.mtimeMs > prev.mtimeMs)) {
      grouped.set(dir, entry);
    }
  }
  return [...grouped.values()];
}

function titleFromCache(home, sessionDirName) {
  const cache = readJson(
    path.join(home, 'storages', 'session_projcache', 'sessions', `${sessionDirName}.json`),
    null,
  );
  const title = cache?.record?.rows?.title?.val;
  return typeof title === 'string' && title.trim() ? title.trim() : '';
}

function workspaceTable(home) {
  const doc = readJson(path.join(home, 'storages', 'workspace.json'), null);
  const table = doc?.tables?.workspaces;
  if (!table || typeof table !== 'object') return [];
  return Object.entries(table)
    .map(([id, ws]) => ({
      id,
      path: typeof ws?.path === 'string' ? ws.path : '',
      title: typeof ws?.title === 'string' && ws.title.trim() ? ws.title.trim() : '',
      sessionIds: Array.isArray(ws?.sessionIds) ? ws.sessionIds : [],
    }))
    .filter((ws) => ws.path || ws.title);
}

function attachWorkspace(session, homesInfo) {
  for (const info of homesInfo) {
    const ws = info.workspaces.find(
      (candidate) => candidate.sessionIds.includes(session.id) || (candidate.path && candidate.path === session.cwd),
    );
    if (ws) {
      return {
        id: ws.id,
        title: ws.title || path.basename(ws.path) || ws.path || '工作区',
        path: ws.path || session.cwd || '',
        home: info.home,
      };
    }
  }
  if (session.cwd) {
    return { id: `cwd:${session.cwd}`, title: path.basename(session.cwd) || session.cwd, path: session.cwd, home: '' };
  }
  return { id: 'unassigned', title: '未关联工作区', path: '', home: '' };
}

/**
 * Collect all main (non-subagent) sessions for a root that may contain one or
 * several DSH homes. Subagent logs are counted against their parent but not
 * listed as top-level conversations.
 */
export function collectSessions(root) {
  const homes = findDataHomes(root);
  const homesInfo = [];
  let synthetic = false;
  if (homes.length === 0) {
    // An inbox may contain bare session folders without a sessions/ wrapper.
    const files = [];
    walkFiles(root, files);
    if (files.some((f) => SESSION_FILE_RE.test(path.basename(f)))) {
      homes.push(path.resolve(root));
      synthetic = true;
    }
  }
  const all = [];
  for (const home of homes) {
    const searchRoot = synthetic ? home : path.join(home, 'sessions');
    const files = [];
    if (isDir(searchRoot)) walkFiles(searchRoot, files);
    const workspaces = workspaceTable(home);
    const entries = sessionFilesByDir(files);
    const info = { home, workspaces, sessions: [] };
    for (const entry of entries) {
      const header = readSessionHeader(entry.file);
      if (!header || header.type !== 'session') continue;
      const sessionDirName = path.basename(entry.dir);
      const id = String(header.id || sessionDirName);
      const origin = typeof header.origin === 'string' ? header.origin : '';
      const relDir = path.relative(home, entry.dir).split(path.sep);
      const isSubagent = origin === 'subagent' || relDir.includes('subagents');
      const session = {
        id,
        title: titleFromCache(home, sessionDirName) || '',
        cwd: typeof header.cwd === 'string' ? header.cwd : '',
        createdAt: Number(header.createdAt) || 0,
        updatedAt: entry.mtimeMs || 0,
        file: entry.file,
        dir: entry.dir,
        home,
        generation: entry.version,
        compressed: entry.compressed,
        origin,
        parentSession: typeof header.parentSession === 'string' ? header.parentSession : '',
        agentPreset: typeof header.agentPreset === 'string' ? header.agentPreset : '',
        isSubagent,
        subagentCount: 0,
      };
      all.push(session);
      info.sessions.push(session);
    }
    homesInfo.push(info);
  }

  const byId = new Map();
  for (const s of all) {
    if (!s.isSubagent) byId.set(`${s.home}|${s.id}`, s);
  }
  for (const s of all) {
    if (!s.isSubagent) continue;
    const parent = s.parentSession;
    if (!parent) continue;
    for (const rootSession of all) {
      if (!rootSession.isSubagent && rootSession.id === parent) rootSession.subagentCount += 1;
    }
  }

  const sessions = all
    .filter((s) => !s.isSubagent)
    .map((s) => {
      const workspace = attachWorkspace(s, homesInfo);
      return {
        id: s.id,
        title: s.title || s.id,
        cwd: s.cwd,
        createdAt: s.createdAt,
        updatedAt: s.updatedAt,
        workspace,
        home: s.home,
        origin: s.origin,
        parentSession: s.parentSession,
        agentPreset: s.agentPreset,
        subagentCount: s.subagentCount,
        generation: s.generation,
      };
    })
    .sort((a, b) => b.updatedAt - a.updatedAt || b.createdAt - a.createdAt);

  const workspaceMap = new Map();
  for (const session of sessions) {
    const key = `${session.workspace.path || session.workspace.id}`;
    if (!workspaceMap.has(key)) {
      workspaceMap.set(key, {
        id: session.workspace.id,
        title: session.workspace.title,
        path: session.workspace.path,
        sessionCount: 0,
      });
    }
    workspaceMap.get(key).sessionCount += 1;
  }

  return {
    homes: homesInfo,
    sessions,
    workspaces: [...workspaceMap.values()],
    synthetic,
  };
}

// ── one session: decode + normalize for the read-only chat ───────────────────

const modelCache = new Map();
const MODEL_CACHE_LIMIT = 8;

function truncateText(value, max) {
  const text = typeof value === 'string' ? value : String(value ?? '');
  if (text.length <= max) return { text, truncated: false, originalLength: text.length };
  return {
    text: `${text.slice(0, max)}\n\n…（已截断，原长 ${text.length} 字符）`,
    truncated: true,
    originalLength: text.length,
  };
}

function blocksOf(message) {
  const content = message?.content;
  if (typeof content === 'string') return [{ type: 'text', text: content }];
  return Array.isArray(content) ? content : [];
}

function imageFromBlock(block) {
  if (block?.type !== 'image') return null;
  const att = block.attachment || block.image || block;
  const id = att?.attachmentId || att?.id || '';
  if (!id) return null;
  return {
    attachmentId: String(id),
    mediaType: typeof att.mediaType === 'string' ? att.mediaType : '',
    name: typeof att.name === 'string' ? att.name : '',
    width: Number(att.width) || 0,
    height: Number(att.height) || 0,
  };
}

function extractTextAndImages(blocks) {
  const texts = [];
  const images = [];
  for (const block of blocks) {
    if (!block || typeof block !== 'object') continue;
    if (block.type === 'text' && typeof block.text === 'string') texts.push(block.text);
    else if (block.type === 'image') {
      const img = imageFromBlock(block);
      if (img) images.push(img);
    }
  }
  return { text: texts.join('\n\n'), images };
}

function firstHumanPrompt(events) {
  for (const event of events) {
    if (event?.type !== 'user/message') continue;
    const kind = event.data?.source?.kind ?? event.data?.message?.source?.kind;
    if (kind && !['user', 'human'].includes(kind)) continue;
    const content = event.data?.content ?? event.data?.message?.content;
    const blocks = typeof content === 'string' ? [{ type: 'text', text: content }] : Array.isArray(content) ? content : [];
    const { text } = extractTextAndImages(blocks);
    const clean = text.replace(/\s+/g, ' ').trim();
    if (clean) return clean.slice(0, 110);
  }
  return '';
}

/**
 * Normalize raw session events into the small, stable view model the read-only
 * chat renders. Tool payloads and reasoning are bounded per item so one huge
 * session cannot dominate the client.
 */
export function buildSessionModel({ events, header, home, sessionDirName, file, updatedAt, badFrames }) {
  const meta = {
    id: String(header?.id || sessionDirName || ''),
    title: '',
    cwd: typeof header?.cwd === 'string' ? header.cwd : '',
    createdAt: Number(header?.createdAt) || 0,
    updatedAt: Number(updatedAt) || 0,
    model: '',
    provider: '',
    reasoningEffort: '',
    turns: 0,
    steps: 0,
    toolCalls: 0,
    userMessages: 0,
    assistantMessages: 0,
    totalTokens: 0,
    eventCount: events.length,
    frames: 0,
    badFrames: badFrames || 0,
    home: home || '',
    agentPreset: typeof header?.agentPreset === 'string' ? header.agentPreset : '',
    sourceVersion: Number(header?.version) || 0,
  };

  const items = [];
  const toolItems = new Map();
  let cacheTitle = titleFromCache(home, sessionDirName);
  let titleEvent = '';
  let sawUsage = false;

  for (const event of events) {
    if (!event || typeof event !== 'object') continue;
    const data = event.data || {};
    switch (event.type) {
      case 'user/message': {
        const kind = data.source?.kind ?? data.message?.source?.kind ?? '';
        const content = data.content ?? data.message?.content;
        const blocks = typeof content === 'string' ? [{ type: 'text', text: content }] : Array.isArray(content) ? content : [];
        const { text, images } = extractTextAndImages(blocks);
        if (['runtime-context', 'skill-catalog', 'time-context', 'session-title'].includes(kind)) break;
        if (!['user', 'human', ''].includes(kind)) {
          if (['user-approval', 'agent-message', 'subagent-settled'].includes(kind) && text.trim()) {
            const truncated = truncateText(text, 4000);
            items.push({
              type: 'notice',
              kind,
              seq: event.seq,
              time: event.time,
              text: truncated.text,
            });
          }
          break;
        }
        const userText = truncateText(text, 30000);
        if (!userText.text.trim() && images.length === 0) break;
        meta.userMessages += 1;
        items.push({
          type: 'user',
          seq: event.seq,
          time: event.time,
          text: userText.text,
          truncated: userText.truncated,
          images,
        });
        break;
      }
      case 'assistant/message': {
        const message = data.message || {};
        const blocks = blocksOf(message);
        const textParts = [];
        const reasoningParts = [];
        for (const block of blocks) {
          if (block?.type === 'text' && typeof block.text === 'string') textParts.push(block.text);
          else if (block?.type === 'reasoning' && typeof block.text === 'string' && block.text.trim()) {
            reasoningParts.push(block.text);
          }
        }
        if (textParts.length === 0 && reasoningParts.length === 0) break;
        meta.assistantMessages += 1;
        const text = truncateText(textParts.join('\n\n'), 200000);
        const reasoning = truncateText(reasoningParts.join('\n\n'), 16000);
        items.push({
          type: 'assistant',
          seq: event.seq,
          time: event.time,
          turn: Number(data.turn) || 0,
          step: Number(data.step) || 0,
          text: text.text,
          textTruncated: text.truncated,
          reasoning: reasoning.text,
          reasoningTruncated: reasoning.truncated,
        });
        if (data.usage && typeof data.usage === 'object') {
          const total = Number(data.usage.totalTokens);
          if (Number.isFinite(total)) {
            meta.totalTokens += total;
            sawUsage = true;
          }
        }
        break;
      }
      case 'tool/call': {
        meta.toolCalls += 1;
        const callId = String(data.callId || `seq-${event.seq}`);
        const args = typeof data.arguments === 'string' ? data.arguments : JSON.stringify(data.arguments ?? '');
        const item = {
          type: 'tool',
          seq: event.seq,
          time: event.time,
          turn: Number(data.turn) || 0,
          step: Number(data.step) || 0,
          callId,
          name: String(data.name || 'tool'),
          arguments: truncateText(args, 6000).text,
          result: null,
        };
        toolItems.set(callId, item);
        items.push(item);
        break;
      }
      case 'tool/result': {
        const message = data.message || {};
        const callId = String(message.toolCallId || message.source?.callId || data.callId || '');
        let item = callId ? toolItems.get(callId) : null;
        if (!item) {
          item = {
            type: 'tool',
            seq: event.seq,
            time: event.time,
            turn: Number(data.turn) || 0,
            step: Number(data.step) || 0,
            callId: callId || `seq-${event.seq}`,
            name: 'tool',
            arguments: '',
            result: null,
          };
          if (callId) toolItems.set(callId, item);
          items.push(item);
        }
        const { text, images } = extractTextAndImages(blocksOf(message));
        const result = truncateText(text, 12000);
        item.result = {
          text: result.text,
          truncated: result.truncated,
          isError: Boolean(message.isError),
          images,
        };
        break;
      }
      case 'turn/start': {
        const turn = Number(data.turn) || 0;
        if (turn > meta.turns) meta.turns = turn;
        break;
      }
      case 'step/start': {
        meta.steps += 1;
        break;
      }
      case 'request/header': {
        const cfg = data.header?.config;
        if (cfg && typeof cfg === 'object') {
          if (typeof cfg.model === 'string') meta.model = cfg.model;
          if (typeof cfg.provider === 'string') meta.provider = cfg.provider;
          if (typeof cfg.reasoningEffort === 'string') meta.reasoningEffort = cfg.reasoningEffort;
        }
        break;
      }
      case 'session/title': {
        if (typeof data.title === 'string' && data.title.trim()) titleEvent = data.title.trim();
        break;
      }
      default:
        break;
    }
  }

  meta.title = cacheTitle || titleEvent || firstHumanPrompt(events) || meta.id;
  if (!sawUsage) meta.totalTokens = 0;
  items.forEach((item, index) => {
    item.index = index;
  });
  return { meta, items };
}

export function sessionDetail(root, sessionId, options = {}) {
  const info = collectSessions(root);
  const candidates = info.homes.flatMap((h) => h.sessions).filter((s) => s.id === sessionId);
  if (candidates.length === 0) throw new Error('找不到该会话');
  const chosen = candidates.find((s) => !s.isSubagent) || candidates[0];
  let stat;
  try {
    stat = fs.statSync(chosen.file);
  } catch {
    throw new Error('会话日志已被移动或删除');
  }
  const cacheKey = `${chosen.file}|${stat.mtimeMs}|${stat.size}`;
  let model = modelCache.get(cacheKey);
  if (!model) {
    const header = readSessionHeader(chosen.file) || { type: 'session', id: chosen.id };
    const { events, frames, badFrames } = decodeSessionEvents(chosen.file);
    model = buildSessionModel({
      events,
      header,
      home: chosen.home,
      sessionDirName: path.basename(chosen.dir),
      file: chosen.file,
      updatedAt: stat.mtimeMs,
      badFrames,
    });
    model.meta.frames = frames;
    // Keep the newest 3 cached titles/stats in sync with the decoding we just did.
    modelCache.set(cacheKey, model);
    if (modelCache.size > MODEL_CACHE_LIMIT) {
      const first = modelCache.keys().next().value;
      modelCache.delete(first);
    }
  }
  const limit = Math.max(1, Math.min(80, Number(options.limit) || 30));
  const total = model.items.length;
  let end = total;
  if (options.before !== undefined && options.before !== null && Number.isFinite(Number(options.before))) {
    end = Math.max(0, Math.min(total, Math.floor(Number(options.before))));
  }
  const start = Math.max(0, end - limit);
  return {
    meta: model.meta,
    items: model.items.slice(start, end),
    start,
    end,
    total,
    hasMore: start > 0,
  };
}

/**
 * Locate an attachment object in any data home under a root. Attachment ids
 * look like "sha256:<hex>"; DSH stores image objects at
 * attachments/v1/objects/<first2>/<rest>.
 */
export function findAttachment(root, attachmentId) {
  const raw = String(attachmentId || '');
  const hash = raw.startsWith('sha256:') ? raw.slice(7) : raw;
  if (!/^[a-f0-9]{64}$/i.test(hash)) return null;
  for (const home of findDataHomes(root)) {
    const candidate = path.join(home, 'attachments', 'v1', 'objects', hash.slice(0, 2), hash.slice(2));
    if (isFile(candidate)) return candidate;
  }
  return null;
}

export function mimeFromBytes(file) {
  try {
    const fd = fs.openSync(file, 'r');
    const head = Buffer.alloc(16);
    const read = fs.readSync(fd, head, 0, head.length, 0);
    fs.closeSync(fd);
    const b = head.subarray(0, read);
    if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png';
    if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
    if (b.length >= 6 && b.subarray(0, 6).toString('ascii') === 'GIF87a') return 'image/gif';
    if (b.length >= 6 && b.subarray(0, 6).toString('ascii') === 'GIF89a') return 'image/gif';
    if (b.length >= 12 && b.subarray(0, 4).toString('ascii') === 'RIFF' && b.subarray(8, 12).toString('ascii') === 'WEBP') {
      return 'image/webp';
    }
    if (b.length >= 2 && b[0] === 0x42 && b[1] === 0x4d) return 'image/bmp';
    return 'application/octet-stream';
  } catch {
    return 'application/octet-stream';
  }
}

export function envProfileHint(root, preferred) {
  const homes = findDataHomes(root);
  if (homes.length === 0) return preferred || 'desktop';
  return pickProfile(homes[0], preferred);
}

export { listDirs, isDir, isFile };
