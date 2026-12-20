function sidebarPathJoin(parent, name) {
  const base = String(parent || '').replace(/[\\/]+$/, '');
  const sep = base.includes('\\') ? '\\' : '/';
  return `${base}${sep}${name}`;
}

function snapshotStamp() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
}

function useEnvSummary(envId, refreshKey) {
  const [state, setState] = useState({ loading: true, error: '', summary: null, live: null });
  useEffect(() => {
    let alive = true;
    setState((previous) => ({ ...previous, loading: true, error: '' }));
    apiRequest(`/api/envs/${encodeURIComponent(envId)}/summary`)
      .then((data) => {
        if (alive) setState({ loading: false, error: '', summary: data.summary, live: data.live });
      })
      .catch((error) => {
        if (alive) setState({ loading: false, error: error.message, summary: null, live: null });
      });
    return () => {
      alive = false;
    };
  }, [envId, refreshKey]);
  return state;
}

function EnvStats({ envId, refreshKey }) {
  const { loading, error, summary } = useEnvSummary(envId, refreshKey);
  if (loading && !summary) {
    return h('div', { className: 'dgc-env-stats dgc-env-stats-loading' }, t('manager.summary.loading'));
  }
  if (error) {
    return h('div', { className: 'dgc-env-stats dgc-env-stats-error' }, error);
  }
  if (!summary) return null;
  const items = [
    [t('manager.summary.sessions'), summary.sessions],
    [t('manager.summary.plugins'), summary.enabledPlugins],
    [t('manager.summary.skills'), summary.skills],
    [t('manager.summary.workspaces'), summary.workspaces],
  ];
  return h(
    'div',
    { className: 'dgc-env-stats' },
    items.map(([label, value]) =>
      h('span', { className: 'dgc-env-stat', key: label }, h('strong', null, formatNumber(value)), h('span', null, label)),
    ),
  );
}

