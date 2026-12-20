// Extra dictionaries for the "入口位置" placement feature. This file is
// concatenated right after 00-i18n.js, so DICTS already exists here; only
// extend it and never overwrite the base dictionaries.
Object.assign(DICTS.zh, {
  'placement.title': '入口位置',
  'placement.desc': '选择「DSH 模拟容器」的入口显示在哪里。修改后立即生效并保存。',
  'placement.saving': '正在保存…',
  'placement.invalid': '入口位置取值不合法',
  'placement.saveFailed': '保存入口位置失败',
  'placement.mode.sidebar': '仅侧边栏',
  'placement.mode.sidebarDesc': '只在侧边栏显示「用户切换」和「DSH 模拟容器」，设置页中不显示。',
  'placement.mode.settings': '仅设置页',
  'placement.mode.settingsDesc': '隐藏侧边栏的「用户切换」和「DSH 模拟容器」，只在「设置 → DSH 模拟容器」中显示。',
  'placement.mode.both': '全都要',
  'placement.mode.bothDesc': '侧边栏和设置页都显示入口（默认）。',
  'placement.toast.settings': '已切换为仅设置页：请在「设置 → DSH 模拟容器」中找到它',
  'placement.toast.settingsInline': '已切换为仅设置页：入口现在只在设置页显示',
  'placement.toast.sidebar': '已切换为仅侧边栏：设置页入口已移除',
  'placement.toast.both': '已切换为全都要：侧边栏和设置页都会显示入口',
});

Object.assign(DICTS.en, {
  'placement.title': 'Entry placement',
  'placement.desc': 'Choose where the DSH Simulated Container entry appears. Changes take effect and are saved immediately.',
  'placement.saving': 'Saving…',
  'placement.invalid': 'Invalid placement value',
  'placement.saveFailed': 'Failed to save entry placement',
  'placement.mode.sidebar': 'Sidebar only',
  'placement.mode.sidebarDesc': 'Show “User Switch” and “DSH Simulated Container” only in the sidebar; hide the settings section.',
  'placement.mode.settings': 'Settings only',
  'placement.mode.settingsDesc': 'Hide “User Switch” and “DSH Simulated Container” from the sidebar; show the entry only under Settings → DSH Simulated Container.',
  'placement.mode.both': 'Both',
  'placement.mode.bothDesc': 'Show the entry in both the sidebar and Settings (default).',
  'placement.toast.settings': 'Switched to Settings only: find it under Settings → DSH Simulated Container',
  'placement.toast.settingsInline': 'Switched to Settings only: the entry now appears only in Settings',
  'placement.toast.sidebar': 'Switched to Sidebar only: the Settings entry was removed',
  'placement.toast.both': 'Switched to Both: the entry appears in the sidebar and Settings',
});
