import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import {
  collectSessions,
  findAttachment,
  mimeFromBytes,
  sessionDetail,
} from './lib/sessions.js';
import {
  envSummary,
  listPlugins,
  listSkills,
  readSettings,
  readSkill,
} from './lib/artifacts.js';
import {
  SNAPSHOT_PRESETS,
  addEmptyLiveEnv,
  addEnv,
  createSnapshot,
  envById,
  importSnapshot,
  initStore,
  loadEnvs,
  moveIntoInbox,
  removeEnv,
  updateEnv,
} from './lib/store.js';
import { isPathInside } from './lib/util.js';
import { LiveManager } from './lib/live.js';
import { readPreferences, writePreferences } from './lib/prefs.js';

export const name = 'dsh-gui-container';
export const inject = ['webServer'];

const BASE = '/_dsh/dsh-gui-container';
const TOKEN_HEADER = 'x-dsh-container-token';
const MAX_BODY = 1024 * 1024;

function dshHome() {
  return process.env.DSH_HOME || path.join(os.homedir(), '.dsh');
}

function sendJson(res, status, value) {
  if (res.headersSent) return;
  const body = `${JSON.stringify(value)}\n`;
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
  });
  res.end(body);
}

function errorStatus(error) {
  const message = String(error?.message || error);
  if (/找不到|不存在|已移动|不可读/.test(message)) return 404;
  return 400;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        reject(new Error('请求内容过大'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) return resolve({});
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text.trim() ? JSON.parse(text) : {});
      } catch {
        reject(new Error('请求内容不是合法的 JSON'));
      }
    });
    req.on('error', reject);
  });
}

function isLoopbackAddress(address) {
  return (
    address === '127.0.0.1' ||
    address === '::1' ||
    address === '::ffff:127.0.0.1' ||
    String(address || '').startsWith('127.')
  );
}

/**
 * The page talks to this route from the DSH Desktop custom origin or from the
 * local Web host. The bootstrap endpoint is the only route accepted without
 * the per-process header token, so it is gated to loopback clients and to an
 * origin/initiator that belongs to this local app rather than an arbitrary
 * web page in the same browser.
 */
function isTrustedBootstrap(req) {
  if (!isLoopbackAddress(req.socket?.remoteAddress)) return false;
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : '';
  const site = typeof req.headers['sec-fetch-site'] === 'string' ? req.headers['sec-fetch-site'] : '';
  if (origin) {
    if (origin === 'dsh-app://app') return true;
    if (origin === 'null') return site === '' || site === 'same-origin' || site === 'none';
    try {
      const parsed = new URL(origin);
      const host = parsed.hostname.toLowerCase();
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return host === '127.0.0.1' || host === 'localhost' || host === '::1' || host === '[::1]';
      }
    } catch {
      /* malformed origin */
    }
    return false;
  }
  if (site === 'cross-site' || site === 'same-site') return false;
  // No Origin + loopback is a same-origin fetch or a local tool such as curl.
  return site === '' || site === 'same-origin' || site === 'none';
}

function revealFolder(target) {
  if (!target || !fs.existsSync(target)) throw new Error('文件夹不存在');
  let command;
  let args;
  if (process.platform === 'win32') {
    command = 'explorer.exe';
    args = [target];
  } else if (process.platform === 'darwin') {
    command = 'open';
    args = [target];
  } else {
    command = 'xdg-open';
    args = [target];
  }
  try {
    const child = spawn(command, args, { detached: true, stdio: 'ignore', windowsHide: false });
    child.on('error', () => {});
    child.unref();
  } catch (error) {
    throw new Error(`无法打开文件夹：${error.message}`);
  }
}

function publicEnv(env, manager) {
  const readOnly = env.kind !== 'live';
  const out = {
    id: env.id,
    title: env.title,
    kind: env.kind,
    root: env.root,
    profile: env.profile || '',
    readOnly,
    createdAt: env.createdAt || 0,
    updatedAt: env.updatedAt || 0,
  };
  if (env.sourceEnvId) out.sourceEnvId = env.sourceEnvId;
  if (env.preset) out.preset = env.preset;
  if (env.kind === 'live') out.live = manager.status(env.id);
  return out;
}

function safeSession(session) {
  const { file, home, dir, ...rest } = session;
  return rest;
}

function readSessionDetail(root, id, url) {
  const before = url.searchParams.get('before');
  const limit = url.searchParams.get('limit');
  const options = {};
  if (before !== null && before !== '') options.before = Number(before);
  if (limit !== null && limit !== '') options.limit = Number(limit);
  return sessionDetail(root, id, options);
}

