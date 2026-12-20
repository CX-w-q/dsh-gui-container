const React = require('react');
const h = React.createElement;
const { useState, useEffect, useRef, useMemo, useCallback, useSyncExternalStore } = React;
let ReactDOM = null;
try {
  ReactDOM = require('react-dom');
} catch {
  ReactDOM = null;
}

/** Full-window dialogs live at body level so a host/plugin overlay cannot sit on top of them. */
function renderPortal(node) {
  if (ReactDOM && typeof ReactDOM.createPortal === 'function' && typeof document !== 'undefined' && document.body) {
    return ReactDOM.createPortal(node, document.body);
  }
  return node;
}

const PANEL_ID = 'dsh-gui-container';
const API_BASE = '/_dsh/dsh-gui-container';
let appCtx = null;

// ── HTTP API ────────────────────────────────────────────────────────────────

let bootPromise = null;

function bootConfig() {
  try {
    return window.__DSH_GUI_CONTAINER__ || null;
  } catch {
    return null;
  }
}

/**
 * The per-process route token is handed out by a loopback-only bootstrap
 * endpoint instead of being baked into index.html: DSH Desktop serves its UI
 * from the dsh-app:// origin and does not replay raw index transforms. A 401
 * later rotates the token through the same endpoint.
 */
async function ensureBoot(force = false) {
  if (!force) {
    const existing = bootConfig();
    if (existing && existing.token) return existing;
  }
  if (!bootPromise) {
    bootPromise = (async () => {
      let res;
      try {
        res = await fetch(API_BASE + '/api/bootstrap', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-dsh-container-bootstrap': '1' },
          body: '{}',
          cache: 'no-store',
        });
      } catch {
        throw new Error(t('error.noToken'));
      }
      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!res.ok || !data || !data.token) {
        const error = new Error(data?.error || t('error.noToken'));
        error.status = res.status;
        throw error;
      }
      const cfg = { token: data.token, base: data.base || API_BASE };
      try {
        window.__DSH_GUI_CONTAINER__ = cfg;
      } catch {
        /* ignore */
      }
      return cfg;
    })().finally(() => {
      bootPromise = null;
    });
  }
  return bootPromise;
}

function requestInit(cfg, options) {
  const init = {
    method: options.method || 'GET',
    headers: { 'x-dsh-container-token': cfg.token, accept: 'application/json' },
    cache: 'no-store',
  };
  if (options.body !== undefined) {
    init.headers['content-type'] = 'application/json';
    init.body = JSON.stringify(options.body);
  }
  if (options.signal) init.signal = options.signal;
  return init;
}

