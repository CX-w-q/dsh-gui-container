import fs from 'node:fs';
import path from 'node:path';
import {
  findDataHomes,
  isDir,
  isFile,
  listDirs,
  pickProfile,
  readJson,
  safeBasename,
} from './util.js';

function readPackage(dir) {
  return readJson(path.join(dir, 'package.json'), null);
}

function safeVersion(spec) {
  if (typeof spec !== 'string') return '';
  return spec.trim().slice(0, 120);
}

function sortPlugins(list) {
  return list.sort((a, b) => Number(b.enabled) - Number(a.enabled) || a.name.localeCompare(b.name));
}

/**
 * Installed plugins: union of profile dependencies and enabled bundle names.
 * When node_modules is present, the package manifest supplies the real version
 * and description; a snapshot without node_modules still shows the declared
 * dependency and enabled state.
 */
export function listPlugins(root, preferredProfile) {
  const byName = new Map();
  const homes = findDataHomes(root);
  for (const home of homes) {
    const profile = pickProfile(home, preferredProfile);
    const dir = path.join(home, 'profiles', profile);
    const pkg = readPackage(dir);
    if (!pkg) continue;
    const deps = pkg?.dependencies && typeof pkg.dependencies === 'object' ? pkg.dependencies : {};
    const bundles = Array.isArray(pkg?.dsh?.profile?.bundles) ? pkg.dsh.profile.bundles : [];
    const bundleSet = new Set(bundles.filter((x) => typeof x === 'string'));
    const names = new Set([...Object.keys(deps), ...bundleSet]);

    for (const name of names) {
      if (!/^(@[a-z0-9._-]+\/)?[a-z0-9._-]+$/i.test(name)) continue;
      const installed = readPackage(path.join(dir, 'node_modules', name));
      const depSpec = safeVersion(deps[name]);
      const version = installed?.version ? String(installed.version) : depSpec;
      const description = typeof installed?.description === 'string' ? installed.description : '';
      const entry = {
        name,
        version,
        description,
        enabled: bundleSet.has(name),
        official: name.startsWith('@deepseek-ai/'),
        dependency: depSpec,
        profile,
        home,
      };
      const previous = byName.get(name);
      if (!previous) {
        byName.set(name, entry);
      } else {
        // The same package can appear in more than one home of an inbox. Keep one
        // row; prefer a real version/description and an enabled occurrence.
        byName.set(name, {
          ...previous,
          version: previous.version || entry.version,
          description: previous.description || entry.description,
          enabled: previous.enabled || entry.enabled,
          home: previous.home || entry.home,
          profile: previous.profile || entry.profile,
        });
      }
    }
  }
  return sortPlugins([...byName.values()]);
}

function scalar(value) {
  let v = String(value ?? '').trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    v = v.slice(1, -1);
  }
  return v;
}

function parseSkillFrontmatter(text, fallbackName) {
  const out = { name: fallbackName, description: '', body: text };
  if (!text.startsWith('---')) return out;
  const end = text.indexOf('\n---', 3);
  if (end < 0) return out;
  const block = text.slice(3, end);
  const body = text.slice(end + 4).replace(/^\r?\n/, '');
  let currentKey = '';
  for (const rawLine of block.split(/\r?\n/)) {
    const keyMatch = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(rawLine);
    if (keyMatch) {
      currentKey = keyMatch[1];
      let value = scalar(keyMatch[2]);
      if (value === '>' || value === '|' || value === '>-' || value === '|-') value = '';
      if (currentKey === 'name' && value) out.name = value;
      if (currentKey === 'description') out.description = value;
    } else if (currentKey === 'description' && /^\s+\S/.test(rawLine)) {
      out.description = `${out.description} ${rawLine.trim()}`.trim();
    }
  }
  out.body = body;
  return out;
}

function disabledSkills(home) {
  const state = readJson(path.join(home, 'skills-manager', 'state.json'), null);
  const disabled = new Set();
  if (!state || typeof state !== 'object') return disabled;
  for (const source of Object.keys(state.disabledSkills || {})) {
    for (const name of state.disabledSkills[source] || []) disabled.add(String(name));
  }
  return disabled;
}

/** Skills under <home>/skills/<name>/SKILL.md, with enabled state when the skills manager recorded it. */
export function listSkills(root, preferredProfile) {
  const byName = new Map();
  for (const home of findDataHomes(root)) {
    const disabled = disabledSkills(home);
    const skillsDir = path.join(home, 'skills');
    for (const name of listDirs(skillsDir)) {
      const file = path.join(skillsDir, name, 'SKILL.md');
      if (!isFile(file)) continue;
      let text = '';
      try {
        text = fs.readFileSync(file, 'utf8');
      } catch {
        continue;
      }
      const parsed = parseSkillFrontmatter(text, name);
      const entry = {
        name: parsed.name || name,
        dir: name,
        description: parsed.description.slice(0, 500),
        enabled: !disabled.has(name) && !disabled.has(parsed.name || name),
        home,
        file,
        profile: pickProfile(home, preferredProfile),
      };
      const previous = byName.get(entry.name);
      if (!previous) byName.set(entry.name, entry);
      else if (!previous.enabled && entry.enabled) byName.set(entry.name, { ...previous, enabled: true });
    }
  }
  return [...byName.values()].sort(
    (a, b) => Number(b.enabled) - Number(a.enabled) || a.name.localeCompare(b.name),
  );
}

