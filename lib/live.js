import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { ensureDir, isDir, isFile, pickProfile, readJson, writeJsonAtomic } from './util.js';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function processAlive(pid) {
  if (!pid) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function portOpen(port) {
  return new Promise((resolve) => {
    const socket = net.connect({ host: '127.0.0.1', port });
    const done = (value) => {
      socket.removeAllListeners();
      socket.destroy();
      resolve(value);
    };
    socket.once('connect', () => done(true));
    socket.once('error', () => done(false));
    socket.setTimeout(800, () => done(false));
  });
}

function findFreePort(prefer) {
  return new Promise((resolve) => {
    const start = 19000;
    const end = 19999;
    const span = end - start + 1;
    const base = Math.floor(Math.random() * span);
    const order = [];
    if (Number.isInteger(prefer) && prefer >= start && prefer <= end) order.push(prefer);
    for (let i = 0; i < span; i += 1) {
      const p = start + ((base + i) % span);
      if (!order.includes(p)) order.push(p);
    }
    const tryAt = (index) => {
      if (index >= order.length) return resolve(null);
      const port = order[index];
      const srv = net.createServer();
      srv.once('error', () => tryAt(index + 1));
      srv.listen(port, '127.0.0.1', () => srv.close(() => resolve(port)));
    };
    tryAt(0);
  });
}

function tailFile(file, max = 1600) {
  try {
    const text = fs.readFileSync(file, 'utf8').trim();
    return text.slice(-max);
  } catch {
    return '';
  }
}

/**
 * The DSH Desktop executable is an Electron binary with the DSH CLI inside its
 * resources. The same pattern is used by the community instance launcher. A
 * plain `dsh web` host (process.execPath = node) is not supported for spawning
 * an isolated Desktop profile from here.
 */
function cliPathFor(exe) {
  return path.join(
    path.dirname(exe),
    'resources',
    'app.asar',
    'dsh',
    'node_modules',
    '@deepseek-ai',
    'dsh-desktop-host',
    'lib',
    'cli.js',
  );
}

function dshExecutable() {
  const exe = process.execPath;
  if (!isFile(exe)) throw new Error('找不到 DSH 可执行文件：' + exe);
  return exe;
}

export class LiveManager {
  constructor({ dataDir, paths, pickEnv }) {
    this.dataDir = dataDir;
    this.paths = paths;
    this.pickEnv = pickEnv;
    this.running = new Map();
    this.starting = new Map();
  }

  _runDir(id) {
    return path.join(this.paths.runs, id);
  }

  _logFile(id) {
    return path.join(this.paths.runs, `${id}.log`);
  }

  _recordFile(id) {
    return path.join(this.paths.runs, `${id}.json`);
  }

  status(id) {
    const entry = this.running.get(id);
    if (!entry) return { running: false };
    if (!processAlive(entry.pid)) {
      this.running.delete(id);
      try {
        fs.rmSync(this._recordFile(id), { force: true });
      } catch {
        /* ignore */
      }
      return { running: false };
    }
    return {
      running: true,
      pid: entry.pid,
      port: entry.port,
      profile: entry.profile,
      startedAt: entry.startedAt,
      url: entry.url,
    };
  }

  runningIds() {
    return [...this.running.keys()].filter((id) => this.status(id).running);
  }

  async _verifyUrl(url) {
    try {
      const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(3500) });
      return res.status >= 200 && res.status < 500;
    } catch {
      return false;
    }
  }

  async _waitForUrl(entry, child) {
    const deadline = Date.now() + 120000;
    let url = '';
    while (Date.now() < deadline) {
      await sleep(450);
      if (child.spawnError) break;
      if (child.exitCode !== null) break;
      try {
        const text = fs.readFileSync(entry.logFile, 'utf8');
        const match = text.match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[A-Za-z0-9_-]+/);
        if (match) {
          url = match[0];
          break;
        }
      } catch {
        /* not written yet */
      }
    }
    if (!url) {
      throw new Error(
        `实例没有在 120 秒内输出访问地址。${child.spawnError ? `启动错误：${child.spawnError.message}。` : ''}${child.exitCode !== null ? `子进程退出码：${child.exitCode}。` : ''}${tailFile(entry.logFile) ? `\n日志：${tailFile(entry.logFile)}` : ''}`,
      );
    }
    const verifyDeadline = Date.now() + 20000;
    while (Date.now() < verifyDeadline) {
      if (await this._verifyUrl(url)) return url;
      if (child.exitCode !== null) break;
      await sleep(500);
    }
    throw new Error(`实例输出了地址但页面无法访问。日志：${tailFile(entry.logFile)}`);
  }

  async start(env) {
    if (!env || env.kind !== 'live') throw new Error('只有隔离环境可以启动');
    const existing = this.status(env.id);
    if (existing.running) return existing;
    if (this.starting.has(env.id)) return this.starting.get(env.id);
    const promise = this._startNow(env).finally(() => this.starting.delete(env.id));
    this.starting.set(env.id, promise);
    return promise;
  }

  async _startNow(env) {

    const root = path.resolve(env.root);
    if (!isDir(root)) throw new Error('环境目录不存在：' + root);
    const exe = dshExecutable();
    const cli = cliPathFor(exe);
    const profile = env.profile || (isDir(path.join(root, 'profiles')) ? pickProfile(root, 'web') : 'web');
    const port = await findFreePort(env.port);
    if (!port) throw new Error('19000-19999 没有空闲端口');
    if (await portOpen(port)) throw new Error(`端口 ${port} 已被占用`);

    const runDir = this._runDir(env.id);
    ensureDir(runDir);
    const logFile = this._logFile(env.id);
    const out = fs.openSync(logFile, 'w');
    const envVars = {
      ...process.env,
      ELECTRON_RUN_AS_NODE: '1',
      DSH_HOME: root,
      DSH_SOMA_DIR: path.join(runDir, 'soma'),
    };
    delete envVars.DSH_PROFILE;
    delete envVars.DSH_PROFILE_DIR;
    delete envVars.DSH_HOME_DESKTOP;
    let child;
    try {
      child = spawn(
        exe,
        ['--expose-internals', cli, '--profile', profile, '--port', String(port), '--no-open'],
        {
          env: envVars,
          cwd: process.cwd(),
          stdio: ['ignore', out, out],
          windowsHide: true,
        },
      );
    } finally {
      try {
        fs.closeSync(out);
      } catch {
        /* ignore */
      }
    }
    if (!child || !child.pid) throw new Error('启动隔离实例失败（没有拿到进程号）');
    child.spawnError = null;
    child.on('error', (error) => {
      child.spawnError = error;
    });
    child.unref();

    const entry = {
      id: env.id,
      child,
      pid: child.pid,
      port,
      profile,
      logFile,
      startedAt: new Date().toISOString(),
      url: '',
    };
    this.running.set(env.id, entry);

    try {
      const url = await this._waitForUrl(entry, child);
      entry.url = url;
      writeJsonAtomic(this._recordFile(env.id), {
        envId: env.id,
        pid: entry.pid,
        port,
        profile,
        startedAt: entry.startedAt,
        root,
      });
      return this.status(env.id);
    } catch (error) {
      this._kill(entry.pid);
      this.running.delete(env.id);
      try {
        fs.rmSync(this._recordFile(env.id), { force: true });
      } catch {
        /* ignore */
      }
      throw error;
    }
  }

  _kill(pid) {
    if (!pid) return;
    try {
      if (process.platform === 'win32') {
        execFileSync('taskkill', ['/pid', String(pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore', timeout: 8000 });
      } else {
        process.kill(pid, 'SIGTERM');
      }
    } catch {
      try {
        process.kill(pid);
      } catch {
        /* already gone */
      }
    }
  }

  stop(id) {
    const entry = this.running.get(id);
    if (!entry) return { stopped: false };
    this._kill(entry.pid);
    this.running.delete(id);
    try {
      fs.rmSync(this._recordFile(id), { force: true });
    } catch {
      /* ignore */
    }
    return { stopped: true, pid: entry.pid };
  }

  stopAll() {
    const ids = [...this.running.keys()];
    for (const id of ids) this.stop(id);
    return ids;
  }

  /** Best-effort cleanup of runs left by a previous host process. */
  sweepOrphans() {
    const dir = this.paths.runs;
    let names = [];
    try {
      names = fs.readdirSync(dir).filter((name) => name.endsWith('.json'));
    } catch {
      return;
    }
    for (const name of names) {
      const file = path.join(dir, name);
      const rec = readJson(file, null);
      if (!rec || !rec.pid) {
        try {
          fs.rmSync(file, { force: true });
        } catch {
          /* ignore */
        }
        continue;
      }
      if (processAlive(rec.pid)) continue;
      try {
        fs.rmSync(file, { force: true });
      } catch {
        /* ignore */
      }
    }
  }
}

export { cliPathFor, findFreePort, processAlive };
