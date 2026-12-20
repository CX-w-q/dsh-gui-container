function apply(ctx) {
  appCtx = ctx;

  const locale = ctx.get('locale');
  if (locale) {
    localeSubscription = locale;
    try {
      if (typeof locale.register === 'function') {
        ctx.effect(() => {
          const disposers = [];
          try {
            disposers.push(locale.register(NS, 'zh', DICTS.zh));
          } catch {
            /* another registration already owns this namespace */
          }
          try {
            disposers.push(locale.register(NS, 'en', DICTS.en));
          } catch {
            /* ignore */
          }
          return () => {
            for (const dispose of disposers) {
              try {
                dispose();
              } catch {
                /* ignore */
              }
            }
          };
        }, 'dsh-gui-container: dictionaries');
      }
      if (typeof locale.bind === 'function') translateFn = locale.bind(NS);
    } catch {
      /* fall back to built-in dictionaries */
    }
  }

  const slots = ctx.get('slots');
  if (!slots) return;

  ctx.effect(() => {
    const disposers = [];
    const track = (fn) => {
      try {
        const dispose = fn();
        if (typeof dispose === 'function') disposers.push(dispose);
      } catch (error) {
        console.error('[dsh-gui-container] slot registration failed:', error);
      }
    };

    track(() =>
      slots.inject('main', () =>
        slots.register(
          {
            name: 'main',
            key: PANEL_ID,
            locale: NS,
          },
          ManagerPage,
        ),
      ),
    );

    track(() =>
      slots.inject('shell.overlay', () =>
        slots.register(
          {
            name: 'shell.overlay',
            id: 'dsh-gui-container-menu',
            order: 950,
          },
          SwitchMenuLayer,
        ),
      ),
    );

    track(() =>
      slots.inject('shell.overlay', () =>
        slots.register(
          {
            name: 'shell.overlay',
            id: 'dsh-gui-container-viewer',
            order: 951,
          },
          ViewerOverlay,
        ),
      ),
    );

    // Desktop in-window live environment (Electron <webview> with a lease).
    // Defined in 45-embed.js; renders nothing unless a live embed is active.
    track(() =>
      slots.inject('shell.overlay', () =>
        slots.register(
          {
            name: 'shell.overlay',
            id: 'dsh-gui-container-live-embed',
            order: 952,
          },
          LiveEmbedOverlay,
        ),
      ),
    );

    // Placement toast + stylesheet host (11-placement.js): body-portaled toast
    // stays visible above the DSH settings modal, and the plugin CSS stays
    // available after the manager page unmounts.
    track(() =>
      slots.inject('shell.overlay', () =>
        slots.register(
          {
            name: 'shell.overlay',
            id: 'dsh-gui-container-placement-toast',
            order: 953,
          },
          PlacementToastPortal,
        ),
      ),
    );

    // Placement-gated entries (入口位置):
    //   both     → footer action + panel icon + settings section
    //   sidebar  → footer action + panel icon only (settings section unregistered)
    //   settings → settings section only (sidebar entries unregistered, because
    //              the sidebar builds both its panel rows and footer from the
    //              registered slot entries)
    const gatedDisposers = {
      sidebarSwitch: null,
      sidebarPanel: null,
      settingsSection: null,
    };
    const setGated = (name, wanted, register) => {
      if (wanted) {
        if (gatedDisposers[name]) return;
        try {
          const dispose = register();
          gatedDisposers[name] = typeof dispose === 'function' ? dispose : null;
        } catch (error) {
          console.error('[dsh-gui-container] slot registration failed:', error);
        }
        return;
      }
      const dispose = gatedDisposers[name];
      gatedDisposers[name] = null;
      if (!dispose) return;
      try {
        dispose();
      } catch {
        /* ignore */
      }
    };
    const syncPlacementRegistrations = () => {
      const placement = store.placement === 'sidebar' || store.placement === 'settings' ? store.placement : 'both';
      const wantSidebar = placement !== 'settings';
      const wantSettings = placement !== 'sidebar';

      setGated('sidebarSwitch', wantSidebar, () =>
        slots.inject('sidebar.footer.action', () =>
          slots.register(
            {
              name: 'sidebar.footer.action',
              id: 'dsh-gui-container-switch',
              order: 35,
              label: () => t('nav.userSwitch'),
              locale: NS,
            },
            PlacementSidebarSwitch,
          ),
        ),
      );

      setGated('sidebarPanel', wantSidebar, () =>
        slots.inject('sidebar.panellist', () =>
          slots.register(
            {
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 6,
              label: () => t('app.title'),
              locale: NS,
            },
            PlacementSidebarIcon,
          ),
        ),
      );

      setGated('settingsSection', wantSettings, () =>
        slots.inject('settings.section', () =>
          slots.register(
            {
              name: 'settings.section',
              id: PANEL_ID,
              order: 30,
              label: () => t('app.title'),
              locale: NS,
            },
            SettingsSection,
          ),
        ),
      );
    };

    const unbindPlacementSync = bindPlacementSync(syncPlacementRegistrations);
    disposers.push(() => {
      unbindPlacementSync();
      for (const name of Object.keys(gatedDisposers)) {
        const dispose = gatedDisposers[name];
        gatedDisposers[name] = null;
        if (!dispose) continue;
        try {
          dispose();
        } catch {
          /* ignore */
        }
      }
    });

    return () => {
      for (const dispose of disposers) {
        try {
          dispose();
        } catch {
          /* ignore */
        }
      }
    };
  }, 'dsh-gui-container: slots');

  // The persisted placement decides which entries exist; read it right away so
  // a reload with sidebar-only/settings-only is reflected before the user
  // opens the manager or the settings modal.
  loadPlacement();

  // A small, non-blocking warm-up so the first "用户切换" click has data ready.
  ctx.effect(() => {
    let alive = true;
    Promise.resolve().then(() => {
      if (alive && !store.stateLoaded && !store.stateLoading) refreshEnvs();
    });
    return () => {
      alive = false;
    };
  }, 'dsh-gui-container: warm-up');
}

return {
  inject: ['slots'],
  apply,
};
