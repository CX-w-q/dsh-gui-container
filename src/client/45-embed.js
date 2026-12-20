// In-window live DSH environment (Desktop).
//
// Acquires a Desktop browser guest lease (window.dshDesktop.browser), mounts a
// full-window <webview> below the native title bar with a dedicated return bar
// on top, and releases the lease on close. On Web (no Desktop bridge) no embed
// is ever opened: 01-core.js keeps the window.open fallback.
//
// Only the fixed live URL returned by this plugin's own start API is loaded;
// the guest stays sandboxed by DSH Desktop's DesktopBrowserGuests policy.

// Stable workspace identity so the guest keeps its own storage across opens.
const EMBED_WORKSPACE_KEY = 'dsh-gui-container-live';

function LiveEmbedOverlay() {
  const state = useStore();
  const embed = state.liveEmbed;
  if (!embed || !embed.envId || !embed.url) return null;
  // Portaled to <body>: the shell overlay layer is itself a z-index:20 stacking
  // context, which would sit below the viewer overlay (body-level, 3000) and
  // the real DSH settings modal (1000). At body level, z-index 7000 covers the
  // viewer, plugin modals/menus, and the settings modal; the portaled toast
  // (z-index 7500) stays visible above the embed.
  return renderPortal(
    h(LiveEmbedSession, {
      key: `${embed.envId}:${embed.token || 0}`,
      embed,
    }),
  );
}