function SnapshotDialog({ env, onClose, onDone }) {
  const [preset, setPreset] = useState('essential');
  const [includeCredentials, setIncludeCredentials] = useState(false);
  const [destinationMode, setDestinationMode] = useState('store');
  const [destination, setDestination] = useState('');
  const [title, setTitle] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const presets = [
    ['sessions', 'snapshot.sessions.title', 'snapshot.sessions.desc'],
    ['essential', 'snapshot.essential.title', 'snapshot.essential.desc'],
    ['full', 'snapshot.full.title', 'snapshot.full.desc'],
  ];

  function changeDestinationMode(mode) {
    if (destinationMode === mode) return;
    // Folder and .zip paths are not interchangeable: clear the old destination.
    setDestinationMode(mode);
    setDestination('');
    setError('');
  }

  async function chooseDestination() {
    const picked = await pickFolder();
    if (!picked) return;
    if (destinationMode === 'zip') {
      // Fill <folder>/<name>.zip, keeping a file name the user already typed.
      setDestination(zipDestinationFromFolder(picked, destination));
    } else {
      setDestination(sidebarPathJoin(picked, `dsh-snapshot-${snapshotStamp()}`));
    }
  }

  async function save() {
    if (busy) return;
    const isZip = destinationMode === 'zip';
    if (destinationMode !== 'store' && !destination.trim()) {
      setError(isZip ? t('zip.export.emptyPath') : t('manager.emptyRoot'));
      return;
    }
    if (isZip && !isZipPath(destination)) {
      setError(t('zip.export.needZip'));
      return;
    }
    setBusy(true);
    setError('');
    try {
      const data = await apiRequest(`/api/envs/${encodeURIComponent(env.id)}/snapshot`, {
        method: 'POST',
        body: {
          preset,
          includeCredentials,
          title: title.trim() || undefined,
          format: isZip ? 'zip' : 'folder',
          destination: destinationMode === 'store' ? undefined : destination.trim(),
        },
      });
      if (isZip) {
        // A .zip export is a file, not a new environment: toast the path only.
        notify(t('zip.export.done', { path: data.file || destination.trim() }));
        onDone?.(null, data);
        onClose();
        return;
      }
      notify(t('manager.snapshotDone'));
      onDone?.(data.environment);
      onClose();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return h(
    Modal,
    {
      title: t('snapshot.title'),
      description: `${t('snapshot.for')}：${env.title}`,
      onClose: busy ? () => {} : onClose,
      wide: true,
      footer: [
        h(Button, { key: 'cancel', variant: 'secondary', onClick: onClose, disabled: busy }, t('common.cancel')),
        h(
          Button,
          { key: 'save', variant: 'primary', icon: 'camera', onClick: save, disabled: busy },
          busy
            ? destinationMode === 'zip'
              ? t('zip.export.saving')
              : t('snapshot.saving')
            : destinationMode === 'zip'
              ? t('zip.export.save')
              : t('snapshot.save'),
        ),
      ],
    },
    h(
      'div',
      { className: 'dgc-snapshot-form' },
      h('div', { className: 'dgc-field-label' }, t('snapshot.preset')),
      h(
        'div',
        { className: 'dgc-preset-grid', role: 'radiogroup', 'aria-label': t('snapshot.preset') },
        presets.map(([value, titleKey, descKey]) =>
          h(
            'button',
            {
              key: value,
              type: 'button',
              role: 'radio',
              'aria-checked': preset === value ? 'true' : 'false',
              className: `dgc-preset ${preset === value ? 'is-selected' : ''}`,
              onClick: () => setPreset(value),
            },
            h('span', { className: 'dgc-preset-title' }, t(titleKey)),
            h('span', { className: 'dgc-preset-desc' }, t(descKey)),
          ),
        ),
      ),
      preset === 'full' ? h('p', { className: 'dgc-hint dgc-hint-warn' }, h(Icon, { name: 'warning', size: 14 }), t('snapshot.fullHint')) : null,
      h(
        'label',
        { className: 'dgc-check-row' },
        h('input', {
          type: 'checkbox',
          checked: includeCredentials,
          onChange: (event) => setIncludeCredentials(event.target.checked),
        }),
        h('span', null, t('snapshot.credentials')),
      ),
      includeCredentials ? h('p', { className: 'dgc-hint dgc-hint-danger' }, h(Icon, { name: 'warning', size: 14 }), t('snapshot.credentialsHint')) : null,
      h('div', { className: 'dgc-field-label' }, t('snapshot.destination')),
      h(
        'div',
        { className: 'dgc-segment', role: 'group', 'aria-label': t('snapshot.destination') },
        h(
          'button',
          {
            type: 'button',
            className: destinationMode === 'store' ? 'is-selected' : '',
            onClick: () => changeDestinationMode('store'),
          },
          t('snapshot.destinationStore'),
        ),
        h(
          'button',
          {
            type: 'button',
            className: destinationMode === 'folder' ? 'is-selected' : '',
            onClick: () => changeDestinationMode('folder'),
          },
          t('snapshot.destinationFolder'),
        ),
        h(
          'button',
          {
            type: 'button',
            className: destinationMode === 'zip' ? 'is-selected' : '',
            onClick: () => changeDestinationMode('zip'),
          },
          t('snapshot.destinationZip'),
        ),
      ),
      destinationMode === 'folder' || destinationMode === 'zip'
        ? h(
            'div',
            { className: 'dgc-inline-field' },
            h('input', {
              type: 'text',
              className: 'dgc-input',
              value: destination,
              placeholder: destinationMode === 'zip' ? t('zip.export.placeholder') : t('snapshot.destinationPlaceholder'),
              onChange: (event) => setDestination(event.target.value),
              spellCheck: false,
              'aria-label': destinationMode === 'zip' ? t('snapshot.destinationZip') : t('snapshot.destinationFolder'),
            }),
            h(Button, { variant: 'secondary', icon: 'folder', onClick: chooseDestination }, t('common.browse')),
          )
        : null,
      destinationMode === 'zip'
        ? h('p', { className: 'dgc-hint dgc-zip-export-hint' }, h(Icon, { name: 'info', size: 14 }), t('zip.export.hint'))
        : null,
      h('div', { className: 'dgc-field-label' }, t('snapshot.titleLabel')),
      h('input', {
        type: 'text',
        className: 'dgc-input',
        value: title,
        placeholder: t('snapshot.titlePlaceholder'),
        onChange: (event) => setTitle(event.target.value),
        maxLength: 80,
      }),
      error ? h('div', { className: 'dgc-form-error', role: 'alert' }, error) : null,
    ),
  );
}

function EnvCard({ env, refreshKey, onChanged, onRefreshKey }) {
  const state = useStore();
  const [editing, setEditing] = useState(false);
  const [titleDraft, setTitleDraft] = useState(env.title);
  const [renameBusy, setRenameBusy] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [snapshotOpen, setSnapshotOpen] = useState(false);
  const [revealBusy, setRevealBusy] = useState(false);
  const summaryState = useEnvSummary(env.id, refreshKey);
  const live = env.kind === 'live' ? (env.live || summaryState.live || { running: false }) : null;
  const running = Boolean(live?.running);
  const busy = state.liveBusy === env.id;
  const isInbox = env.kind === 'inbox';
  const liveUrl = state.liveUrl?.envId === env.id ? state.liveUrl.url : live?.url || '';

  useEffect(() => {
    if (!confirmRemove) return undefined;
    const timer = setTimeout(() => setConfirmRemove(false), 5000);
    return () => clearTimeout(timer);
  }, [confirmRemove]);

  useEffect(() => {
    setTitleDraft(env.title);
  }, [env.title]);

  async function saveTitle() {
    if (renameBusy) return;
    const next = titleDraft.trim();
    if (!next) return;
    setRenameBusy(true);
    try {
      await apiRequest(`/api/envs/${encodeURIComponent(env.id)}`, { method: 'PATCH', body: { title: next } });
      notify(t('manager.titleSaved'));
      setEditing(false);
      await onChanged();
    } catch (error) {
      notify(error.message);
    } finally {
      setRenameBusy(false);
    }
  }

  async function remove() {
    if (!confirmRemove) {
      setConfirmRemove(true);
      return;
    }
    setConfirmRemove(false);
    try {
      await apiRequest(`/api/envs/${encodeURIComponent(env.id)}`, { method: 'DELETE' });
      notify(isInbox ? t('manager.removedInbox') : t('manager.removed'));
      await onChanged();
    } catch (error) {
      notify(error.message);
    }
  }

  async function reveal() {
    if (revealBusy) return;
    setRevealBusy(true);
    try {
      await apiRequest(`/api/envs/${encodeURIComponent(env.id)}/reveal`, { method: 'POST', body: {} });
    } catch (error) {
      notify(error.message);
    } finally {
      setRevealBusy(false);
    }
  }

  function openWindow() {
    // `openLiveEnv` owns the Desktop in-window embed (or the Web fallback).
    openLiveEnv(env);
  }

  const cardClass = `dgc-env-card ${isInbox ? 'dgc-env-inbox' : ''}`;

  return h(
    'article',
    { className: cardClass },
    h(
      'div',
      { className: 'dgc-env-head' },
      h(
        'div',
        { className: 'dgc-env-title-wrap' },
        h('div', { className: 'dgc-env-icon' }, h(Icon, { name: isInbox ? 'down' : env.kind === 'live' ? 'play' : 'container', size: 18 })),
        h(
          'div',
          { className: 'dgc-env-title-block' },
          editing
            ? h(
                'div',
                { className: 'dgc-rename-row' },
                h('input', {
                  className: 'dgc-input dgc-input-sm',
                  value: titleDraft,
                  maxLength: 80,
                  autoFocus: true,
                  onChange: (event) => setTitleDraft(event.target.value),
                  onKeyDown: (event) => {
                    if (event.key === 'Enter') saveTitle();
                    if (event.key === 'Escape') {
                      setEditing(false);
                      setTitleDraft(env.title);
                    }
                  },
                  'aria-label': t('common.edit'),
                }),
                h(Button, { size: 'sm', variant: 'primary', onClick: saveTitle, disabled: renameBusy }, t('common.save')),
                h(Button, { size: 'sm', variant: 'ghost', onClick: () => { setEditing(false); setTitleDraft(env.title); } }, t('common.cancel')),
              )
            : h('h3', { className: 'dgc-env-title' }, env.title || basename(env.root)),
          h(
            'div',
            { className: 'dgc-env-badges' },
            h(Badge, { tone: kindClass(env.kind) }, kindLabel(env.kind)),
            env.kind !== 'live' ? h(Badge, { tone: 'readonly' }, h(Icon, { name: 'lock', size: 11 }), t('badge.readonly')) : null,
            env.kind === 'live'
              ? h(
                  Badge,
                  { tone: running ? 'success' : 'neutral', dot: running },
                  running ? `${t('badge.running')}${live?.port ? ` :${live.port}` : ''}` : t('badge.stopped'),
                )
              : null,
            env.preset
              ? h(Badge, { tone: 'neutral' }, env.preset === 'imported' ? t('zip.preset.imported') : env.preset)
              : null,
          ),
        ),
      ),
      h(
        'div',
        { className: 'dgc-env-actions-top' },
        h(Button, { size: 'sm', variant: 'ghost', icon: 'edit', onClick: () => setEditing(true), title: t('common.edit') }, t('common.edit')),
        h(
          Button,
          {
            size: 'sm',
            variant: confirmRemove ? 'danger' : 'ghost',
            icon: 'trash',
            onClick: remove,
            title: isInbox ? t('manager.removeInboxHint') : t('manager.removeHint'),
          },
          confirmRemove
            ? isInbox
              ? t('manager.confirmRemoveInbox')
              : t('common.confirmRemove')
            : isInbox
              ? t('manager.removeInbox')
              : t('common.remove'),
        ),
      ),
    ),
    h(
      'button',
      {
        type: 'button',
        className: 'dgc-env-path',
        title: env.root,
        onClick: async () => {
          const ok = await copyText(env.root);
          notify(ok ? t('toast.copied') : t('toast.copyFailed'));
        },
      },
      h(Icon, { name: 'folder', size: 13 }),
      h('span', null, env.root),
      h(Icon, { name: 'copy', size: 12 }),
    ),
    h(EnvStats, { envId: env.id, refreshKey }),
    h(
      'div',
      { className: 'dgc-env-actions' },
      h(
        Button,
        { variant: 'primary', icon: 'chat', onClick: () => openViewer(env.id, 'overview', '', true) },
        t('manager.openReadonly'),
      ),
      env.kind === 'live' && running
        ? h(Button, { variant: 'secondary', icon: 'external', onClick: openWindow }, t('manager.openWindow'))
        : null,
      env.kind === 'live' && !running
        ? h(
            Button,
            { variant: 'primary', icon: 'play', onClick: () => openLiveEnv(env), disabled: busy },
            busy ? t('manager.starting') : t('manager.start'),
          )
        : null,
      env.kind === 'live' && running
        ? h(
            Button,
            { variant: 'secondary', icon: 'stop', onClick: () => stopLiveEnv(env), disabled: busy },
            busy ? t('manager.stopping') : t('manager.stop'),
          )
        : null,
      h(Button, { variant: 'secondary', icon: 'camera', onClick: () => setSnapshotOpen(true) }, t('manager.snapshot')),
      h(Button, { variant: 'ghost', icon: 'folder', onClick: reveal, disabled: revealBusy }, t('manager.reveal')),
    ),
    snapshotOpen
      ? h(SnapshotDialog, {
          env,
          onClose: () => setSnapshotOpen(false),
          onDone: async (createdEnv) => {
            // .zip exports do not add an environment: skip the list refresh/toast path.
            if (!createdEnv) return;
            await onChanged();
            onRefreshKey();
          },
        })
      : null,
  );
}

function InboxPanel({ moving, dragOver, onPick }) {
  const state = useStore();
  const count = (state.envs || []).filter((env) => env.kind === 'inbox').length;

  async function openInbox() {
    try {
      await apiRequest('/api/inbox/reveal', { method: 'POST', body: {} });
    } catch (error) {
      notify(error.message);
    }
  }

  return h(
    React.Fragment,
    null,
    h(
      'div',
      { className: `dgc-dropzone ${dragOver ? 'is-over' : ''}`.trim() },
      h('div', { className: 'dgc-dropzone-icon' }, h(Icon, { name: 'down', size: 18 })),
      h(
        'div',
        { className: 'dgc-dropzone-text' },
        h('strong', null, t('manager.inbox.dropTitle')),
        h('span', null, t('manager.inbox.dropHint')),
      ),
      h(
        Button,
        { variant: 'secondary', icon: 'folder', onClick: onPick, disabled: moving },
        moving ? t('manager.inbox.moving') : t('manager.inbox.pick'),
      ),
    ),
    h(
      'div',
      { className: 'dgc-inbox-meta' },
      h(
        'div',
        { className: 'dgc-path-box' },
        h(Icon, { name: 'folder', size: 14 }),
        h('code', null, state.inboxPath || '…'),
        h(IconButton, {
          icon: 'copy',
          label: t('manager.inbox.copyPath'),
          onClick: async () => {
            const ok = await copyText(state.inboxPath);
            notify(ok ? t('toast.copied') : t('toast.copyFailed'));
          },
        }),
      ),
      h(Button, { variant: 'ghost', icon: 'folder', onClick: openInbox }, t('manager.inbox.open')),
      h('span', { className: 'dgc-inbox-count' }, t('manager.inbox.count', { n: count })),
    ),
  );
}

function AddEnvForm({ onAdded }) {
  const [root, setRoot] = useState('');
  const [title, setTitle] = useState('');
  const [mode, setMode] = useState('reference');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function browse() {
    const picked = await pickFolder();
    if (picked) setRoot(picked);
  }

  async function submit(event) {
    event?.preventDefault?.();
    if (busy) return;
    if (!root.trim()) {
      setError(t('manager.emptyRoot'));
      return;
    }
    setBusy(true);
    setError('');
    try {
      await apiRequest('/api/envs', {
        method: 'POST',
        body: { root: root.trim(), title: title.trim() || undefined, kind: mode },
      });
      notify(t('manager.added'));
      setRoot('');
      setTitle('');
      await onAdded();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return h(
    'form',
    { className: 'dgc-compose-panel dgc-add-form', onSubmit: submit },
    h(
      'div',
      { className: 'dgc-form-row' },
      h(
        'div',
        { className: 'dgc-field dgc-field-grow' },
        h('label', { className: 'dgc-field-label', htmlFor: 'dgc-add-root' }, t('manager.add.root')),
        h(
          'div',
          { className: 'dgc-inline-field' },
          h('input', {
            id: 'dgc-add-root',
            type: 'text',
            className: 'dgc-input',
            value: root,
            placeholder: t('manager.add.rootPlaceholder'),
            onChange: (event) => setRoot(event.target.value),
            spellCheck: false,
          }),
          h(Button, { variant: 'secondary', icon: 'folder', onClick: browse }, t('common.browse')),
        ),
      ),
      h(
        'div',
        { className: 'dgc-field dgc-field-title' },
        h('label', { className: 'dgc-field-label', htmlFor: 'dgc-add-title' }, t('manager.add.titleLabel')),
        h('input', {
          id: 'dgc-add-title',
          type: 'text',
          className: 'dgc-input',
          value: title,
          placeholder: t('manager.add.titlePlaceholder'),
          maxLength: 80,
          onChange: (event) => setTitle(event.target.value),
        }),
      ),
    ),
    h(
      'div',
      { className: 'dgc-form-row' },
      h(
        'div',
        { className: 'dgc-field' },
        h('span', { className: 'dgc-field-label' }, t('manager.add.mode')),
        h(
          'div',
          { className: 'dgc-segment', role: 'group', 'aria-label': t('manager.add.mode') },
          h(
            'button',
            {
              type: 'button',
              className: mode === 'reference' ? 'is-selected' : '',
              onClick: () => setMode('reference'),
              title: t('manager.add.modeReadonlyHint'),
            },
            t('manager.add.modeReadonly'),
          ),
          h(
            'button',
            {
              type: 'button',
              className: mode === 'live' ? 'is-selected' : '',
              onClick: () => setMode('live'),
              title: t('manager.add.modeLiveHint'),
            },
            t('manager.add.modeLive'),
          ),
        ),
      ),
      h(
        'span',
        { className: 'dgc-hint' },
        h(Icon, { name: mode === 'live' ? 'info' : 'lock', size: 13 }),
        h('span', null, mode === 'live' ? t('manager.add.modeLiveHint') : t('manager.add.modeReadonlyHint')),
      ),
      h(
        Button,
        { variant: 'primary', icon: 'plus', type: 'submit', disabled: busy },
        busy ? t('manager.add.working') : t('manager.add.submit'),
      ),
    ),
    error ? h('div', { className: 'dgc-form-error', role: 'alert' }, error) : null,
  );
}

/**
 * "导入快照" form: imports a folder or .zip from an absolute path as a new
 * read-only snapshot env. Credentials are excluded by default (opt-in checkbox
 * with a danger hint). Rendered inside the shared "添加与导入" card.
 */
function ImportSnapshotCard({ onImported }) {
  const [source, setSource] = useState('');
  const [title, setTitle] = useState('');
  const [includeCredentials, setIncludeCredentials] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function browseFolder() {
    const picked = await pickFolder();
    if (picked) {
      setSource(picked);
      setError('');
    }
  }

  async function submit(event) {
    event?.preventDefault?.();
    if (busy) return;
    const trimmed = source.trim();
    if (!trimmed) {
      setError(t('zip.import.emptySource'));
      return;
    }
    setBusy(true);
    setError('');
    try {
      const data = await importSnapshotRequest({
        source: trimmed,
        title: title.trim() || undefined,
        includeCredentials,
      });
      const importedTitle = data.environment?.title || title.trim() || basename(trimmed);
      notify(t('zip.import.doneTitle', { title: importedTitle }));
      setSource('');
      setTitle('');
      setIncludeCredentials(false);
      await onImported?.(data.environment);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return h(
    'form',
    { className: 'dgc-compose-panel dgc-import-form', onSubmit: submit, 'aria-label': t('zip.import.title') },
    h(
      'div',
      { className: 'dgc-form-row' },
      h(
        'div',
        { className: 'dgc-field dgc-field-grow' },
        h('label', { className: 'dgc-field-label', htmlFor: 'dgc-import-source' }, t('zip.import.source')),
        h(
          'div',
          { className: 'dgc-inline-field' },
          h('input', {
            id: 'dgc-import-source',
            type: 'text',
            className: 'dgc-input',
            value: source,
            placeholder: t('zip.import.sourcePlaceholder'),
            onChange: (event) => setSource(event.target.value),
            spellCheck: false,
            autoComplete: 'off',
          }),
          h(
            Button,
            { variant: 'secondary', icon: 'folder', onClick: browseFolder, title: t('zip.import.browseHint') },
            t('common.browse'),
          ),
        ),
      ),
      h(
        'div',
        { className: 'dgc-field dgc-field-title' },
        h('label', { className: 'dgc-field-label', htmlFor: 'dgc-import-title' }, t('zip.import.titleLabel')),
        h('input', {
          id: 'dgc-import-title',
          type: 'text',
          className: 'dgc-input',
          value: title,
          placeholder: t('zip.import.titlePlaceholder'),
          maxLength: 80,
          onChange: (event) => setTitle(event.target.value),
        }),
      ),
    ),
    h(
      'div',
      { className: 'dgc-form-row' },
      h(
        'label',
        { className: 'dgc-check-row', htmlFor: 'dgc-import-credentials' },
        h('input', {
          id: 'dgc-import-credentials',
          type: 'checkbox',
          checked: includeCredentials,
          onChange: (event) => setIncludeCredentials(event.target.checked),
        }),
        h('span', null, t('zip.import.credentials')),
      ),
      h(
        'span',
        { className: includeCredentials ? 'dgc-hint dgc-hint-danger' : 'dgc-hint' },
        h(Icon, { name: includeCredentials ? 'warning' : 'lock', size: 13 }),
        h('span', null, includeCredentials ? t('zip.import.credentialsHint') : t('zip.import.safeHint')),
      ),
      h(
        Button,
        { variant: 'primary', icon: 'down', type: 'submit', disabled: busy },
        busy ? t('zip.import.working') : t('zip.import.submit'),
      ),
    ),
    error ? h('div', { className: 'dgc-form-error', role: 'alert' }, error) : null,
  );
}

function ComposeCard({ tab, onTab, moving, dragOver, onPick, onChanged }) {
  const tabs = [
    ['inbox', 'down', 'manager.tab.inbox'],
    ['reference', 'folder', 'manager.tab.reference'],
    ['import', 'camera', 'manager.tab.import'],
  ];
  return h(
    'section',
    { className: 'dgc-card dgc-compose', 'aria-label': t('manager.compose.title') },
    h(
      'div',
      { className: 'dgc-compose-head' },
      h(
        'div',
        { className: 'dgc-segment dgc-compose-tabs', role: 'tablist', 'aria-label': t('manager.compose.title') },
        tabs.map(([id, icon, labelKey]) =>
          h(
            'button',
            {
              key: id,
              type: 'button',
              role: 'tab',
              'aria-selected': tab === id ? 'true' : 'false',
              'data-compose-tab': id,
              className: tab === id ? 'is-selected' : '',
              onClick: () => onTab(id),
            },
            h(Icon, { name: icon, size: 14 }),
            h('span', null, t(labelKey)),
          ),
        ),
      ),
      h('span', { className: 'dgc-compose-note' }, t('manager.compose.note')),
    ),
    tab === 'inbox' ? h(InboxPanel, { moving, dragOver, onPick }) : null,
    tab === 'reference' ? h(AddEnvForm, { onAdded: onChanged }) : null,
    tab === 'import' ? h(ImportSnapshotCard, { onImported: onChanged }) : null,
  );
}

function ManagerPage({ embedded = false, close } = {}) {
  const state = useStore();
  const [refreshKey, setRefreshKey] = useState(0);
  const [creating, setCreating] = useState(false);
  const [tab, setTab] = useState('inbox');
  const [moving, setMoving] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const rootRef = useRef(null);
  const movingRef = useRef(false);
  const dragDepthRef = useRef(0);
  const movePathsRef = useRef(null);

  useEffect(() => {
    refreshEnvs();
    loadPlacement();
  }, []);

  async function afterChange() {
    await refreshEnvs();
    setRefreshKey((value) => value + 1);
  }

  async function createEmpty() {
    if (creating) return;
    setCreating(true);
    try {
      await apiRequest('/api/envs/new', { method: 'POST', body: { title: t('manager.newEnvTitle') } });
      notify(t('manager.added'));
      await afterChange();
    } catch (error) {
      notify(error.message);
    } finally {
      setCreating(false);
    }
  }

  /** Move one or more dropped/picked folders into the managed inbox. */
  async function movePaths(paths) {
    if (!Array.isArray(paths) || paths.length === 0) return;
    if (movingRef.current) return;
    movingRef.current = true;
    setMoving(true);
    const moved = [];
    const failed = [];
    try {
      for (const source of paths) {
        try {
          const data = await apiRequest('/api/inbox/move', { method: 'POST', body: { source } });
          moved.push(data);
        } catch (error) {
          failed.push(`${basename(source)}：${error.message}`);
        }
      }
    } finally {
      movingRef.current = false;
      setMoving(false);
    }
    if (failed.length) {
      if (moved.length) {
        notify(t('manager.inbox.partial', { moved: moved.length, detail: failed.join('；') }));
      } else {
        notify(t('manager.inbox.failed', { detail: failed.join('；') }));
      }
    } else if (moved.length === 1) {
      const item = moved[0];
      const name = item.environment?.title || basename(item.destination || item.movedFrom || '');
      notify(item.renamed ? t('manager.inbox.movedRenamed', { name }) : t('manager.inbox.moved', { name }));
    } else if (moved.length > 1) {
      notify(t('manager.inbox.movedMany', { n: moved.length }));
    }
    if (moved.length) {
      setTab('inbox');
      await afterChange();
    }
  }
  movePathsRef.current = movePaths;

  async function pickInboxFolder() {
    if (movingRef.current) return;
    const picked = await pickFolder();
    if (picked) await movePathsRef.current([picked]);
  }

  // Dragging folders from the OS file manager anywhere onto the manager page
  // moves them into the inbox (Desktop provides real paths; Web shows a hint).
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    const hasFiles = (event) => {
      const dataTransfer = event.dataTransfer;
      if (!dataTransfer) return false;
      try {
        if (dataTransfer.types && Array.prototype.indexOf.call(dataTransfer.types, 'Files') !== -1) return true;
        if (dataTransfer.files && dataTransfer.files.length > 0) return true;
      } catch {
        /* ignore */
      }
      return false;
    };
    const onDragEnter = (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      dragDepthRef.current += 1;
      if (dragDepthRef.current === 1) setDragOver(true);
    };
    const onDragOver = (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      try {
        event.dataTransfer.dropEffect = 'move';
      } catch {
        /* ignore */
      }
    };
    const onDragLeave = (event) => {
      if (!hasFiles(event)) return;
      dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
      if (dragDepthRef.current === 0) setDragOver(false);
    };
    const onDrop = (event) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      event.stopPropagation();
      dragDepthRef.current = 0;
      setDragOver(false);
      const paths = draggedFolderPaths(event.dataTransfer);
      if (!paths.length) {
        notify(t('manager.inbox.moveUnsupported'));
        return;
      }
      movePathsRef.current?.(paths);
    };
    node.addEventListener('dragenter', onDragEnter);
    node.addEventListener('dragover', onDragOver);
    node.addEventListener('dragleave', onDragLeave);
    node.addEventListener('drop', onDrop);
    return () => {
      node.removeEventListener('dragenter', onDragEnter);
      node.removeEventListener('dragover', onDragOver);
      node.removeEventListener('dragleave', onDragLeave);
      node.removeEventListener('drop', onDrop);
    };
  }, []);

  const envs = state.envs || [];

  const headerActions = h(
    'div',
    { className: 'dgc-manager-head-actions' },
    h(
      Button,
      { variant: 'secondary', icon: 'refresh', onClick: () => afterChange(), disabled: state.stateLoading },
      t('common.refresh'),
    ),
    h(
      Button,
      { variant: 'primary', icon: 'plus', onClick: createEmpty, disabled: creating },
      creating ? t('manager.newEnvWorking') : t('manager.newEnv'),
    ),
    embedded && typeof close === 'function'
      ? h(Button, { variant: 'ghost', icon: 'close', onClick: close }, t('common.close'))
      : null,
  );

  // Inside the real DSH settings modal the section keeps the same header, with
  // the modal's own frame as the visual shell; the main panel adds the brand
  // header at the top of a max-width column.
  const header = h(
    'header',
    { className: 'dgc-manager-head' },
    h(
      'div',
      { className: 'dgc-brand' },
      h('div', { className: 'dgc-brand-icon' }, h(Icon, { name: 'container', size: embedded ? 20 : 22 })),
      h('div', null, h('h1', null, t('app.title')), h('p', { className: 'dgc-muted' }, t('app.subtitle'))),
    ),
    headerActions,
  );

  return h(
    'div',
    { className: `dgc-manager ${embedded ? 'dgc-manager-embedded' : ''}`.trim(), ref: rootRef },
    h(StyleTag),
    h(
      'div',
      { className: 'dgc-manager-inner' },
      header,
      h(PlacementCard, { embedded }),
      state.stateError
        ? h(
            'div',
            { className: 'dgc-banner dgc-banner-error', role: 'alert' },
            h(Icon, { name: 'warning', size: 16 }),
            h('span', null, state.stateError),
            h(Button, { size: 'sm', variant: 'secondary', onClick: () => afterChange() }, t('common.retry')),
            h(
              Button,
              { size: 'sm', variant: 'secondary', icon: 'refresh', onClick: () => window.location.reload() },
              t('common.refreshPage'),
            ),
          )
        : null,
      h(ComposeCard, {
        tab,
        onTab: setTab,
        moving,
        dragOver,
        onPick: pickInboxFolder,
        onChanged: afterChange,
      }),
      h(
        'section',
        { className: 'dgc-env-section' },
        h(
          'div',
          { className: 'dgc-section-head' },
          h('h2', null, t('manager.envList')),
          h('span', { className: 'dgc-section-count' }, `${envs.length}`),
          h('span', { className: 'dgc-section-sub' }, t('manager.inbox.independentHint')),
        ),
        state.stateLoading && !state.stateLoaded
          ? h('div', { className: 'dgc-empty' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
          : envs.length === 0
            ? h('div', { className: 'dgc-empty' }, h(Icon, { name: 'container', size: 24 }), h('p', null, t('manager.envEmpty')))
            : h(
                'div',
                { className: 'dgc-env-list' },
                envs.map((env) =>
                  h(EnvCard, {
                    key: env.id,
                    env,
                    refreshKey,
                    onChanged: afterChange,
                    onRefreshKey: () => setRefreshKey((value) => value + 1),
                  }),
                ),
              ),
      ),
    ),
    dragOver
      ? renderPortal(
          h(
            'div',
            { className: 'dgc-drop-overlay', role: 'presentation' },
            h(
              'div',
              { className: 'dgc-drop-card' },
              h(Icon, { name: 'down', size: 26 }),
              h('strong', null, t('manager.inbox.overlayTitle')),
              h('span', null, t('manager.inbox.overlayHint')),
            ),
          ),
        )
      : null,
  );
}
