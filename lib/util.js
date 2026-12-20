import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';

export function exists(p) {
  try {
    return fs.existsSync(p);
  } catch {
    return false;
  }
}

export function isDir(p) {
  try {
    return fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
}

export function isFile(p) {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

export function readJson(file, fallback = null) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

export async function readJsonAsync(file, fallback = null) {
  try {
    return JSON.parse(await fsp.readFile(file, 'utf8'));
  } catch {
    return fallback;
  }
}

export function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function writeJsonAtomic(file, value) {
  ensureDir(path.dirname(file));
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  fs.renameSync(tmp, file);
}

export function listDirs(dir) {
  try {
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}

export function cleanText(value, max = 400) {
  return String(value ?? '')
    .replace(/\u0000/g, '')
    .slice(0, max);
}

export function toPosix(p) {
  return String(p ?? '').replace(/\\/g, '/');
}

/** Does this directory look like a folder that holds DSH data? */
export function looksLikeDshHome(dir) {
  try {
    if (!isDir(dir)) return false;
    return (
      isDir(path.join(dir, 'sessions')) ||
      isDir(path.join(dir, 'profiles')) ||
      isDir(path.join(dir, 'storages')) ||
      isDir(path.join(dir, 'skills'))
    );
  } catch {
    return false;
  }
}

/**
 * Resolve one registered root into the DSH home folders it contains.
 * A root may be a .dsh home itself, the parent of a .dsh folder, or the inbox
 * with several dropped folders inside. Nested homes of an already matched home
 * are never returned twice.
 */
export function findDataHomes(root) {
  const out = [];
  const seen = new Set();
  const add = (dir) => {
    const resolved = path.resolve(dir);
    if (seen.has(resolved)) return;
    // Skip descendants of an already claimed home.
    for (const other of out) {
      const rel = path.relative(other, resolved);
      if (rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel))) return;
    }
    seen.add(resolved);
    out.push(resolved);
  };

  if (!isDir(root)) return out;
  if (looksLikeDshHome(root)) {
    add(root);
    return out;
  }

  // Direct children first (e.g. inbox/<device>.dsh), then grandchildren.
  for (const name of listDirs(root)) {
    const child = path.join(root, name);
    if (looksLikeDshHome(child)) add(child);
  }
  for (const name of listDirs(root)) {
    if (name === 'node_modules' || name === '.git') continue;
    const child = path.join(root, name);
    for (const name2 of listDirs(child)) {
      if (name2 === 'node_modules' || name2 === '.git') continue;
      const grand = path.join(child, name2);
      if (looksLikeDshHome(grand)) add(grand);
    }
  }
  return out;
}

/** Pick a profile directory inside a DSH home. */
export function pickProfile(home, preferred) {
  const profilesDir = path.join(home, 'profiles');
  const names = listDirs(profilesDir);
  if (names.length === 0) return preferred || 'web';
  if (preferred && names.includes(preferred)) return preferred;
  for (const candidate of ['desktop', 'web']) {
    if (names.includes(candidate)) return candidate;
  }
  return names[0];
}

export function profileDir(home, preferred) {
  return path.join(home, 'profiles', pickProfile(home, preferred));
}

export function safeBasename(p) {
  return path.basename(String(p ?? '').replace(/[\\/]+$/, '')) || 'environment';
}

export function isPathInside(parent, child) {
  const rel = path.relative(path.resolve(parent), path.resolve(child));
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

export function randomId(prefix = 'env') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