async function apiRequest(pathname, options = {}) {
  let cfg = await ensureBoot();
  let res;
  try {
    res = await fetch(API_BASE + pathname, requestInit(cfg, options));
    if (res.status === 401) {
      cfg = await ensureBoot(true);
      res = await fetch(API_BASE + pathname, requestInit(cfg, options));
    }
  } catch (error) {
    if (error && error.status) throw error;
    throw new Error(t('common.retry'));
  }
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok || data?.ok === false) {
    const error = new Error(data?.error || `HTTP ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return data;
}

async function fetchAttachment(envId, attachmentId) {
  let cfg = await ensureBoot();
  const path = `${API_BASE}/api/envs/${encodeURIComponent(envId)}/attachment/${encodeURIComponent(attachmentId)}`;
  let res = await fetch(path, { headers: { 'x-dsh-container-token': cfg.token }, cache: 'no-store' });
  if (res.status === 401) {
    cfg = await ensureBoot(true);
    res = await fetch(path, { headers: { 'x-dsh-container-token': cfg.token }, cache: 'no-store' });
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.blob();
}

// ── module-level store (sidebar entry + overlays + manager page share it) ──

const store = {
  envs: [],
  stateLoading: false,
  stateLoaded: false,
  stateError: '',
  inboxPath: '',
  snapshotsDir: '',
  dshHome: '',
  menuOpen: false,
  notice: '',
  liveUrl: null,
  liveBusy: '',
  // Desktop in-window embed session: { envId, title, url, port, token } or null.
  // Only the fixed URL returned by this plugin's own start API is ever stored.
  liveEmbed: null,
  viewerOpen: false,
  viewerEnvId: '',
  viewerView: 'overview',
  viewerSessionId: '',
  viewerAuto: false,
};

const storeListeners = new Set();
function setStore(patch) {
  Object.assign(store, patch);
  for (const listener of [...storeListeners]) {
    try {
      listener();
    } catch {
      /* ignore */
    }
  }
}
function useStore() {
  const [, force] = useState(0);
  useEffect(() => {
    const listener = () => force((value) => value + 1);
    storeListeners.add(listener);
    return () => storeListeners.delete(listener);
  }, []);
  return store;
}

let noticeTimer = null;
function notify(message) {
  if (!message) return;
  setStore({ notice: message });
  if (noticeTimer) clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    if (store.notice === message) setStore({ notice: '' });
  }, 4500);
}

async function refreshEnvs() {
  if (store.stateLoading) return;
  setStore({ stateLoading: true, stateError: '' });
  try {
    const data = await apiRequest('/api/state');
    setStore({
      envs: data.environments || [],
      inboxPath: data.inboxPath || '',
      snapshotsDir: data.snapshotsDir || '',
      dshHome: data.dshHome || '',
      stateLoading: false,
      stateLoaded: true,
      stateError: '',
    });
  } catch (error) {
    setStore({ stateLoading: false, stateLoaded: true, stateError: error.message });
  }
}

function openViewer(envId, view = 'overview', sessionId = '', auto = false) {
  setStore({
    viewerOpen: true,
    viewerEnvId: envId,
    viewerView: view,
    viewerSessionId: sessionId,
    viewerAuto: Boolean(auto && !sessionId),
    menuOpen: false,
  });
}

function closeViewer() {
  setStore({ viewerOpen: false });
}

/** Desktop preload bridge for in-window guests; null on Web/unsupported builds. */
function desktopBrowserBridge() {
  try {
    const bridge = window.dshDesktop && window.dshDesktop.browser;
    if (bridge && typeof bridge.acquire === 'function' && typeof bridge.release === 'function') return bridge;
  } catch {
    /* not Desktop */
  }
  return null;
}

function closeLiveEmbed(envId) {
  const current = store.liveEmbed;
  if (!current) return;
  if (envId && current.envId !== envId) return;
  setStore({ liveEmbed: null });
}

let liveEmbedSeq = 0;

async function openLiveEnv(env) {
  if (!env || env.kind !== 'live') return;
  if (store.liveBusy === env.id) return;
  setStore({ liveBusy: env.id, notice: '', menuOpen: false });
  try {
    const data = await apiRequest(`/api/envs/${encodeURIComponent(env.id)}/start`, {
      method: 'POST',
      body: { stopOthers: true },
    });
    const live = data.live || {};
    const url = live.url;
    if (!url) throw new Error(t('manager.liveStarted'));
    const patch = { liveUrl: { envId: env.id, title: env.title, url } };
    if (desktopBrowserBridge()) {
      // Desktop: mount the guest inside the app window with a return bar.
      liveEmbedSeq += 1;
      patch.liveEmbed = {
        envId: env.id,
        title: env.title,
        url,
        port: live.port || '',
        token: liveEmbedSeq,
      };
    } else {
      // Web / unsupported: keep the new-window/tab fallback.
      try {
        window.open(url, '_blank', 'noopener,noreferrer');
      } catch {
        /* the floating link stays available */
      }
      notify(t('manager.liveStarted'));
    }
    setStore(patch);
    await refreshEnvs();
  } catch (error) {
    notify(error.message);
  } finally {
    setStore({ liveBusy: '' });
  }
}

async function stopLiveEnv(env) {
  if (!env || !env.id) return;
  setStore({ liveBusy: env.id });
  try {
    await apiRequest(`/api/envs/${encodeURIComponent(env.id)}/stop`, { method: 'POST', body: {} });
    const patch = {};
    if (store.liveUrl && store.liveUrl.envId === env.id) patch.liveUrl = null;
    // Stopping an environment from anywhere closes its embed (the overlay
    // cleanup removes the webview and releases the lease).
    if (store.liveEmbed && store.liveEmbed.envId === env.id) patch.liveEmbed = null;
    if (Object.keys(patch).length) setStore(patch);
    notify(t('toast.liveStopped'));
    await refreshEnvs();
  } catch (error) {
    notify(error.message);
  } finally {
    setStore({ liveBusy: '' });
  }
}

async function pickFolder() {
  try {
    const workspace = appCtx?.get?.('uiWorkspace');
    if (workspace && typeof workspace.pickDirectory === 'function') {
      const chosen = await workspace.pickDirectory();
      return chosen || '';
    }
  } catch {
    /* picker unavailable */
  }
  return '';
}

/**
 * Absolute paths of folders dropped from the OS file manager. DSH Desktop
 * exposes `window.__DSH_HOST_PATHS__.pathFor(file)` (Electron webUtils) on the
 * main frame; older/preload-less environments may still set `file.path`.
 * Browsers without either return [] so callers can fall back to pickFolder().
 */
function draggedFolderPaths(dataTransfer) {
  const out = [];
  if (!dataTransfer) return out;
  let files = [];
  try {
    files = dataTransfer.files ? Array.from(dataTransfer.files) : [];
  } catch {
    files = [];
  }
  let bridge = null;
  try {
    bridge = window.__DSH_HOST_PATHS__ || null;
  } catch {
    bridge = null;
  }
  for (const file of files) {
    let path = '';
    try {
      if (bridge && typeof bridge.pathFor === 'function') path = bridge.pathFor(file) || '';
    } catch {
      path = '';
    }
    if (!path) {
      try {
        path = file?.path || '';
      } catch {
        path = '';
      }
    }
    if (path && !out.includes(path)) out.push(path);
  }
  return out;
}

// ── tiny formatting helpers ────────────────────────────────────────────────

function formatDate(ms) {
  if (!ms) return '—';
  try {
    return new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ms));
  } catch {
    return new Date(ms).toLocaleString();
  }
}

function formatNumber(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return new Intl.NumberFormat().format(n);
}

function formatRelative(ms) {
  if (!ms) return '';
  const delta = Date.now() - Number(ms);
  if (delta < 60000) return t('time.justNow');
  if (delta < 3600000) return t('time.minutesAgo', { n: Math.max(1, Math.round(delta / 60000)) });
  if (delta < 86400000) return t('time.hoursAgo', { n: Math.round(delta / 3600000) });
  return t('time.daysAgo', { n: Math.max(1, Math.round(delta / 86400000)) });
}

function kindLabel(kind) {
  if (kind === 'live') return t('kind.live');
  if (kind === 'inbox') return t('kind.inbox');
  if (kind === 'snapshot') return t('kind.snapshot');
  return t('kind.reference');
}

function kindClass(kind) {
  if (kind === 'live') return 'live';
  if (kind === 'inbox') return 'inbox';
  if (kind === 'snapshot') return 'snapshot';
  return 'reference';
}

function basename(p) {
  const s = String(p || '').replace(/[\\/]+$/, '');
  const parts = s.split(/[\\/]/);
  return parts[parts.length - 1] || s;
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

// ── icons (original, stroke-based) ─────────────────────────────────────────

const ICON_PATHS = {
  container: [
    ['rect', { x: 4, y: 5, width: 16, height: 4.2, rx: 1.4 }],
    ['rect', { x: 4, y: 10.4, width: 16, height: 4.2, rx: 1.4 }],
    ['rect', { x: 4, y: 15.8, width: 16, height: 4.2, rx: 1.4 }],
    ['circle', { cx: 7.2, cy: 7.1, r: 0.65, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 7.2, cy: 12.5, r: 0.65, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 7.2, cy: 17.9, r: 0.65, fill: 'currentColor', stroke: 'none' }],
  ],
  switch: [
    ['path', { d: 'M4 8h13l-3-3' }],
    ['path', { d: 'M20 16H7l3 3' }],
  ],
  chevronDown: [['path', { d: 'm6 9 6 6 6-6' }]],
  chevronRight: [['path', { d: 'm9 6 6 6-6 6' }]],
  arrowLeft: [['path', { d: 'M19 12H5' }], ['path', { d: 'm11 6-6 6 6 6' }]],
  exit: [
    ['path', { d: 'M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H10' }],
    ['path', { d: 'M14 8l4 4-4 4' }],
    ['path', { d: 'M18 12H9' }],
  ],
  search: [['circle', { cx: 10.5, cy: 10.5, r: 5.5 }], ['path', { d: 'm15 15 4.5 4.5' }]],
  folder: [['path', { d: 'M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z' }]],
  plus: [['path', { d: 'M12 5v14' }], ['path', { d: 'M5 12h14' }]],
  refresh: [['path', { d: 'M20 11a8 8 0 0 0-14.6-3.8L4 9' }], ['path', { d: 'M4 4v5h5' }], ['path', { d: 'M4 13a8 8 0 0 0 14.6 3.8L20 15' }], ['path', { d: 'M20 20v-5h-5' }]],
  edit: [['path', { d: 'M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17z' }], ['path', { d: 'm13.5 6.5 3 3' }]],
  trash: [['path', { d: 'M4 7h16' }], ['path', { d: 'M9 7V4.5h6V7' }], ['path', { d: 'm6 7 .8 12h10.4L18 7' }], ['path', { d: 'M10 11v5M14 11v5' }]],
  camera: [['path', { d: 'M4 8.5A1.5 1.5 0 0 1 5.5 7h2L9 5h6l1.5 2h2A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5z' }], ['circle', { cx: 12, cy: 13, r: 3.2 }]],
  play: [['path', { d: 'M8 5.5v13l10.5-6.5z' }]],
  stop: [['rect', { x: 6, y: 6, width: 12, height: 12, rx: 1.5 }]],
  external: [['path', { d: 'M14 5h5v5' }], ['path', { d: 'M19 5 10 14' }], ['path', { d: 'M18 13v4.5A1.5 1.5 0 0 1 16.5 19h-11A1.5 1.5 0 0 1 4 17.5v-11A1.5 1.5 0 0 1 5.5 5H10' }]],
  lock: [['rect', { x: 5, y: 10, width: 14, height: 9.5, rx: 2 }], ['path', { d: 'M8 10V7.5a4 4 0 0 1 8 0V10' }]],
  chat: [['path', { d: 'M4 5.5h16v11H10l-4.5 3v-3H4z' }]],
  plugins: [['path', { d: 'M9 4.5h6v4h4v6h-4v4H9v-4H5v-6h4z' }]],
  skill: [['path', { d: 'M12 3.5 14.8 9l6 .9-4.3 4.2 1 6-5.5-2.9-5.5 2.9 1-6L3.2 9.9 9.2 9z' }]],
  settings: [['circle', { cx: 12, cy: 12, r: 3.2 }], ['path', { d: 'M12 3.5v2.2M12 18.3v2.2M4.9 7.7l1.9 1.1M17.2 15.2l1.9 1.1M4.9 16.3l1.9-1.1M17.2 8.8l1.9-1.1M3.5 12h2.2M18.3 12h2.2' }]],
  info: [['circle', { cx: 12, cy: 12, r: 8.5 }], ['path', { d: 'M12 11v5.5' }], ['circle', { cx: 12, cy: 7.7, r: 0.9, fill: 'currentColor', stroke: 'none' }]],
  close: [['path', { d: 'M6 6l12 12M18 6 6 18' }]],
  copy: [['rect', { x: 8, y: 8, width: 11, height: 11, rx: 2 }], ['path', { d: 'M16 8V6.5A1.5 1.5 0 0 0 14.5 5h-9A1.5 1.5 0 0 0 4 6.5v9A1.5 1.5 0 0 0 5.5 17H8' }]],
  warning: [['path', { d: 'M12 4 3.8 18.5h16.4z' }], ['path', { d: 'M12 9.5v4.5' }], ['circle', { cx: 12, cy: 16.4, r: 0.8, fill: 'currentColor', stroke: 'none' }]],
  image: [['rect', { x: 4, y: 5, width: 16, height: 14, rx: 2 }], ['circle', { cx: 9, cy: 10, r: 1.4 }], ['path', { d: 'm4.5 17 4.8-4.2 3 2.6 2.4-2 4.8 4' }]],
  tool: [['path', { d: 'M14.5 6.5a4 4 0 0 0-5 5L4.5 16.5 7 19l5-5a4 4 0 0 0 5-5l-2.5 2.5-2-2z' }]],
  brain: [['path', { d: 'M9.5 4.5A3 3 0 0 0 6.5 7.5a2.8 2.8 0 0 0-1.8 4.8 3 3 0 0 0 1.8 6.2A2.6 2.6 0 0 0 12 17V6.5a2 2 0 0 0-2.5-2z' }], ['path', { d: 'M14.5 4.5a3 3 0 0 1 3 3 2.8 2.8 0 0 1 1.8 4.8 3 3 0 0 1-1.8 6.2A2.6 2.6 0 0 1 12 17' }]],
  user: [['circle', { cx: 12, cy: 8.2, r: 3.4 }], ['path', { d: 'M5.5 20a6.5 6.5 0 0 1 13 0' }]],
  bot: [['rect', { x: 4.5, y: 7.5, width: 15, height: 11, rx: 3 }], ['circle', { cx: 9.2, cy: 12.8, r: 1 }], ['circle', { cx: 14.8, cy: 12.8, r: 1 }], ['path', { d: 'M12 4v3.5M8.5 16h7' }]],
  check: [['path', { d: 'm5 12.5 4.2 4.2L19 6.5' }]],
  more: [['circle', { cx: 5.5, cy: 12, r: 1, fill: 'currentColor', stroke: 'none' }], ['circle', { cx: 12, cy: 12, r: 1, fill: 'currentColor', stroke: 'none' }], ['circle', { cx: 18.5, cy: 12, r: 1, fill: 'currentColor', stroke: 'none' }]],
  down: [['path', { d: 'M12 4v15' }], ['path', { d: 'm6.5 13.5 5.5 5.5 5.5-5.5' }]],
  workspace: [['path', { d: 'M4 6.5A1.5 1.5 0 0 1 5.5 5h5l2 2h6A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5z' }]],
  imageOff: [['rect', { x: 4, y: 5, width: 16, height: 14, rx: 2 }], ['path', { d: 'm5 18 14-14' }]],
  clock: [['circle', { cx: 12, cy: 12, r: 8.5 }], ['path', { d: 'M12 7.5V12l3 2' }]],
  earth: [['circle', { cx: 12, cy: 12, r: 8.5 }], ['path', { d: 'M3.5 12h17M12 3.5c2.5 2.5 2.5 14.5 0 17M12 3.5c-2.5 2.5-2.5 14.5 0 17' }]],
  terminal: [['rect', { x: 3.5, y: 5, width: 17, height: 14, rx: 2 }], ['path', { d: 'm7.5 10 2.5 2.5-2.5 2.5M13 15h4' }]],
  book: [['path', { d: 'M5 5.5A1.5 1.5 0 0 1 6.5 4H19v15H6.5A1.5 1.5 0 0 0 5 20.5z' }], ['path', { d: 'M5 17.5A1.5 1.5 0 0 1 6.5 16H19' }]],
};

function Icon({ name, size = 16, strokeWidth = 1.7, className = '' }) {
  const shapes = ICON_PATHS[name] || ICON_PATHS.container;
  return h(
    'svg',
    {
      className: `dgc-icon ${className}`.trim(),
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': true,
      focusable: false,
    },
    shapes.map(([tag, attrs], index) => h(tag, { key: index, ...attrs })),
  );
}

function StyleTag() {
  return h('style', { key: 'dgc-style' }, CSS);
}

function IconButton({ icon, label, onClick, className = '', disabled = false, title = '' }) {
  return h(
    'button',
    {
      type: 'button',
      className: `dgc-iconbtn ${className}`.trim(),
      'aria-label': label,
      title: title || label,
      onClick,
      disabled,
    },
    h(Icon, { name: icon, size: 16 }),
  );
}

function Button({ variant = 'secondary', size = 'md', icon, children, className = '', ...rest }) {
  return h(
    'button',
    {
      type: 'button',
      className: `dgc-btn dgc-btn-${variant} ${size === 'sm' ? 'dgc-btn-sm' : ''} ${className}`.trim(),
      ...rest,
    },
    icon ? h(Icon, { name: icon, size: size === 'sm' ? 14 : 16 }) : null,
    children ? h('span', null, children) : null,
  );
}

function Badge({ tone = 'neutral', children, dot = false }) {
  return h(
    'span',
    { className: `dgc-badge dgc-badge-${tone}` },
    dot ? h('span', { className: 'dgc-badge-dot', 'aria-hidden': true }) : null,
    children,
  );
}

function StaticSwitch({ checked, label, onStatic }) {
  return h(
    'button',
    {
      type: 'button',
      role: 'switch',
      'aria-checked': checked ? 'true' : 'false',
      'aria-label': label,
      className: `dgc-switch ${checked ? 'is-on' : ''}`,
      onClick: (event) => {
        event.stopPropagation();
        onStatic();
      },
      title: label,
    },
    h('span', { className: 'dgc-switch-thumb' }),
  );
}

function Modal({ title, description, children, onClose, footer, wide = false }) {
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement;
    const panel = panelRef.current;
    if (panel) {
      const first = panel.querySelector('button, input, select, textarea, [tabindex="0"]');
      if (first) first.focus({ preventScroll: true });
    }
    const onKey = (event) => {
      if (event.key === 'Escape' && !event.isComposing) {
        event.stopPropagation();
        onCloseRef.current?.();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      if (previous && previous.isConnected && typeof previous.focus === 'function') {
        previous.focus({ preventScroll: true });
      }
    };
  }, []);
  return renderPortal(
    h(
      'div',
      {
        className: 'dgc-modal-backdrop',
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) onClose();
        },
      },
      h(
        'section',
        {
          ref: panelRef,
          className: `dgc-modal ${wide ? 'dgc-modal-wide' : ''}`,
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': title,
          tabIndex: -1,
        },
        h(
          'header',
          { className: 'dgc-modal-head' },
          h('div', null, h('h2', null, title), description ? h('p', { className: 'dgc-muted' }, description) : null),
          h(IconButton, { icon: 'close', label: t('common.close'), onClick: onClose }),
        ),
        h('div', { className: 'dgc-modal-body' }, children),
        footer ? h('footer', { className: 'dgc-modal-foot' }, footer) : null,
      ),
    ),
  );
}

function ToastHost() {
  const state = useStore();
  if (!state.notice) return null;
  // Portaled to <body> so it can sit above the body-level live embed overlay.
  return renderPortal(
    h(
      'div',
      { className: 'dgc-toast', role: 'status', 'aria-live': 'polite' },
      h(Icon, { name: 'info', size: 15 }),
      h('span', null, state.notice),
    ),
  );
}

/**
 * One image served through the authenticated host route. The browser's <img>
 * cannot send our custom token header, so the component fetches a blob first.
 */
function ReadOnlyImage({ envId, image, compact = false }) {
  const [url, setUrl] = useState('');
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    let objectUrl = '';
    setFailed(false);
    setUrl('');
    fetchAttachment(envId, image.attachmentId)
      .then((blob) => {
        if (!alive) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [envId, image.attachmentId]);

  if (failed) {
    return h(
      'div',
      { className: `dgc-image-fallback ${compact ? 'dgc-image-compact' : ''}` },
      h(Icon, { name: 'imageOff', size: 18 }),
      h('span', null, image.name || t('viewer.images')),
    );
  }
  if (!url) {
    return h(
      'div',
      { className: `dgc-image-loading ${compact ? 'dgc-image-compact' : ''}` },
      h(Icon, { name: 'image', size: 18 }),
      h('span', null, image.name || t('common.loading')),
    );
  }
  return h(
    'button',
    {
      type: 'button',
      className: `dgc-image-btn ${compact ? 'dgc-image-compact' : ''}`,
      title: image.name || t('viewer.images'),
      onClick: () => {
        try {
          window.open(url, '_blank', 'noopener,noreferrer');
        } catch {
          /* ignore */
        }
      },
    },
    h('img', {
      src: url,
      alt: image.name || t('viewer.images'),
      loading: 'lazy',
      draggable: false,
    }),
  );
}

// ── a deliberately small, safe Markdown renderer (no HTML, no remote images) ─
// Typography matches real DSH markdown (14/24 body, 32px heading margins,
// 16px paragraph/list margins, 18px list indent, tables, fenced code, inline
// code chips, links). Only http(s) links become anchors; local file targets
// render as non-navigating file chips so a snapshot can never trigger a load.

const INLINE_RE = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*)|(\[[^\]\n]+\]\((?:<[^>\n]+>|[^)\s]+)\))|(https?:\/\/[^\s<>()]+)/g;

function renderInline(text, keyPrefix) {
  const source = String(text ?? '');
  const out = [];
  let last = 0;
  let match;
  let index = 0;
  const re = new RegExp(INLINE_RE.source, 'g');
  while ((match = re.exec(source))) {
    if (match.index > last) out.push(source.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('`')) {
      out.push(h('code', { key: `${keyPrefix}-c-${index}`, className: 'dgc-md-code' }, token.slice(1, -1)));
    } else if (token.startsWith('**')) {
      out.push(h('strong', { key: `${keyPrefix}-b-${index}` }, renderInline(token.slice(2, -2), `${keyPrefix}-bi-${index}`)));
    } else if (token.startsWith('[')) {
      const link = /^\[([^\]]+)\]\((<[^>]+>|[^)]+)\)$/.exec(token);
      if (link) {
        let target = link[2].trim();
        if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1).trim();
        if (/^https?:\/\//i.test(target)) {
          out.push(
            h(
              'a',
              {
                key: `${keyPrefix}-l-${index}`,
                href: target,
                target: '_blank',
                rel: 'noopener noreferrer',
                title: target,
              },
              renderInline(link[1], `${keyPrefix}-li-${index}`),
            ),
          );
        } else {
          out.push(
            h(
              'span',
              { key: `${keyPrefix}-f-${index}`, className: 'dgc-md-filelink', title: target },
              link[1],
            ),
          );
        }
      } else {
        out.push(token);
      }
    } else {
      out.push(
        h(
          'a',
          { key: `${keyPrefix}-u-${index}`, href: token, target: '_blank', rel: 'noopener noreferrer', title: token },
          token,
        ),
      );
    }
    last = match.index + token.length;
    index += 1;
  }
  if (last < source.length) out.push(source.slice(last));
  return out;
}

