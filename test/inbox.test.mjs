import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  addEnv,
  initStore,
  loadEnvs,
  moveIntoInbox,
  removeEnv,
  storePaths,
} from '../lib/store.js';

function makeHome(dir, marker = 'demo') {
  fs.mkdirSync(path.join(dir, 'sessions'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'sessions', 'session.jsonl'), marker, 'utf8');
  fs.writeFileSync(path.join(dir, '.credentials.yaml'), 'token: secret\n', 'utf8');
  return dir;
}

async function fresh(t) {
  const root = await fsp.mkdtemp(path.join(os.tmpdir(), 'dgc-inbox-'));
  t.after(() => fsp.rm(root, { recursive: true, force: true }));
  return { root, dataDir: path.join(root, 'plugin-data'), inbox: path.join(root, 'plugin-data', 'inbox') };
}

test('legacy aggregate inbox entry is migrated away', async (t) => {
  const { root, dataDir, inbox } = await fresh(t);
  await fsp.mkdir(dataDir, { recursive: true });
  fs.writeFileSync(
    path.join(dataDir, 'environments.json'),
    JSON.stringify({
      version: 1,
      environments: [
        { id: 'inbox', title: '收件箱', kind: 'inbox', root: inbox, profile: '', createdAt: 1, updatedAt: 1 },
        { id: 'ref-1', title: '外部', kind: 'reference', root: path.join(root, 'outside'), profile: '', createdAt: 1, updatedAt: 1 },
      ],
    }),
    'utf8',
  );
  const { environments } = loadEnvs(dataDir);
  assert.equal(environments.some((env) => env.id === 'inbox'), false);
  assert.equal(environments.some((env) => env.kind === 'inbox' && env.root === inbox), false);
  assert.equal(environments.some((env) => env.id === 'ref-1'), true);
  const stored = JSON.parse(fs.readFileSync(path.join(dataDir, 'environments.json'), 'utf8'));
  assert.equal(stored.environments.some((env) => env.id === 'inbox'), false);
});

test('each .dsh folder in inbox becomes an independent environment', async (t) => {
  const { root, dataDir, inbox } = await fresh(t);
  initStore(dataDir);
  makeHome(path.join(inbox, 'A.dsh'));
  makeHome(path.join(inbox, 'B.dsh'));
  fs.mkdirSync(path.join(inbox, 'not-dsh'), { recursive: true });
  fs.writeFileSync(path.join(inbox, 'not-dsh', 'readme.txt'), 'nothing', 'utf8');

  let { environments } = loadEnvs(dataDir);
  const inboxEnvs = environments.filter((env) => env.kind === 'inbox');
  assert.deepEqual(inboxEnvs.map((env) => path.basename(env.root)).sort(), ['A.dsh', 'B.dsh']);
  assert.equal(environments.some((env) => env.root === inbox), false);
  for (const env of inboxEnvs) {
    assert.ok(env.id && env.title && env.profile);
    assert.equal(env.title, path.basename(env.root));
  }

  // A folder copied in externally (Explorer) shows up on the next read.
  makeHome(path.join(inbox, 'C.dsh'));
  ({ environments } = loadEnvs(dataDir));
  assert.equal(environments.filter((env) => env.kind === 'inbox').length, 3);

  // A folder deleted externally is pruned from the registry.
  await fsp.rm(path.join(inbox, 'A.dsh'), { recursive: true, force: true });
  ({ environments } = loadEnvs(dataDir));
  assert.deepEqual(environments.filter((env) => env.kind === 'inbox').map((env) => path.basename(env.root)).sort(), ['B.dsh', 'C.dsh']);

  // Titles/ids survive later syncs.
  const target = environments.find((env) => env.root.endsWith('B.dsh'));
  target.title = '我的笔记本';
  fs.writeFileSync(path.join(dataDir, 'environments.json'), JSON.stringify({ version: 1, environments }), 'utf8');
  ({ environments } = loadEnvs(dataDir));
  const again = environments.find((env) => env.id === target.id);
  assert.equal(again.title, '我的笔记本');
});

test('moveIntoInbox physically moves the folder and preserves its contents', async (t) => {
  const { root, dataDir, inbox } = await fresh(t);
  const source = makeHome(path.join(root, 'external', 'OldLaptop.dsh'));
  const result = await moveIntoInbox(dataDir, { source });

  assert.equal(result.moved, true);
  assert.equal(result.already, false);
  assert.equal(result.renamed, false);
  assert.equal(fs.existsSync(source), false, 'source folder must no longer exist');
  const destination = path.join(inbox, 'OldLaptop.dsh');
  assert.equal(result.destination, destination);
  assert.equal(fs.existsSync(path.join(destination, 'sessions', 'session.jsonl')), true);
  assert.equal(fs.existsSync(path.join(destination, '.credentials.yaml')), true, 'a move keeps the folder as-is');
  assert.equal(result.env.kind, 'inbox');
  assert.equal(result.env.root, destination);
  assert.equal(result.env.title, 'OldLaptop.dsh');

  const { environments } = loadEnvs(dataDir);
  assert.equal(environments.filter((env) => env.root === destination).length, 1);
  assert.equal(environments.some((env) => env.root === source), false);
});

