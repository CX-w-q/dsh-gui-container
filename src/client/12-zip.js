// ── ZIP snapshot helpers (export destination + import request) ───────────────
//
// The SnapshotDialog and the manager "导入快照" card use these tiny helpers so
// the host contract stays in one place: export posts format:'zip' with an
// absolute .zip destination (no environment is created), import posts to
// /api/snapshots/import with a folder or .zip source.

function isZipPath(value) {
  return /\.zip$/i.test(String(value ?? '').trim());
}

function defaultZipSnapshotName() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `dsh-snapshot-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}.zip`;
}

function zipPathJoin(folder, name) {
  const base = String(folder ?? '').replace(/[\\/]+$/, '');
  const sep = base.includes('\\') || /^[A-Za-z]:/.test(base) ? '\\' : '/';
  return `${base}${sep}${name}`;
}

function zipNameFromPath(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return '';
  const match = /[\\/]([^\\/]+\.zip)$/i.exec(raw);
  if (match) return match[1];
  return /^[^\\/]+\.zip$/i.test(raw) ? raw : '';
}

/**
 * Fill `<folder>/<name>.zip` from a picked folder. Keeps the file name the user
 * already typed when it ends with `.zip`, otherwise uses a timestamped default.
 */
function zipDestinationFromFolder(folder, currentDestination) {
  const existing = zipNameFromPath(currentDestination);
  return zipPathJoin(folder, existing || defaultZipSnapshotName());
}

async function importSnapshotRequest(body) {
  return apiRequest('/api/snapshots/import', { method: 'POST', body });
}
