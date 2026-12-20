function selectContainerPanel() {
  try {
    const layout = appCtx?.get?.('layout');
    if (layout && typeof layout.selectPanel === 'function') layout.selectPanel(PANEL_ID);
  } catch {
    /* ignore */
  }
}

function SidebarSwitchEntry({ wide }) {
  const state = useStore();
  return h(
    'div',
    { className: `dgc-switch-root ${wide ? 'is-wide' : 'is-rail'}` },
    h(StyleTag),
    h(
      'button',
      {
        type: 'button',
        className: `dgc-switch-entry ${state.menuOpen ? 'is-open' : ''}`,
        title: t('nav.userSwitch'),
        'aria-label': t('nav.userSwitch'),
        'aria-haspopup': 'dialog',
        'aria-expanded': state.menuOpen ? 'true' : 'false',
        onClick: () => {
          const next = !store.menuOpen;
          setStore({ menuOpen: next });
          if (next) refreshEnvs();
        },
      },
      h(Icon, { name: 'switch', size: 16 }),
      wide ? h('span', { className: 'dgc-switch-label' }, t('nav.userSwitch')) : null,
      wide ? h('span', { className: 'dgc-switch-count' }, state.envs.length ? String(state.envs.length) : '') : null,
    ),
  );
}

function SwitchEnvironmentRow({ env }) {
  const state = useStore();
  const running = env.kind === 'live' && env.live?.running;
  const busy = state.liveBusy === env.id;
  const readonlyClick = () => openViewer(env.id, 'overview', '', true);
  const liveClick = () => openLiveEnv(env);
  return h(
    'div',
    { className: 'dgc-menu-row' },
    h(
      'button',
      {
        type: 'button',
        className: 'dgc-menu-row-main',
        onClick: env.kind === 'live' ? liveClick : readonlyClick,
        disabled: busy,
        title: env.root,
      },
      h(
        'span',
        { className: `dgc-menu-icon dgc-menu-icon-${kindClass(env.kind)}` },
        h(Icon, { name: env.kind === 'live' ? (running ? 'play' : 'terminal') : env.kind === 'snapshot' ? 'camera' : env.kind === 'inbox' ? 'down' : 'container', size: 16 }),
      ),
      h(
        'span',
        { className: 'dgc-menu-row-text' },
        h('span', { className: 'dgc-menu-row-title' }, env.title || basename(env.root)),
        h(
          'span',
          { className: 'dgc-menu-row-sub' },
          h(Badge, { tone: kindClass(env.kind) }, kindLabel(env.kind)),
          env.kind === 'live'
            ? h(
                Badge,
                { tone: running ? 'success' : 'neutral', dot: running },
                running ? t('badge.running') : t('badge.stopped'),
              )
            : h(Badge, { tone: 'readonly' }, t('badge.readonly')),
          busy ? h('span', { className: 'dgc-muted' }, t('manager.starting')) : null,
        ),
      ),
      h(Icon, { name: env.kind === 'live' ? 'external' : 'chevronRight', size: 14, className: 'dgc-menu-row-arrow' }),
    ),
    env.kind === 'live'
      ? h(
          'button',
          {
            type: 'button',
            className: 'dgc-menu-readonly',
            onClick: readonlyClick,
            title: t('manager.liveReadOnly'),
            'aria-label': t('manager.liveReadOnly'),
          },
          h(Icon, { name: 'lock', size: 12 }),
          h('span', null, t('menu.readonly')),
        )
      : null,
  );
}

function SwitchMenuLayer() {
  const state = useStore();

  useEffect(() => {
    if (!state.menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setStore({ menuOpen: false });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.menuOpen]);

  const menu = state.menuOpen
    ? h(
        React.Fragment,
        null,
        h('div', {
          className: 'dgc-menu-backdrop',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget) setStore({ menuOpen: false });
          },
        }),
        h(
          'section',
          {
            className: 'dgc-switch-menu',
            role: 'dialog',
            'aria-label': t('menu.title'),
          },
          h(StyleTag),
          h(
            'header',
            { className: 'dgc-switch-menu-head' },
            h('div', null, h('h3', null, t('menu.title')), h('p', { className: 'dgc-muted' }, t('menu.hint'))),
            h(IconButton, { icon: 'close', label: t('common.close'), onClick: () => setStore({ menuOpen: false }) }),
          ),
          state.stateError
            ? h('div', { className: 'dgc-form-error', role: 'alert' }, state.stateError)
            : null,
          h(
            'div',
            { className: 'dgc-switch-menu-list' },
            state.stateLoading && state.envs.length === 0
              ? h('div', { className: 'dgc-menu-empty' }, h(Icon, { name: 'refresh', size: 18 }), h('span', null, t('common.loading')))
              : state.envs.length === 0
                ? h('div', { className: 'dgc-menu-empty' }, h(Icon, { name: 'container', size: 18 }), h('span', null, t('menu.empty')))
                : state.envs.map((env) => h(SwitchEnvironmentRow, { key: env.id, env })),
          ),
          state.liveUrl
            ? h(
                'div',
                { className: 'dgc-live-url-row' },
                h('span', { className: 'dgc-muted' }, state.liveUrl.title),
                h(
                  Button,
                  {
                    size: 'sm',
                    variant: 'primary',
                    icon: 'external',
                    onClick: () => {
                      try {
                        window.open(state.liveUrl.url, '_blank', 'noopener,noreferrer');
                      } catch {
                        /* ignore */
                      }
                    },
                  },
                  t('menu.openEnv'),
                ),
              )
            : null,
          h(
            'footer',
            { className: 'dgc-switch-menu-foot' },
            h(
              Button,
              {
                variant: 'secondary',
                icon: 'container',
                onClick: () => {
                  setStore({ menuOpen: false, viewerOpen: false });
                  selectContainerPanel();
                },
              },
              t('nav.manage'),
            ),
          ),
        ),
      )
    : null;

  const liveChip =
    !state.menuOpen && state.liveUrl
      ? h(
          'div',
          { className: 'dgc-live-chip', role: 'status' },
          h(Icon, { name: 'play', size: 14 }),
          h('span', { className: 'dgc-live-chip-title' }, state.liveUrl.title),
          h(
            Button,
            {
              size: 'sm',
              variant: 'primary',
              icon: 'external',
              onClick: () => {
                const target = state.envs.find((env) => env.id === state.liveUrl.envId);
                if (target) {
                  openLiveEnv(target);
                  return;
                }
                try {
                  window.open(state.liveUrl.url, '_blank', 'noopener,noreferrer');
                } catch {
                  /* ignore */
                }
              },
            },
            t('menu.openEnv'),
          ),
          h(IconButton, { icon: 'close', label: t('common.close'), onClick: () => setStore({ liveUrl: null }) }),
        )
      : null;

  return h(
    React.Fragment,
    null,
    state.menuOpen ? h(StyleTag) : null,
    menu,
    liveChip,
    // ToastHost is rendered once by PlacementToastPortal (shell.overlay order
    // 953), which also keeps the plugin stylesheet mounted when the manager
    // page is unmounted. Rendering it here as well duplicated the toast DOM.
  );
}

function SidebarPanelIcon({ size }) {
  return h(Icon, { name: 'container', size: size || 20 });
}