test('same-named folders are auto-renamed inside the inbox', async (t) => {
  const { root, dataDir, inbox } = await fresh(t);
  const first = makeHome(path.join(root, 'one', 'Same.dsh'), 'first');
  const second = makeHome(path.join(root, 'two', 'Same.dsh'), 'second');
  const a = await moveIntoInbox(dataDir, { source: first });
  const b = await moveIntoInbox(dataDir, { source: second });
  assert.equal(a.renamed, false);
  assert.equal(a.destination, path.join(inbox, 'Same.dsh'));
  assert.equal(b.renamed, true);
  assert.equal(b.destination, path.join(inbox, 'Same-2.dsh'));
  assert.equal(b.env.title, 'Same-2.dsh');
  assert.equal(fs.readFileSync(path.join(a.destination, 'sessions', 'session.jsonl'), 'utf8'), 'first');
  assert.equal(fs.readFileSync(path.join(b.destination, 'sessions', 'session.jsonl'), 'utf8'), 'second');
});

test('moving a folder that was a reference environment relocates the entry', async (t) => {
  const { root, dataDir, inbox } = await fresh(t);
  const source = makeHome(path.join(root, 'external', 'Ref.dsh'));
  const added = addEnv(dataDir, { root: source, title: '自定义标题', kind: 'reference' });
  const result = await moveIntoInbox(dataDir, { source });
  assert.equal(result.env.id, added.id, 'the existing entry is reused, not duplicated');
  assert.equal(result.relocated, true);
  assert.equal(result.env.root, path.join(inbox, 'Ref.dsh'));
  assert.equal(result.env.kind, 'inbox');
  assert.equal(result.env.title, '自定义标题');
  const { environments } = loadEnvs(dataDir);
  assert.equal(environments.filter((env) => path.basename(env.root) === 'Ref.dsh').length, 1);
  assert.equal(environments.some((env) => env.root === source), false);
});

test('moveIntoInbox rejects files, non-DSH folders, symlinks and the plugin data dir', async (t) => {
  const { root, dataDir } = await fresh(t);
  initStore(dataDir);

  const plain = path.join(root, 'plain');
  fs.mkdirSync(plain, { recursive: true });
  await assert.rejects(() => moveIntoInbox(dataDir, { source: plain }), /没有找到 DSH 数据/);

  const file = path.join(root, 'file.txt');
  fs.writeFileSync(file, 'x', 'utf8');
  await assert.rejects(() => moveIntoInbox(dataDir, { source: file }), /只能移入文件夹/);

  await assert.rejects(() => moveIntoInbox(dataDir, { source: root }), /插件数据目录/);
  await assert.rejects(() => moveIntoInbox(dataDir, { source: '' }), /请选择/);
  await assert.rejects(() => moveIntoInbox(dataDir, { source: 'relative/path' }), /绝对路径/);
  await assert.rejects(() => moveIntoInbox(dataDir, { source: path.join(root, 'missing') }), /不存在/);

  // The inbox folder itself and its children are already managed.
  const child = makeHome(path.join(storePaths(dataDir).inbox, 'Already.dsh'));
  const { environments } = loadEnvs(dataDir);
  let moved = 0;
  for (const env of environments) {
    if (env.kind === 'inbox') {
      moved += 1;
      assert.equal(env.root, child);
    }
  }
  assert.equal(moved, 1);
  const again = await moveIntoInbox(dataDir, { source: child });
  assert.equal(again.already, true);
  assert.equal(again.moved, false);
});

test('removeEnv deletes inbox-managed folders but never other environment folders', async (t) => {
  const { root, dataDir, inbox } = await fresh(t);
  const source = makeHome(path.join(root, 'external', 'Managed.dsh'));
  const moved = await moveIntoInbox(dataDir, { source });
  assert.equal(fs.existsSync(moved.destination), true);

  const removedInbox = await removeEnv(dataDir, moved.env.id);
  assert.equal(removedInbox.deleted, true);
  assert.equal(fs.existsSync(moved.destination), false, 'inbox folder is deleted');
  assert.equal(loadEnvs(dataDir).environments.some((env) => env.id === moved.env.id), false);

  const kept = makeHome(path.join(root, 'external', 'Kept.dsh'));
  const ref = addEnv(dataDir, { root: kept, kind: 'reference' });
  const removedRef = await removeEnv(dataDir, ref.id);
  assert.equal(removedRef.deleted, false);
  assert.equal(fs.existsSync(kept), true, 'reference folders stay on disk');
  assert.equal(fs.existsSync(inbox), true);

  await assert.rejects(() => removeEnv(dataDir, 'missing-id'), /找不到该环境/);
});

test('addEnv refuses to register the inbox folder itself', async (t) => {
  const { dataDir, inbox } = await fresh(t);
  makeHome(path.join(inbox, 'One.dsh'));
  assert.throws(() => addEnv(dataDir, { root: inbox, kind: 'reference' }), /收件箱由插件统一管理/);
});