export function readSkill(root, preferredProfile, name) {
  const skills = listSkills(root, preferredProfile);
  const hit = skills.find((skill) => skill.name === name || skill.dir === name);
  if (!hit) throw new Error('找不到该技能');
  let raw = '';
  try {
    raw = fs.readFileSync(hit.file, 'utf8');
  } catch {
    throw new Error('SKILL.md 不可读');
  }
  const parsed = parseSkillFrontmatter(raw, hit.dir);
  const content = parsed.body || raw;
  const truncated = content.length > 60000;
  return {
    ...hit,
    content: truncated ? `${content.slice(0, 60000)}\n\n…（已截断，原长 ${content.length} 字符）` : content,
    contentTruncated: truncated,
  };
}

function parsePatch(text) {
  const rows = new Map();
  let current = null;
  let inConfig = false;
  let configIndent = 0;
  for (const rawLine of String(text || '').split(/\r?\n/)) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue;
    const indent = rawLine.match(/^ */)[0].length;
    const trimmed = rawLine.trim();
    if (/^-\s+id:\s*/.test(trimmed)) {
      const id = scalar(trimmed.replace(/^-\s+id:\s*/, ''));
      current = { id, name: '', disabled: null, config: {} };
      rows.set(id, current);
      inConfig = false;
      continue;
    }
    if (!current) continue;
    if (/^-\s+/.test(trimmed)) {
      current = null;
      inConfig = false;
      continue;
    }
    if (indent <= 1) {
      // A new top-level mapping/list entry starts a new row.
      const idMatch = /^id:\s*(.+)$/.exec(trimmed);
      if (idMatch) {
        current = { id: scalar(idMatch[1]), name: '', disabled: null, config: {} };
        rows.set(current.id, current);
        inConfig = false;
      }
      continue;
    }
    if (/^name:\s*/.test(trimmed)) {
      current.name = scalar(trimmed.replace(/^name:\s*/, ''));
      inConfig = false;
    } else if (/^disabled:\s*/.test(trimmed)) {
      const v = scalar(trimmed.replace(/^disabled:\s*/, ''));
      current.disabled = v === 'true';
      inConfig = false;
    } else if (/^config:\s*$/.test(trimmed)) {
      inConfig = true;
      configIndent = indent;
    } else if (inConfig && indent > configIndent) {
      const kv = /^([A-Za-z0-9_.-]+):\s*(.*)$/.exec(trimmed);
      if (kv && kv[2] !== '' && !/^[|>][+-]?$/.test(kv[2])) {
        current.config[kv[1]] = scalar(kv[2]);
      }
    } else {
      inConfig = false;
    }
  }
  return rows;
}

function safeBoolean(value) {
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  return null;
}

export function readSettings(root, preferredProfile) {
  const homes = [];
  const merged = { theme: '', transcriptView: '', performanceUsage: '' };
  for (const home of findDataHomes(root)) {
    const profile = pickProfile(home, preferredProfile);
    const dir = path.join(home, 'profiles', profile);
    const pkg = readPackage(dir);
    let patch = null;
    try {
      patch = fs.readFileSync(path.join(dir, 'cordis.patch.yml'), 'utf8');
    } catch {
      patch = null;
    }
    const rows = parsePatch(patch || '');
    const themeRow = rows.get('ui-theme');
    const chatRow = rows.get('ui-chat');
    const theme = themeRow?.config?.preference || '';
    const transcriptView = chatRow?.config?.transcriptView || '';
    const performanceUsage = chatRow?.config?.performanceUsage || '';
    if (!merged.theme && theme) merged.theme = theme;
    if (!merged.transcriptView && transcriptView) merged.transcriptView = transcriptView;
    if (!merged.performanceUsage && performanceUsage) merged.performanceUsage = performanceUsage;
    homes.push({
      home,
      profile,
      profileDir: dir,
      hasPackage: Boolean(pkg),
      bundleCount: Array.isArray(pkg?.dsh?.profile?.bundles) ? pkg.dsh.profile.bundles.length : 0,
      dependencyCount: pkg?.dependencies && typeof pkg.dependencies === 'object' ? Object.keys(pkg.dependencies).length : 0,
      theme,
      transcriptView,
      performanceUsage,
      safeRows: [...rows.values()]
        .filter((row) => row.id && row.id !== 'ui-theme' && row.id !== 'ui-chat')
        .slice(0, 40)
        .map((row) => ({
          id: row.id,
          name: row.name,
          disabled: row.disabled,
          configKeys: Object.keys(row.config).slice(0, 12),
        })),
    });
  }
  return {
    homes,
    theme: merged.theme || 'unknown',
    transcriptView: merged.transcriptView || 'standard',
    performanceUsage: merged.performanceUsage || 'detailed',
    readOnly: true,
  };
}

export function envSummary(root, preferredProfile) {
  const homeNames = findDataHomes(root);
  const skills = listSkills(root, preferredProfile);
  const plugins = listPlugins(root, preferredProfile);
  return {
    homes: homeNames.length,
    profiles: homeNames.map((home) => ({ home, profile: pickProfile(home, preferredProfile) })),
    skills: skills.length,
    plugins: plugins.length,
    enabledPlugins: plugins.filter((p) => p.enabled).length,
    editHint: safeBasename(root),
  };
}