function LiveEmbedSession({ embed }) {
  const state = useStore();
  const env = state.envs.find((item) => item.id === embed.envId) || null;
  const busy = state.liveBusy === embed.envId;
  const hostRef = useRef(null);
  const [attempt, setAttempt] = useState(0);
  const [phase, setPhase] = useState('acquiring');
  const [error, setError] = useState('');

  const openExternal = useCallback(() => {
    try {
      window.open(embed.url, '_blank', 'noopener,noreferrer');
    } catch {
      /* the URL is also shown in the return bar */
    }
  }, [embed.url]);

  const back = useCallback(() => closeLiveEmbed(embed.envId), [embed.envId]);
  const retry = useCallback(() => {
    setError('');
    setPhase('acquiring');
    setAttempt((value) => value + 1);
  }, []);

  // Mount one guest for this embed session: acquire the lease, attach the
  // webview with its bootstrap URL, then navigate to the live URL on dom-ready.
  // StrictMode-safe: an effect invalidated while acquire() is in flight
  // releases the lease as soon as it resolves, so nothing is orphaned.
  useEffect(() => {
    let disposed = false;
    let lease = null;
    let released = false;
    let webview = null;
    let controller = null;
    let timer = null;
    let bootTimer = null;
    let navigated = false;
    let liveNavStarted = false;

    const fail = (message) => {
      if (disposed) return;
      setError(message || t('embed.error.load'));
      setPhase('error');
    };

    const releaseLease = () => {
      if (!lease || released) return;
      released = true;
      const id = lease.lease;
      lease = null;
      const bridge = desktopBrowserBridge();
      if (!bridge || !id) return;
      try {
        const pending = bridge.release(id);
        if (pending && typeof pending.catch === 'function') pending.catch(() => {});
      } catch {
        /* the main process drops leases with the frame/window anyway */
      }
    };

    const teardown = () => {
      if (controller) {
        try {
          controller.abort();
        } catch {
          /* ignore */
        }
        controller = null;
      }
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (bootTimer) {
        clearTimeout(bootTimer);
        bootTimer = null;
      }
      if (webview) {
        try {
          webview.remove();
        } catch {
          /* ignore */
        }
        webview = null;
      }
      releaseLease();
    };

    const start = async () => {
      const bridge = desktopBrowserBridge();
      const host = hostRef.current;
      if (!bridge || !host) {
        fail(t('embed.error.unsupported'));
        return;
      }
      setPhase('acquiring');
      setError('');
      let reservation;
      try {
        reservation = await bridge.acquire(EMBED_WORKSPACE_KEY);
      } catch {
        if (disposed) return;
        // Acquire failed: notify and fall back to the system browser; the
        // error card still offers retry / open in browser / back.
        notify(t('embed.error.acquire'));
        try {
          window.open(embed.url, '_blank', 'noopener,noreferrer');
        } catch {
          /* ignore */
        }
        fail(t('embed.error.acquire'));
        return;
      }
      // The main process only accepts a string lease + partition pair.
      if (!reservation || typeof reservation.lease !== 'string' || typeof reservation.partition !== 'string') {
        fail(t('embed.error.acquire'));
        return;
      }
      if (disposed) {
        // The effect was cleaned up while acquire() was pending (StrictMode):
        // hand the unused lease straight back.
        try {
          const pending = bridge.release(reservation.lease);
          if (pending && typeof pending.catch === 'function') pending.catch(() => {});
        } catch {
          /* ignore */
        }
        return;
      }
      lease = reservation;
      controller = new AbortController();
      const { signal } = controller;

      const guest = document.createElement('webview');
      guest.className = 'dgc-embed-webview';
      // The main process approves the guest by matching name/partition against
      // src="about:blank#<lease>" at attach time; keep that exact bootstrap.
      guest.setAttribute('name', reservation.lease);
      guest.setAttribute('partition', reservation.partition);
      guest.setAttribute('src', 'about:blank#' + reservation.lease);
      guest.setAttribute('aria-label', embed.title || t('app.title'));
      webview = guest;

      const onDomReady = () => {
        if (disposed || webview !== guest || navigated) return;
        navigated = true;
        if (bootTimer) {
          clearTimeout(bootTimer);
          bootTimer = null;
        }
        setPhase('loading');
        // The main process validates the lease on the guest's own dom-ready;
        // navigate one tick later so the bootstrap lease is bound first.
        timer = setTimeout(() => {
          timer = null;
          if (disposed || webview !== guest) return;
          liveNavStarted = true;
          try {
            const pending = guest.loadURL(embed.url);
            if (pending && typeof pending.catch === 'function') {
              pending.catch((err) => {
                if (disposed || webview !== guest) return;
                const code = err && err.code;
                if (code === 'ERR_ABORTED' || code === -3) return;
                fail((err && err.message) || t('embed.error.load'));
              });
            }
          } catch (err) {
            fail((err && err.message) || t('embed.error.load'));
          }
        }, 90);
      };
      const onDidFinishLoad = () => {
        // Ignore the bootstrap about:blank document's own load event; only the
        // live URL (or a redirect of it) may reveal the guest.
        if (disposed || webview !== guest || !liveNavStarted) return;
        setError('');
        setPhase('ready');
      };
      const onDidFailLoad = (event) => {
        if (disposed || webview !== guest || !liveNavStarted) return;
        if (event && event.isMainFrame === false) return;
        // -3 = ERR_ABORTED (a newer navigation superseded this one).
        if (event && (event.errorCode === -3 || event.errorCode === -2)) return;
        fail((event && event.errorDescription) || t('embed.error.load'));
      };
      const onGone = () => {
        if (disposed || webview !== guest) return;
        fail(t('embed.error.crashed'));
      };

      guest.addEventListener('dom-ready', onDomReady, { signal });
      guest.addEventListener('did-finish-load', onDidFinishLoad, { signal });
      guest.addEventListener('did-fail-load', onDidFailLoad, { signal });
      guest.addEventListener('render-process-gone', onGone, { signal });
      guest.addEventListener('destroyed', onGone, { signal });

      // Attach the prepared guest; only after attach does it get a lease-bound
      // browser guest in the main process.
      host.appendChild(guest);

      // Watchdog: if the guest never reports dom-ready (e.g. the attach was
      // rejected), surface an error instead of spinning forever.
      bootTimer = setTimeout(() => {
        bootTimer = null;
        if (disposed || webview !== guest || navigated) return;
        fail(t('embed.error.load'));
      }, 9000);
    };

    start().catch(() => fail(t('embed.error.load')));
    return () => {
      disposed = true;
      teardown();
    };
  }, [embed.envId, embed.url, attempt]);

  // If the environment is stopped or removed elsewhere (another window, CLI,
  // another env started with stopOthers), close the embed and release the guest.
  useEffect(() => {
    let alive = true;
    const check = async () => {
      try {
        const data = await apiRequest('/api/live');
        if (!alive) return;
        const list = data.environments || [];
        const item = list.find((entry) => entry.id === embed.envId);
        if (item && item.running) return;
        const current = store.liveEmbed;
        if (!current || current.envId !== embed.envId || current.token !== embed.token) return;
        const patch = { liveEmbed: null };
        if (store.liveUrl && store.liveUrl.envId === embed.envId) patch.liveUrl = null;
        setStore(patch);
        notify(t('embed.closedStopped'));
        // The environment changed outside this page (stopped or removed):
        // refresh the env list so the manager card and badges stop showing it
        // as running. If another refresh is already in flight, retry once it
        // has settled instead of dropping this one.
        const refresh = () => {
          refreshEnvs().catch(() => {});
        };
        if (store.stateLoading) setTimeout(refresh, 800);
        else refresh();
      } catch {
        /* transient poll failure: keep the embed open */
      }
    };
    const interval = setInterval(check, 2500);
    return () => {
      alive = false;
      clearInterval(interval);
    };
  }, [embed.envId, embed.token]);

  // Escape returns to the previous page (the release happens in cleanup).
  // Guest keystrokes stay inside the webview, so this only fires when focus is
  // on the return bar / stage, never while typing in the isolated DSH.
  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented) return;
      event.preventDefault();
      event.stopPropagation();
      closeLiveEmbed(embed.envId);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [embed.envId]);

  const portLabel = (() => {
    if (embed.port) return `127.0.0.1:${embed.port}`;
    try {
      return new URL(embed.url).host;
    } catch {
      return '';
    }
  })();

  const statusText =
    phase === 'error'
      ? t('embed.error.title')
      : phase === 'acquiring'
        ? t('embed.starting')
        : t('embed.loading');

  return h(
    'div',
    {
      className: 'dgc-embed-overlay',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': `${embed.title || t('kind.live')} · ${t('kind.live')}`,
    },
    // Return bar: a dedicated row above the guest, never covered by it.
    h(
      'header',
      { className: 'dgc-embed-bar' },
      h(
        'div',
        { className: 'dgc-embed-bar-main' },
        h(
          Button,
          {
            variant: 'secondary',
            size: 'sm',
            icon: 'arrowLeft',
            className: 'dgc-embed-back',
            onClick: back,
            title: t('embed.backHint'),
          },
          t('embed.back'),
        ),
        h('span', { className: 'dgc-embed-divider', 'aria-hidden': true }),
        h(
          'div',
          { className: 'dgc-embed-ident' },
          h('span', { className: 'dgc-embed-title', title: embed.title || '' }, embed.title || t('kind.live')),
          h(Badge, { tone: 'live' }, t('kind.live')),
          portLabel
            ? h(
                'span',
                { className: 'dgc-embed-port dgc-mono', title: `${t('embed.port')} ${portLabel}` },
                portLabel,
              )
            : null,
          h(
            'span',
            { className: 'dgc-embed-local', title: t('embed.localOnly') },
            h(Icon, { name: 'lock', size: 11 }),
            t('embed.localOnly'),
          ),
        ),
      ),
      h(
        'div',
        { className: 'dgc-embed-bar-actions' },
        phase !== 'ready'
          ? h(
              'span',
              {
                className: `dgc-embed-phase ${phase === 'error' ? 'is-error' : ''}`.trim(),
                role: 'status',
                'aria-live': 'polite',
              },
              phase === 'error'
                ? h(Icon, { name: 'warning', size: 13 })
                : h('span', { className: 'dgc-embed-spinner dgc-embed-spinner-sm', 'aria-hidden': true }),
              statusText,
            )
          : null,
        h(
          Button,
          {
            variant: 'ghost',
            size: 'sm',
            icon: 'external',
            className: 'dgc-embed-external',
            onClick: openExternal,
            title: t('embed.openExternalHint'),
          },
          t('embed.openExternal'),
        ),
        h(
          Button,
          {
            variant: 'secondary',
            size: 'sm',
            icon: 'stop',
            className: 'dgc-embed-stop',
            onClick: () => stopLiveEnv(env || { id: embed.envId, kind: 'live' }),
            disabled: busy,
            title: t('embed.stop'),
          },
          busy ? t('manager.stopping') : t('embed.stop'),
        ),
      ),
    ),
    // Stage: the guest fills this area; loading/error cards sit above it.
    h(
      'div',
      { className: 'dgc-embed-stage' },
      h('div', { className: 'dgc-embed-host', ref: hostRef }),
      phase === 'error'
        ? h(
            'div',
            { className: 'dgc-embed-state dgc-embed-state-error', role: 'alert' },
            h(
              'div',
              { className: 'dgc-embed-state-card' },
              h('div', { className: 'dgc-embed-state-icon' }, h(Icon, { name: 'warning', size: 24 })),
              h('h2', null, t('embed.error.title')),
              h('p', { className: 'dgc-embed-state-text' }, error || t('embed.error.load')),
              h(
                'div',
                { className: 'dgc-embed-state-actions' },
                h(Button, { variant: 'primary', icon: 'refresh', onClick: retry }, t('common.retry')),
                h(Button, { variant: 'secondary', icon: 'external', onClick: openExternal }, t('embed.openExternal')),
                h(Button, { variant: 'ghost', icon: 'arrowLeft', onClick: back }, t('embed.back')),
              ),
            ),
          )
        : phase !== 'ready'
          ? h(
              'div',
              { className: 'dgc-embed-state dgc-embed-state-loading', role: 'status', 'aria-live': 'polite' },
              h(
                'div',
                { className: 'dgc-embed-state-card' },
                h('span', { className: 'dgc-embed-spinner dgc-embed-spinner-lg', 'aria-hidden': true }),
                h('h2', null, statusText),
                h('p', { className: 'dgc-embed-state-text' }, phase === 'acquiring' ? t('embed.startingHint') : t('embed.loadingHint')),
              ),
            )
          : null,
    ),
  );
}