function Markdown({ text, className = '' }) {
  const nodes = useMemo(() => {
    let source = String(text ?? '').replace(/\r\n/g, '\n');
    // SKILL.md files carry a YAML frontmatter block; the surrounding view
    // already shows name/description, so don't paint the raw YAML as prose.
    const front = /^---\n([\s\S]*?)\n---\n?/.exec(source);
    if (front && /^[A-Za-z0-9_-]+\s*:/m.test(front[1])) source = source.slice(front[0].length);
    const lines = source.split('\n');
    const out = [];
    let i = 0;
    let key = 0;
    const nextKey = () => `md-${key++}`;
    const listRe = /^(\s*)([-*+]|\d+\.)\s+(.*)$/;
    const isTableRow = (line) => /^\s*\|.*\|\s*$/.test(line);
    const isTableSep = (line) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(line);
    const splitRow = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());

    function parseList(start, indent) {
      const first = listRe.exec(lines[start]);
      const ordered = /\d/.test(first[2]);
      const items = [];
      let cursor = start;
      while (cursor < lines.length) {
        const m = listRe.exec(lines[cursor]);
        if (!m) {
          if (items.length && lines[cursor].trim() && /^\s+/.test(lines[cursor]) && !/^\s*```/.test(lines[cursor]) && !isTableRow(lines[cursor])) {
            items[items.length - 1].text += `\n${lines[cursor].trim()}`;
            cursor += 1;
            continue;
          }
          break;
        }
        const ind = m[1].replace(/\t/g, '  ').length;
        if (ind < indent) break;
        if (ind > indent) {
          if (!items.length) break;
          const nested = parseList(cursor, ind);
          if (nested.node) items[items.length - 1].children.push({ node: nested.node, key: nextKey() });
          cursor = nested.next;
          continue;
        }
        if (/\d/.test(m[2]) !== ordered) break;
        items.push({ text: m[3], children: [] });
        cursor += 1;
      }
      const Tag = ordered ? 'ol' : 'ul';
      const node = h(
        Tag,
        { key: nextKey(), className: 'dgc-md-list' },
        items.map((item, itemIndex) =>
          h(
            'li',
            { key: itemIndex },
            renderInline(item.text, `${nextKey()}-li`),
            item.children.map((child) => h(React.Fragment, { key: child.key }, child.node)),
          ),
        ),
      );
      return { node, next: cursor };
    }

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        i += 1;
        continue;
      }
      const fence = /^\s*```(\S*)\s*$/.exec(line);
      if (fence) {
        const code = [];
        i += 1;
        while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
          code.push(lines[i]);
          i += 1;
        }
        if (i < lines.length) i += 1;
        out.push(
          h(
            'pre',
            { key: nextKey(), className: 'dgc-md-pre' },
            h('code', { className: fence[1] ? `language-${fence[1]}` : undefined }, code.join('\n')),
          ),
        );
        continue;
      }
      const heading = /^(#{1,6})\s+(.*)$/.exec(line);
      if (heading) {
        const level = heading[1].length;
        out.push(
          h(
            `h${level}`,
            { key: nextKey(), className: `dgc-md-h dgc-md-h${level}` },
            renderInline(heading[2], nextKey()),
          ),
        );
        i += 1;
        continue;
      }
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line) && !isTableRow(line)) {
        out.push(h('hr', { key: nextKey(), className: 'dgc-md-hr' }));
        i += 1;
        continue;
      }
      if (/^\s*>\s?/.test(line)) {
        const quote = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          quote.push(lines[i].replace(/^\s*>\s?/, ''));
          i += 1;
        }
        out.push(
          h(
            'blockquote',
            { key: nextKey(), className: 'dgc-md-quote' },
            renderInline(quote.join('\n'), nextKey()),
          ),
        );
        continue;
      }
      if (listRe.test(line)) {
        const indent = /^(\s*)/.exec(line)[1].replace(/\t/g, '  ').length;
        const parsed = parseList(i, indent);
        if (parsed.node) out.push(parsed.node);
        i = Math.max(parsed.next, i + 1);
        continue;
      }
      if (isTableRow(line) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        const headers = splitRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && isTableRow(lines[i])) {
          rows.push(splitRow(lines[i]));
          i += 1;
        }
        out.push(
          h(
            'div',
            { key: nextKey(), className: 'dgc-md-tablewrap' },
            h(
              'table',
              { className: 'dgc-md-table' },
              h(
                'thead',
                null,
                h(
                  'tr',
                  null,
                  headers.map((cell, cellIndex) => h('th', { key: cellIndex }, renderInline(cell, `${nextKey()}-th`))),
                ),
              ),
              rows.length
                ? h(
                    'tbody',
                    null,
                    rows.map((row, rowIndex) =>
                      h(
                        'tr',
                        { key: rowIndex },
                        headers.map((_, cellIndex) => h('td', { key: cellIndex }, renderInline(row[cellIndex] || '', `${nextKey()}-td`))),
                      ),
                    ),
                  )
                : null,
            ),
          ),
        );
        continue;
      }
      const para = [line];
      i += 1;
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^\s*```/.test(lines[i]) &&
        !/^(#{1,6})\s+/.test(lines[i]) &&
        !/^\s*>\s?/.test(lines[i]) &&
        !listRe.test(lines[i]) &&
        !(isTableRow(lines[i]) && i + 1 < lines.length && isTableSep(lines[i + 1])) &&
        !/^\s*([-*_])(\s*\1){2,}\s*$/.test(lines[i])
      ) {
        para.push(lines[i]);
        i += 1;
      }
      out.push(h('p', { key: nextKey(), className: 'dgc-md-p' }, renderInline(para.join('\n'), nextKey())));
    }
    return out;
  }, [text]);
  return h('div', { className: `dgc-md ${className}`.trim() }, nodes.length ? nodes : h('p', { className: 'dgc-md-p' }, text || ''));
}

function summarizeArgs(raw) {
  const text = String(raw ?? '');
  if (!text.trim()) return '';
  try {
    const value = JSON.parse(text);
    if (value && typeof value === 'object') {
      if (typeof value.description === 'string' && value.description.trim()) return value.description.trim();
      if (typeof value.command === 'string') return value.command.replace(/\s+/g, ' ').trim();
      if (typeof value.file_path === 'string') return value.file_path;
      if (typeof value.path === 'string') return value.path;
      const first = Object.entries(value).find(([, v]) => typeof v === 'string' || typeof v === 'number');
      if (first) return `${first[0]}: ${first[1]}`;
    }
    return JSON.stringify(value).replace(/\s+/g, ' ');
  } catch {
    return text.replace(/\s+/g, ' ');
  }
}

function prettyArgs(raw) {
  try {
    return JSON.stringify(JSON.parse(raw), null, 2);
  } catch {
    return String(raw ?? '');
  }
}

function truncateOneLine(text, max = 140) {
  const line = String(text ?? '').replace(/\s+/g, ' ').trim();
  return line.length > max ? `${line.slice(0, max)}…` : line;
}
