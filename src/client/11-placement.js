// ── entry placement: 仅侧边栏 / 仅设置页 / 全都要 ─────────────────────────────
//
// The persisted mode lives on the host (`preferences.json`) and is exposed via
// GET /api/state (`preferences.placement`) and POST /api/preferences. Client
// rendering reads `store.placement`; registration changes are pushed through
// the sync hook that 40-apply.js binds while the plugin is applied.

const PLACEMENT_MODES = ['sidebar', 'settings', 'both'];
const DEFAULT_PLACEMENT = 'both';

// 01-core.js owns the store object; extend it here without touching that file.
store.placement = DEFAULT_PLACEMENT;

let placementLoaded = false;
let placementLoadPromise = null;
let placementEpoch = 0;
let placementSyncHandler = null;

function normalizePlacement(value) {
  return value === 'sidebar' || value === 'settings' || value === 'both' ? value : DEFAULT_PLACEMENT;
}

function runPlacementSync() {
  if (!placementSyncHandler) return;
  try {
    placementSyncHandler();
  } catch (error) {
    console.error('[dsh-gui-container] placement sync failed:', error);
  }
}

/** 40-apply.js binds the function that adds/removes slot registrations for the current mode. */
function bindPlacementSync(handler) {
  placementSyncHandler = typeof handler === 'function' ? handler : null;
  runPlacementSync();
  return () => {
    if (placementSyncHandler === handler) placementSyncHandler = null;
  };
}

function selectConversationPanel() {
  try {
    const layout = appCtx?.get?.('layout');
    if (layout && typeof layout.selectPanel === 'function') layout.selectPanel('conversation');
  } catch {
    /* ignore */
  }
}

/** Load the persisted placement once at startup (and retry if the first read failed). */
async function loadPlacement() {
  if (placementLoaded) return;
  if (placementLoadPromise) return placementLoadPromise;
  const epoch = placementEpoch;
  placementLoadPromise = (async () => {
    try {
      const data = await apiRequest('/api/state');
      if (epoch !== placementEpoch) return;
      const next = normalizePlacement(data?.preferences?.placement);
      placementLoaded = true;
      if (store.placement !== next) setStore({ placement: next });
      runPlacementSync();
    } catch {
      /* keep the default ('both'); a later ManagerPage mount retries */
    } finally {
      placementLoadPromise = null;
    }
  })();
  return placementLoadPromise;
}

/** Persist the placement on the host, update the store and sync slot registrations. */
async function savePlacementPreference(mode) {
  if (!PLACEMENT_MODES.includes(mode)) throw new Error(t('placement.invalid'));
  const epoch = ++placementEpoch;
  const data = await apiRequest('/api/preferences', { method: 'POST', body: { placement: mode } });
  const confirmed = normalizePlacement(data?.preferences?.placement ?? mode);
  if (epoch !== placementEpoch) return confirmed;
  placementLoaded = true;
  if (store.placement !== confirmed) setStore({ placement: confirmed });
  runPlacementSync();
  return confirmed;
}

/** Manager-page card: three radio choices, persisted immediately. */
function PlacementCard({ embedded = false } = {}) {
  const state = useStore();
  const [saving, setSaving] = useState(false);
  const placement = normalizePlacement(state.placement);

  async function choose(next) {
    if (saving || next === placement) return;
    const before = placement;
    setSaving(true);
    try {
      await savePlacementPreference(next);
      if (next === 'settings') {
        if (embedded) {
          notify(t('placement.toast.settingsInline'));
        } else {
          // The main-panel manager is about to be replaced: send the user back
          // to the conversation and tell them where the entry went.
          selectConversationPanel();
          notify(t('placement.toast.settings'));
        }
      } else if (next === 'sidebar') {
        notify(t('placement.toast.sidebar'));
      } else if (before !== 'both') {
        notify(t('placement.toast.both'));
      }
    } catch (error) {
      notify(error?.message || t('placement.saveFailed'));
    } finally {
      setSaving(false);
    }
  }

  return h(
    'section',
    { className: 'dgc-card dgc-placement-card', 'data-placement-card': 'true' },
    h(
      'div',
      { className: 'dgc-placement-head' },
      h(
        'div',
        { className: 'dgc-placement-heading' },
        h('h3', null, h(Icon, { name: 'settings', size: 15 }), h('span', null, t('placement.title'))),
        h('p', { className: 'dgc-muted' }, t('placement.desc')),
      ),
      saving ? h('span', { className: 'dgc-placement-saving', role: 'status' }, t('placement.saving')) : null,
    ),
    h(
      'div',
      { className: 'dgc-placement-options', role: 'radiogroup', 'aria-label': t('placement.title') },
      PLACEMENT_MODES.map((mode) =>
        h(
          'button',
          {
            key: mode,
            type: 'button',
            role: 'radio',
            'aria-checked': placement === mode ? 'true' : 'false',
            'data-placement-mode': mode,
            className: `dgc-placement-option ${placement === mode ? 'is-selected' : ''}`.trim(),
            disabled: saving,
            onClick: () => choose(mode),
          },
          h('span', { className: 'dgc-placement-radio', 'aria-hidden': true }),
          h(
            'span',
            { className: 'dgc-placement-option-text' },
            h('span', { className: 'dgc-placement-option-title' }, t(`placement.mode.${mode}`)),
            h('span', { className: 'dgc-placement-option-desc' }, t(`placement.mode.${mode}Desc`)),
          ),
        ),
      ),
    ),
  );
}

/**
 * Settings-section contribution. It renders the manager page with the compact
 * embedded layout; the settings shell supplies `{ close }` and scrolls the
 * section inside the modal.
 */
function SettingsSection({ close } = {}) {
  return h(
    'div',
    { className: 'dgc-settings-section', 'data-dgc-settings-section': 'true' },
    h(ManagerPage, { embedded: true, close }),
  );
}

/**
 * Always-mounted shell overlay contribution that (a) keeps the plugin CSS
 * available even after the manager page unmounts (e.g. after switching to
 * settings-only navigates away) and (b) body-portals the toast above the
 * DSH settings modal / viewer / dialogs. The shell's overlay layer sits at
 * z-index 20, below the body-portaled settings modal (z-index 1000), so the
 * overlay-hosted ToastHost alone would be hidden behind the modal.
 */
function PlacementToastPortal() {
  return h(
    React.Fragment,
    null,
    h(StyleTag),
    renderPortal(h(ToastHost)),
  );
}

// Belt-and-suspenders gates for the sidebar registrations: 40-apply.js also
// unregisters these entries entirely while the placement is settings-only, and
// these wrappers make any transitional/other render path show nothing.
function PlacementSidebarSwitch(props) {
  const state = useStore();
  if (state.placement === 'settings') return null;
  return h(SidebarSwitchEntry, props);
}

function PlacementSidebarIcon(props) {
  const state = useStore();
  if (state.placement === 'settings') return null;
  return h(SidebarPanelIcon, props);
}