export function apply(ctx) {
  const home = dshHome();
  const dataDir = path.join(home, 'dsh-gui-container');
  initStore(dataDir);
  const manager = new LiveManager({
    dataDir,
    paths: { runs: path.join(dataDir, 'runs') },
    pickEnv: (id) => envById(dataDir, id),
  });
  manager.sweepOrphans();
  const token = randomBytes(24).toString('hex');

  const handler = async (req, res) => {
    try {
      if (!req.url) {
        sendJson(res, 400, { ok: false, error: '缺少请求路径' });
        return;
      }
      const url = new URL(req.url, 'http://127.0.0.1');
      let pathname = url.pathname;
      if (pathname.startsWith(BASE)) pathname = pathname.slice(BASE.length) || '/';
      const method = (req.method || 'GET').toUpperCase();

      if (method === 'POST' && pathname === '/api/bootstrap') {
        if (!isTrustedBootstrap(req)) {
          sendJson(res, 403, { ok: false, error: '只有本机 DSH 页面可以使用此入口' });
          return;
        }
        sendJson(res, 200, { ok: true, token, base: BASE });
        return;
      }

      if (req.headers[TOKEN_HEADER] !== token) {
        sendJson(res, 401, { ok: false, error: '缺少或失效的会话凭据，请刷新页面后重试' });
        return;
      }

      if (method === 'GET' && pathname === '/api/state') {
        const { environments } = loadEnvs(dataDir);
        sendJson(res, 200, {
          ok: true,
          dshHome: home,
          profile: process.env.DSH_PROFILE || 'desktop',
          dataDir,
          inboxPath: path.join(dataDir, 'inbox'),
          snapshotsDir: path.join(dataDir, 'snapshots'),
          preferences: readPreferences(dataDir),
          environments: environments.map((env) => publicEnv(env, manager)),
        });
        return;
      }

      if ((method === 'POST' || method === 'PATCH') && pathname === '/api/preferences') {
        const body = await readBody(req);
        const preferences = writePreferences(dataDir, body);
        sendJson(res, 200, { ok: true, preferences });
        return;
      }

      if (method === 'GET' && pathname === '/api/live') {
        const { environments } = loadEnvs(dataDir);
        sendJson(res, 200, {
          ok: true,
          environments: environments
            .filter((env) => env.kind === 'live')
            .map((env) => ({ id: env.id, ...manager.status(env.id) })),
        });
        return;
      }

      if (method === 'POST' && pathname === '/api/envs') {
        const body = await readBody(req);
        const env = addEnv(dataDir, body);
        sendJson(res, 200, { ok: true, environment: publicEnv(env, manager) });
        return;
      }

      if (method === 'POST' && pathname === '/api/envs/new') {
        const body = await readBody(req);
        const env = addEmptyLiveEnv(dataDir, body);
        sendJson(res, 200, { ok: true, environment: publicEnv(env, manager) });
        return;
      }

      if (method === 'POST' && pathname === '/api/snapshots/import') {
        const body = await readBody(req);
        const { env, manifest, stats } = await importSnapshot(dataDir, {
          source: body.source,
          title: body.title,
          includeCredentials: Boolean(body.includeCredentials),
        });
        sendJson(res, 200, { ok: true, environment: publicEnv(env, manager), manifest, stats });
        return;
      }

      // Managed inbox: move a .dsh folder into <dataDir>/inbox (source is gone
      // afterwards), or reveal the inbox folder itself. Inbox contents are
      // registered as independent entries by store.syncInboxEnvs().
      if (method === 'POST' && pathname === '/api/inbox/move') {
        const body = await readBody(req);
        const source = typeof body.source === 'string' ? body.source.trim() : '';
        if (source && path.isAbsolute(source)) {
          // An isolated (live) environment being moved loses its old root:
          // stop it first so no process keeps writing to the old location.
          for (const env of loadEnvs(dataDir).environments) {
            if (env.kind === 'live' && isPathInside(path.resolve(source), env.root)) {
              manager.stop(env.id);
            }
          }
        }
        const result = await moveIntoInbox(dataDir, { source, title: body.title });
        sendJson(res, 200, {
          ok: true,
          environment: publicEnv(result.env, manager),
          moved: result.moved,
          already: result.already,
          renamed: result.renamed,
          relocated: result.relocated,
          destination: result.destination,
          movedFrom: result.movedFrom,
        });
        return;
      }

      if (method === 'POST' && (pathname === '/api/inbox/reveal' || pathname === '/api/envs/inbox/reveal')) {
        revealFolder(path.join(dataDir, 'inbox'));
        sendJson(res, 200, { ok: true });
        return;
      }

      const envMatch = /^\/api\/envs\/([^/]+)(?:\/(.*))?$/.exec(pathname);
      if (envMatch) {
        const id = decodeURIComponent(envMatch[1]);
        const tail = envMatch[2] || '';
        const env = envById(dataDir, id);
        if (!env) {
          sendJson(res, 404, { ok: false, error: '找不到该环境' });
          return;
        }

        if (method === 'PATCH' && tail === '') {
          const body = await readBody(req);
          const updated = updateEnv(dataDir, id, body);
          sendJson(res, 200, { ok: true, environment: publicEnv(updated, manager) });
          return;
        }
        if (method === 'DELETE' && tail === '') {
          if (env.kind === 'live') manager.stop(id);
          const result = await removeEnv(dataDir, id);
          sendJson(res, 200, { ok: true, ...result });
          return;
        }
        if (method === 'GET' && tail === 'sessions') {
          const info = collectSessions(env.root);
          sendJson(res, 200, {
            ok: true,
            sessions: info.sessions.map(safeSession),
            workspaces: info.workspaces,
            homes: info.homes.map((h) => h.home),
            profile: env.profile || '',
          });
          return;
        }
        if (method === 'GET' && tail.startsWith('sessions/')) {
          const sessionId = decodeURIComponent(tail.slice('sessions/'.length));
          if (!sessionId || sessionId.includes('/')) {
            sendJson(res, 400, { ok: false, error: '会话 ID 不合法' });
            return;
          }
          const result = readSessionDetail(env.root, sessionId, url);
          sendJson(res, 200, { ok: true, ...result });
          return;
        }
        if (method === 'GET' && tail === 'plugins') {
          sendJson(res, 200, { ok: true, plugins: listPlugins(env.root, env.profile) });
          return;
        }
        if (method === 'GET' && tail === 'skills') {
          sendJson(res, 200, { ok: true, skills: listSkills(env.root, env.profile) });
          return;
        }
        if (method === 'GET' && tail.startsWith('skills/')) {
          const skillName = decodeURIComponent(tail.slice('skills/'.length));
          sendJson(res, 200, { ok: true, skill: readSkill(env.root, env.profile, skillName) });
          return;
        }
        if (method === 'GET' && tail === 'settings') {
          sendJson(res, 200, { ok: true, settings: readSettings(env.root, env.profile) });
          return;
        }
        if (method === 'GET' && tail === 'summary') {
          const sessions = collectSessions(env.root);
          const summary = envSummary(env.root, env.profile);
          sendJson(res, 200, {
            ok: true,
            summary: {
              ...summary,
              sessions: sessions.sessions.length,
              workspaces: sessions.workspaces.length,
              homes: sessions.homes.map((h) => h.home),
            },
            live: env.kind === 'live' ? manager.status(env.id) : { running: false },
          });
          return;
        }
        if (method === 'GET' && tail.startsWith('attachment/')) {
          const attachmentId = decodeURIComponent(tail.slice('attachment/'.length));
          const file = findAttachment(env.root, attachmentId);
          if (!file) {
            sendJson(res, 404, { ok: false, error: '找不到该附件' });
            return;
          }
          const stat = fs.statSync(file);
          res.writeHead(200, {
            'content-type': mimeFromBytes(file),
            'content-length': stat.size,
            'cache-control': 'private, max-age=60',
          });
          fs.createReadStream(file).pipe(res);
          return;
        }
        if (method === 'POST' && tail === 'snapshot') {
          const body = await readBody(req);
          if (!SNAPSHOT_PRESETS.has(body.preset)) throw new Error('未知的快照类型');
          if (body.format !== undefined && body.format !== null && body.format !== '' && body.format !== 'folder' && body.format !== 'zip') {
            throw new Error('未知的快照导出格式');
          }
          const format = body.format === 'zip' ? 'zip' : 'folder';
          const result = await createSnapshot(dataDir, env, {
            preset: body.preset,
            includeCredentials: Boolean(body.includeCredentials),
            title: body.title,
            destination: body.destination,
            format,
          });
          if (result.format === 'zip') {
            // A .zip export is a file, not an env root: no environment is added.
            sendJson(res, 200, { ok: true, format: 'zip', file: result.file, manifest: result.manifest, stats: result.stats });
            return;
          }
          sendJson(res, 200, { ok: true, environment: publicEnv(result.env, manager), manifest: result.manifest });
          return;
        }
        if (method === 'POST' && tail === 'start') {
          if (env.kind !== 'live') throw new Error('只有隔离环境可以启动');
          const body = await readBody(req);
          if (body.stopOthers !== false) {
            for (const otherId of manager.runningIds()) {
              if (otherId !== env.id) manager.stop(otherId);
            }
          }
          const status = await manager.start(env);
          sendJson(res, 200, { ok: true, live: status });
          return;
        }
        if (method === 'POST' && tail === 'stop') {
          const result = manager.stop(env.id);
          sendJson(res, 200, { ok: true, ...result });
          return;
        }
        if (method === 'POST' && tail === 'reveal') {
          revealFolder(env.root);
          sendJson(res, 200, { ok: true });
          return;
        }
      }

      sendJson(res, 404, { ok: false, error: '未知接口' });
    } catch (error) {
      try {
        sendJson(res, errorStatus(error), { ok: false, error: String(error?.message || error) });
      } catch {
        /* headers already sent */
      }
    }
  };

  ctx.effect(() => {
    const offRoute = ctx.webServer.register({
      kind: 'prefix',
      path: BASE,
      handler,
    });
    return () => {
      try {
        offRoute();
      } catch {
        /* ignore */
      }
      manager.stopAll();
    };
  }, 'dsh-gui-container: web routes');
}

// Exported for local host tests without booting DSH.
export const __test = {
  collectSessions,
  sessionDetail,
  listPlugins,
  listSkills,
  readSettings,
  readSkill,
  envSummary,
};
