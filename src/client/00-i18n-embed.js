// Strings for the Desktop in-window live environment embed (45-embed.js).
// Extends the base dictionaries instead of touching 00-i18n.js.

Object.assign(DICTS.zh, {
  'menu.liveHint': '会在应用内嵌窗口中打开该隔离环境；Web 端在新窗口打开',
  'embed.back': '返回',
  'embed.backHint': '返回上一页；隔离环境保持运行',
  'embed.openExternal': '在系统浏览器打开',
  'embed.openExternalHint': '在默认浏览器中打开此隔离环境',
  'embed.stop': '停止环境',
  'embed.starting': '正在连接隔离环境…',
  'embed.startingHint': '正在准备内嵌窗口并加载独立 DSH 实例。',
  'embed.loading': '正在加载隔离环境…',
  'embed.loadingHint': '独立 DSH 首次启动可能需要一点时间，请稍候。',
  'embed.error.title': '无法显示隔离环境',
  'embed.error.acquire': '无法申请内嵌窗口，已尝试在系统浏览器中打开。',
  'embed.error.unsupported': '当前窗口不支持内嵌显示，请在系统浏览器中打开。',
  'embed.error.load': '加载隔离环境失败。可重试，或在系统浏览器中打开。',
  'embed.error.crashed': '内嵌页面已意外退出。可重试，或在系统浏览器中打开。',
  'embed.closedStopped': '隔离环境已停止，已退出嵌入视图。',
  'embed.port': '端口',
  'embed.localOnly': '仅本机',
});

Object.assign(DICTS.en, {
  'menu.liveHint': 'Opens this isolated environment in an in-app embedded window; on Web it opens in a new window',
  'embed.back': 'Back',
  'embed.backHint': 'Go back; the isolated environment keeps running',
  'embed.openExternal': 'Open in browser',
  'embed.openExternalHint': 'Open this isolated environment in your default browser',
  'embed.stop': 'Stop environment',
  'embed.starting': 'Connecting to the isolated environment…',
  'embed.startingHint': 'Preparing the embedded window and loading the isolated DSH instance.',
  'embed.loading': 'Loading the isolated environment…',
  'embed.loadingHint': 'The first launch of the isolated DSH may take a moment.',
  'embed.error.title': 'Cannot show the isolated environment',
  'embed.error.acquire': 'Could not acquire an embedded guest. Tried to open it in your browser instead.',
  'embed.error.unsupported': 'This window does not support embedded guests. Open it in your browser instead.',
  'embed.error.load': 'Failed to load the isolated environment. Retry or open it in your browser.',
  'embed.error.crashed': 'The embedded page exited unexpectedly. Retry or open it in your browser.',
  'embed.closedStopped': 'The isolated environment stopped; left the embedded view.',
  'embed.port': 'Port',
  'embed.localOnly': 'Local only',
});
