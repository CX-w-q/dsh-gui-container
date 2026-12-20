import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { apply } from '../index.js';

function makeHome(dir) {
  fs.mkdirSync(path.join(dir, 'sessions'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'sessions', 'session.jsonl'), 'demo', 'utf8');
  return dir;
}

function call(handler, method, url, body, token) {
  return new Promise((resolve, reject) => {
    const listeners = new Map();
    const chunks = body === undefined ? [] : [Buffer.from(JSON.stringify(body), 'utf8')];
    const req = {
      method,
      url,
      headers: {
        ...(method === 'GET' || method === 'DELETE' ? {} : { 'content-type': 'application/json' }),
        ...(token ? { 'x-dsh-container-token': token } : {}),
      },
      socket: { remoteAddress: '127.0.0.1' },
      on(event, cb) {
        if (!listeners.has(event)) listeners.set(event, []);
        listeners.get(event).push(cb);
        return req;
      },
      destroy() {},
    };
    const res = {
      statusCode: 0,
      headersSent: false,
      writeHead(status) {
        res.statusCode = status;
        res.headersSent = true;
      },
      end(text) {
        let parsed = null;
        try {
          parsed = text ? JSON.parse(text) : null;
        } catch {
          parsed = text;
        }
        resolve({ status: res.statusCode, body: parsed });
      },
    };
    Promise.resolve(handler(req, res)).catch(reject);
    setImmediate(() => {
      for (const chunk of chunks) for (const cb of listeners.get('data') || []) cb(chunk);
      for (const cb of listeners.get('end') || []) cb();
    });
  });
}

test('host routes: inbox move, independent state entries, delete and validation', async (t) => {
  const root = await fsp.mkdtemp(path.join(os.tmpdir(), 'dgc-routes-'));
  const home = path.join(root, 'home');
  const external = path.join(root, 'external');
  await fsp.mkdir(external, { recursive: true });
  const previousHome = process.env.DSH_HOME;
  process.env.DSH_HOME = home;

  let handler = null;
  const cleanups = [];
  apply({
    effect(fn) {
      const dispose = fn();
      if (typeof dispose === 'function') cleanups.push(dispose);
    },
    webServer: {
      register(route) {
        handler = route.handler;
        return () => {};
      },
    },
  });
  t.after(async () => {
    for (const dispose of cleanups) {
      try {
        dispose();
      } catch {
        /* ignore */
      }
    }
    if (previousHome === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previousHome;
    await fsp.rm(root, { recursive: true, force: true });
  });

  const base = '/_dsh/dsh-gui-container';
  assert.equal(typeof handler, 'function');

  // State and mutations require the per-process token.
  const denied = await call(handler, 'GET', `${base}/api/state`);
  assert.equal(denied.status, 401);

  const boot = await call(handler, 'POST', `${base}/api/bootstrap`, {});
  assert.equal(boot.status, 200);
  const token = boot.body.token;
  assert.ok(token);

  // Initially there is no aggregate "inbox" environment.
  const initial = await call(handler, 'GET', `${base}/api/state`, undefined, token);
  assert.equal(initial.status, 200);
  assert.equal(initial.body.environments.some((env) => env.id === 'inbox'), false);
  assert.equal(initial.body.environments.some((env) => env.kind === 'inbox'), false);
  assert.ok(initial.body.inboxPath.endsWith(path.join('dsh-gui-container', 'inbox')));

  // Move a .dsh folder in: the API reports the new independent environment.
  const source = makeHome(path.join(external, 'Laptop.dsh'));
  const moved = await call(handler, 'POST', `${base}/api/inbox/move`, { source }, token);
  assert.equal(moved.status, 200);
  assert.equal(moved.body.ok, true);
  assert.equal(moved.body.moved, true);
  assert.equal(moved.body.renamed, false);
  assert.equal(moved.body.environment.kind, 'inbox');
  assert.equal(moved.body.environment.title, 'Laptop.dsh');
  assert.equal(fs.existsSync(source), false, 'source folder was moved, not copied');
  const destination = moved.body.environment.root;
  assert.equal(fs.existsSync(path.join(destination, 'sessions', 'session.jsonl')), true);

  // /api/state now lists the moved folder as its own inbox entry.
  const afterMove = await call(handler, 'GET', `${base}/api/state`, undefined, token);
  const inboxEnvs = afterMove.body.environments.filter((env) => env.kind === 'inbox');
  assert.equal(inboxEnvs.length, 1);
  assert.equal(inboxEnvs[0].root, destination);
  assert.equal(afterMove.body.environments.some((env) => env.id === 'inbox'), false);

  // Its summary/read-only routes work with the new root.
  const summary = await call(handler, 'GET', `${base}/api/envs/${inboxEnvs[0].id}/summary`, undefined, token);
  assert.equal(summary.status, 200);
  assert.equal(typeof summary.body.summary.sessions, 'number');
  assert.deepEqual(summary.body.summary.homes, [destination]);

  // Invalid drop: a folder without DSH data is rejected with 400.
  const plain = path.join(external, 'plain');
  await fsp.mkdir(plain, { recursive: true });
  const bad = await call(handler, 'POST', `${base}/api/inbox/move`, { source: plain }, token);
  assert.equal(bad.status, 400);
  assert.match(bad.body.error, /没有找到 DSH 数据/);

  // Same-name second move is auto-renamed.
  const second = makeHome(path.join(root, 'other', 'Laptop.dsh'));
  const movedAgain = await call(handler, 'POST', `${base}/api/inbox/move`, { source: second }, token);
  assert.equal(movedAgain.status, 200);
  assert.equal(movedAgain.body.renamed, true);
  assert.equal(movedAgain.body.environment.title, 'Laptop-2.dsh');

  // Deleting an inbox entry also deletes the managed folder on disk.
  const deleted = await call(handler, 'DELETE', `${base}/api/envs/${inboxEnvs[0].id}`, undefined, token);
  assert.equal(deleted.status, 200);
  assert.equal(deleted.body.deleted, true);
  assert.equal(fs.existsSync(destination), false);
  const afterDelete = await call(handler, 'GET', `${base}/api/state`, undefined, token);
  assert.equal(afterDelete.body.environments.filter((env) => env.kind === 'inbox').length, 1);
});
