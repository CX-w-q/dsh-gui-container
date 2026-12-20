import path from 'node:path';
import { readJson, writeJsonAtomic } from './util.js';

/**
 * Plugin preferences live in their own `preferences.json` next to
 * `environments.json`, so writing a preference can never clobber the
 * environment registry (or vice versa).
 */

export const PREFERENCE_MODES = Object.freeze(['both', 'sidebar', 'settings']);
export const DEFAULT_PLACEMENT = 'both';
const PREFERENCES_FILE = 'preferences.json';
const PREFERENCES_VERSION = 1;

/** Coerce any stored/requested value to a known placement mode, falling back to the default. */
export function normalizePlacement(value) {
  return typeof value === 'string' && PREFERENCE_MODES.includes(value) ? value : DEFAULT_PLACEMENT;
}

export function preferencesPath(dataDir) {
  return path.join(dataDir, PREFERENCES_FILE);
}

/** Read preferences from `<dataDir>/preferences.json`; missing/corrupt files fall back to defaults. */
export function readPreferences(dataDir) {
  const raw = readJson(preferencesPath(dataDir), null);
  const placement = raw && typeof raw === 'object' && !Array.isArray(raw) ? normalizePlacement(raw.placement) : DEFAULT_PLACEMENT;
  return { placement };
}

/**
 * Validate and persist a preferences patch. Unknown keys are ignored; an
 * invalid `placement` throws so the HTTP route answers 400 instead of
 * silently writing a fallback.
 */
export function writePreferences(dataDir, patch) {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) {
    throw new Error('偏好设置格式不正确');
  }
  if (!Object.prototype.hasOwnProperty.call(patch, 'placement')) {
    throw new Error('缺少 placement 字段');
  }
  if (typeof patch.placement !== 'string' || !PREFERENCE_MODES.includes(patch.placement)) {
    throw new Error('入口位置取值不合法');
  }
  const current = readPreferences(dataDir);
  const next = { ...current, placement: patch.placement };
  writeJsonAtomic(preferencesPath(dataDir), { version: PREFERENCES_VERSION, placement: next.placement });
  return next;
}
