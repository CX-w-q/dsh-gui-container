window.__ModuleLoader__.load({
  id: '@local/dsh-gui-container',
  factory(require) {
    const CSS = "\n/* ── style.css ─────────────────────────────────────────────────────────── */\n/* dsh-gui-container · all rules are scoped under dgc- names and read host tokens. */\n.dgc-manager,\n.dgc-viewer-overlay,\n.dgc-switch-root,\n.dgc-switch-menu,\n.dgc-viewer-env-menu,\n.dgc-modal-backdrop,\n.dgc-live-chip,\n.dgc-toast {\n  --dgc-bg: var(--dsw-alias-bg-base);\n  --dgc-surface: var(--dsw-alias-bg-layer-1);\n  --dgc-surface-2: var(--dsw-alias-bg-layer-2);\n  --dgc-surface-3: var(--dsw-alias-bg-layer-3);\n  --dgc-border: var(--dsw-alias-border-l1);\n  --dgc-border-strong: var(--dsw-alias-border-l2);\n  --dgc-text: var(--dsw-alias-label-primary);\n  --dgc-muted: var(--dsw-alias-label-secondary);\n  --dgc-faint: var(--dsw-alias-label-tertiary);\n  --dgc-accent: var(--dsw-alias-brand-primary);\n  --dgc-accent-soft: var(--dsw-alias-brand-primary-soft);\n  --dgc-primary-fill: var(--dsw-alias-button-primary-fill);\n  --dgc-primary-hover: var(--dsw-alias-button-primary-hover);\n  --dgc-danger: var(--dsw-alias-state-error-primary);\n  --dgc-success: var(--dsw-alias-state-success-primary);\n  --dgc-warn: var(--dsw-alias-state-warn-primary);\n  --dgc-hover: var(--dsw-alias-interactive-bg-hover);\n  --dgc-active: var(--dsw-alias-interactive-bg-active);\n  --dgc-code-bg: var(--dsw-alias-markdown-code-block);\n  --dgc-code-inline: var(--dsw-alias-markdown-inline-code);\n  --dgc-sidebar: var(--dsw-specific-sidebar-fill);\n  --dgc-font: var(--dsw-font-family, system-ui, -apple-system, \"Segoe UI\", \"Microsoft YaHei\", sans-serif);\n  --dgc-mono: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace);\n  --dgc-focus: var(--dsw-focus-ring-color);\n  --dgc-mask: var(--dsw-alias-bg-mask-drop);\n  color: var(--dgc-text);\n  font-family: var(--dgc-font);\n  font-size: 14px;\n  line-height: 1.55;\n}\n\n.dgc-manager *,\n.dgc-viewer-overlay *,\n.dgc-switch-root *,\n.dgc-switch-menu *,\n.dgc-viewer-env-menu *,\n.dgc-modal-backdrop *,\n.dgc-live-chip *,\n.dgc-toast * {\n  box-sizing: border-box;\n}\n\n.dgc-manager button,\n.dgc-viewer-overlay button,\n.dgc-switch-menu button,\n.dgc-viewer-env-menu button,\n.dgc-modal-backdrop button,\n.dgc-live-chip button,\n.dgc-switch-root button {\n  font-family: inherit;\n}\n\n.dgc-icon {\n  display: inline-block;\n  flex: none;\n  vertical-align: middle;\n}\n\n.dgc-muted {\n  color: var(--dgc-muted);\n}\n\n.dgc-mono {\n  font-family: var(--dgc-mono);\n}\n\n.dgc-error-text {\n  color: var(--dgc-danger);\n}\n\n.dgc-manager h1,\n.dgc-manager h2,\n.dgc-manager h3,\n.dgc-manager h4,\n.dgc-manager p,\n.dgc-viewer-overlay h1,\n.dgc-viewer-overlay h2,\n.dgc-viewer-overlay h3,\n.dgc-viewer-overlay h4,\n.dgc-viewer-overlay p,\n.dgc-modal-backdrop h2,\n.dgc-modal-backdrop p,\n.dgc-switch-menu h3,\n.dgc-switch-menu p {\n  margin: 0;\n}\n\n/* ── buttons ─────────────────────────────────────────────────────────────── */\n\n.dgc-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 34px;\n  padding: 6px 12px;\n  border: 1px solid var(--dgc-border-strong);\n  border-radius: 8px;\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.35;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;\n}\n\n.dgc-btn:hover:not(:disabled) {\n  background: var(--dgc-hover);\n}\n\n.dgc-btn:focus-visible,\n.dgc-iconbtn:focus-visible,\n.dgc-switch:focus-visible,\n.dgc-switch-entry:focus-visible,\n.dgc-fake-nav-item:focus-visible,\n.dgc-fake-session:focus-visible,\n.dgc-list-main-btn:focus-visible,\n.dgc-list-open:focus-visible,\n.dgc-menu-row-main:focus-visible {\n  outline: 2px solid var(--dgc-focus);\n  outline-offset: 2px;\n}\n\n.dgc-btn:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.dgc-btn-sm {\n  min-height: 28px;\n  padding: 3px 9px;\n  font-size: 12px;\n  gap: 5px;\n}\n\n.dgc-btn-primary {\n  background: var(--dgc-primary-fill);\n  border-color: var(--dgc-primary-fill);\n  color: var(--dsw-alias-bg-layer-1);\n}\n\n.dgc-btn-primary:hover:not(:disabled) {\n  background: var(--dgc-primary-hover);\n  border-color: var(--dgc-primary-hover);\n}\n\n.dgc-btn-ghost {\n  background: transparent;\n  border-color: transparent;\n  color: var(--dgc-muted);\n}\n\n.dgc-btn-ghost:hover:not(:disabled) {\n  background: var(--dgc-hover);\n  color: var(--dgc-text);\n}\n\n.dgc-btn-danger {\n  background: transparent;\n  border-color: color-mix(in srgb, var(--dgc-danger) 45%, var(--dgc-border));\n  color: var(--dgc-danger);\n}\n\n.dgc-btn-danger:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--dgc-danger) 10%, transparent);\n}\n\n.dgc-iconbtn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 30px;\n  height: 30px;\n  padding: 0;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--dgc-muted);\n  cursor: pointer;\n  flex: none;\n}\n\n.dgc-iconbtn:hover:not(:disabled) {\n  background: var(--dgc-hover);\n  color: var(--dgc-text);\n}\n\n.dgc-iconbtn:disabled {\n  opacity: 0.45;\n  cursor: default;\n}\n\n/* ── badges, switches, inputs ───────────────────────────────────────────── */\n\n.dgc-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 1px 7px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 999px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-muted);\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 1.5;\n  white-space: nowrap;\n}\n\n.dgc-badge-dot {\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: currentColor;\n  flex: none;\n}\n\n.dgc-badge-readonly {\n  color: var(--dgc-muted);\n}\n\n.dgc-badge-success {\n  color: var(--dgc-success);\n  border-color: color-mix(in srgb, var(--dgc-success) 25%, var(--dgc-border));\n  background: color-mix(in srgb, var(--dgc-success) 9%, var(--dgc-surface));\n}\n\n.dgc-badge-danger {\n  color: var(--dgc-danger);\n  border-color: color-mix(in srgb, var(--dgc-danger) 25%, var(--dgc-border));\n  background: color-mix(in srgb, var(--dgc-danger) 8%, var(--dgc-surface));\n}\n\n.dgc-badge-reference,\n.dgc-badge-live {\n  color: var(--dgc-accent);\n  border-color: color-mix(in srgb, var(--dgc-accent) 24%, var(--dgc-border));\n  background: var(--dgc-accent-soft);\n}\n\n.dgc-badge-snapshot {\n  color: var(--dgc-warn);\n  border-color: color-mix(in srgb, var(--dgc-warn) 25%, var(--dgc-border));\n  background: color-mix(in srgb, var(--dgc-warn) 8%, var(--dgc-surface));\n}\n\n.dgc-badge-inbox {\n  color: var(--dgc-text);\n}\n\n.dgc-badge-current {\n  color: var(--dsw-alias-bg-layer-1);\n  background: var(--dgc-text);\n  border-color: var(--dgc-text);\n}\n\n.dgc-badge-official {\n  color: var(--dgc-accent);\n  border-color: color-mix(in srgb, var(--dgc-accent) 24%, var(--dgc-border));\n  background: var(--dgc-accent-soft);\n}\n\n.dgc-badge-community {\n  color: var(--dgc-muted);\n}\n\n.dgc-badge-neutral {\n  color: var(--dgc-muted);\n}\n\n.dgc-switch {\n  display: inline-flex;\n  align-items: center;\n  width: 36px;\n  height: 21px;\n  padding: 2px;\n  border: 1px solid var(--dgc-border-strong);\n  border-radius: 999px;\n  background: var(--dgc-surface-2);\n  cursor: pointer;\n  flex: none;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n\n.dgc-switch.is-on {\n  background: var(--dgc-accent);\n  border-color: var(--dgc-accent);\n}\n\n.dgc-switch-thumb {\n  display: block;\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  background: var(--dsw-alias-bg-layer-1);\n  box-shadow: 0 1px 2px color-mix(in srgb, var(--dgc-text) 25%, transparent);\n  transition: transform 0.15s ease;\n}\n\n.dgc-switch.is-on .dgc-switch-thumb {\n  transform: translateX(15px);\n}\n\n.dgc-input {\n  width: 100%;\n  min-height: 34px;\n  padding: 6px 10px;\n  border: 1px solid var(--dgc-border-strong);\n  border-radius: 8px;\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  font: inherit;\n  font-size: 13px;\n  line-height: 1.45;\n  outline: none;\n}\n\n.dgc-input::placeholder {\n  color: var(--dgc-faint);\n}\n\n.dgc-input:focus {\n  border-color: var(--dgc-accent);\n  box-shadow: 0 0 0 2px var(--dgc-accent-soft);\n}\n\n.dgc-input-sm {\n  min-height: 28px;\n  padding: 3px 8px;\n  font-size: 12.5px;\n}\n\n.dgc-segment {\n  display: inline-flex;\n  flex-wrap: wrap;\n  gap: 2px;\n  padding: 2px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 9px;\n  background: var(--dgc-surface-2);\n  width: fit-content;\n  max-width: 100%;\n}\n\n.dgc-segment > button {\n  min-height: 27px;\n  padding: 4px 10px;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--dgc-muted);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.dgc-segment > button:hover {\n  color: var(--dgc-text);\n}\n\n.dgc-segment > button.is-selected {\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  font-weight: 600;\n  box-shadow: 0 1px 2px color-mix(in srgb, var(--dgc-text) 12%, transparent);\n}\n\n.dgc-field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n}\n\n.dgc-field-label {\n  display: block;\n  margin: 12px 0 5px;\n  color: var(--dgc-muted);\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.dgc-field > .dgc-field-label {\n  margin: 0;\n}\n\n.dgc-inline-field {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n\n.dgc-inline-field > .dgc-input {\n  flex: 1;\n  min-width: 0;\n}\n\n.dgc-hint {\n  display: flex;\n  align-items: flex-start;\n  gap: 5px;\n  margin: 8px 0 0;\n  color: var(--dgc-muted);\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.dgc-hint .dgc-icon {\n  margin-top: 2px;\n}\n\n.dgc-hint-warn {\n  color: var(--dgc-warn);\n}\n\n.dgc-hint-danger {\n  color: var(--dgc-danger);\n}\n\n.dgc-form-error {\n  margin-top: 10px;\n  padding: 8px 10px;\n  border: 1px solid color-mix(in srgb, var(--dgc-danger) 28%, var(--dgc-border));\n  border-radius: 8px;\n  background: color-mix(in srgb, var(--dgc-danger) 8%, transparent);\n  color: var(--dgc-danger);\n  font-size: 12px;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n\n.dgc-truncated {\n  display: inline-block;\n  margin-top: 4px;\n  color: var(--dgc-warn);\n  font-size: 11px;\n  font-weight: 400;\n}\n\n/* ── manager page ───────────────────────────────────────────────────────── */\n\n.dgc-manager {\n  height: 100%;\n  overflow: auto;\n  padding: calc(18px + var(--dsh-frame-top-clearance, 0px)) 28px 48px max(28px, var(--dsh-frame-leading-clearance, 0px));\n  background: var(--dgc-bg);\n  color: var(--dgc-text);\n  font-family: var(--dgc-font);\n  font-size: 14px;\n  line-height: 1.55;\n  scrollbar-width: thin;\n}\n\n.dgc-manager-inner {\n  width: 100%;\n  max-width: 1060px;\n  min-width: 0;\n  margin: 0 auto;\n}\n\n.dgc-manager-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 14px;\n  flex-wrap: wrap;\n}\n\n.dgc-brand {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex: 1 1 280px;\n  min-width: 0;\n}\n\n.dgc-brand > div:last-child {\n  min-width: 0;\n}\n\n.dgc-brand-icon {\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  flex: none;\n  border: 1px solid var(--dgc-border);\n  border-radius: 12px;\n  background: var(--dgc-accent-soft);\n  color: var(--dgc-accent);\n}\n\n.dgc-brand h1 {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 650;\n  line-height: 1.25;\n  letter-spacing: -0.01em;\n}\n\n.dgc-brand p {\n  margin: 4px 0 0;\n  max-width: 760px;\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.dgc-manager-head-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.dgc-card {\n  padding: 14px 16px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 14px;\n  background: var(--dgc-surface);\n}\n\n.dgc-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n}\n\n.dgc-card-head h3 {\n  margin: 0;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.dgc-card-head p {\n  margin: 4px 0 0;\n  font-size: 12.5px;\n  line-height: 1.55;\n}\n\n/* ── shared \"添加与导入\" card (inbox / reference / import tabs) ───────────── */\n\n.dgc-compose {\n  margin-bottom: 20px;\n  padding: 12px 14px 14px;\n}\n\n.dgc-compose-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-bottom: 12px;\n}\n\n.dgc-compose-tabs {\n  flex: none;\n}\n\n.dgc-compose-tabs > button {\n  min-height: 28px;\n  padding: 4px 12px;\n  font-size: 12.5px;\n}\n\n.dgc-compose-tabs > button .dgc-icon {\n  color: var(--dgc-muted);\n}\n\n.dgc-compose-tabs > button.is-selected .dgc-icon {\n  color: var(--dgc-text);\n}\n\n.dgc-compose-note {\n  color: var(--dgc-faint);\n  font-size: 12px;\n  line-height: 1.45;\n}\n\n.dgc-compose-panel {\n  min-width: 0;\n}\n\n.dgc-dropzone {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  padding: 15px 16px;\n  border: 1px dashed var(--dgc-border-strong);\n  border-radius: 12px;\n  background: linear-gradient(180deg, color-mix(in srgb, var(--dgc-text) 3%, transparent), transparent);\n  transition: border-color 0.15s ease, background-color 0.15s ease;\n}\n\n.dgc-dropzone.is-over {\n  border-color: var(--dgc-text);\n  background: var(--dgc-accent-soft);\n}\n\n.dgc-dropzone-icon {\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  flex: none;\n  border: 1px solid var(--dgc-border);\n  border-radius: 11px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-text);\n}\n\n.dgc-dropzone-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n  min-width: 200px;\n}\n\n.dgc-dropzone-text strong {\n  font-size: 13.5px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.dgc-dropzone-text span {\n  color: var(--dgc-muted);\n  font-size: 12px;\n  line-height: 1.45;\n}\n\n.dgc-inbox-meta {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-top: 10px;\n}\n\n.dgc-path-box {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1;\n  min-width: 220px;\n  padding: 3px 3px 3px 10px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 9px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-muted);\n  font-family: var(--dgc-mono);\n  font-size: 11.5px;\n  overflow: hidden;\n}\n\n.dgc-path-box code {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dgc-text);\n}\n\n.dgc-inbox-count {\n  color: var(--dgc-faint);\n  font-size: 12px;\n  white-space: nowrap;\n}\n\n.dgc-form-row {\n  display: flex;\n  gap: 12px;\n  align-items: flex-end;\n  flex-wrap: wrap;\n}\n\n.dgc-form-row + .dgc-form-row {\n  margin-top: 12px;\n}\n\n.dgc-field.dgc-field-grow {\n  flex: 1 1 220px;\n  min-width: 220px;\n}\n\n.dgc-field.dgc-field-title {\n  flex: 0 1 210px;\n  width: 210px;\n}\n\n.dgc-form-row > .dgc-hint {\n  flex: 1;\n  min-width: 160px;\n  margin: 0;\n  min-height: 34px;\n  align-items: center;\n}\n\n.dgc-form-row > .dgc-btn {\n  margin-left: auto;\n}\n\n.dgc-form-row > .dgc-check-row {\n  margin-top: 0;\n  min-height: 34px;\n}\n\n.dgc-drop-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: 4400;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  background: var(--dgc-mask);\n  backdrop-filter: blur(3px);\n  pointer-events: none;\n}\n\n.dgc-drop-card {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 30px 44px;\n  border: 1.5px dashed var(--dgc-text);\n  border-radius: 18px;\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  text-align: center;\n  box-shadow: 0 24px 80px color-mix(in srgb, #000 50%, transparent);\n}\n\n.dgc-drop-card strong {\n  font-size: 16px;\n  font-weight: 600;\n}\n\n.dgc-drop-card span {\n  color: var(--dgc-muted);\n  font-size: 12.5px;\n}\n\n.dgc-section-head {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin: 0 0 10px;\n}\n\n.dgc-section-head h2 {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.dgc-section-count {\n  padding: 0 7px;\n  border-radius: 999px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-muted);\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n.dgc-section-sub {\n  margin-left: auto;\n  color: var(--dgc-faint);\n  font-size: 12px;\n  line-height: 1.45;\n}\n\n.dgc-env-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.dgc-env-card {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 14px 16px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 14px;\n  background: var(--dgc-surface);\n}\n\n.dgc-env-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.dgc-env-title-wrap {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  flex: 1;\n  min-width: 0;\n}\n\n.dgc-env-icon {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  flex: none;\n  border: 1px solid var(--dgc-border);\n  border-radius: 10px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-accent);\n}\n\n.dgc-inbox-icon {\n  background: var(--dgc-accent-soft);\n}\n\n.dgc-env-title-block {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n\n.dgc-env-title {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.35;\n  overflow-wrap: anywhere;\n}\n\n.dgc-env-badges {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: wrap;\n}\n\n.dgc-env-actions-top {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  flex-wrap: wrap;\n}\n\n.dgc-rename-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n\n.dgc-env-path {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  min-width: 0;\n  padding: 2px 0;\n  border: 0;\n  background: transparent;\n  color: var(--dgc-muted);\n  font-family: var(--dgc-mono);\n  font-size: 11.5px;\n  text-align: left;\n  cursor: pointer;\n}\n\n.dgc-env-path > span {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dgc-env-path:hover {\n  color: var(--dgc-text);\n}\n\n.dgc-env-stats {\n  display: flex;\n  align-items: baseline;\n  gap: 16px;\n  flex-wrap: wrap;\n  color: var(--dgc-muted);\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.dgc-env-stat {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 4px;\n}\n\n.dgc-env-stat strong {\n  color: var(--dgc-text);\n  font-size: 14px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.dgc-env-stats-loading,\n.dgc-env-stats-error {\n  color: var(--dgc-muted);\n  font-size: 12px;\n}\n\n.dgc-env-stats-error {\n  color: var(--dgc-danger);\n}\n\n.dgc-env-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-top: 2px;\n}\n\n.dgc-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 36px 16px;\n  border: 1px dashed var(--dgc-border-strong);\n  border-radius: 12px;\n  color: var(--dgc-muted);\n  text-align: center;\n  font-size: 13px;\n}\n\n.dgc-banner {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 14px;\n  padding: 9px 12px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 10px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-text);\n  font-size: 12.5px;\n  overflow-wrap: anywhere;\n}\n\n.dgc-banner-error {\n  border-color: color-mix(in srgb, var(--dgc-danger) 28%, var(--dgc-border));\n  background: color-mix(in srgb, var(--dgc-danger) 8%, var(--dgc-surface));\n  color: var(--dgc-danger);\n}\n\n.dgc-banner > span {\n  flex: 1;\n}\n\n/* ── modals, snapshot dialog, images, toast ─────────────────────────────── */\n\n.dgc-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 4500;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  overflow: auto;\n  background: var(--dgc-mask);\n}\n\n.dgc-modal {\n  display: flex;\n  flex-direction: column;\n  width: min(560px, 100%);\n  max-height: calc(100vh - 48px);\n  border: 1px solid var(--dgc-border-strong);\n  border-radius: 16px;\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  box-shadow: 0 22px 70px color-mix(in srgb, var(--dgc-text) 20%, transparent);\n  overflow: hidden;\n  outline: none;\n}\n\n.dgc-modal-wide {\n  width: min(720px, 100%);\n}\n\n.dgc-modal-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 18px 20px 12px;\n  flex: none;\n}\n\n.dgc-modal-head h2 {\n  margin: 0;\n  font-size: 17px;\n  font-weight: 650;\n  line-height: 1.35;\n}\n\n.dgc-modal-head p {\n  margin: 4px 0 0;\n  color: var(--dgc-muted);\n  font-size: 12px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n\n.dgc-modal-body {\n  padding: 4px 20px 16px;\n  overflow: auto;\n  min-height: 0;\n}\n\n.dgc-modal-foot {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  flex-wrap: wrap;\n  padding: 12px 20px 16px;\n  border-top: 1px solid var(--dgc-border);\n  flex: none;\n}\n\n.dgc-preset-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n}\n\n.dgc-preset {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-height: 88px;\n  padding: 10px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 10px;\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  text-align: left;\n  cursor: pointer;\n}\n\n.dgc-preset:hover {\n  border-color: var(--dgc-border-strong);\n}\n\n.dgc-preset.is-selected {\n  border-color: var(--dgc-accent);\n  background: var(--dgc-accent-soft);\n  box-shadow: 0 0 0 1px var(--dgc-accent);\n}\n\n.dgc-preset-title {\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.dgc-preset-desc {\n  color: var(--dgc-muted);\n  font-size: 11.5px;\n  line-height: 1.45;\n}\n\n.dgc-check-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 12px;\n  color: var(--dgc-text);\n  font-size: 13px;\n  cursor: pointer;\n}\n\n.dgc-check-row input {\n  width: 15px;\n  height: 15px;\n  accent-color: var(--dgc-accent);\n}\n\n.dgc-image-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 8px;\n}\n\n.dgc-image-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  max-width: 100%;\n  padding: 0;\n  border: 1px solid var(--dgc-border);\n  border-radius: 10px;\n  background: var(--dgc-surface-2);\n  overflow: hidden;\n  cursor: zoom-in;\n  line-height: 0;\n}\n\n.dgc-image-btn img {\n  display: block;\n  max-width: min(100%, 440px);\n  max-height: 340px;\n  object-fit: contain;\n}\n\n.dgc-image-compact img {\n  max-width: 280px;\n  max-height: 220px;\n}\n\n.dgc-image-loading,\n.dgc-image-fallback {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 12px;\n  border: 1px dashed var(--dgc-border-strong);\n  border-radius: 8px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-muted);\n  font-size: 12px;\n  line-height: 1.4;\n}\n\n.dgc-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 22px;\n  z-index: 5000;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  max-width: min(560px, calc(100vw - 40px));\n  padding: 10px 14px;\n  border: 1px solid var(--dgc-border-strong);\n  border-radius: 10px;\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  box-shadow: 0 12px 40px color-mix(in srgb, var(--dgc-text) 20%, transparent);\n  font-size: 13px;\n  line-height: 1.45;\n  transform: translateX(-50%);\n  overflow-wrap: anywhere;\n}\n\n/* ── sidebar entry + switch menu ───────────────────────────────────────── */\n\n.dgc-switch-root {\n  display: flex;\n  align-items: center;\n  width: 100%;\n  min-width: 0;\n}\n\n.dgc-switch-entry {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 36px;\n  padding: 6px 10px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--dgc-muted);\n  font-size: 13px;\n  line-height: 1.4;\n  cursor: pointer;\n  white-space: nowrap;\n  overflow: hidden;\n}\n\n.dgc-switch-entry:hover,\n.dgc-switch-entry.is-open {\n  background: var(--dgc-hover);\n  color: var(--dgc-text);\n}\n\n.dgc-switch-root.is-rail .dgc-switch-entry {\n  justify-content: center;\n  padding: 6px 0;\n}\n\n.dgc-switch-label {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  text-align: left;\n}\n\n.dgc-switch-count {\n  padding: 0 6px;\n  border-radius: 999px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-faint);\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n.dgc-menu-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 4000;\n  background: transparent;\n}\n\n.dgc-switch-menu {\n  position: fixed;\n  left: 14px;\n  bottom: 58px;\n  z-index: 4001;\n  display: flex;\n  flex-direction: column;\n  width: 370px;\n  max-width: calc(100vw - 28px);\n  max-height: min(72vh, 620px);\n  border: 1px solid var(--dgc-border-strong);\n  border-radius: 14px;\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  box-shadow: 0 18px 55px color-mix(in srgb, var(--dgc-text) 20%, transparent);\n  font-family: var(--dgc-font);\n  font-size: 13px;\n  line-height: 1.5;\n  overflow: hidden;\n}\n\n.dgc-switch-menu-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 14px 14px 10px;\n  flex: none;\n}\n\n.dgc-switch-menu-head h3 {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 650;\n  line-height: 1.35;\n}\n\n.dgc-switch-menu-head p {\n  margin: 3px 0 0;\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.dgc-switch-menu-list {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 4px 8px 8px;\n  overflow: auto;\n  min-height: 0;\n  scrollbar-width: thin;\n}\n\n.dgc-switch-menu-foot {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  padding: 10px 12px;\n  border-top: 1px solid var(--dgc-border);\n  background: var(--dgc-surface-2);\n  flex: none;\n}\n\n.dgc-menu-row {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  border-radius: 9px;\n  min-width: 0;\n}\n\n.dgc-menu-row.is-current {\n  background: var(--dgc-accent-soft);\n}\n\n.dgc-menu-row-main {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1;\n  min-width: 0;\n  padding: 8px 6px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--dgc-text);\n  text-align: left;\n  cursor: pointer;\n}\n\n.dgc-menu-row-main:hover:not(:disabled) {\n  background: var(--dgc-hover);\n}\n\n.dgc-menu-row-main:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.dgc-menu-icon {\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  flex: none;\n  border: 1px solid var(--dgc-border);\n  border-radius: 8px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-accent);\n}\n\n.dgc-menu-icon-live {\n  color: var(--dgc-accent);\n}\n\n.dgc-menu-icon-snapshot {\n  color: var(--dgc-warn);\n}\n\n.dgc-menu-row-text {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  flex: 1;\n  min-width: 0;\n}\n\n.dgc-menu-row-title {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.dgc-menu-row-sub {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: wrap;\n}\n\n.dgc-menu-row-arrow {\n  color: var(--dgc-faint);\n  flex: none;\n}\n\n.dgc-menu-readonly {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 4px 6px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dgc-muted);\n  font-size: 11px;\n  white-space: nowrap;\n  cursor: pointer;\n  flex: none;\n}\n\n.dgc-menu-readonly:hover {\n  background: var(--dgc-hover);\n  color: var(--dgc-text);\n}\n\n.dgc-menu-empty {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 26px 12px;\n  color: var(--dgc-muted);\n  font-size: 12px;\n  text-align: center;\n}\n\n.dgc-live-url-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 8px 12px;\n  border-top: 1px solid var(--dgc-border);\n  font-size: 12px;\n  flex: none;\n}\n\n.dgc-live-chip {\n  position: fixed;\n  left: 14px;\n  bottom: 14px;\n  z-index: 4001;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  max-width: min(420px, calc(100vw - 28px));\n  padding: 7px 8px 7px 11px;\n  border: 1px solid var(--dgc-border-strong);\n  border-radius: 10px;\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  box-shadow: 0 12px 36px color-mix(in srgb, var(--dgc-text) 18%, transparent);\n  font-family: var(--dgc-font);\n  font-size: 12px;\n}\n\n.dgc-live-chip-title {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 170px;\n}\n\n/* ── viewer overlay: real DSH Desktop look-alike ─────────────────────────── */\n/* Geometry/tokens measured from the live DSH Desktop 0.2.1-rc.2 client:\n   sidebar 280px (#dsw-specific-sidebar-fill), 76px conversation header,\n   centered column clamp(680px, 64% of main, 920px), 20px user bubble,\n   14/24 markdown, compact process rows, 28px-radius composer card. */\n\n.dgc-viewer-overlay {\n  --dgc-bg: var(--dsw-alias-bg-base);\n  --dgc-sidebar: var(--dsw-specific-sidebar-fill);\n  --dgc-font: var(--dsw-font-family, system-ui, -apple-system, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif);\n  --dgc-mono: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace);\n  position: fixed;\n  inset: 0;\n  z-index: 3000;\n  display: flex;\n  overflow: hidden;\n  background: var(--dsw-alias-bg-base, var(--dsw-alias-bg-layer-1));\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dgc-font);\n  font-size: 14px;\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n}\n\n.dgc-viewer-overlay .dgc-icon {\n  color: inherit;\n}\n\n/* ── sidebar ────────────────────────────────────────────────────────────── */\n\n.dgc-fake-sidebar {\n  display: flex;\n  flex-direction: column;\n  width: 280px;\n  min-width: 0;\n  height: 100%;\n  padding: calc(6px + var(--dsh-frame-top-clearance, 0px)) 12px 6px;\n  background: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-layer-1));\n  color: var(--dsw-alias-label-primary);\n  flex: none;\n}\n\n.dgc-fake-logo-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  height: 40px;\n  flex: none;\n  margin: 0;\n  padding: 0;\n  overflow: hidden;\n}\n\n.dgc-fake-brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  height: 24px;\n  overflow: hidden;\n  flex: 1;\n}\n\n.dgc-fake-brand-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  height: 24px;\n}\n\n.dgc-fake-brand-mark svg {\n  display: block;\n  width: 24px;\n  height: auto;\n}\n\n.dgc-fake-brand-name {\n  display: inline-flex;\n  align-items: center;\n  min-width: 0;\n  height: 24px;\n}\n\n.dgc-fake-brand-name svg {\n  display: block;\n  width: 156px;\n  height: 24px;\n  max-width: 100%;\n}\n\n.dgc-fake-icon-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  flex: none;\n  padding: 0;\n  border: 0;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n}\n\n.dgc-fake-icon-btn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-fake-new {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 38px;\n  flex: none;\n  margin: 8px 2px 12px 0;\n  padding: 8px 12px;\n  border: 0.8px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-button-elevated-fill, #43454a);\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 22px;\n  cursor: pointer;\n  position: relative;\n  overflow: hidden;\n}\n\n.dgc-fake-new:hover {\n  background: var(--dsw-alias-button-floating-hover, color-mix(in srgb, var(--dsw-alias-button-elevated-fill, #43454a) 86%, var(--dsw-alias-label-primary)));\n}\n\n.dgc-fake-new:active {\n  transform: translateY(0.5px);\n}\n\n.dgc-fake-new-label {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.dgc-fake-panels {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  flex: none;\n  margin-bottom: 8px;\n}\n\n.dgc-fake-nav-item {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-height: 36px;\n  margin: 0 2px;\n  padding: 7px 8px;\n  border: 0;\n  border-radius: var(--dsw-radius-md, 12px);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 14px;\n  line-height: 22px;\n  text-align: left;\n  cursor: pointer;\n}\n\n.dgc-fake-nav-item .dgc-icon {\n  color: currentColor;\n}\n\n.dgc-fake-nav-item:hover,\n.dgc-fake-nav-item.is-active {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-fake-nav-label {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dgc-fake-nav-manage {\n  color: var(--dsw-alias-label-secondary);\n  margin-top: 2px;\n}\n\n.dgc-fake-nav-manage:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-fake-workspace {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-height: 0;\n  min-width: 0;\n}\n\n.dgc-fake-section-head {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 36px;\n  flex: none;\n  margin: 2px 0 4px;\n  padding-left: 4px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dgc-fake-section-label {\n  flex: none;\n  font-size: 14px;\n  line-height: 20px;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dgc-fake-search {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 0;\n  flex: 1;\n  min-width: 0;\n  height: 30px;\n  margin-inline: -2px;\n  padding: 0 4px 0 2px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: transparent;\n  color: var(--dsw-alias-label-caption);\n  cursor: text;\n}\n\n.dgc-fake-search:focus-within,\n.dgc-fake-search.has-value {\n  border-color: var(--dsw-alias-border-l3);\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-fake-search > .dgc-icon {\n  flex: none;\n  width: 24px;\n}\n\n.dgc-fake-search input {\n  flex: 1;\n  min-width: 0;\n  height: 28px;\n  padding: 0;\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 13px;\n  line-height: 18px;\n}\n\n.dgc-fake-search input::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dgc-fake-sessions {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 0 0 16px;\n  scrollbar-width: thin;\n  scrollbar-gutter: stable;\n}\n\n.dgc-fake-side-note {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 20px 10px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 13px;\n  line-height: 20px;\n  text-align: center;\n}\n\n.dgc-fake-group {\n  margin-top: 2px;\n}\n\n.dgc-fake-group + .dgc-fake-group {\n  margin-top: 4px;\n}\n\n.dgc-fake-group-head {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  height: 34px;\n  padding: 0 8px;\n  border-radius: var(--dsw-radius-md, 12px);\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  line-height: 20px;\n  user-select: none;\n}\n\n.dgc-fake-group-head .dgc-icon {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dgc-fake-group-title {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dgc-fake-session {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 0;\n  width: 100%;\n  height: 32px;\n  margin-top: 2px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: var(--dsw-radius-md, 12px);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.dgc-fake-session:hover,\n.dgc-fake-session.is-active {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dgc-fake-session-dot {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  height: 20px;\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dgc-fake-session-dot::before {\n  content: \"\";\n  width: 8px;\n  height: 8px;\n  box-sizing: border-box;\n  border: 1.5px solid currentColor;\n  border-radius: 50%;\n  opacity: 0.85;\n}\n\n.dgc-fake-session.is-active .dgc-fake-session-dot {\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.dgc-fake-session-title {\n  flex: 1;\n  min-width: 0;\n  margin: 0 6px 0 4px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 14px;\n  line-height: 20px;\n  color: inherit;\n}\n\n.dgc-fake-session-subs {\n  flex: none;\n  margin-left: 2px;\n  color: var(--dsw-alias-label-caption);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.dgc-fake-session-time {\n  flex: none;\n  margin-left: 6px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  line-height: 16px;\n  white-space: nowrap;\n}\n\n.dgc-fake-foot {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: none;\n  margin-top: 4px;\n  padding-top: 6px;\n}\n\n.dgc-fake-switch {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 44px;\n  padding: 5px 8px;\n  border: 0;\n  border-radius: var(--dsw-radius-md, 12px);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.dgc-fake-switch:hover,\n.dgc-fake-switch.is-open {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dgc-fake-switch-icon {\n  display: grid;\n  place-items: center;\n  width: 22px;\n  height: 28px;\n  flex: none;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-fake-switch-text {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  flex: 1;\n  min-width: 0;\n}\n\n.dgc-fake-switch-text strong {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 13.5px;\n  font-weight: 500;\n  line-height: 20px;\n}\n\n.dgc-fake-switch-sub {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 15px;\n}\n\n.dgc-fake-switch > .dgc-icon {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dgc-fake-foot-note {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 2px 8px 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.dgc-fake-foot-ro {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dgc-fake-exit-link {\n  flex: none;\n  padding: 2px 6px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 11px;\n  line-height: 16px;\n  cursor: pointer;\n}\n\n.dgc-fake-exit-link:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n/* ── main area / overlays ───────────────────────────────────────────────── */\n\n.dgc-viewer-main {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  height: 100%;\n  overflow: hidden;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-viewer-menu-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 3400;\n  background: transparent;\n}\n\n.dgc-viewer-env-menu {\n  position: fixed;\n  left: 12px;\n  bottom: 86px;\n  z-index: 3500;\n  display: flex;\n  flex-direction: column;\n  width: 380px;\n  max-width: calc(100vw - 24px);\n  max-height: min(72vh, 620px);\n  border: 1px solid var(--dsw-alias-border-l3, var(--dgc-border-strong));\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-bg-layer-1, var(--dgc-surface));\n  color: var(--dsw-alias-label-primary);\n  box-shadow: 0 18px 55px rgba(0, 0, 0, 0.35);\n  font-family: var(--dgc-font);\n  font-size: 13px;\n  line-height: 1.5;\n  overflow: hidden;\n}\n\n.dgc-viewer-error {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  flex: 1;\n  min-height: 260px;\n  padding: 40px 24px;\n  color: var(--dsw-alias-label-tertiary);\n  text-align: center;\n  font-size: 13px;\n  line-height: 20px;\n}\n\n/* ── generic pane (overview / plugins / skills / settings) ──────────────── */\n\n.dgc-pane {\n  height: 100%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-pane-head {\n  box-sizing: border-box;\n  flex: none;\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  flex-wrap: wrap;\n  padding: calc(16px + var(--dsh-frame-top-clearance, 0px)) 28px 14px 28px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.dgc-pane-head-text {\n  min-width: 0;\n  flex: 1;\n}\n\n.dgc-pane-eyebrow {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  font-weight: 400;\n  line-height: 18px;\n}\n\n.dgc-pane-head h2 {\n  margin: 2px 0 0;\n  font-size: 20px;\n  font-weight: 600;\n  line-height: 28px;\n  overflow-wrap: anywhere;\n}\n\n.dgc-viewer-overlay .dgc-pane-desc {\n  margin: 4px 0 0;\n  max-width: 780px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dgc-pane-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  flex: none;\n  padding-top: 4px;\n}\n\n.dgc-pane-body {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 18px 28px 44px;\n  scrollbar-width: thin;\n}\n\n.dgc-pane-body > * {\n  max-width: 960px;\n}\n\n.dgc-pane-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin: 0 0 12px;\n  flex-wrap: wrap;\n}\n\n.dgc-pane-count {\n  font-size: 12px;\n  line-height: 20px;\n  white-space: nowrap;\n}\n\n.dgc-search-field {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex: 1;\n  max-width: 360px;\n  min-width: min(220px, 100%);\n  height: 34px;\n  padding: 0 10px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: transparent;\n  color: var(--dsw-alias-label-caption);\n}\n\n.dgc-search-field:focus-within {\n  border-color: var(--dsw-alias-border-l3);\n}\n\n.dgc-search-field > input {\n  flex: 1;\n  min-width: 0;\n  padding: 0;\n  border: 0;\n  outline: none;\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dgc-search-field > input::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* overview */\n\n.dgc-overview-badges {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-bottom: 8px;\n  font-size: 12px;\n}\n\n.dgc-stat-strip {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px 40px;\n  padding: 4px 0 18px;\n  margin-bottom: 18px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.dgc-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 72px;\n}\n\n.dgc-stat strong {\n  font-size: 22px;\n  font-weight: 600;\n  line-height: 28px;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-stat span {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.dgc-overview-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 14px;\n}\n\n.dgc-overview-card {\n  min-width: 0;\n}\n\n.dgc-vcard {\n  min-width: 0;\n  padding: 16px 20px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.dgc-vcard h4 {\n  margin: 0 0 10px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 20px;\n}\n\n.dgc-viewer-overlay .dgc-overview-line {\n  margin: 0 0 8px;\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dgc-overview-shortcuts {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-top: 12px;\n}\n\n.dgc-viewer-overlay .dgc-path-text {\n  margin: 0 0 8px;\n  padding: 8px 10px;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: var(--dsw-alias-markdown-code-block);\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--dgc-mono);\n  font-size: 11.5px;\n  line-height: 18px;\n  overflow-wrap: anywhere;\n}\n\n.dgc-home-list {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 8px;\n  font-size: 12px;\n}\n\n.dgc-home-list code {\n  display: block;\n  color: var(--dsw-alias-label-tertiary);\n  font-family: var(--dgc-mono);\n  font-size: 11px;\n  line-height: 16px;\n  overflow-wrap: anywhere;\n}\n\n/* ── chat ───────────────────────────────────────────────────────────────── */\n\n.dgc-chat {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-chat-head {\n  box-sizing: border-box;\n  flex: none;\n  display: flex;\n  flex-direction: column;\n  min-height: 76px;\n  padding: calc(10px + var(--dsh-frame-top-clearance, 0px)) 28px 0 20px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l3);\n  background: var(--dsw-alias-bg-base);\n}\n\n.dgc-chat-title-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 30px;\n  min-width: 0;\n}\n\n.dgc-chat-title-cluster {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1;\n  min-width: 0;\n}\n\n.dgc-chat-title {\n  margin: 0;\n  padding: 4px 8px;\n  border-radius: var(--dsw-radius-md, 12px);\n  max-width: min(420px, 100%);\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 20px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.dgc-chat-head-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 0 1 auto;\n}\n\n.dgc-chat-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 240px;\n  height: 22px;\n  padding: 0 4px 0 0;\n  border-radius: var(--dsw-radius-xs, 4px);\n  background: var(--dsw-alias-fill-tsp-secondary, transparent);\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 22px;\n  white-space: nowrap;\n  overflow: hidden;\n}\n\n.dgc-chat-chip .dgc-icon {\n  flex: none;\n  opacity: 0.7;\n}\n\n.dgc-chat-chip-text {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dgc-chat-cwd {\n  max-width: 280px;\n}\n\n.dgc-chat-head-utilities {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: none;\n  margin-left: 8px;\n}\n\n.dgc-chat-ro {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 24px;\n  padding: 0 8px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 24px;\n  white-space: nowrap;\n}\n\n.dgc-chat-tabs {\n  display: flex;\n  gap: 36px;\n  margin-top: 10px;\n  padding-left: 8px;\n  flex: none;\n}\n\n.dgc-chat-tab {\n  position: relative;\n  padding: 0 0 9px;\n  border: 0;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  font-family: inherit;\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 16px;\n  cursor: pointer;\n}\n\n.dgc-chat-tab::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: -1px;\n  height: 2px;\n  border-radius: 2px;\n  background: transparent;\n}\n\n.dgc-chat-tab:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-chat-tab.is-active {\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.dgc-chat-tab.is-active::after {\n  background: var(--dsw-alias-state-business-primary);\n}\n\n.dgc-chat-body {\n  position: relative;\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  container-type: inline-size;\n  --dgc-col-w: clamp(680px, 64cqw, 920px);\n}\n\n.dgc-chat-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 16px 32px 0;\n  scrollbar-gutter: stable;\n  scrollbar-width: thin;\n  overscroll-behavior: contain;\n}\n\n.dgc-chat-column {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  max-width: var(--dgc-col-w);\n  margin: 0 auto;\n}\n\n.dgc-chat-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n\n.dgc-chat-item {\n  min-width: 0;\n}\n\n.dgc-chat-user {\n  margin-top: 10px;\n  margin-bottom: 8px;\n}\n\n.dgc-chat-list > .dgc-chat-user:first-child {\n  margin-top: 0;\n}\n\n.dgc-load-earlier {\n  display: flex;\n  justify-content: center;\n  padding: 2px 0 10px;\n}\n\n.dgc-load-earlier-btn {\n  height: 30px;\n  padding: 5px 12px;\n  border: 0;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: var(--dsw-alias-bg-layer-2, #2c2c2e);\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 13px;\n  line-height: 20px;\n  cursor: pointer;\n}\n\n.dgc-load-earlier-btn:hover:not(:disabled) {\n  background: var(--dsw-alias-bg-layer-3, #353638);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-load-earlier-btn:disabled {\n  opacity: 0.6;\n  cursor: default;\n}\n\n.dgc-chat-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 56px 20px;\n  color: var(--dsw-alias-label-tertiary);\n  text-align: center;\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dgc-chat-end {\n  flex: none;\n  height: 132px;\n}\n\n/* user message — matches real .cJsG2q_userRow / .cJsG2q_bubble */\n\n.dgc-user-row {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 6px;\n  min-width: 0;\n}\n\n.dgc-user-stack {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n  min-width: 0;\n  max-width: 70.2%;\n}\n\n.dgc-user-bubble {\n  max-width: 100%;\n  padding: 10px 16px;\n  border-radius: var(--dsw-radius-xl, 20px);\n  background: var(--dsw-specific-bubble, #2c2c2e);\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  line-height: 22px;\n  white-space: pre-wrap;\n  word-break: break-word;\n  overflow-wrap: anywhere;\n}\n\n.dgc-user-text {\n  white-space: pre-wrap;\n  word-break: break-word;\n  overflow-wrap: anywhere;\n}\n\n.dgc-user-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 28px;\n}\n\n.dgc-user-time {\n  padding-right: 12px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 13px;\n  line-height: 24px;\n  white-space: nowrap;\n}\n\n.dgc-user-copy {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  padding: 6px;\n  border: 0;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n}\n\n.dgc-user-copy:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-user-images {\n  justify-content: flex-end;\n  margin-top: 0;\n}\n\n/* answer + per-turn process group (real DSH: folded process row, visible response) */\n\n.dgc-chat-answer {\n  min-width: 0;\n  margin: 0;\n}\n\n.dgc-chat-step {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n\n.dgc-process {\n  min-width: 0;\n  margin: 2px 0 0;\n}\n\n.dgc-process > summary {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  width: 100%;\n  min-height: 33px;\n  margin: 0;\n  padding: 0 2px 8px;\n  border: 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: 14px;\n  line-height: 24px;\n  list-style: none;\n  text-align: left;\n  cursor: pointer;\n  user-select: none;\n}\n\n.dgc-process > summary::-webkit-details-marker {\n  display: none;\n}\n\n.dgc-process > summary:hover {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-process[open] > summary {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-process-leading {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  height: 16px;\n  flex: none;\n  margin-right: 6px;\n  color: inherit;\n}\n\n.dgc-process-label {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: inherit;\n  font-size: 14px;\n  line-height: 24px;\n}\n\n.dgc-process-chevron {\n  flex: none;\n  margin-left: 4px;\n  color: var(--dsw-alias-label-caption);\n  transition: transform 0.15s ease;\n}\n\n.dgc-process[open] > summary .dgc-process-chevron {\n  transform: rotate(180deg);\n}\n\n.dgc-process-body {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n  padding: 8px 0 4px;\n}\n\n.dgc-assistant-text {\n  min-width: 0;\n}\n\n/* reasoning row — matches real _3GBCTG (icon + 思考 + dot + summary + chevron) */\n\n.dgc-thinking {\n  margin: 0;\n  min-width: 0;\n}\n\n.dgc-thinking > summary,\n.dgc-tool-card > summary {\n  display: flex;\n  align-items: center;\n  min-height: 24px;\n  margin: 0 -4px;\n  padding: 2px 4px;\n  border-radius: var(--dsw-radius-sm, 8px);\n  list-style: none;\n  cursor: pointer;\n  user-select: none;\n}\n\n.dgc-thinking > summary {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dgc-thinking > summary:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-thinking > summary::-webkit-details-marker,\n.dgc-tool-card > summary::-webkit-details-marker {\n  display: none;\n}\n\n.dgc-thinking-leading,\n.dgc-tool-leading {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 16px;\n  height: 16px;\n  flex: none;\n  margin-right: 6px;\n  color: inherit;\n}\n\n.dgc-thinking-title {\n  flex: none;\n  color: inherit;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 24px;\n  white-space: nowrap;\n}\n\n.dgc-thinking-dot,\n.dgc-tool-sep {\n  flex: none;\n  width: 2px;\n  height: 2px;\n  margin: 0 8px;\n  border-radius: 1px;\n  background: var(--dsw-alias-label-caption);\n}\n\n.dgc-thinking-summary {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: inherit;\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dgc-details-chevron {\n  flex: none;\n  margin-left: auto;\n  padding-left: 8px;\n  color: var(--dsw-alias-label-caption);\n  transition: transform 0.15s ease;\n}\n\n.dgc-tool-card > summary .dgc-details-chevron {\n  margin-left: 8px;\n  padding-left: 0;\n}\n\ndetails[open] > summary .dgc-details-chevron {\n  transform: rotate(180deg);\n}\n\n.dgc-thinking[open] > summary .dgc-thinking-summary,\n.dgc-thinking[open] > summary .dgc-thinking-dot {\n  display: none;\n}\n\n.dgc-thinking-body {\n  min-width: 0;\n  padding: 4px 0 6px 22px;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-thinking-body .dgc-md {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13.5px;\n  line-height: 22px;\n}\n\n.dgc-thinking-body .dgc-md p {\n  margin: 10px 0;\n}\n\n/* tool call row — matches real pFy1Ka (14px title + 2px dot + 13px summary) */\n\n.dgc-tool-card {\n  margin: 0;\n  min-width: 0;\n  border: 0;\n  background: transparent;\n}\n\n.dgc-tool-card > summary {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 14px;\n  line-height: 24px;\n}\n\n.dgc-tool-card > summary:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-tool-card[open] > summary {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-tool-title {\n  flex: none;\n  color: inherit;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 24px;\n  white-space: nowrap;\n}\n\n.dgc-tool-card[open] .dgc-tool-title {\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-tool-card.is-error .dgc-tool-title {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.dgc-tool-brief {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: inherit;\n  font-size: 13px;\n  line-height: 24px;\n}\n\n.dgc-tool-fail {\n  flex: none;\n  margin-left: 8px;\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 12px;\n  line-height: 24px;\n  white-space: nowrap;\n}\n\n.dgc-tool-body {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 4px 0 8px 22px;\n  min-width: 0;\n}\n\n.dgc-tool-meta {\n  color: var(--dsw-alias-label-caption);\n  font-size: 11.5px;\n  line-height: 16px;\n}\n\n.dgc-tool-section {\n  min-width: 0;\n}\n\n.dgc-tool-label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 4px;\n  color: var(--dsw-alias-label-caption);\n  font-size: 12px;\n  font-weight: 400;\n  line-height: 18px;\n}\n\n.dgc-tool-truncated {\n  margin-top: 0;\n  font-size: 11px;\n}\n\n.dgc-tool-pre {\n  max-height: 300px;\n  margin: 0;\n  padding: 12px 16px;\n  overflow: auto;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-markdown-code-block);\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--dgc-mono);\n  font-size: 12px;\n  line-height: 18px;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  scrollbar-width: thin;\n}\n\n.dgc-tool-pre code {\n  font-family: inherit;\n}\n\n.dgc-tool-nodata {\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.dgc-chat-notice {\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  gap: 6px;\n  max-width: 92%;\n  margin: 2px auto;\n  padding: 4px 10px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n  text-align: center;\n}\n\n.dgc-chat-notice-label {\n  color: var(--dsw-alias-label-tertiary);\n  font-weight: 600;\n  white-space: nowrap;\n}\n\n.dgc-chat-notice-text {\n  min-width: 0;\n  text-align: left;\n  overflow-wrap: anywhere;\n}\n\n/* markdown — real DSH typography (mirrors ._markdown_1ypvv_5) */\n\n.dgc-md {\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  font-size: 14px;\n  line-height: 24px;\n  overflow-wrap: anywhere;\n}\n\n.dgc-md strong {\n  font-weight: 600;\n}\n\n.dgc-md > :first-child,\n.dgc-md > :first-child > :first-child {\n  margin-top: 0 !important;\n}\n\n.dgc-md > :last-child,\n.dgc-md > :last-child > :last-child {\n  margin-bottom: 0 !important;\n}\n\n.dgc-viewer-overlay .dgc-md-p {\n  margin: 16px 0;\n  white-space: pre-wrap;\n}\n\n.dgc-viewer-overlay .dgc-md-h {\n  font-weight: 700;\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-viewer-overlay .dgc-md-h1 {\n  margin: 32px 0 16px;\n  font-size: 21px;\n  line-height: 30px;\n}\n\n.dgc-viewer-overlay .dgc-md-h2 {\n  margin: 32px 0 16px;\n  font-size: 19px;\n  line-height: 28px;\n}\n\n.dgc-viewer-overlay .dgc-md-h3 {\n  margin: 32px 0 16px;\n  font-size: 18px;\n  line-height: 26px;\n}\n\n.dgc-viewer-overlay .dgc-md-h4 {\n  margin: 16px 0;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 24px;\n}\n\n.dgc-viewer-overlay .dgc-md-h5,\n.dgc-viewer-overlay .dgc-md-h6 {\n  margin: 16px 0;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 24px;\n}\n\n.dgc-md ol,\n.dgc-md ul {\n  margin: 16px 0;\n  padding-left: 18px;\n}\n\n.dgc-md li {\n  white-space: pre-wrap;\n}\n\n.dgc-md li:not(:first-child) {\n  margin-top: 6px;\n}\n\n.dgc-md li::marker {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-md li > ul,\n.dgc-md li > ol {\n  margin-top: 4px;\n  margin-bottom: 0;\n}\n\n.dgc-md blockquote {\n  margin: 16px 0 0;\n  padding-left: 14px;\n  border-left: 2px solid var(--dsw-alias-label-caption);\n  color: var(--dsw-alias-label-secondary);\n  white-space: pre-wrap;\n}\n\n.dgc-md hr {\n  height: 0.5px;\n  margin: 32px 0;\n  border: 0;\n  background: var(--dsw-alias-border-l2);\n}\n\n.dgc-md a {\n  color: var(--dsw-alias-link, #7aaaff);\n  font-weight: 500;\n  text-decoration: none;\n}\n\n.dgc-md a:hover,\n.dgc-md a:focus {\n  outline: none;\n  text-decoration: underline dotted var(--dsw-alias-link, #7aaaff);\n  text-underline-offset: 3px;\n}\n\n.dgc-md-filelink {\n  color: var(--dsw-alias-link, #7aaaff);\n  font-weight: 500;\n  cursor: default;\n}\n\n.dgc-md-code {\n  display: inline-flex;\n  align-items: center;\n  box-sizing: border-box;\n  padding: 0 5px;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: var(--dsw-alias-markdown-inline-code);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dgc-mono);\n  font-size: 0.875em;\n  line-height: 1.55;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n\n.dgc-md-pre {\n  max-height: 480px;\n  margin: 16px 0;\n  padding: 12px 16px;\n  overflow: auto;\n  border: 0.5px solid var(--dsw-alias-border-l1);\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-markdown-code-block);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dgc-mono);\n  font-size: 12.5px;\n  line-height: 20px;\n  white-space: pre;\n  scrollbar-width: thin;\n}\n\n.dgc-md-pre code {\n  font-family: inherit;\n}\n\n.dgc-md-tablewrap {\n  max-width: 100%;\n  margin: 16px 0;\n  overflow-x: auto;\n  overscroll-behavior-x: contain;\n  scrollbar-width: thin;\n}\n\n.dgc-md-table {\n  width: max-content;\n  max-width: max-content;\n  border-collapse: collapse;\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.dgc-md-table th {\n  max-width: min(30vw, 320px);\n  min-width: 100px;\n  padding: 10px 16px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l3);\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 20px;\n  text-align: start;\n  white-space: pre-wrap;\n}\n\n.dgc-md-table td {\n  max-width: min(30vw, 320px);\n  min-width: 100px;\n  padding: 10px 16px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n  vertical-align: top;\n  white-space: pre-wrap;\n}\n\n.dgc-md-table th:first-child,\n.dgc-md-table td:first-child {\n  padding-left: 0;\n}\n\n.dgc-md-table td:last-child {\n  padding-right: 0;\n}\n\n.dgc-md-table code {\n  font-size: 11px;\n}\n\n/* read-only look-alike composer — real .RlGAzG_card (712px, 28px radius) */\n\n.dgc-composer-seat {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 5;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 28px 16px 4px;\n  background: linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-base) 0%, transparent) 0px, var(--dsw-alias-bg-base) 36px);\n  pointer-events: none;\n}\n\n.dgc-composer-card {\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n  max-width: calc(var(--dgc-col-w) + 32px);\n  padding-top: 8px;\n  border-radius: var(--dsw-radius-panel, 28px);\n  background: var(--dsw-specific-input-major, #2c2c2e);\n  box-shadow: var(--dsw-elevation-soft, 0 0 0 0.5px rgba(255, 255, 255, 0.2), 0 4px 16px rgba(0, 0, 0, 0.03));\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  line-height: 24px;\n}\n\n.dgc-composer-input {\n  min-height: 36px;\n  padding: 4px 8px 0 14px;\n}\n\n.dgc-composer-placeholder {\n  display: block;\n  color: var(--dsw-alias-label-caption);\n  font-size: 14px;\n  line-height: 24px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.dgc-composer-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-width: 0;\n  padding: 2px 8px 6px;\n}\n\n.dgc-composer-left {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n}\n\n.dgc-composer-add {\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  flex: none;\n  border-radius: 999px;\n  background: var(--dsw-specific-selector, #353638);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-composer-mode {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 20px;\n  white-space: nowrap;\n}\n\n.dgc-composer-right {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n}\n\n.dgc-composer-model {\n  max-width: 240px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 20px;\n}\n\n.dgc-composer-effort {\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 20px;\n  white-space: nowrap;\n}\n\n.dgc-composer-send {\n  display: grid;\n  place-items: center;\n  width: 34px;\n  height: 34px;\n  flex: none;\n  border-radius: 999px;\n  background: var(--dsw-alias-button-info-fill, #7aaaff);\n  color: #fff;\n  opacity: 0.86;\n  transform: translateY(-2px);\n}\n\n.dgc-composer-status {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 4px 18px;\n  width: 100%;\n  max-width: calc(var(--dgc-col-w) + 32px);\n  padding: 3px 0 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.dgc-composer-stat {\n  white-space: nowrap;\n}\n\n/* ── plugin / skill rows, settings ─────────────────────────────────────── */\n\n.dgc-list {\n  display: flex;\n  flex-direction: column;\n  max-width: 960px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-bg-layer-1);\n  overflow: hidden;\n}\n\n.dgc-list-row {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 14px 16px;\n  border: 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: 0;\n  background: transparent;\n  min-width: 0;\n}\n\n.dgc-list-row:last-child {\n  border-bottom: 0;\n}\n\n.dgc-list-icon {\n  display: grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  flex: none;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dgc-list-open {\n  display: grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  flex: none;\n  padding: 0;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n}\n\n.dgc-list-open:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.dgc-list-main {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  flex: 1;\n  min-width: 0;\n}\n\n.dgc-list-main-btn {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.dgc-list-title-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n\n.dgc-list-title {\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 20px;\n  overflow-wrap: anywhere;\n}\n\n.dgc-list-version {\n  color: var(--dsw-alias-label-tertiary);\n  font-family: var(--dgc-mono);\n  font-size: 11px;\n  line-height: 18px;\n}\n\n.dgc-list-desc {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  line-height: 20px;\n  overflow-wrap: anywhere;\n}\n\n.dgc-list-meta {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11.5px;\n  line-height: 16px;\n  overflow-wrap: anywhere;\n}\n\n.dgc-list-switch {\n  flex: none;\n  padding-top: 2px;\n}\n\n.dgc-skill-detail {\n  max-width: 820px;\n  padding: 20px 24px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.dgc-skill-detail-head {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin-bottom: 12px;\n  padding-bottom: 10px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  font-weight: 400;\n  line-height: 18px;\n}\n\n.dgc-settings-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 14px;\n  max-width: 960px;\n}\n\n.dgc-settings-card {\n  min-width: 0;\n}\n\n.dgc-setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  flex-wrap: wrap;\n  padding: 10px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l1);\n}\n\n.dgc-setting-row:last-of-type {\n  border-bottom: 0;\n}\n\n.dgc-setting-label {\n  font-size: 13.5px;\n  font-weight: 400;\n  line-height: 20px;\n}\n\n.dgc-kv {\n  display: grid;\n  grid-template-columns: max-content minmax(0, 1fr);\n  gap: 8px 12px;\n  align-items: start;\n  font-size: 12.5px;\n  line-height: 18px;\n}\n\n.dgc-kv-key {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dgc-kv-value {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n/* viewer image cards */\n\n.dgc-viewer-overlay .dgc-image-btn {\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n}\n\n.dgc-viewer-overlay .dgc-image-loading,\n.dgc-viewer-overlay .dgc-image-fallback {\n  border: 0.5px dashed var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* focus */\n\n.dgc-fake-new:focus-visible,\n.dgc-fake-nav-item:focus-visible,\n.dgc-fake-session:focus-visible,\n.dgc-fake-switch:focus-visible,\n.dgc-fake-icon-btn:focus-visible,\n.dgc-fake-exit-link:focus-visible,\n.dgc-chat-tab:focus-visible,\n.dgc-user-copy:focus-visible,\n.dgc-load-earlier-btn:focus-visible,\n.dgc-tool-card > summary:focus-visible,\n.dgc-thinking > summary:focus-visible,\n.dgc-process > summary:focus-visible,\n.dgc-list-main-btn:focus-visible,\n.dgc-list-open:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n\n/* scrollbars */\n\n.dgc-chat-scroll::-webkit-scrollbar,\n.dgc-fake-sessions::-webkit-scrollbar,\n.dgc-pane-body::-webkit-scrollbar,\n.dgc-tool-pre::-webkit-scrollbar,\n.dgc-md-pre::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n\n.dgc-chat-scroll::-webkit-scrollbar-thumb,\n.dgc-fake-sessions::-webkit-scrollbar-thumb,\n.dgc-pane-body::-webkit-scrollbar-thumb,\n.dgc-tool-pre::-webkit-scrollbar-thumb,\n.dgc-md-pre::-webkit-scrollbar-thumb {\n  border-radius: 3px;\n  background: var(--dsw-alias-scrollbar-bg-l2, var(--dsw-alias-border-l2));\n}\n\n.dgc-chat-scroll::-webkit-scrollbar-track,\n.dgc-fake-sessions::-webkit-scrollbar-track,\n.dgc-pane-body::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n@media (max-width: 1080px) {\n  .dgc-chat-body {\n    --dgc-col-w: min(calc(100cqw - 32px), 920px);\n  }\n\n  .dgc-chat-head {\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n\n  .dgc-chat-scroll {\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n\n  .dgc-pane-head {\n    padding-left: 20px;\n    padding-right: 20px;\n  }\n\n  .dgc-pane-body {\n    padding-left: 20px;\n    padding-right: 20px;\n  }\n\n  .dgc-manager {\n    padding: calc(16px + var(--dsh-frame-top-clearance, 0px)) 20px 36px max(20px, var(--dsh-frame-leading-clearance, 0px));\n  }\n}\n\n@media (max-width: 860px) {\n  .dgc-overview-grid,\n  .dgc-settings-grid,\n  .dgc-preset-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .dgc-fake-sidebar {\n    width: 232px;\n  }\n\n  .dgc-chat-head-actions {\n    display: none;\n  }\n}\n\n@media (max-width: 720px) {\n  .dgc-field.dgc-field-title {\n    flex: 1 1 100%;\n    width: 100%;\n  }\n\n  .dgc-section-sub {\n    margin-left: 0;\n    flex-basis: 100%;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dgc-manager *,\n  .dgc-viewer-overlay *,\n  .dgc-switch-root *,\n  .dgc-switch-menu *,\n  .dgc-viewer-env-menu *,\n  .dgc-modal-backdrop *,\n  .dgc-live-chip *,\n  .dgc-toast * {\n    transition: none !important;\n    animation: none !important;\n  }\n}\n\n\n/* ── 60-placement.css ─────────────────────────────────────────────────────────── */\n/* DSH 模拟容器 · 入口位置 strip + embedded settings section */\n\n.dgc-prefs-bar {\n  margin-bottom: 12px;\n  padding: 10px 14px;\n}\n\n.dgc-prefs-inline {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.dgc-prefs-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--dgc-text);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.4;\n  white-space: nowrap;\n}\n\n.dgc-prefs-label .dgc-icon {\n  color: var(--dgc-muted);\n}\n\n.dgc-prefs-hint {\n  min-width: 0;\n  color: var(--dgc-muted);\n  font-size: 12px;\n  line-height: 1.45;\n}\n\n.dgc-placement-saving {\n  flex: none;\n  color: var(--dgc-muted);\n  font-size: 12px;\n  white-space: nowrap;\n}\n\n.dgc-placement-options {\n  flex: none;\n}\n\n.dgc-placement-options > button {\n  min-height: 28px;\n  padding: 4px 12px;\n  font-size: 12.5px;\n}\n\n.dgc-placement-options > button:disabled {\n  cursor: default;\n  opacity: 0.72;\n}\n\n.dgc-placement-options > button:focus-visible {\n  outline: 2px solid var(--dgc-focus, var(--dgc-accent));\n  outline-offset: 1px;\n}\n\n/* ── embedded manager inside the real DSH Settings modal ─────────────────── */\n\n.dgc-settings-section {\n  width: 100%;\n  max-width: 700px;\n  min-width: 0;\n}\n\n.dgc-manager.dgc-manager-embedded {\n  width: 100%;\n  max-width: 700px;\n  height: auto;\n  min-height: 0;\n  margin: 0 auto;\n  padding: 2px 0 18px;\n  overflow: visible;\n  background: transparent;\n  scrollbar-width: auto;\n}\n\n.dgc-manager-embedded .dgc-manager-inner {\n  max-width: none;\n}\n\n.dgc-manager-embedded .dgc-manager-head {\n  margin-bottom: 14px;\n}\n\n.dgc-manager-embedded .dgc-brand-icon {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n}\n\n.dgc-manager-embedded .dgc-brand h1 {\n  font-size: 19px;\n}\n\n.dgc-manager-embedded .dgc-brand p {\n  font-size: 12.5px;\n}\n\n.dgc-manager-embedded .dgc-compose,\n.dgc-manager-embedded .dgc-prefs-bar,\n.dgc-manager-embedded .dgc-env-card {\n  min-width: 0;\n}\n\n\n/* ── 70-zip.css ─────────────────────────────────────────────────────────── */\n/* DSH 模拟容器 · ZIP snapshot export dialog + import form tweaks */\n\n.dgc-snapshot-form .dgc-zip-export-hint {\n  margin-top: 8px;\n}\n\n.dgc-import-form .dgc-hint-danger {\n  color: var(--dgc-danger);\n}\n\n.dgc-import-form .dgc-hint-danger .dgc-icon {\n  color: var(--dgc-danger);\n}\n\n\n/* ── 80-embed.css ─────────────────────────────────────────────────────────── */\n/* ── in-window live environment embed (Desktop) ─────────────────────────── */\n\n.dgc-embed-overlay {\n  --dgc-bg: var(--dsw-alias-bg-base);\n  --dgc-surface: var(--dsw-alias-bg-layer-1);\n  --dgc-surface-2: var(--dsw-alias-bg-layer-2);\n  --dgc-surface-3: var(--dsw-alias-bg-layer-3);\n  --dgc-border: var(--dsw-alias-border-l1);\n  --dgc-border-strong: var(--dsw-alias-border-l2);\n  --dgc-text: var(--dsw-alias-label-primary);\n  --dgc-muted: var(--dsw-alias-label-secondary);\n  --dgc-faint: var(--dsw-alias-label-tertiary);\n  --dgc-accent: var(--dsw-alias-brand-primary);\n  --dgc-accent-soft: var(--dsw-alias-brand-primary-soft);\n  --dgc-primary-fill: var(--dsw-alias-button-primary-fill);\n  --dgc-primary-hover: var(--dsw-alias-button-primary-hover);\n  --dgc-danger: var(--dsw-alias-state-error-primary);\n  --dgc-success: var(--dsw-alias-state-success-primary);\n  --dgc-warn: var(--dsw-alias-state-warn-primary);\n  --dgc-hover: var(--dsw-alias-interactive-bg-hover);\n  --dgc-active: var(--dsw-alias-interactive-bg-active);\n  --dgc-code-bg: var(--dsw-alias-markdown-code-block);\n  --dgc-code-inline: var(--dsw-alias-markdown-inline-code);\n  --dgc-sidebar: var(--dsw-specific-sidebar-fill);\n  --dgc-font: var(--dsw-font-family, system-ui, -apple-system, \"Segoe UI\", \"Microsoft YaHei\", sans-serif);\n  --dgc-mono: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Consolas, \"Liberation Mono\", monospace);\n  --dgc-focus: var(--dsw-focus-ring-color);\n  --dgc-mask: var(--dsw-alias-bg-mask-drop);\n\n  /* Full-window, body-level surface that starts below the native title bar and\n     sits above every overlay at body level: viewer 3000, menus 3400/3500,\n     modals 4500, real DSH settings modal 1000, and the portaled toast (7500 is\n     raised above this embed separately). */\n  position: fixed;\n  top: var(--dsh-frame-top-clearance, 0px);\n  right: 0;\n  bottom: 0;\n  left: 0;\n  z-index: 7000;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--dgc-bg);\n  color: var(--dgc-text);\n  font-family: var(--dgc-font);\n  font-size: 14px;\n  line-height: 1.55;\n}\n\n.dgc-embed-overlay *,\n.dgc-embed-overlay *::before,\n.dgc-embed-overlay *::after {\n  box-sizing: border-box;\n}\n\n.dgc-embed-overlay button {\n  font-family: inherit;\n}\n\n.dgc-embed-overlay h2,\n.dgc-embed-overlay p {\n  margin: 0;\n}\n\n/* ToastHost is portaled to <body> (01-core.js), so this keeps stop/acquire\n   notifications visible above the live embed (7000) while it covers the page. */\n.dgc-toast {\n  z-index: 7500;\n}\n\n/* ── return bar (always above the guest, never covered by it) ────────────── */\n\n.dgc-embed-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex: none;\n  min-height: 50px;\n  padding: 8px 12px;\n  border-bottom: 1px solid var(--dgc-border);\n  background: var(--dgc-surface);\n  color: var(--dgc-text);\n  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.12);\n}\n\n.dgc-embed-bar-main {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.dgc-embed-back {\n  flex: none;\n}\n\n.dgc-embed-divider {\n  flex: none;\n  width: 1px;\n  height: 20px;\n  background: var(--dgc-border);\n}\n\n.dgc-embed-ident {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  overflow: hidden;\n}\n\n.dgc-embed-title {\n  overflow: hidden;\n  max-width: 340px;\n  color: var(--dgc-text);\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 1.3;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dgc-embed-ident .dgc-badge {\n  flex: none;\n}\n\n.dgc-embed-port {\n  flex: none;\n  padding: 1px 7px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 6px;\n  background: var(--dgc-surface-2);\n  color: var(--dgc-muted);\n  font-size: 11.5px;\n  line-height: 1.5;\n  white-space: nowrap;\n}\n\n.dgc-embed-local {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  color: var(--dgc-faint);\n  font-size: 11px;\n  white-space: nowrap;\n}\n\n.dgc-embed-bar-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: none;\n}\n\n.dgc-embed-phase {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin-right: 2px;\n  color: var(--dgc-muted);\n  font-size: 12px;\n  white-space: nowrap;\n}\n\n.dgc-embed-phase.is-error {\n  color: var(--dgc-danger);\n}\n\n.dgc-embed-stop {\n  color: var(--dgc-text);\n}\n\n/* ── stage + guest webview ───────────────────────────────────────────────── */\n\n.dgc-embed-stage {\n  position: relative;\n  flex: 1 1 auto;\n  min-width: 0;\n  min-height: 0;\n  background: var(--dgc-bg);\n}\n\n.dgc-embed-host {\n  position: absolute;\n  inset: 0;\n  min-width: 0;\n  min-height: 0;\n}\n\n.dgc-embed-webview {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  border: 0;\n  background: var(--dgc-bg);\n}\n\n/* ── loading / error cards (sit above the stage, below the return bar) ───── */\n\n.dgc-embed-state {\n  position: absolute;\n  inset: 0;\n  z-index: 2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px;\n  background: radial-gradient(1100px 520px at 50% 32%, var(--dgc-surface) 0%, var(--dgc-bg) 72%);\n}\n\n.dgc-embed-state-card {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n  max-width: 540px;\n  padding: 28px 34px;\n  border: 1px solid var(--dgc-border);\n  border-radius: 14px;\n  background: var(--dgc-surface);\n  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.32);\n  text-align: center;\n}\n\n.dgc-embed-state-card h2 {\n  color: var(--dgc-text);\n  font-size: 17px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.dgc-embed-state-text {\n  color: var(--dgc-muted);\n  font-size: 13px;\n  line-height: 1.65;\n  overflow-wrap: anywhere;\n}\n\n.dgc-embed-state-icon {\n  display: grid;\n  place-items: center;\n  width: 46px;\n  height: 46px;\n  border-radius: 12px;\n  background: var(--dgc-surface-2);\n  background: color-mix(in srgb, var(--dgc-danger) 14%, var(--dgc-surface-2));\n  color: var(--dgc-danger);\n}\n\n.dgc-embed-state-actions {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n  margin-top: 6px;\n}\n\n.dgc-embed-state-loading .dgc-embed-state-card {\n  min-width: 320px;\n}\n\n/* ── spinner ─────────────────────────────────────────────────────────────── */\n\n.dgc-embed-spinner {\n  display: inline-block;\n  flex: none;\n  border-radius: 50%;\n  border: 2px solid var(--dgc-border-strong);\n  border-top-color: var(--dgc-accent);\n  animation: dgc-embed-spin 0.8s linear infinite;\n}\n\n.dgc-embed-spinner-sm {\n  width: 12px;\n  height: 12px;\n}\n\n.dgc-embed-spinner-lg {\n  width: 28px;\n  height: 28px;\n  border-width: 3px;\n}\n\n@keyframes dgc-embed-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dgc-embed-spinner {\n    animation-duration: 2.2s;\n  }\n}\n\n/* ── narrower windows ────────────────────────────────────────────────────── */\n\n@media (max-width: 1100px) {\n  .dgc-embed-local {\n    display: none;\n  }\n\n  .dgc-embed-title {\n    max-width: 220px;\n  }\n}\n\n@media (max-width: 880px) {\n  .dgc-embed-port,\n  .dgc-embed-phase {\n    display: none;\n  }\n\n  .dgc-embed-title {\n    max-width: 150px;\n  }\n\n  .dgc-embed-bar {\n    gap: 8px;\n    padding: 8px 10px;\n  }\n\n  .dgc-embed-state {\n    padding: 18px;\n  }\n\n  .dgc-embed-state-card {\n    padding: 22px 20px;\n  }\n}\n";

// ── 00-i18n.js ──────────────────────────────────────────────────────────
const NS = 'dsh-gui-container';

const DICTS = {
  zh: {
    'app.title': 'DSH 模拟容器',
    'app.subtitle': '隔离查看其他设备的 DSH，并管理独立的 .dsh 环境与快照。',
    'common.refresh': '刷新',
    'common.refreshPage': '刷新页面',
    'common.cancel': '取消',
    'common.save': '保存',
    'common.close': '关闭',
    'common.edit': '改标题',
    'common.remove': '移出列表',
    'common.confirmRemove': '确认移出',
    'common.loading': '正在读取…',
    'common.retry': '重试',
    'common.copy': '复制',
    'common.copied': '已复制',
    'common.browse': '选择文件夹',
    'common.open': '打开',
    'common.back': '返回',
    'common.add': '添加',
    'common.search': '搜索…',
    'common.unknown': '未知',
    'kind.reference': '只读引用',
    'kind.inbox': '收件箱',
    'kind.snapshot': '快照',
    'kind.live': '隔离环境',
    'badge.readonly': '只读',
    'badge.running': '运行中',
    'badge.stopped': '未运行',
    'badge.current': '当前',
    'badge.official': '官方',
    'badge.community': '社区',
    'badge.enabled': '已启用',
    'badge.disabled': '未启用',
    'nav.userSwitch': '用户切换',
    'nav.manage': '管理容器',
    'nav.exit': '退出容器',
    'nav.chat': '会话',
    'nav.plugins': '插件',
    'nav.skills': '技能',
    'nav.settings': '设置',
    'nav.overview': '概览',
    'menu.title': '用户切换',
    'menu.hint': '选择要只读查看快照，或启动独立环境。',
    'menu.empty': '还没有环境',
    'menu.readonly': '只读查看',
    'menu.liveHint': '会在新窗口打开该隔离环境',
    'menu.openEnv': '打开环境',
    'menu.manage': '管理容器…',
    'menu.noToken': '插件刚刚加载，请刷新页面后再使用用户切换。',
    'manager.add.title': '添加环境',
    'manager.add.hint': '引用一个包含 sessions/ 的 DSH 数据目录。原文件保持原位；只读引用不会写入。',
    'manager.add.root': '数据目录',
    'manager.add.rootPlaceholder': '例如 D:\\\\backup\\\\.dsh 或 D:\\\\backup\\\\完整迁移包',
    'manager.add.titleLabel': '显示标题（可选）',
    'manager.add.titlePlaceholder': '例如 另一台电脑',
    'manager.add.mode': '方式',
    'manager.add.modeReadonly': '只读引用',
    'manager.add.modeReadonlyHint': '只索引，不改原文件',
    'manager.add.modeLive': '隔离环境 (live)',
    'manager.add.modeLiveHint': '用独立 DSH_HOME 启动真实实例',
    'manager.add.submit': '添加到列表',
    'manager.add.working': '添加中…',
    'manager.emptyRoot': '请填写数据目录的绝对路径',
    'manager.newEnv': '新建空环境',
    'manager.newEnvWorking': '创建中…',
    'manager.newEnvTitle': '新环境',
    'manager.inbox.title': '收件箱',
    'manager.inbox.desc': '把从其他设备复制来的 .dsh 数据文件夹拖进这个文件夹，然后刷新环境列表。文件夹由本插件管理；原位置不会被改动。',
    'manager.inbox.path': '收件箱路径',
    'manager.inbox.open': '打开收件箱',
    'manager.inbox.refresh': '刷新列表',
    'manager.envList': '环境列表',
    'manager.envEmpty': '环境列表为空。添加一个 DSH 数据目录，或把数据文件夹拖进收件箱。',
    'manager.summary.loading': '正在统计会话 / 插件 / 技能…',
    'manager.summary.sessions': '会话',
    'manager.summary.plugins': '启用插件',
    'manager.summary.skills': '技能',
    'manager.summary.workspaces': '工作区',
    'manager.openReadonly': '只读查看',
    'manager.start': '启动并打开',
    'manager.starting': '正在启动…',
    'manager.openWindow': '打开环境',
    'manager.stop': '停止',
    'manager.stopping': '停止中…',
    'manager.snapshot': '保存快照',
    'manager.reveal': '打开文件夹',
    'manager.remove': '移出列表',
    'manager.removeHint': '只从列表移除，不删除文件夹',
    'manager.liveStarted': '隔离环境已启动。如果新窗口没有自动打开，请点击“打开环境”。',
    'manager.liveReadOnly': '只读查看',
    'manager.titleSaved': '标题已更新',
    'manager.removed': '已移出列表，文件夹未删除',
    'manager.added': '已添加环境',
    'manager.updated': '已更新',
    'manager.snapshotDone': '快照已保存并加入环境列表',
    'manager.busy': '处理中…',
    'snapshot.title': '保存快照',
    'snapshot.for': '来源',
    'snapshot.preset': '内容范围',
    'snapshot.sessions.title': '仅会话记录',
    'snapshot.sessions.desc': '会话日志、标题缓存、工作区元数据。',
    'snapshot.essential.title': '完整必要记录',
    'snapshot.essential.desc': '会话 + 附件 + 技能 + profile 配置与清单，不含 node_modules、运行时可自动补齐的依赖。',
    'snapshot.full.title': '完整文件夹',
    'snapshot.full.desc': '整个 .dsh 文件夹，含依赖和缓存。可能很大。',
    'snapshot.credentials': '包含凭据（.credentials.yaml）',
    'snapshot.credentialsHint': '默认不导出。勾选后快照可能包含明文 API Key / Token，请只在可信位置保存。',
    'snapshot.destination': '保存位置',
    'snapshot.destinationStore': '插件快照库',
    'snapshot.destinationFolder': '导出到指定文件夹',
    'snapshot.destinationPlaceholder': '填写一个绝对路径（不能位于源目录内）',
    'snapshot.titleLabel': '快照标题（可选）',
    'snapshot.titlePlaceholder': '例如 虚拟机 · 2026-12-19',
    'snapshot.save': '保存快照',
    'snapshot.saving': '正在复制…',
    'snapshot.fullHint': '完整文件夹复制可能需要较长时间。',
    'viewer.readOnly': '只读快照 · 不会写入源数据',
    'viewer.searchPlaceholder': '搜索会话标题',
    'viewer.noSessions': '这个环境里没有找到会话记录。',
    'viewer.noMatch': '没有匹配的会话。',
    'viewer.noWorkspaces': '没有可显示的工作区',
    'viewer.loadingSessions': '正在读取会话列表…',
    'viewer.loadingSession': '正在读取会话…',
    'viewer.noSession': '从左侧选择一个会话开始查看。',
    'viewer.loadEarlier': '加载更早的消息',
    'viewer.loadingEarlier': '加载中…',
    'viewer.thinking': '思考过程',
    'viewer.arguments': '调用参数',
    'viewer.result': '返回结果',
    'viewer.toolError': '工具返回错误',
    'viewer.truncated': '内容已截断',
    'viewer.homeTitle': '只读快照容器',
    'viewer.homeDesc': '这里展示的是静态快照。所有会话、插件、技能与设置都是只读的，开关不会生效，也不会写入源目录。',
    'viewer.sessionsCount': '个会话',
    'viewer.openLatest': '打开最近会话',
    'viewer.source': '数据目录',
    'viewer.homes': '检测到的 DSH 数据目录',
    'viewer.home': '数据目录',
    'viewer.turn': '第 {n} 轮',
    'viewer.noText': '（空消息）',
    'viewer.user': '用户',
    'viewer.assistant': '助手',
    'viewer.notice': '系统提示',
    'viewer.roleAgent': '代理消息',
    'viewer.roleApproval': '权限提示',
    'viewer.roleSettled': '子会话完成',
    'viewer.closeImage': '关闭图片',
    'viewer.images': '图片',
    'viewer.model': '模型',
    'viewer.profile': 'Profile',
    'viewer.createdAt': '记录时间',
    'viewer.cwd': '工作目录',
    'viewer.stats.turns': '轮次',
    'viewer.stats.tools': '工具调用',
    'viewer.stats.messages': '消息',
    'viewer.stats.tokens': '总 Tokens',
    'viewer.info': '会话信息',
    'viewer.noInfo': '没有更多信息。',
    'viewer.showThinking': '展开思考过程',
    'viewer.hideThinking': '收起思考过程',
    'viewer.showTool': '展开工具调用',
    'viewer.hideTool': '收起工具调用',
    'plugins.title': '插件',
    'plugins.count': '{n} 个已声明',
    'plugins.noDescription': '快照未包含这个插件的说明（node_modules 未随快照提供）。',
    'plugins.toggleHint': '只读快照：插件开关不会生效，也不会修改源环境。',
    'plugins.profile': 'Profile',
    'plugins.empty': '没有找到已声明的插件。',
    'plugins.manifestHint': '插件清单来自 profile 的 package.json 与 bundles；只读展示。',
    'plugins.open': '查看插件',
    'plugins.bundled': 'Bundle',
    'plugins.dependency': '依赖',
    'skills.title': '技能',
    'skills.count': '{n} 个技能',
    'skills.noDescription': '没有描述。',
    'skills.toggleHint': '只读快照：技能开关不会生效，也不会修改源环境。',
    'skills.empty': '没有找到技能。',
    'skills.open': '读取 SKILL.md',
    'skills.back': '返回技能列表',
    'skills.content': 'SKILL.md',
    'skills.manifestHint': '技能来自 skills/ 目录；只读展示。',
    'settings.title': '设置',
    'settings.readOnlyHint': '下面全是只读的模拟控件，点击或切换不会生效，更不会写回任何环境。',
    'settings.appearance': '外观',
    'settings.theme': '主题',
    'settings.theme.dark': '深色',
    'settings.theme.light': '浅色',
    'settings.theme.system': '跟随系统',
    'settings.chat': '会话',
    'settings.transcriptView': '对话显示',
    'settings.transcriptView.standard': '标准',
    'settings.transcriptView.detailed': '详细',
    'settings.performanceUsage': '性能用量',
    'settings.performanceUsage.detailed': '详细',
    'settings.performanceUsage.simple': '简洁',
    'settings.environment': '环境信息',
    'settings.profile': 'Profile',
    'settings.bundles': '已启用 bundles',
    'settings.dependencies': '依赖数量',
    'settings.home': '数据目录',
    'settings.about': '关于',
    'settings.aboutText': 'DSH 模拟容器以只读方式展示 DSH 数据；不会加载外部插件、执行外部技能，也不会修改任何设置。',
    'toast.readOnly': '只读快照：此操作不会生效',
    'toast.copied': '已复制',
    'toast.noToken': '会话凭据缺失，请刷新页面后重试',
    'toast.copyFailed': '复制失败',
    'toast.liveStopped': '已停止隔离环境',
    'toast.openBlocked': '已启动。如果新窗口没有出现，请再点一次“打开环境”。',
    'error.noToken': '插件刚加载，请刷新页面后再试。',
    'error.unknown': '操作失败',
    'time.justNow': '刚刚',
    'time.minutesAgo': '{n} 分钟前',
    'time.hoursAgo': '{n} 小时前',
    'time.daysAgo': '{n} 天前',
  },
  en: {
    'app.title': 'DSH Simulated Container',
    'app.subtitle': 'Inspect external DSH data read-only, and manage isolated .dsh environments and snapshots.',
    'common.refresh': 'Refresh',
    'common.refreshPage': 'Reload page',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.close': 'Close',
    'common.edit': 'Rename',
    'common.remove': 'Remove from list',
    'common.confirmRemove': 'Confirm remove',
    'common.loading': 'Loading…',
    'common.retry': 'Retry',
    'common.copy': 'Copy',
    'common.copied': 'Copied',
    'common.browse': 'Choose folder',
    'common.open': 'Open',
    'common.back': 'Back',
    'common.add': 'Add',
    'common.search': 'Search…',
    'common.unknown': 'Unknown',
    'kind.reference': 'Read-only reference',
    'kind.inbox': 'Inbox',
    'kind.snapshot': 'Snapshot',
    'kind.live': 'Isolated environment',
    'badge.readonly': 'Read-only',
    'badge.running': 'Running',
    'badge.stopped': 'Stopped',
    'badge.current': 'Current',
    'badge.official': 'Official',
    'badge.community': 'Community',
    'badge.enabled': 'Enabled',
    'badge.disabled': 'Disabled',
    'nav.userSwitch': 'Switch user',
    'nav.manage': 'Manage containers',
    'nav.exit': 'Exit viewer',
    'nav.chat': 'Chats',
    'nav.plugins': 'Plugins',
    'nav.skills': 'Skills',
    'nav.settings': 'Settings',
    'nav.overview': 'Overview',
    'menu.title': 'Switch user',
    'menu.hint': 'Open a snapshot read-only, or start an isolated environment.',
    'menu.empty': 'No environments yet',
    'menu.readonly': 'Read-only view',
    'menu.liveHint': 'Opens this isolated environment in a new window',
    'menu.openEnv': 'Open environment',
    'menu.manage': 'Manage containers…',
    'menu.noToken': 'The plugin was just loaded. Refresh the page before using Switch user.',
    'manager.add.title': 'Add environment',
    'manager.add.hint': 'Reference a DSH data folder containing sessions/. Source files stay in place; a read-only reference never writes.',
    'manager.add.root': 'Data folder',
    'manager.add.rootPlaceholder': 'e.g. D:\\\\backup\\\\.dsh or D:\\\\backup\\\\migrated-dsh',
    'manager.add.titleLabel': 'Display title (optional)',
    'manager.add.titlePlaceholder': 'e.g. Other computer',
    'manager.add.mode': 'Mode',
    'manager.add.modeReadonly': 'Read-only reference',
    'manager.add.modeReadonlyHint': 'Index only; source stays untouched',
    'manager.add.modeLive': 'Isolated environment (live)',
    'manager.add.modeLiveHint': 'Starts a real instance with its own DSH_HOME',
    'manager.add.submit': 'Add to list',
    'manager.add.working': 'Adding…',
    'manager.emptyRoot': 'Enter the absolute path of a data folder',
    'manager.newEnv': 'New empty environment',
    'manager.newEnvWorking': 'Creating…',
    'manager.newEnvTitle': 'New environment',
    'manager.inbox.title': 'Inbox',
    'manager.inbox.desc': 'Drag a .dsh data folder copied from another device into this folder, then refresh the list. The folder is managed by this plugin; the original is not modified.',
    'manager.inbox.path': 'Inbox path',
    'manager.inbox.open': 'Open inbox',
    'manager.inbox.refresh': 'Refresh list',
    'manager.envList': 'Environments',
    'manager.envEmpty': 'No environments. Add a DSH data folder or drop one into the inbox.',
    'manager.summary.loading': 'Counting sessions / plugins / skills…',
    'manager.summary.sessions': 'Sessions',
    'manager.summary.plugins': 'Enabled plugins',
    'manager.summary.skills': 'Skills',
    'manager.summary.workspaces': 'Workspaces',
    'manager.openReadonly': 'Open read-only',
    'manager.start': 'Start & open',
    'manager.starting': 'Starting…',
    'manager.openWindow': 'Open environment',
    'manager.stop': 'Stop',
    'manager.stopping': 'Stopping…',
    'manager.snapshot': 'Save snapshot',
    'manager.reveal': 'Open folder',
    'manager.remove': 'Remove from list',
    'manager.removeHint': 'Removes the list entry only; files are kept',
    'manager.liveStarted': 'The isolated environment started. If no window appeared, click “Open environment”.',
    'manager.liveReadOnly': 'Read-only view',
    'manager.titleSaved': 'Title updated',
    'manager.removed': 'Removed from list; files were kept',
    'manager.added': 'Environment added',
    'manager.updated': 'Updated',
    'manager.snapshotDone': 'Snapshot saved and added to the list',
    'manager.busy': 'Working…',
    'snapshot.title': 'Save snapshot',
    'snapshot.for': 'Source',
    'snapshot.preset': 'Contents',
    'snapshot.sessions.title': 'Sessions only',
    'snapshot.sessions.desc': 'Session logs, title cache and workspace metadata.',
    'snapshot.essential.title': 'Essential records',
    'snapshot.essential.desc': 'Sessions + attachments + skills + profile config and manifests; excludes node_modules and reinstallable runtime dependencies.',
    'snapshot.full.title': 'Complete folder',
    'snapshot.full.desc': 'The entire .dsh folder including dependencies and caches. May be large.',
    'snapshot.credentials': 'Include credentials (.credentials.yaml)',
    'snapshot.credentialsHint': 'Excluded by default. When included, the snapshot may contain plaintext API keys/tokens; keep it only somewhere trusted.',
    'snapshot.destination': 'Destination',
    'snapshot.destinationStore': 'Plugin snapshot library',
    'snapshot.destinationFolder': 'Export to a folder',
    'snapshot.destinationPlaceholder': 'Absolute path (must not be inside the source folder)',
    'snapshot.titleLabel': 'Snapshot title (optional)',
    'snapshot.titlePlaceholder': 'e.g. VM · 2026-12-19',
    'snapshot.save': 'Save snapshot',
    'snapshot.saving': 'Copying…',
    'snapshot.fullHint': 'Copying the complete folder may take a while.',
    'viewer.readOnly': 'Read-only snapshot · source is never written',
    'viewer.searchPlaceholder': 'Search session titles',
    'viewer.noSessions': 'No session records were found in this environment.',
    'viewer.noMatch': 'No matching sessions.',
    'viewer.noWorkspaces': 'No workspaces to show',
    'viewer.loadingSessions': 'Reading session list…',
    'viewer.loadingSession': 'Reading session…',
    'viewer.noSession': 'Pick a session on the left to start reading.',
    'viewer.loadEarlier': 'Load earlier messages',
    'viewer.loadingEarlier': 'Loading…',
    'viewer.thinking': 'Reasoning',
    'viewer.arguments': 'Arguments',
    'viewer.result': 'Result',
    'viewer.toolError': 'Tool returned an error',
    'viewer.truncated': 'Content truncated',
    'viewer.homeTitle': 'Read-only snapshot container',
    'viewer.homeDesc': 'Everything here is a static snapshot. Sessions, plugins, skills and settings are read-only; switches do nothing and never write to the source.',
    'viewer.sessionsCount': 'sessions',
    'viewer.openLatest': 'Open latest session',
    'viewer.source': 'Data folder',
    'viewer.homes': 'Detected DSH homes',
    'viewer.home': 'Home',
    'viewer.turn': 'Turn {n}',
    'viewer.noText': '(empty message)',
    'viewer.user': 'User',
    'viewer.assistant': 'Assistant',
    'viewer.notice': 'System notice',
    'viewer.roleAgent': 'Agent message',
    'viewer.roleApproval': 'Permission notice',
    'viewer.roleSettled': 'Subagent settled',
    'viewer.closeImage': 'Close image',
    'viewer.images': 'Images',
    'viewer.model': 'Model',
    'viewer.profile': 'Profile',
    'viewer.createdAt': 'Recorded at',
    'viewer.cwd': 'Working folder',
    'viewer.stats.turns': 'Turns',
    'viewer.stats.tools': 'Tool calls',
    'viewer.stats.messages': 'Messages',
    'viewer.stats.tokens': 'Total tokens',
    'viewer.info': 'Session info',
    'viewer.noInfo': 'No further information.',
    'viewer.showThinking': 'Show reasoning',
    'viewer.hideThinking': 'Hide reasoning',
    'viewer.showTool': 'Show tool call',
    'viewer.hideTool': 'Hide tool call',
    'plugins.title': 'Plugins',
    'plugins.count': '{n} declared',
    'plugins.noDescription': 'The snapshot does not include this plugin description (node_modules is absent).',
    'plugins.toggleHint': 'Read-only snapshot: plugin switches do nothing and never modify the source.',
    'plugins.profile': 'Profile',
    'plugins.empty': 'No declared plugins were found.',
    'plugins.manifestHint': 'Plugin inventory comes from the profile package.json and bundles; displayed read-only.',
    'plugins.open': 'View plugin',
    'plugins.bundled': 'Bundle',
    'plugins.dependency': 'Dependency',
    'skills.title': 'Skills',
    'skills.count': '{n} skills',
    'skills.noDescription': 'No description.',
    'skills.toggleHint': 'Read-only snapshot: skill switches do nothing and never modify the source.',
    'skills.empty': 'No skills were found.',
    'skills.open': 'Read SKILL.md',
    'skills.back': 'Back to skills',
    'skills.content': 'SKILL.md',
    'skills.manifestHint': 'Skills come from the skills/ folder; displayed read-only.',
    'settings.title': 'Settings',
    'settings.readOnlyHint': 'Every control below is a read-only mock. Clicking or toggling does nothing and writes nowhere.',
    'settings.appearance': 'Appearance',
    'settings.theme': 'Theme',
    'settings.theme.dark': 'Dark',
    'settings.theme.light': 'Light',
    'settings.theme.system': 'System',
    'settings.chat': 'Conversation',
    'settings.transcriptView': 'Transcript view',
    'settings.transcriptView.standard': 'Standard',
    'settings.transcriptView.detailed': 'Detailed',
    'settings.performanceUsage': 'Performance usage',
    'settings.performanceUsage.detailed': 'Detailed',
    'settings.performanceUsage.simple': 'Simple',
    'settings.environment': 'Environment info',
    'settings.profile': 'Profile',
    'settings.bundles': 'Enabled bundles',
    'settings.dependencies': 'Dependencies',
    'settings.home': 'Data folder',
    'settings.about': 'About',
    'settings.aboutText': 'DSH Simulated Container displays DSH data read-only; it never loads external plugins, runs external skills or modifies any setting.',
    'toast.readOnly': 'Read-only snapshot: this control does nothing',
    'toast.copied': 'Copied',
    'toast.noToken': 'Session credential is missing. Refresh the page and try again.',
    'toast.copyFailed': 'Copy failed',
    'toast.liveStopped': 'Isolated environment stopped',
    'toast.openBlocked': 'Started. If no window appeared, click “Open environment” again.',
    'error.noToken': 'The plugin was just loaded. Refresh the page and try again.',
    'error.unknown': 'Operation failed',
    'time.justNow': 'just now',
    'time.minutesAgo': '{n} min ago',
    'time.hoursAgo': '{n} h ago',
    'time.daysAgo': '{n} d ago',
  },
};

function interpolate(template, params) {
  if (!params) return template;
  return String(template).replace(/\{(\w+)\}/g, (_, key) => (params[key] === undefined ? '' : String(params[key])));
}

let translateFn = null;

function t(key, params) {
  if (translateFn) {
    try {
      const translated = translateFn(key, params);
      if (typeof translated === 'string' && translated !== key) return interpolate(translated, params);
    } catch {
      /* fall through to built-in dictionaries */
    }
  }
  const browserLang =
    typeof navigator !== 'undefined' && navigator && typeof navigator.language === 'string' ? navigator.language : '';
  const lang =
    typeof document !== 'undefined' && /^en/i.test(document.documentElement.lang || browserLang || '') ? 'en' : 'zh';
  const dict = DICTS[lang] || DICTS.zh;
  return interpolate(dict[key] ?? DICTS.zh[key] ?? key, params);
}

let localeSubscription = null;
function useLocaleTick() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    if (!localeSubscription || typeof localeSubscription.subscribe !== 'function') return undefined;
    const off = localeSubscription.subscribe(() => setTick((value) => value + 1));
    return () => {
      try {
        off();
      } catch {
        /* ignore */
      }
    };
  }, []);
  return tick;
}


// ── 00-i18n-embed.js ──────────────────────────────────────────────────────────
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


// ── 00-i18n-inbox.js ──────────────────────────────────────────────────────────
// Strings for the redesigned manager header/compose area and the managed inbox
// (move-in, independent inbox entries, delete-on-remove). Extends DICTS without
// touching the base dictionaries.

Object.assign(DICTS.zh, {
  'manager.add.hint': '引用一个包含 sessions/ 的 DSH 数据目录。只读引用原位保留、不写入；隔离环境 (live) 会真实写入该目录。',
  'manager.add.modeReadonlyHint': '原位只读引用，不移动也不写入原目录。',
  'manager.add.modeLiveHint': '用独立 DSH_HOME 启动真实实例，会写入该目录。',
  'manager.add.submit': '添加到列表',
  'manager.tab.inbox': '收件箱',
  'manager.tab.reference': '引用目录',
  'manager.tab.import': '导入快照',
  'manager.compose.title': '添加与导入',
  'manager.compose.note': '收件箱里的每个 .dsh 文件夹会各自出现在下方列表',
  'manager.inbox.title': '收件箱',
  'manager.inbox.desc': '把 .dsh 文件夹拖进页面或选择文件夹，会移入收件箱统一管理，原位置不再保留。收件箱里的每个文件夹会单独出现在环境列表。',
  'manager.inbox.dropTitle': '把 .dsh 文件夹拖到这里',
  'manager.inbox.dropHint': '文件夹会移入收件箱统一管理，原位置不再保留',
  'manager.inbox.pick': '选择文件夹',
  'manager.inbox.moving': '正在移入…',
  'manager.inbox.open': '打开收件箱',
  'manager.inbox.copyPath': '复制收件箱路径',
  'manager.inbox.count': '当前 {n} 项',
  'manager.inbox.overlayTitle': '松开，移入收件箱',
  'manager.inbox.overlayHint': '文件夹会移动到收件箱统一管理，原位置不再保留',
  'manager.inbox.moved': '已移入收件箱：{name}',
  'manager.inbox.movedRenamed': '已移入收件箱：{name}（同名已自动重命名）',
  'manager.inbox.movedMany': '已移入收件箱 {n} 项',
  'manager.inbox.failed': '移入失败：{detail}',
  'manager.inbox.partial': '已移入 {moved} 项；失败：{detail}',
  'manager.inbox.moveUnsupported': '当前窗口无法读取拖入文件夹的路径，请使用「选择文件夹」',
  'manager.inbox.independentHint': '收件箱里的 .dsh 文件夹各自独立显示',
  'manager.add.title': '引用目录',
  'manager.removeInbox': '移出收件箱',
  'manager.confirmRemoveInbox': '确认删除',
  'manager.removeInboxHint': '从收件箱删除该文件夹（不可恢复）',
  'manager.removedInbox': '已从收件箱删除该文件夹',
  'placement.savingShort': '保存中…',
});

Object.assign(DICTS.en, {
  'manager.add.hint': 'Reference a DSH data folder containing sessions/. Read-only references stay in place and are never written; isolated (live) environments do write to the folder.',
  'manager.add.modeReadonlyHint': 'Read-only reference in place; nothing is moved or written.',
  'manager.add.modeLiveHint': 'Starts a real instance with its own DSH_HOME; it writes to this folder.',
  'manager.add.submit': 'Add to list',
  'manager.tab.inbox': 'Inbox',
  'manager.tab.reference': 'Reference folder',
  'manager.tab.import': 'Import snapshot',
  'manager.compose.title': 'Add & import',
  'manager.compose.note': 'Each .dsh folder in the inbox appears separately in the list below',
  'manager.inbox.title': 'Inbox',
  'manager.inbox.desc': 'Drag a .dsh folder onto the page or pick one: it is moved into the managed inbox and no longer stays at its original path. Each folder in the inbox appears as its own entry in the environment list.',
  'manager.inbox.dropTitle': 'Drop a .dsh folder here',
  'manager.inbox.dropHint': 'The folder is moved into the managed inbox; the original location is no longer kept',
  'manager.inbox.pick': 'Choose folder',
  'manager.inbox.moving': 'Moving…',
  'manager.inbox.open': 'Open inbox',
  'manager.inbox.copyPath': 'Copy inbox path',
  'manager.inbox.count': '{n} item(s)',
  'manager.inbox.overlayTitle': 'Release to move into the inbox',
  'manager.inbox.overlayHint': 'The folder is moved into the managed inbox and removed from its original location',
  'manager.inbox.moved': 'Moved into the inbox: {name}',
  'manager.inbox.movedRenamed': 'Moved into the inbox: {name} (renamed to avoid a name clash)',
  'manager.inbox.movedMany': 'Moved {n} item(s) into the inbox',
  'manager.inbox.failed': 'Move failed: {detail}',
  'manager.inbox.partial': 'Moved {moved} item(s); failed: {detail}',
  'manager.inbox.moveUnsupported': 'This window cannot read the path of a dropped folder; use “Choose folder” instead',
  'manager.inbox.independentHint': 'Each .dsh folder in the inbox is listed independently',
  'manager.add.title': 'Reference folder',
  'manager.removeInbox': 'Remove from inbox',
  'manager.confirmRemoveInbox': 'Confirm delete',
  'manager.removeInboxHint': 'Delete this folder from the inbox (cannot be undone)',
  'manager.removedInbox': 'Deleted the folder from the inbox',
  'placement.savingShort': 'Saving…',
});


// ── 00-i18n-placement.js ──────────────────────────────────────────────────────────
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


// ── 00-i18n-zip.js ──────────────────────────────────────────────────────────
// Extra dictionaries for ZIP snapshot export/import. This file is concatenated
// right after 00-i18n.js (and the other 00-i18n-*.js files), so DICTS already
// exists here; only extend it and never overwrite the base dictionaries.
Object.assign(DICTS.zh, {
  'snapshot.destinationZip': '导出为 .zip 文件',
  'zip.export.placeholder': '填写 .zip 文件的绝对路径（不能位于源目录内）',
  'zip.export.hint': '把快照打包成一个 .zip 文件保存到指定路径；不会加入环境列表。需要时可在管理页用“导入快照”再导入。',
  'zip.export.save': '导出 .zip',
  'zip.export.saving': '正在打包…',
  'zip.export.emptyPath': '请填写 .zip 导出文件的绝对路径',
  'zip.export.needZip': '导出文件请以 .zip 结尾（例如 D:\\backup\\dsh-snapshot.zip）',
  'zip.export.done': '快照已导出为 .zip：{path}',
  'zip.preset.imported': '导入',
  'zip.import.title': '导入快照',
  'zip.import.hint': '从文件夹或 .zip 文件导入为一个只读快照，保存到插件快照库。导入的内容只用于只读查看，不会运行其中的插件、脚本或命令。',
  'zip.import.source': '来源路径（文件夹或 .zip 文件）',
  'zip.import.sourcePlaceholder': '填写绝对路径，例如 D:\\backup\\dsh-full-backup.zip 或 D:\\backup\\my-dsh',
  'zip.import.browseHint': '“选择文件夹”只填入文件夹路径；.zip 文件请直接粘贴或输入完整路径（以 .zip 结尾）。',
  'zip.import.titleLabel': '快照标题（可选）',
  'zip.import.titlePlaceholder': '留空则使用来源名称',
  'zip.import.credentials': '包含凭据（.credentials*）',
  'zip.import.credentialsHint': '默认不导入。勾选后会保留来源中的 .credentials* 凭据文件（可能含明文 API Key / Token）；仅在你信任来源和保存位置时使用。',
  'zip.import.safeHint': '默认不导入 .credentials* 凭据文件；符号链接、加密 zip 与路径穿越条目会被拒绝。',
  'zip.import.footHint': '导入后作为只读快照加入环境列表；不会执行其中的任何内容。',
  'zip.import.submit': '导入快照',
  'zip.import.working': '正在导入…',
  'zip.import.emptySource': '请填写要导入的文件夹或 .zip 文件路径',
  'zip.import.doneTitle': '已导入快照「{title}」并加入环境列表',
});

Object.assign(DICTS.en, {
  'snapshot.destinationZip': 'Export as .zip file',
  'zip.export.placeholder': 'Absolute path to a .zip file (must not be inside the source folder)',
  'zip.export.hint': 'Packs the snapshot into one .zip file at the chosen path; it is not added to the environment list. Use “Import snapshot” to bring it back later.',
  'zip.export.save': 'Export .zip',
  'zip.export.saving': 'Packing…',
  'zip.export.emptyPath': 'Enter an absolute path for the .zip file',
  'zip.export.needZip': 'The export file must end with .zip (e.g. D:\\backup\\dsh-snapshot.zip)',
  'zip.export.done': 'Snapshot exported as .zip: {path}',
  'zip.preset.imported': 'Imported',
  'zip.import.title': 'Import snapshot',
  'zip.import.hint': 'Import a folder or .zip file as a read-only snapshot in the plugin snapshot library. Imported content is only viewed read-only; plugins, scripts and commands inside are never run.',
  'zip.import.source': 'Source path (folder or .zip file)',
  'zip.import.sourcePlaceholder': 'Absolute path, e.g. D:\\backup\\dsh-full-backup.zip or D:\\backup\\my-dsh',
  'zip.import.browseHint': '“Choose folder” only fills a folder path; for a .zip file, paste or type its full path.',
  'zip.import.titleLabel': 'Snapshot title (optional)',
  'zip.import.titlePlaceholder': 'Defaults to the source name',
  'zip.import.credentials': 'Include credentials (.credentials*)',
  'zip.import.credentialsHint': 'Excluded by default. When checked, .credentials* files from the source are kept (may contain plaintext API keys/tokens); use only when you trust the source and destination.',
  'zip.import.safeHint': 'Credential files (.credentials*) are excluded by default; symlinks, encrypted zips and path-traversal entries are rejected.',
  'zip.import.footHint': 'Added to the environment list as a read-only snapshot; nothing inside it is executed.',
  'zip.import.submit': 'Import snapshot',
  'zip.import.working': 'Importing…',
  'zip.import.emptySource': 'Enter a folder or .zip file path to import',
  'zip.import.doneTitle': 'Imported snapshot “{title}” and added it to the list',
});


// ── 01-core.js ──────────────────────────────────────────────────────────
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


// ── 10-manager.js ──────────────────────────────────────────────────────────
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


// ── 11-placement.js ──────────────────────────────────────────────────────────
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

/** Manager-page strip: three horizontal radio segments, persisted immediately. */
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
    {
      className: 'dgc-card dgc-prefs-bar dgc-placement-card',
      'data-placement-card': 'true',
      'aria-label': t('placement.title'),
    },
    h(
      'div',
      { className: 'dgc-prefs-inline' },
      h(
        'span',
        { className: 'dgc-prefs-label' },
        h(Icon, { name: 'settings', size: 15 }),
        h('span', null, t('placement.title')),
      ),
      h(
        'div',
        { className: 'dgc-segment dgc-placement-options', role: 'radiogroup', 'aria-label': t('placement.title') },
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
            t(`placement.mode.${mode}`),
          ),
        ),
      ),
      saving
        ? h('span', { className: 'dgc-placement-saving', role: 'status' }, t('placement.savingShort'))
        : h('span', { className: 'dgc-prefs-hint' }, t(`placement.mode.${placement}Desc`)),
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


// ── 12-zip.js ──────────────────────────────────────────────────────────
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


// ── 20-switch.js ──────────────────────────────────────────────────────────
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


// ── 30-viewer.js ──────────────────────────────────────────────────────────
// 30-viewer.js — read-only snapshot viewer for DSH 模拟容器.
// Visual language mirrors real DSH Desktop 0.2.1-rc.2 (sidebar, conversation header,
// chat column, markdown, process rows, composer); all data stays read-only.

// Real DSH wordmark artwork (reference: dsh-sidebar.html [data-slot="sidebar.brand.mark"] / [data-slot="sidebar.brand.name"])
const DGC_BRAND_MARK_SVG = "<svg width=\"24\" height=\"17.6580310880829\" viewBox=\"0 0 23.16 17.04\" fill=\"none\" aria-hidden=\"true\"><path d=\"M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z\" fill=\"currentColor\"></path></svg";
const DGC_BRAND_NAME_SVG = "<svg width=\"156\" height=\"24\" viewBox=\"26 0 156 24\" fill=\"none\" aria-hidden=\"true\"><path d=\"M68.416 18.2447H67.0501V16.1272H68.416C69.2619 16.1272 70.1166 15.9163 70.6671 15.3304C71.2181 14.7444 71.426 13.8455 71.426 12.9471C71.426 12.0487 71.2268 11.1498 70.6671 10.5643C70.1083 9.97831 69.2619 9.76744 68.416 9.76744C67.5701 9.76744 66.7154 9.97831 66.1639 10.5643C65.6129 11.1503 65.4049 12.0487 65.4049 12.9471V21.6435H63.009V7.6582H65.4049V8.54883H65.8442C65.8918 8.49393 65.9394 8.44728 65.9875 8.40064C66.5871 7.85353 67.5049 7.6582 68.4072 7.6582C69.8212 7.6582 71.2341 8.00998 72.1607 8.98662C73.0868 9.96325 73.4143 11.4632 73.4143 12.9558C73.4143 14.4485 73.0785 15.9406 72.1607 16.925C71.2424 17.9094 69.8212 18.2457 68.416 18.2457V18.2447Z\" fill=\"currentColor\"></path><path d=\"M31.9551 8.03497H33.3204V10.1525H31.9551C31.1087 10.1525 30.2545 10.3633 29.7035 10.9493C29.1525 11.5353 28.945 12.4342 28.945 13.3326C28.945 14.231 29.1447 15.1294 29.7035 15.7154C30.2623 16.3014 31.1087 16.5122 31.9551 16.5122C32.8015 16.5122 33.6562 16.3014 34.2072 15.7154C34.7582 15.1294 34.9657 14.231 34.9657 13.3326V4.62842H37.3611V18.6219H34.9657V17.7313H34.5264C34.4783 17.7857 34.4307 17.8329 34.3826 17.8795C33.7835 18.4261 32.8652 18.6219 31.9629 18.6219C30.5494 18.6219 29.136 18.2707 28.2099 17.294C27.2838 16.3174 26.9563 14.817 26.9563 13.3248C26.9563 11.8327 27.2916 10.34 28.2099 9.35561C29.136 8.37898 30.5494 8.03497 31.9551 8.03497Z\" fill=\"currentColor\"></path><path d=\"M49.3786 13.1431V13.9948H42.9984V12.2996H47.2305C47.1348 11.6825 46.9113 11.1043 46.5119 10.682C45.9371 10.0727 45.0503 9.85409 44.1723 9.85409C43.2943 9.85409 42.4076 10.0727 41.8328 10.682C41.258 11.2913 41.05 12.2213 41.05 13.1435C41.05 14.0658 41.2575 15.003 41.8328 15.6046C42.4076 16.2061 43.2939 16.433 44.1723 16.433C45.0508 16.433 45.9371 16.2143 46.5119 15.6046C46.5916 15.5186 46.6635 15.4248 46.7354 15.331H49.0992C48.8918 16.0657 48.5643 16.7299 48.0691 17.2454C47.111 18.2531 45.6339 18.6205 44.1723 18.6205C42.7108 18.6205 41.2337 18.2609 40.2755 17.2454C39.3174 16.2299 38.9661 14.6828 38.9661 13.1435C38.9661 11.6043 39.3096 10.0494 40.2755 9.04168C41.242 8.03396 42.7108 7.66663 44.1723 7.66663C45.6339 7.66663 47.111 8.02618 48.0691 9.04168C49.0351 10.0572 49.3786 11.6043 49.3786 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M61.4045 13.1431V13.9948H55.0243V12.2996H59.2564C59.1602 11.6825 58.9372 11.1043 58.5378 10.682C57.963 10.0727 57.0762 9.85409 56.1982 9.85409C55.3202 9.85409 54.4335 10.0727 53.8587 10.682C53.2839 11.2913 53.0759 12.2213 53.0759 13.1435C53.0759 14.0658 53.2834 15.003 53.8587 15.6046C54.4335 16.2061 55.3202 16.433 56.1982 16.433C57.0762 16.433 57.963 16.2143 58.5378 15.6046C58.6179 15.5186 58.6894 15.4248 58.7608 15.331H61.1251C60.9171 16.0657 60.5897 16.7299 60.0945 17.2454C59.1364 18.2531 57.6593 18.6205 56.1982 18.6205C54.7372 18.6205 53.2596 18.2609 52.3014 17.2454C51.3432 16.2299 50.9919 14.6828 50.9919 13.1435C50.9919 11.6043 51.3355 10.0494 52.3014 9.04168C53.2678 8.03396 54.7367 7.66663 56.1982 7.66663C57.6598 7.66663 59.1364 8.02618 60.0945 9.04168C61.061 10.0572 61.4045 11.6043 61.4045 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M80.242 18.6214C81.7035 18.6214 83.1801 18.4105 84.1383 17.809C85.0965 17.2075 85.4482 16.2931 85.4482 15.3869C85.4482 14.4807 85.1042 13.5585 84.1383 12.9647C83.1801 12.371 81.703 12.1518 80.242 12.1518C79.6186 12.1518 79.0438 12.0658 78.6366 11.8394C78.2294 11.6047 78.0778 11.2534 78.0778 10.9017C78.0778 10.5499 78.2216 10.1908 78.6366 9.9639C79.0438 9.72921 79.6749 9.65147 80.2973 9.65147C80.9198 9.65147 81.5509 9.73747 81.9591 9.9639C82.3663 10.1986 82.5179 10.5499 82.5179 10.9017H84.9531C84.9531 9.99499 84.6421 9.07327 83.7719 8.47951C82.9017 7.88576 81.5679 7.66663 80.2424 7.66663C78.9169 7.66663 77.5837 7.8775 76.713 8.47951C75.8427 9.08104 75.5308 9.99499 75.5308 10.9017C75.5308 11.8083 75.8423 12.73 76.713 13.3238C77.5832 13.9176 78.9165 14.1367 80.2424 14.1367C80.929 14.1367 81.688 14.2227 82.1428 14.4491C82.5985 14.676 82.7579 15.0351 82.7579 15.3869C82.7579 15.7387 82.5985 16.0977 82.1428 16.3246C81.688 16.5511 80.9931 16.6371 80.3066 16.6371C79.62 16.6371 78.9169 16.5511 78.4694 16.3246C78.0224 16.0982 77.8543 15.7387 77.8543 15.3869H75.0435C75.0435 16.2935 75.3865 17.2153 76.3534 17.809C77.3194 18.4028 78.7809 18.6214 80.2424 18.6214H80.242Z\" fill=\"currentColor\"></path><path d=\"M97.4733 13.1431V13.9948H91.0932V12.2996H95.3252C95.23 11.6825 95.006 11.1043 94.6071 10.682C94.0313 10.0727 93.1456 9.85409 92.2666 9.85409C91.3876 9.85409 90.5018 10.0727 89.927 10.682C89.3522 11.2913 89.1452 12.2213 89.1452 13.1435C89.1452 14.0658 89.3522 15.003 89.927 15.6046C90.5018 16.2061 91.3886 16.433 92.2666 16.433C93.1446 16.433 94.0313 16.2143 94.6071 15.6046C94.6863 15.5186 94.7587 15.4248 94.8301 15.331H97.1935C96.9855 16.0657 96.6585 16.7299 96.1639 17.2454C95.2057 18.2531 93.7281 18.6205 92.2666 18.6205C90.805 18.6205 89.3284 18.2609 88.3703 17.2454C87.4121 16.2299 87.0613 14.6828 87.0613 13.1435C87.0613 11.6043 87.4043 10.0494 88.3703 9.04168C89.3367 8.03396 90.806 7.66663 92.2666 7.66663C93.7272 7.66663 95.2057 8.02618 96.1639 9.04168C97.1298 10.0572 97.4729 11.6043 97.4729 13.1435L97.4733 13.1431Z\" fill=\"currentColor\"></path><path d=\"M109.499 13.1431V13.9948H103.119V12.2996H107.351C107.256 11.6825 107.032 11.1043 106.632 10.682C106.057 10.0727 105.172 9.85409 104.293 9.85409C103.414 9.85409 102.528 10.0727 101.953 10.682C101.378 11.2913 101.17 12.2213 101.17 13.1435C101.17 14.0658 101.378 15.003 101.953 15.6046C102.528 16.2061 103.415 16.433 104.293 16.433C105.171 16.433 106.057 16.2143 106.632 15.6046C106.712 15.5186 106.784 15.4248 106.856 15.331H109.22C109.012 16.0657 108.685 16.7299 108.19 17.2454C107.231 18.2531 105.754 18.6205 104.293 18.6205C102.831 18.6205 101.355 18.2609 100.396 17.2454C99.4382 16.2299 99.0864 14.6828 99.0864 13.1435C99.0864 11.6043 99.4295 10.0494 100.396 9.04168C101.362 8.03396 102.832 7.66663 104.293 7.66663C105.754 7.66663 107.231 8.02618 108.19 9.04168C109.156 10.0572 109.499 11.6043 109.499 13.1435V13.1431Z\" fill=\"currentColor\"></path><path d=\"M113.5 4.62817H111.104V18.6217H113.5V4.62817Z\" fill=\"currentColor\"></path><path d=\"M117.589 12.8154L121.517 18.6208H118.554L114.625 12.8154L118.554 8.15088H121.517L117.589 12.8154Z\" fill=\"currentColor\"></path><g clip-path=\"url(#dgc-wordmark-whale-clip)\"><path d=\"M23.0584 4.95203C22.8129 4.83203 22.7074 5.06103 22.5639 5.17704C22.5149 5.21454 22.4734 5.26354 22.4319 5.30854C22.0734 5.69155 21.6543 5.94306 21.1073 5.91306C20.3073 5.86806 19.6243 6.11957 19.0203 6.73158C18.8918 5.97706 18.4652 5.52655 17.8162 5.23754C17.4767 5.08753 17.1332 4.93703 16.8952 4.61052C16.7292 4.37801 16.6837 4.11901 16.6007 3.8635C16.5477 3.70949 16.4952 3.55199 16.3177 3.52549C16.1252 3.49549 16.0497 3.65699 15.9742 3.792C15.6722 4.34401 15.5552 4.95203 15.5667 5.56805C15.5932 6.95359 16.1782 8.05712 17.3407 8.84215C17.4727 8.93215 17.5067 9.02215 17.4652 9.15366C17.3857 9.42416 17.2917 9.68667 17.2087 9.95718C17.1557 10.1297 17.0767 10.1677 16.8917 10.0922C16.2537 9.82568 15.7027 9.43117 15.2156 8.95465C14.3891 8.15513 13.6416 7.2726 12.7096 6.58158C12.4906 6.42007 12.2716 6.27007 12.045 6.12707C11.094 5.20354 12.1696 4.44502 12.4186 4.35501C12.6791 4.26101 12.5091 3.938 11.6675 3.942C10.826 3.9455 10.056 4.22751 9.07446 4.60302C8.93096 4.65952 8.77995 4.70052 8.62545 4.73452C7.73492 4.56552 6.80989 4.52802 5.84386 4.63702C4.02481 4.83953 2.57177 5.69955 1.50373 7.1676C0.220694 8.93215 -0.0813148 10.9372 0.288196 13.0283C0.676708 15.2323 1.80174 17.0569 3.53029 18.4834C5.32285 19.9625 7.38741 20.6875 9.74298 20.5485C11.1735 20.466 12.7661 20.2745 14.5626 18.7539C15.0156 18.9795 15.4912 19.0695 16.2797 19.137C16.8872 19.1935 17.4722 19.107 17.9252 19.013C18.6347 18.8629 18.5857 18.2059 18.3292 18.0854C16.2497 17.1169 16.7062 17.5109 16.2912 17.1919C17.3477 15.9419 18.9618 13.7198 19.4598 10.6942C19.5088 10.3602 19.5713 9.88968 19.5638 9.61917C19.5598 9.45417 19.5978 9.39016 19.7863 9.37116C20.3073 9.31116 20.8128 9.16866 21.2773 8.91315C22.6249 8.17713 23.1684 6.96809 23.2964 5.51905C23.3154 5.29754 23.2924 5.06853 23.0584 4.95203ZM11.3165 17.9954C9.30097 16.4109 8.32344 15.8894 7.91992 15.9119C7.54241 15.9344 7.61042 16.3664 7.69342 16.6479C7.78042 16.9259 7.89342 17.1174 8.05193 17.3614C8.16143 17.5229 8.23694 17.7629 7.94243 17.9434C7.29341 18.3449 6.16487 17.8084 6.11187 17.7819C4.79833 17.0084 3.7003 15.9874 2.92628 14.5908C2.17875 13.2468 1.74474 11.8047 1.67324 10.2657C1.65424 9.89418 1.76374 9.76267 2.13375 9.69517C2.62077 9.60517 3.12278 9.58617 3.6093 9.65767C5.66636 9.95818 7.41741 10.8777 8.88545 12.3348C9.72348 13.1643 10.3575 14.1558 11.0105 15.1243C11.705 16.1529 12.4521 17.1329 13.4036 17.9364C13.7396 18.2179 14.0076 18.4319 14.2641 18.5899C13.4906 18.6764 12.1996 18.6949 11.3165 17.9964V17.9954ZM12.2826 11.7817C12.2826 11.6167 12.4146 11.4852 12.5806 11.4852C12.6181 11.4852 12.6521 11.4927 12.6826 11.5037C12.7241 11.5187 12.7621 11.5412 12.7921 11.5752C12.8451 11.6277 12.8751 11.7027 12.8751 11.7817C12.8751 11.9467 12.7431 12.0782 12.5771 12.0782C12.4111 12.0782 12.2826 11.9467 12.2826 11.7817ZM15.2831 13.3208C15.0906 13.3998 14.8981 13.4673 14.7131 13.4748C14.4261 13.4898 14.1131 13.3733 13.9431 13.2308C13.6791 13.0093 13.4901 12.8853 13.4111 12.4988C13.3771 12.3338 13.3961 12.0782 13.4261 11.9317C13.4941 11.6162 13.4186 11.4137 13.1961 11.2297C13.0151 11.0797 12.7846 11.0382 12.5316 11.0382C12.4371 11.0382 12.3506 10.9967 12.2861 10.9632C12.1806 10.9107 12.0936 10.7792 12.1766 10.6177C12.2031 10.5652 12.3316 10.4377 12.3616 10.4152C12.7051 10.2197 13.1011 10.2837 13.4676 10.4302C13.8071 10.5692 14.0641 10.8242 14.4336 11.1847C14.8111 11.6202 14.8791 11.7402 15.0941 12.0672C15.2641 12.3228 15.4186 12.5853 15.5247 12.8858C15.5887 13.0733 15.5057 13.2268 15.2831 13.3208Z\" fill=\"currentColor\"></path></g><rect x=\"129.348\" y=\"5.5\" width=\"52\" height=\"14\" rx=\"2\" fill=\"currentColor\"></rect><g clip-path=\"url(#dgc-wordmark-badge-clip)\"><path d=\"M132.848 8.93205H134.08V16.137H132.848V8.93205ZM136.5 8.93205H137.732V16.137H136.5V8.93205ZM133.365 13.024V11.99H137.193V13.024H133.365Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M140.397 14.432L140.672 13.453H143.202L143.532 14.432H140.397ZM140.287 16.137H139.055L141.277 8.93205H142.201L142.146 9.74605L140.947 13.915H140.969L140.287 16.137ZM145.039 16.137H143.741L143.07 13.948L143.081 13.937L141.871 9.74605L141.926 8.93205H142.817L145.039 16.137Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M146.846 8.93205H149.068C149.852 8.93205 150.443 9.11538 150.839 9.48205C151.235 9.84138 151.433 10.3327 151.433 10.956C151.433 11.22 151.396 11.4657 151.323 11.693C151.249 11.9204 151.125 12.1257 150.949 12.309C150.773 12.4924 150.531 12.65 150.223 12.782C149.922 12.9067 149.541 13.0057 149.079 13.079V13.321H146.846V12.639L148.023 12.485C148.631 12.4044 149.09 12.298 149.398 12.166C149.706 12.034 149.915 11.8764 150.025 11.693C150.135 11.5024 150.19 11.2934 150.19 11.066C150.19 10.6994 150.083 10.417 149.871 10.219C149.658 10.021 149.324 9.92205 148.87 9.92205H146.846V8.93205ZM146.395 8.93205H147.627V16.137H146.395V8.93205ZM151.917 16.093V16.137H150.366L149.024 14.322C148.87 14.1094 148.73 13.9407 148.606 13.816C148.481 13.684 148.345 13.5887 148.199 13.53C148.052 13.464 147.872 13.42 147.66 13.398C147.447 13.3687 147.176 13.3504 146.846 13.343V13.145H149.079C149.233 13.211 149.368 13.2844 149.486 13.365C149.61 13.4457 149.735 13.5447 149.86 13.662C149.992 13.7794 150.138 13.937 150.3 14.135L151.917 16.093Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M153.58 9.57005L153.591 8.93205H154.46L157.584 15.51V16.137H156.704L153.58 9.57005ZM158.024 16.137H156.968L156.88 8.93205H158.024V16.137ZM154.24 16.137H153.096V8.93205H154.152L154.24 16.137Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M159.963 8.93205H161.206V16.137H159.963V8.93205ZM160.095 9.96605V8.93205H164.858V9.96605H160.095ZM160.095 16.137V15.103H164.902V16.137H160.095ZM160.095 13.013V11.99H164.374V13.013H160.095Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M169.052 15.257C169.543 15.257 169.895 15.1654 170.108 14.982C170.328 14.7987 170.438 14.5457 170.438 14.223C170.438 14.047 170.405 13.8967 170.339 13.772C170.273 13.6474 170.152 13.5337 169.976 13.431C169.807 13.321 169.558 13.2147 169.228 13.112L168.491 12.881C167.846 12.6757 167.38 12.4044 167.094 12.067C166.808 11.7297 166.665 11.3007 166.665 10.78C166.665 10.428 166.76 10.1017 166.951 9.80105C167.142 9.50038 167.428 9.25838 167.809 9.07505C168.19 8.89172 168.663 8.80005 169.228 8.80005C169.631 8.80005 169.998 8.82938 170.328 8.88805C170.665 8.93938 171.039 9.01638 171.45 9.11905L171.274 10.175C170.834 10.0504 170.442 9.96238 170.097 9.91105C169.76 9.85238 169.463 9.82305 169.206 9.82305C168.737 9.82305 168.403 9.90738 168.205 10.076C168.007 10.2374 167.908 10.439 167.908 10.681C167.908 10.857 167.941 11.0147 168.007 11.154C168.073 11.286 168.19 11.407 168.359 11.517C168.535 11.627 168.784 11.7334 169.107 11.836L169.866 12.078C170.526 12.276 170.995 12.5327 171.274 12.848C171.553 13.156 171.692 13.585 171.692 14.135C171.692 14.5604 171.589 14.9344 171.384 15.257C171.179 15.5797 170.878 15.8327 170.482 16.016C170.093 16.1994 169.609 16.291 169.03 16.291C168.627 16.291 168.212 16.247 167.787 16.159C167.362 16.071 166.9 15.9427 166.401 15.774L166.665 14.718C167.156 14.894 167.6 15.0297 167.996 15.125C168.399 15.213 168.751 15.257 169.052 15.257Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path><path d=\"M175.809 15.257C176.3 15.257 176.652 15.1654 176.865 14.982C177.085 14.7987 177.195 14.5457 177.195 14.223C177.195 14.047 177.162 13.8967 177.096 13.772C177.03 13.6474 176.909 13.5337 176.733 13.431C176.564 13.321 176.315 13.2147 175.985 13.112L175.248 12.881C174.603 12.6757 174.137 12.4044 173.851 12.067C173.565 11.7297 173.422 11.3007 173.422 10.78C173.422 10.428 173.517 10.1017 173.708 9.80105C173.899 9.50038 174.185 9.25838 174.566 9.07505C174.947 8.89172 175.42 8.80005 175.985 8.80005C176.388 8.80005 176.755 8.82938 177.085 8.88805C177.422 8.93938 177.796 9.01638 178.207 9.11905L178.031 10.175C177.591 10.0504 177.199 9.96238 176.854 9.91105C176.517 9.85238 176.22 9.82305 175.963 9.82305C175.494 9.82305 175.16 9.90738 174.962 10.076C174.764 10.2374 174.665 10.439 174.665 10.681C174.665 10.857 174.698 11.0147 174.764 11.154C174.83 11.286 174.947 11.407 175.116 11.517C175.292 11.627 175.541 11.7334 175.864 11.836L176.623 12.078C177.283 12.276 177.752 12.5327 178.031 12.848C178.31 13.156 178.449 13.585 178.449 14.135C178.449 14.5604 178.346 14.9344 178.141 15.257C177.936 15.5797 177.635 15.8327 177.239 16.016C176.85 16.1994 176.366 16.291 175.787 16.291C175.384 16.291 174.969 16.247 174.544 16.159C174.119 16.071 173.657 15.9427 173.158 15.774L173.422 14.718C173.913 14.894 174.357 15.0297 174.753 15.125C175.156 15.213 175.508 15.257 175.809 15.257Z\" fill=\"var(--dsw-alias-label-primary-inverted)\"></path></g><defs><clipPath id=\"dgc-wordmark-whale-clip\"><rect width=\"23.16\" height=\"17.0435\" fill=\"white\" transform=\"translate(0.141602 3.52185)\"></rect></clipPath><clipPath id=\"dgc-wordmark-badge-clip\"><rect width=\"46\" height=\"14\" fill=\"white\" transform=\"translate(132.348 5.5)\"></rect></clipPath></defs></svg";

// ── read-only viewer (DSH Desktop 0.2.1-rc.2 look-alike) ────────────────────
// Layout, typography and spacing follow the real DSH Desktop UI (measured from
// the live client: 280px sidebar, 76px conversation header, centered chat
// column, 20px-radius user bubble, 14/24 markdown, compact process rows and a
// disabled look-alike composer). Everything still reads from the read-only
// snapshot API; nothing in this file writes or loads external content.

function vText(zh, en) {
  return t('nav.overview') === '概览' ? zh : en;
}

function formatClock(ms) {
  if (!ms) return '';
  try {
    return new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(new Date(ms));
  } catch {
    return '';
  }
}

function firstLine(text, max = 180) {
  const line = String(text || '')
    .split('\n')
    .map((part) => part.trim())
    .find(Boolean) || '';
  return truncateOneLine(line, max);
}

function envIconName(env) {
  if (env?.kind === 'live') return 'terminal';
  if (env?.kind === 'snapshot') return 'camera';
  if (env?.kind === 'inbox') return 'down';
  return 'container';
}

function toolInfo(item) {
  const name = String(item?.name || 'tool');
  const n = name.toLowerCase();
  if (/bash|shell|terminal|pwsh|exec|command|cmd/.test(n)) return { icon: 'terminal', title: vText('运行命令', 'Run command') };
  if (/write|create|save/.test(n)) return { icon: 'edit', title: vText('写入文件', 'Write file') };
  if (/edit|patch|replace|apply/.test(n)) return { icon: 'edit', title: vText('编辑文件', 'Edit file') };
  if (/read|view|cat|open/.test(n)) return { icon: 'book', title: vText('读取文件', 'Read file') };
  if (/grep|glob|search|find/.test(n)) return { icon: 'search', title: vText('搜索', 'Search') };
  if (/present|show|display/.test(n)) return { icon: 'image', title: vText('展示文件', 'Present files') };
  if (/screenshot|image/.test(n)) return { icon: 'image', title: vText('查看图片', 'View image') };
  if (/web|fetch|http|browse/.test(n)) return { icon: 'external', title: vText('读取网页', 'Fetch page') };
  return { icon: 'tool', title: name };
}

function summarizeTool(item) {
  const raw = String(item?.arguments || '');
  if (!raw.trim()) return '';
  try {
    const value = JSON.parse(raw);
    if (value && typeof value === 'object') {
      if (typeof value.description === 'string' && value.description.trim()) return value.description.trim();
      if (typeof value.command === 'string' && value.command.trim()) return value.command.replace(/\s+/g, ' ').trim();
      if (Array.isArray(value.files)) {
        const names = value.files
          .map((entry) => (typeof entry === 'string' ? entry : entry && (entry.path || entry.file || entry.name)) || '')
          .filter(Boolean)
          .map((entry) => basename(entry) || entry);
        if (names.length) return names.join(', ');
      }
      if (typeof value.file_path === 'string' && value.file_path.trim()) return value.file_path.trim();
      if (typeof value.path === 'string' && value.path.trim()) return value.path.trim();
      if (typeof value.pattern === 'string' && value.pattern.trim()) return value.pattern.trim();
      if (typeof value.query === 'string' && value.query.trim()) return value.query.trim();
      if (typeof value.url === 'string' && value.url.trim()) return value.url.trim();
      const first = Object.entries(value).find(([, entry]) => typeof entry === 'string' || typeof entry === 'number');
      if (first) return `${first[0]}: ${first[1]}`;
      return JSON.stringify(value);
    }
    return String(value);
  } catch {
    return raw.replace(/\s+/g, ' ').trim();
  }
}

function useEnvResource(envId, path) {
  const [state, setState] = useState({ loading: true, error: '', data: null });
  const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
    let alive = true;
    setState((previous) => ({ ...previous, loading: true, error: '' }));
    apiRequest(`/api/envs/${encodeURIComponent(envId)}${path}`)
      .then((data) => {
        if (alive) setState({ loading: false, error: '', data });
      })
      .catch((error) => {
        if (alive) setState({ loading: false, error: error.message, data: null });
      });
    return () => {
      alive = false;
    };
  }, [envId, path, reloadKey]);
  return { ...state, reload: () => setReloadKey((value) => value + 1) };
}

function buildSessionGroups(data, search) {
  const map = new Map();
  const addGroup = (ws) => {
    const key = (ws && (ws.path || ws.id)) || 'unassigned';
    if (!map.has(key)) {
      map.set(key, {
        key,
        id: ws?.id || key,
        title: ws?.title || basename(ws?.path) || t('manager.envList'),
        path: ws?.path || '',
        sessions: [],
      });
    }
    return map.get(key);
  };
  for (const ws of data.workspaces || []) addGroup(ws);
  for (const session of data.sessions || []) {
    const ws = session.workspace || { id: 'unassigned', title: t('manager.envList'), path: '' };
    addGroup(ws).sessions.push(session);
  }
  const needle = String(search || '').trim().toLowerCase();
  const groups = [];
  for (const group of map.values()) {
    const sessions = needle
      ? group.sessions.filter((session) =>
          [session.title, session.cwd, group.title, group.path, session.id]
            .filter(Boolean)
            .some((value) => String(value).toLowerCase().includes(needle)),
        )
      : group.sessions;
    if (sessions.length > 0) groups.push({ ...group, sessions });
  }
  return groups;
}

// ── sidebar: real DSH sidebar layout (280px, brand row, 新会话, panels, 工作区 tree, footer) ──

function ViewerSidebar({ env, envs, data, view, sessionId, search, onSearch, groups, onSession, onNav, onToggleSwitch, switchOpen, onExit, onManage }) {
  const panels = [
    ['plugins', 'plugins', 'nav.plugins'],
    ['skills', 'skill', 'nav.skills'],
    ['settings', 'settings', 'nav.settings'],
    ['overview', 'book', 'nav.overview'],
  ];
  const newSessionHint = vText('只读快照 · 不会创建新会话', 'Read-only snapshot · new sessions are disabled');
  const exitLabel = vText('退出只读快照', 'Exit read-only snapshot');
  return h(
    'aside',
    { className: 'dgc-fake-sidebar', 'aria-label': t('app.title') },
    h(
      'div',
      { className: 'dgc-fake-logo-row' },
      h(
        'span',
        { className: 'dgc-fake-brand', 'aria-hidden': true, title: vText('只读快照 · DSH Desktop 模拟界面', 'Read-only snapshot · simulated DSH Desktop UI') },
        h('span', { className: 'dgc-fake-brand-mark', dangerouslySetInnerHTML: { __html: DGC_BRAND_MARK_SVG } }),
        h('span', { className: 'dgc-fake-brand-name', dangerouslySetInnerHTML: { __html: DGC_BRAND_NAME_SVG } }),
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'dgc-fake-icon-btn dgc-fake-exit',
          'aria-label': exitLabel,
          title: exitLabel,
          onClick: onExit,
        },
        h(Icon, { name: 'exit', size: 16 }),
      ),
    ),
    h(
      'button',
      {
        type: 'button',
        className: 'dgc-fake-new',
        title: newSessionHint,
        'aria-disabled': 'true',
        onClick: () => notify(newSessionHint),
      },
      h(Icon, { name: 'plus', size: 14, strokeWidth: 1.5 }),
      h('span', { className: 'dgc-fake-new-label' }, vText('新会话', 'New session')),
    ),
    h(
      'nav',
      { className: 'dgc-fake-panels', 'aria-label': vText('面板', 'Panels') },
      panels.map(([key, icon, labelKey]) =>
        h(
          'button',
          {
            key,
            type: 'button',
            className: `dgc-fake-nav-item ${view === key ? 'is-active' : ''}`,
            onClick: () => onNav(key),
            title: t(labelKey),
            'aria-label': t(labelKey),
            'aria-current': view === key ? 'page' : undefined,
          },
          h(Icon, { name: icon, size: 16 }),
          h('span', { className: 'dgc-fake-nav-label' }, t(labelKey)),
        ),
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'dgc-fake-nav-item dgc-fake-nav-manage',
          onClick: onManage,
          title: t('nav.manage'),
          'aria-label': t('nav.manage'),
        },
        h(Icon, { name: 'container', size: 16 }),
        h('span', { className: 'dgc-fake-nav-label' }, t('nav.manage')),
      ),
    ),
    h(
      'div',
      { className: 'dgc-fake-workspace' },
      h(
        'div',
        { className: 'dgc-fake-section-head' },
        h('span', { className: 'dgc-fake-section-label' }, vText('工作区', 'Workspaces')),
        h(
          'label',
          { className: `dgc-fake-search ${search ? 'has-value' : ''}` },
          h(Icon, { name: 'search', size: 13 }),
          h('input', {
            type: 'search',
            value: search,
            placeholder: t('viewer.searchPlaceholder'),
            onChange: (event) => onSearch(event.target.value),
            'aria-label': t('viewer.searchPlaceholder'),
          }),
        ),
      ),
      h(
        'div',
        { className: 'dgc-fake-sessions', role: 'list', 'aria-label': vText('会话', 'Sessions') },
        data.loading
          ? h('div', { className: 'dgc-fake-side-note' }, h(Icon, { name: 'refresh', size: 15 }), t('viewer.loadingSessions'))
          : data.error
            ? h('div', { className: 'dgc-fake-side-note dgc-error-text' }, h(Icon, { name: 'warning', size: 15 }), data.error)
            : groups.length === 0
              ? h('div', { className: 'dgc-fake-side-note' }, h(Icon, { name: 'chat', size: 15 }), t(search.trim() ? 'viewer.noMatch' : 'viewer.noSessions'))
              : groups.map((group) =>
                  h(
                    'section',
                    { className: 'dgc-fake-group', key: group.key },
                    h(
                      'div',
                      { className: 'dgc-fake-group-head', title: group.path || group.title },
                      h(Icon, { name: 'workspace', size: 15 }),
                      h('span', { className: 'dgc-fake-group-title' }, group.title),
                    ),
                    group.sessions.map((session) =>
                      h(
                        'button',
                        {
                          key: `${session.home || ''}-${session.id}`,
                          type: 'button',
                          className: `dgc-fake-session ${view === 'chat' && sessionId === session.id ? 'is-active' : ''}`,
                          onClick: () => onSession(session),
                          title: `${session.title || session.id}\n${session.cwd || ''}`,
                        },
                        h('span', { className: 'dgc-fake-session-dot', 'aria-hidden': true }),
                        h('span', { className: 'dgc-fake-session-title' }, session.title || session.id),
                        session.subagentCount
                          ? h('span', { className: 'dgc-fake-session-subs' }, `+${session.subagentCount}`)
                          : null,
                        h('span', { className: 'dgc-fake-session-time' }, formatRelative(session.updatedAt)),
                      ),
                    ),
                  ),
                ),
      ),
    ),
    h(
      'div',
      { className: 'dgc-fake-foot' },
      h(
        'button',
        {
          type: 'button',
          className: `dgc-fake-switch ${switchOpen ? 'is-open' : ''}`,
          onClick: onToggleSwitch,
          'aria-haspopup': 'dialog',
          'aria-expanded': switchOpen ? 'true' : 'false',
          title: t('nav.userSwitch'),
        },
        h('span', { className: 'dgc-fake-switch-icon' }, h(Icon, { name: envIconName(env), size: 16 })),
        h(
          'span',
          { className: 'dgc-fake-switch-text' },
          h('strong', null, env?.title || t('viewer.homeTitle')),
          h('span', { className: 'dgc-fake-switch-sub' }, `${env ? `${kindLabel(env.kind)} · ` : ''}${vText('只读快照', 'Read-only snapshot')} · ${t('nav.userSwitch')}`),
        ),
        h(Icon, { name: 'chevronDown', size: 14 }),
      ),
      h(
        'div',
        { className: 'dgc-fake-foot-note' },
        h(
          'span',
          { className: 'dgc-fake-foot-ro', title: vText('只读快照 · 不会写入源数据', 'Read-only snapshot · source is never written') },
          h(Icon, { name: 'lock', size: 12 }),
          h('span', null, vText('只读快照 · 不写入源数据', 'Read-only · never writes')),
        ),
        h(
          'button',
          { type: 'button', className: 'dgc-fake-exit-link', onClick: onExit, title: exitLabel },
          vText('退出', 'Exit'),
        ),
      ),
    ),
  );
}

function ViewerEnvMenu({ envs, currentEnvId, onClose, onReadonly, onLive }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return h(
    React.Fragment,
    null,
    h('div', {
      className: 'dgc-viewer-menu-backdrop',
      onMouseDown: (event) => {
        if (event.target === event.currentTarget) onClose();
      },
    }),
    h(
      'section',
      { className: 'dgc-viewer-env-menu', role: 'dialog', 'aria-label': t('nav.userSwitch') },
      h(
        'header',
        { className: 'dgc-switch-menu-head' },
        h('div', null, h('h3', null, t('nav.userSwitch')), h('p', { className: 'dgc-muted' }, t('menu.hint'))),
        h(IconButton, { icon: 'close', label: t('common.close'), onClick: onClose }),
      ),
      h(
        'div',
        { className: 'dgc-switch-menu-list' },
        envs.map((env) =>
          h(
            'div',
            { className: `dgc-menu-row ${env.id === currentEnvId ? 'is-current' : ''}`, key: env.id },
            h(
              'button',
              {
                type: 'button',
                className: 'dgc-menu-row-main',
                onClick: () => (env.kind === 'live' ? onLive(env) : onReadonly(env)),
                title: env.root,
              },
              h(
                'span',
                { className: `dgc-menu-icon dgc-menu-icon-${kindClass(env.kind)}` },
                h(Icon, { name: envIconName(env), size: 16 }),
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
                    ? h(Badge, { tone: env.live?.running ? 'success' : 'neutral', dot: Boolean(env.live?.running) }, env.live?.running ? t('badge.running') : t('badge.stopped'))
                    : h(Badge, { tone: 'readonly' }, t('badge.readonly')),
                  env.id === currentEnvId ? h(Badge, { tone: 'current' }, t('badge.current')) : null,
                ),
              ),
              h(Icon, { name: env.kind === 'live' ? 'external' : 'chevronRight', size: 14, className: 'dgc-menu-row-arrow' }),
            ),
            env.kind === 'live'
              ? h(
                  'button',
                  { type: 'button', className: 'dgc-menu-readonly', onClick: () => onReadonly(env), title: t('manager.liveReadOnly') },
                  h(Icon, { name: 'lock', size: 12 }),
                  h('span', null, t('menu.readonly')),
                )
              : null,
          ),
        ),
      ),
      h(
        'footer',
        { className: 'dgc-switch-menu-foot' },
        h(
          Button,
          {
            variant: 'secondary',
            icon: 'container',
            onClick: () => {
              onClose();
              closeViewer();
              selectContainerPanel();
            },
          },
          t('nav.manage'),
        ),
      ),
    ),
  );
}

function ViewerOverlay() {
  const state = useStore();
  if (!state.viewerOpen) return null;
  return renderPortal(
    h(ViewerShell, { envId: state.viewerEnvId, view: state.viewerView, sessionId: state.viewerSessionId }),
  );
}

function ViewerShell({ envId, view, sessionId }) {
  const state = useStore();
  const env = state.envs.find((item) => item.id === envId) || null;
  const [data, setData] = useState({ envId: '', loading: true, error: '', sessions: [], workspaces: [], homes: [] });
  const [search, setSearch] = useState('');
  const [switchOpen, setSwitchOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    setData({ envId, loading: true, error: '', sessions: [], workspaces: [], homes: [] });
    setSearch('');
    apiRequest(`/api/envs/${encodeURIComponent(envId)}/sessions`)
      .then((response) => {
        if (!alive) return;
        setData({
          envId,
          loading: false,
          error: '',
          sessions: response.sessions || [],
          workspaces: response.workspaces || [],
          homes: response.homes || [],
        });
      })
      .catch((error) => {
        if (!alive) return;
        setData({ envId, loading: false, error: error.message, sessions: [], workspaces: [], homes: [] });
      });
    return () => {
      alive = false;
    };
  }, [envId, reloadKey]);

  // While a newly selected environment is loading, the previous env's list is
  // still in state. Treat it as stale: never auto-pick a session from it (that
  // used to leave the viewer on the old session id after an env switch).
  const fresh = data.envId === envId ? data : { envId, loading: true, error: '', sessions: [], workspaces: [], homes: [] };

  useEffect(() => {
    if (fresh.loading || fresh.error || !state.viewerAuto) return;
    const first = fresh.sessions[0];
    setStore({
      viewerAuto: false,
      ...(first ? { viewerView: 'chat', viewerSessionId: first.id } : { viewerView: 'overview', viewerSessionId: '' }),
    });
  }, [fresh.loading, fresh.error, fresh.sessions, state.viewerAuto]);

  useEffect(() => {
    setSwitchOpen(false);
  }, [envId]);

  const groups = useMemo(() => buildSessionGroups(fresh, search), [fresh, search]);

  function switchReadonly(target) {
    setSwitchOpen(false);
    setStore({
      viewerEnvId: target.id,
      viewerView: 'overview',
      viewerSessionId: '',
      viewerAuto: true,
    });
  }

  function chooseNav(nextView) {
    setSwitchOpen(false);
    if (nextView === 'chat') {
      setStore({ viewerView: 'chat', viewerAuto: !store.viewerSessionId });
    } else {
      setStore({ viewerView: nextView });
    }
  }

  function manage() {
    setSwitchOpen(false);
    closeViewer();
    selectContainerPanel();
  }

  let main = null;
  if (!env) {
    main = h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 24 }), h('p', null, t('error.unknown')));
  } else if (fresh.loading) {
    main = h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 24 }), h('p', null, t('viewer.loadingSessions')));
  } else if (fresh.error) {
    main = h(
      'div',
      { className: 'dgc-viewer-error' },
      h(Icon, { name: 'warning', size: 24 }),
      h('p', null, fresh.error),
      h(Button, { variant: 'secondary', icon: 'refresh', onClick: () => setReloadKey((value) => value + 1) }, t('common.retry')),
    );
  } else if (view === 'plugins') {
    main = h(PluginsView, { envId: env.id, env });
  } else if (view === 'skills') {
    main = h(SkillsView, { envId: env.id, env });
  } else if (view === 'settings') {
    main = h(SettingsView, { envId: env.id, env });
  } else if (view === 'chat' && sessionId) {
    main = h(ChatPane, { envId: env.id, sessionId, env, key: `${env.id}:${sessionId}`, onNav: chooseNav });
  } else {
    main = h(OverviewPane, {
      env,
      data: fresh,
      onOpenLatest: () => {
        const first = fresh.sessions[0];
        if (first) setStore({ viewerView: 'chat', viewerSessionId: first.id, viewerAuto: false });
      },
      onNav: (next) => chooseNav(next),
    });
  }

  return h(
    'div',
    { className: 'dgc-viewer-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('app.title') },
    h(StyleTag),
    h(ViewerSidebar, {
      env,
      envs: state.envs,
      data: fresh,
      view,
      sessionId,
      search,
      onSearch: setSearch,
      groups,
      onSession: (session) => {
        setSwitchOpen(false);
        setStore({ viewerView: 'chat', viewerSessionId: session.id, viewerAuto: false });
      },
      onNav: chooseNav,
      onToggleSwitch: () => setSwitchOpen((value) => !value),
      switchOpen,
      onExit: () => {
        setSwitchOpen(false);
        closeViewer();
      },
      onManage: manage,
    }),
    h('main', { className: 'dgc-viewer-main' }, main),
    switchOpen
      ? h(ViewerEnvMenu, {
          envs: state.envs,
          currentEnvId: envId,
          onClose: () => setSwitchOpen(false),
          onReadonly: switchReadonly,
          onLive: (target) => {
            setSwitchOpen(false);
            openLiveEnv(target);
          },
        })
      : null,
  );
}

// ── shared page chrome for overview / plugins / skills / settings ──────────

function PaneHead({ eyebrow, eyebrowIcon, title, description, actions }) {
  return h(
    'header',
    { className: 'dgc-pane-head' },
    h(
      'div',
      { className: 'dgc-pane-head-text' },
      eyebrow
        ? h('div', { className: 'dgc-pane-eyebrow' }, h(Icon, { name: eyebrowIcon || 'lock', size: 12 }), eyebrow)
        : null,
      h('h2', null, title),
      description ? h('p', { className: 'dgc-pane-desc' }, description) : null,
    ),
    actions ? h('div', { className: 'dgc-pane-actions' }, actions) : null,
  );
}

function ReadonlyBadge() {
  return h(Badge, { tone: 'readonly' }, h(Icon, { name: 'lock', size: 11 }), vText('只读快照', 'Read-only snapshot'));
}

function OverviewPane({ env, data, onOpenLatest, onNav }) {
  const summaryState = useEnvSummary(env.id, 0);
  const summary = summaryState.summary;
  const latest = data.sessions[0];
  const isLive = env.kind === 'live';
  const stats = [
    [formatNumber(data.sessions.length), t('viewer.sessionsCount'), vText('会话总数', 'Total sessions')],
    [formatNumber(data.workspaces.length), t('manager.summary.workspaces'), ''],
    [formatNumber(data.homes.length), t('viewer.homes'), ''],
    [formatNumber(summary?.skills), t('manager.summary.skills'), ''],
    [formatNumber(summary?.enabledPlugins), t('manager.summary.plugins'), ''],
  ];
  return h(
    'div',
    { className: 'dgc-pane dgc-overview' },
    h(PaneHead, {
      eyebrow: vText('只读快照容器', 'Read-only snapshot container'),
      eyebrowIcon: 'lock',
      title: env.title || basename(env.root),
      description: t('viewer.homeDesc'),
      actions: h(
        React.Fragment,
        null,
        h(ReadonlyBadge),
        latest ? h(Button, { variant: 'primary', icon: 'chat', onClick: onOpenLatest }, t('viewer.openLatest')) : null,
      ),
    }),
    h(
      'div',
      { className: 'dgc-pane-body' },
      h(
        'div',
        { className: 'dgc-overview-badges' },
        h(Badge, { tone: kindClass(env.kind) }, kindLabel(env.kind)),
        isLive
          ? h(Badge, { tone: env.live?.running ? 'success' : 'neutral', dot: Boolean(env.live?.running) }, env.live?.running ? t('badge.running') : t('badge.stopped'))
          : null,
        h('span', { className: 'dgc-muted' }, env.profile ? `${t('viewer.profile')}：${env.profile}` : ''),
      ),
      h(
        'div',
        { className: 'dgc-stat-strip' },
        stats.map(([value, label], index) =>
          h(
            'div',
            { className: 'dgc-stat', key: index },
            h('strong', null, value),
            h('span', null, label),
          ),
        ),
      ),
      h(
        'div',
        { className: 'dgc-overview-grid' },
        h(
          'section',
          { className: 'dgc-vcard dgc-overview-card' },
          h('h4', null, t('viewer.source')),
          h('p', { className: 'dgc-path-text', title: env.root }, env.root),
          env.profile ? h('p', { className: 'dgc-muted dgc-overview-line' }, `${t('viewer.profile')}：${env.profile}`) : null,
          data.homes.length > 1 || data.homes[0] !== env.root
            ? h(
                'div',
                { className: 'dgc-home-list' },
                h('span', { className: 'dgc-muted' }, t('viewer.homes')),
                data.homes.map((home) => h('code', { key: home, title: home }, home)),
              )
            : null,
          isLive ? h('p', { className: 'dgc-hint' }, h(Icon, { name: 'info', size: 13 }), t('menu.liveHint')) : null,
        ),
        h(
          'section',
          { className: 'dgc-vcard dgc-overview-card' },
          h('h4', null, vText('只读说明', 'Read-only notice')),
          h(
            'p',
            { className: 'dgc-overview-line dgc-muted' },
            vText(
              '会话、插件、技能与设置均来自静态快照；这里的按钮只用于查看，不会写回源目录，也不会加载外部插件或技能。',
              'Sessions, plugins, skills and settings come from a static snapshot. Controls here only navigate; nothing is written back or loaded from external sources.',
            ),
          ),
          h(
            'div',
            { className: 'dgc-overview-shortcuts' },
            h(Button, { variant: 'secondary', icon: 'plugins', onClick: () => onNav('plugins') }, t('nav.plugins')),
            h(Button, { variant: 'secondary', icon: 'skill', onClick: () => onNav('skills') }, t('nav.skills')),
            h(Button, { variant: 'secondary', icon: 'settings', onClick: () => onNav('settings') }, t('nav.settings')),
          ),
        ),
      ),
    ),
  );
}

// ── chat ───────────────────────────────────────────────────────────────────

function ReadOnlyComposer({ meta }) {
  const modelLabel = [meta.provider, meta.model].filter(Boolean).join(' / ');
  const messages = (meta.userMessages || 0) + (meta.assistantMessages || 0);
  return h(
    'div',
    {
      className: 'dgc-composer-seat',
      role: 'note',
      'aria-label': vText('只读输入区：不会发送消息', 'Read-only composer: nothing is sent'),
    },
    h(
      'div',
      { className: 'dgc-composer-card', 'aria-hidden': 'true' },
      h(
        'div',
        { className: 'dgc-composer-input' },
        h('span', { className: 'dgc-composer-placeholder' }, vText('只读快照 · 不会发送消息', 'Read-only snapshot · messages are not sent')),
      ),
      h(
        'div',
        { className: 'dgc-composer-row' },
        h(
          'div',
          { className: 'dgc-composer-left' },
          h('span', { className: 'dgc-composer-add' }, h(Icon, { name: 'plus', size: 15 })),
          h('span', { className: 'dgc-composer-mode' }, h(Icon, { name: 'lock', size: 12 }), vText('只读查看', 'Read-only')),
        ),
        h(
          'div',
          { className: 'dgc-composer-right' },
          modelLabel ? h('span', { className: 'dgc-composer-model', title: modelLabel }, modelLabel) : null,
          meta.reasoningEffort ? h('span', { className: 'dgc-composer-effort' }, meta.reasoningEffort) : null,
          h('span', { className: 'dgc-composer-send' }, h(Icon, { name: 'lock', size: 15 })),
        ),
      ),
    ),
    h(
      'div',
      { className: 'dgc-composer-status' },
      h(
        'span',
        { className: 'dgc-composer-stat' },
        `${t('viewer.stats.turns')} ${formatNumber(meta.turns)} · ${t('viewer.stats.tools')} ${formatNumber(meta.toolCalls)} · ${t('viewer.stats.messages')} ${formatNumber(messages)}`,
      ),
      meta.totalTokens ? h('span', { className: 'dgc-composer-stat' }, `${t('viewer.stats.tokens')} ${formatNumber(meta.totalTokens)}`) : null,
      meta.updatedAt || meta.createdAt ? h('span', { className: 'dgc-composer-stat' }, formatDate(meta.updatedAt || meta.createdAt)) : null,
    ),
  );
}

function ChatPane({ envId, sessionId, env, onNav }) {
  const [state, setState] = useState({ loading: true, error: '', meta: null, items: [], start: 0, total: 0, hasMore: false });
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const scrollRef = useRef(null);
  const preserveRef = useRef(null);

  useEffect(() => {
    let alive = true;
    preserveRef.current = null;
    setState({ loading: true, error: '', meta: null, items: [], start: 0, total: 0, hasMore: false });
    apiRequest(`/api/envs/${encodeURIComponent(envId)}/sessions/${encodeURIComponent(sessionId)}?limit=30`)
      .then((data) => {
        if (!alive) return;
        setState({
          loading: false,
          error: '',
          meta: data.meta,
          items: data.items || [],
          start: data.start,
          total: data.total,
          hasMore: Boolean(data.hasMore),
        });
      })
      .catch((error) => {
        if (!alive) return;
        setState({ loading: false, error: error.message, meta: null, items: [], start: 0, total: 0, hasMore: false });
      });
    return () => {
      alive = false;
    };
  }, [envId, sessionId, reloadKey]);

  useEffect(() => {
    if (!state.loading && state.meta && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.loading, state.meta]);

  React.useLayoutEffect(() => {
    if (preserveRef.current && scrollRef.current) {
      const previous = preserveRef.current;
      preserveRef.current = null;
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight - previous.height + previous.top;
    }
  }, [state.items]);

  async function loadOlder() {
    if (loadingOlder || !state.hasMore) return;
    if (scrollRef.current) {
      preserveRef.current = { height: scrollRef.current.scrollHeight, top: scrollRef.current.scrollTop };
    }
    setLoadingOlder(true);
    try {
      const data = await apiRequest(
        `/api/envs/${encodeURIComponent(envId)}/sessions/${encodeURIComponent(sessionId)}?before=${state.start}&limit=30`,
      );
      setState((previous) => ({
        ...previous,
        items: [...(data.items || []), ...previous.items],
        start: data.start,
        total: data.total,
        hasMore: Boolean(data.hasMore),
      }));
    } catch (error) {
      preserveRef.current = null;
      notify(error.message);
    } finally {
      setLoadingOlder(false);
    }
  }

  if (state.loading) {
    return h('div', { className: 'dgc-pane dgc-chat-pane' }, h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 22 }), h('p', null, t('viewer.loadingSession'))));
  }
  if (state.error) {
    return h(
      'div',
      { className: 'dgc-pane dgc-chat-pane' },
      h(
        'div',
        { className: 'dgc-viewer-error' },
        h(Icon, { name: 'warning', size: 22 }),
        h('p', null, state.error),
        h(Button, { variant: 'secondary', icon: 'refresh', onClick: () => setReloadKey((value) => value + 1) }, t('common.retry')),
      ),
    );
  }
  const meta = state.meta || {};
  const title = meta.title || sessionId;
  return h(
    'div',
    { className: 'dgc-chat' },
    h(
      'header',
      { className: 'dgc-chat-head' },
      h(
        'div',
        { className: 'dgc-chat-title-row' },
        h(
          'div',
          { className: 'dgc-chat-title-cluster' },
          h(
            'h2',
            {
              className: 'dgc-chat-title',
              title: [title, meta.cwd || '', formatDate(meta.createdAt || meta.updatedAt)].filter(Boolean).join('\n'),
            },
            title,
          ),
          h(
            'div',
            { className: 'dgc-chat-head-actions' },
            meta.cwd
              ? h(
                  'span',
                  { className: 'dgc-chat-chip dgc-chat-cwd', title: `${t('viewer.cwd')}：${meta.cwd}` },
                  h(Icon, { name: 'folder', size: 13 }),
                  h('span', { className: 'dgc-chat-chip-text' }, meta.cwd),
                )
              : null,
            meta.agentPreset
              ? h(
                  'span',
                  { className: 'dgc-chat-chip', title: vText('智能体预设', 'Agent preset') },
                  h(Icon, { name: 'skill', size: 13 }),
                  h('span', { className: 'dgc-chat-chip-text' }, meta.agentPreset === 'standard' ? vText('标准模式', 'Standard') : meta.agentPreset),
                )
              : null,
          ),
        ),
        h('div', { className: 'dgc-chat-head-utilities' }, h('span', { className: 'dgc-chat-ro', title: t('viewer.readOnly') }, h(Icon, { name: 'lock', size: 12 }), vText('只读快照', 'Read-only'))),
      ),
      h(
        'div',
        { className: 'dgc-chat-tabs', role: 'tablist', 'aria-label': vText('会话视图', 'Conversation views') },
        h('button', { type: 'button', role: 'tab', 'aria-selected': 'true', className: 'dgc-chat-tab is-active' }, vText('对话', 'Conversation')),
        h('button', { type: 'button', role: 'tab', 'aria-selected': 'false', className: 'dgc-chat-tab', onClick: () => onNav && onNav('overview') }, t('nav.overview')),
      ),
    ),
    h(
      'div',
      { className: 'dgc-chat-body' },
      h(
        'div',
        { className: 'dgc-chat-scroll', ref: scrollRef },
        h(
          'div',
          { className: 'dgc-chat-column' },
          state.hasMore
            ? h(
                'div',
                { className: 'dgc-load-earlier' },
                h(
                  'button',
                  { type: 'button', className: 'dgc-load-earlier-btn', onClick: loadOlder, disabled: loadingOlder },
                  loadingOlder ? t('viewer.loadingEarlier') : vText('加载更早', 'Load earlier'),
                ),
              )
            : null,
          state.items.length === 0
            ? h('div', { className: 'dgc-chat-empty' }, h(Icon, { name: 'chat', size: 22 }), h('p', null, t('viewer.noSession')))
            : h(
                'div',
                { className: 'dgc-chat-list' },
                buildChatFlow(state.items).map((block) => {
                  if (block.kind === 'user') return h(ChatUserItem, { key: block.key, envId, item: block.item });
                  if (block.kind === 'process') return h(ChatProcessGroup, { key: block.key, envId, group: block });
                  if (block.kind === 'answer') return h(ChatAnswerItem, { key: block.key, item: block.item });
                  return h(ChatNoticeItem, { key: block.key, item: block.item });
                }),
              ),
          h('div', { className: 'dgc-chat-end', 'aria-hidden': true }),
        ),
      ),
      h(ReadOnlyComposer, { meta }),
    ),
  );
}

function ChatUserItem({ envId, item }) {
  const text = String(item.text || '');
  const hasText = Boolean(text.trim());
  const clock = formatClock(item.time);
  return h(
    'article',
    { className: 'dgc-chat-item dgc-chat-user' },
    h(
      'div',
      { className: 'dgc-user-row' },
      h(
        'div',
        { className: 'dgc-user-stack' },
        item.images?.length
          ? h(
              'div',
              { className: 'dgc-image-grid dgc-user-images' },
              item.images.map((image, index) => h(ReadOnlyImage, { key: `${image.attachmentId}-${index}`, envId, image })),
            )
          : null,
        hasText ? h('div', { className: 'dgc-user-bubble' }, h('span', { className: 'dgc-user-text' }, text)) : null,
        item.truncated ? h('span', { className: 'dgc-truncated' }, t('viewer.truncated')) : null,
      ),
      clock || hasText
        ? h(
            'div',
            { className: 'dgc-user-actions' },
            clock ? h('span', { className: 'dgc-user-time' }, clock) : null,
            hasText
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'dgc-user-copy',
                    title: t('common.copy'),
                    'aria-label': t('common.copy'),
                    onClick: () => {
                      copyText(text).then((ok) => notify(ok ? t('common.copied') : t('common.copy')));
                    },
                  },
                  h(Icon, { name: 'copy', size: 15 }),
                )
              : null,
          )
        : null,
    ),
  );
}

// Real DSH folds each turn's steps (reasoning, tool calls, intermediate text)
// behind one process row and leaves only the final response visible. Snapshot
// items are linear, so group the run of non-user items of a turn here and pick
// the last text-bearing assistant message as that turn's visible response.
function buildChatFlow(items) {
  const flow = [];
  let i = 0;
  while (i < items.length) {
    const item = items[i];
    if (item.type === 'user') {
      flow.push({ kind: 'user', key: `u-${item.index}`, item });
      i += 1;
      continue;
    }
    if (item.type === 'notice') {
      flow.push({ kind: 'notice', key: `n-${item.index}`, item });
      i += 1;
      continue;
    }
    const turn = Number(item.turn) || 0;
    const run = [];
    while (i < items.length) {
      const next = items[i];
      if (next.type === 'user' || next.type === 'notice') break;
      if ((Number(next.turn) || 0) !== turn) break;
      run.push(next);
      i += 1;
    }
    let answerIndex = -1;
    for (let k = run.length - 1; k >= 0; k -= 1) {
      if (run[k].type === 'assistant' && String(run[k].text || '').trim()) {
        answerIndex = k;
        break;
      }
    }
    const answer = answerIndex >= 0 ? run[answerIndex] : null;
    const processItems = run.filter((_, k) => k !== answerIndex);
    if (answer && String(answer.reasoning || '').trim()) {
      // The response's own reasoning still belongs to the folded process.
      processItems.push({ ...answer, text: '', textTruncated: false });
    }
    if (processItems.length) {
      flow.push({
        kind: 'process',
        key: turn ? `p-${turn}` : `p-${processItems[0].index}`,
        turn,
        items: processItems,
        hasAnswer: Boolean(answer),
      });
    }
    if (answer) flow.push({ kind: 'answer', key: `a-${answer.index}`, item: answer });
  }
  return flow;
}

function SparkIcon({ size = 14 }) {
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 16 16',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.1,
      strokeLinejoin: 'round',
      'aria-hidden': true,
      focusable: false,
    },
    h('path', { d: 'M6.8 1.9c.48 2.9 1.7 4.1 4.6 4.6-2.9.5-4.12 1.7-4.6 4.6-.48-2.9-1.7-4.1-4.6-4.6 2.9-.5 4.12-1.7 4.6-4.6Z' }),
    h('path', { d: 'M12.4 9.3c.26 1.55.9 2.2 2.45 2.45-1.55.26-2.19.9-2.45 2.45-.26-1.55-.9-2.19-2.45-2.45 1.55-.25 2.19-.9 2.45-2.45Z' }),
  );
}

function ChatProcessGroup({ envId, group }) {
  const ref = useRef(null);
  const toolCount = group.items.filter((it) => it.type === 'tool').length;
  const stepSet = new Set();
  for (const it of group.items) {
    if (it.step) stepSet.add(it.step);
  }
  const stepCount = stepSet.size || group.items.length;
  useEffect(() => {
    // A turn without a final response (the snapshot stopped mid-turn) starts
    // expanded, like the running process in real DSH; history stays folded.
    if (!group.hasAnswer && ref.current) ref.current.open = true;
  }, [group.hasAnswer]);
  const tail = `${stepCount} ${vText('步', 'steps')}${toolCount ? ` · ${toolCount} ${vText('次工具调用', 'tool calls')}` : ''}`;
  const label = group.hasAnswer ? `${vText('已完成', 'Completed')} · ${tail}` : `${vText('处理过程', 'Process')} · ${tail}`;
  return h(
    'details',
    {
      className: 'dgc-process',
      ref,
      'data-turn': group.turn || undefined,
      'data-has-answer': group.hasAnswer ? 'true' : 'false',
    },
    h(
      'summary',
      { title: vText('展开 / 收起处理过程', 'Show / hide process') },
      h('span', { className: 'dgc-process-leading' }, h(SparkIcon, { size: 14 })),
      h('span', { className: 'dgc-process-label' }, label),
      h(Icon, { name: 'chevronDown', size: 14, className: 'dgc-process-chevron' }),
    ),
    h(
      'div',
      { className: 'dgc-process-body' },
      group.items.map((it) => {
        if (it.type === 'tool') return h(ChatToolItem, { key: it.index, envId, item: it });
        if (it.type === 'assistant') return h(ChatAssistantItem, { key: it.index, item: it });
        return h(ChatNoticeItem, { key: it.index, item: it });
      }),
    ),
  );
}

function ChatAnswerItem({ item }) {
  const text = String(item.text || '');
  if (!text.trim()) return null;
  return h(
    'article',
    { className: 'dgc-chat-item dgc-chat-answer' },
    h('div', { className: 'dgc-assistant-text' }, h(Markdown, { text })),
    item.textTruncated ? h('span', { className: 'dgc-truncated' }, t('viewer.truncated')) : null,
  );
}

function ChatAssistantItem({ item }) {
  const text = String(item.text || '');
  const hasText = Boolean(text.trim());
  const reasoning = String(item.reasoning || '');
  const hasReasoning = Boolean(reasoning.trim());
  if (!hasText && !hasReasoning) return null;
  return h(
    'div',
    { className: 'dgc-chat-step' },
    hasReasoning
      ? h(
          'details',
          { className: 'dgc-thinking' },
          h(
            'summary',
            { title: vText('展开 / 收起思考过程', 'Show / hide reasoning') },
            h('span', { className: 'dgc-thinking-leading' }, h(Icon, { name: 'brain', size: 14, strokeWidth: 1.5 })),
            h('span', { className: 'dgc-thinking-title' }, vText('思考', 'Thinking')),
            h('span', { className: 'dgc-thinking-dot', 'aria-hidden': true }),
            h('span', { className: 'dgc-thinking-summary' }, firstLine(reasoning)),
            h(Icon, { name: 'chevronDown', size: 14, className: 'dgc-details-chevron' }),
          ),
          h(
            'div',
            { className: 'dgc-thinking-body' },
            h(Markdown, { text: reasoning, className: 'dgc-thinking-md' }),
            item.reasoningTruncated ? h('span', { className: 'dgc-truncated' }, t('viewer.truncated')) : null,
          ),
        )
      : null,
    hasText ? h('div', { className: 'dgc-assistant-text' }, h(Markdown, { text })) : null,
    item.textTruncated ? h('span', { className: 'dgc-truncated' }, t('viewer.truncated')) : null,
  );
}

function ChatToolItem({ envId, item }) {
  const info = toolInfo(item);
  const summary = summarizeTool(item);
  const result = item.result;
  const failed = Boolean(result?.isError);
  const name = item.name || 'tool';
  return h(
    'details',
    {
      className: `dgc-tool-card ${failed ? 'is-error' : ''}`,
      title: `${name}${item.turn ? ` · ${t('viewer.turn', { n: item.turn })}` : ''}`,
    },
    h(
      'summary',
      { className: 'dgc-tool-summary' },
      h('span', { className: 'dgc-tool-leading' }, h(Icon, { name: info.icon, size: 14, strokeWidth: 1.5 })),
      h('span', { className: 'dgc-tool-title' }, info.title),
      summary ? h('span', { className: 'dgc-tool-sep', 'aria-hidden': true }) : null,
      summary ? h('span', { className: 'dgc-tool-brief' }, truncateOneLine(summary, 180)) : null,
      failed ? h('span', { className: 'dgc-tool-fail' }, t('viewer.toolError')) : null,
      h(Icon, { name: 'chevronDown', size: 14, className: 'dgc-details-chevron' }),
    ),
    h(
      'div',
      { className: 'dgc-tool-body' },
      h(
        'div',
        { className: 'dgc-tool-meta' },
        `${item.turn ? `${t('viewer.turn', { n: item.turn })} · ` : ''}${item.step ? `${vText('步骤', 'step')} ${item.step} · ` : ''}${name}`,
      ),
      item.arguments
        ? h(
            'div',
            { className: 'dgc-tool-section' },
            h('span', { className: 'dgc-tool-label' }, t('viewer.arguments')),
            h('pre', { className: 'dgc-tool-pre' }, h('code', null, prettyArgs(item.arguments))),
          )
        : null,
      result
        ? h(
            'div',
            { className: 'dgc-tool-section' },
            h(
              'span',
              { className: 'dgc-tool-label' },
              t('viewer.result'),
              result.truncated ? h('span', { className: 'dgc-truncated dgc-tool-truncated' }, t('viewer.truncated')) : null,
            ),
            result.text ? h('pre', { className: 'dgc-tool-pre dgc-tool-result-pre' }, h('code', null, result.text)) : null,
            result.images?.length
              ? h(
                  'div',
                  { className: 'dgc-image-grid' },
                  result.images.map((image, index) => h(ReadOnlyImage, { key: `${image.attachmentId}-${index}`, envId, image, compact: true })),
                )
              : null,
          )
        : h('div', { className: 'dgc-tool-section dgc-muted dgc-tool-nodata' }, `${t('viewer.result')} —`),
    ),
  );
}

function ChatNoticeItem({ item }) {
  const label = item.kind === 'user-approval' ? t('viewer.roleApproval') : item.kind === 'subagent-settled' ? t('viewer.roleSettled') : vText('系统提示', 'Notice');
  return h(
    'div',
    { className: 'dgc-chat-notice' },
    h(Icon, { name: 'info', size: 13 }),
    h('span', { className: 'dgc-chat-notice-label' }, label),
    h('span', { className: 'dgc-chat-notice-text' }, item.text),
  );
}

// ── plugins ────────────────────────────────────────────────────────────────

function PluginsView({ envId, env }) {
  const resource = useEnvResource(envId, '/plugins');
  const [query, setQuery] = useState('');
  const plugins = resource.data?.plugins || [];
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return plugins;
    return plugins.filter((plugin) =>
      [plugin.name, plugin.description, plugin.version].filter(Boolean).some((value) => String(value).toLowerCase().includes(needle)),
    );
  }, [plugins, query]);
  const profile = env?.profile || resource.data?.profile || '';

  return h(
    'div',
    { className: 'dgc-pane' },
    h(PaneHead, {
      eyebrow: t('nav.plugins'),
      eyebrowIcon: 'plugins',
      title: t('plugins.title'),
      description: `${profile ? `${t('plugins.profile')}：${profile} · ` : ''}${t('plugins.manifestHint')}`,
      actions: h(ReadonlyBadge),
    }),
    h(
      'div',
      { className: 'dgc-pane-body' },
      h(
        'div',
        { className: 'dgc-pane-toolbar' },
        h(
          'label',
          { className: 'dgc-search-field' },
          h(Icon, { name: 'search', size: 14 }),
          h('input', { type: 'search', value: query, placeholder: t('common.search'), onChange: (event) => setQuery(event.target.value) }),
        ),
        h('span', { className: 'dgc-muted dgc-pane-count' }, t('plugins.count', { n: plugins.length })),
      ),
      resource.loading
        ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
        : resource.error
          ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 20 }), h('p', null, resource.error), h(Button, { variant: 'secondary', icon: 'refresh', onClick: resource.reload }, t('common.retry')))
          : filtered.length === 0
            ? h('div', { className: 'dgc-empty' }, h(Icon, { name: 'plugins', size: 24 }), h('p', null, t('plugins.empty')))
            : h(
                'div',
                { className: 'dgc-list' },
                filtered.map((plugin) =>
                  h(
                    'article',
                    { className: 'dgc-list-row', key: plugin.name },
                    h('div', { className: 'dgc-list-icon' }, h(Icon, { name: 'plugins', size: 18 })),
                    h(
                      'div',
                      { className: 'dgc-list-main' },
                      h(
                        'div',
                        { className: 'dgc-list-title-row' },
                        h('strong', { className: 'dgc-list-title' }, plugin.name),
                        plugin.version ? h('span', { className: 'dgc-list-version' }, plugin.version) : null,
                        h(Badge, { tone: plugin.official ? 'official' : 'community' }, plugin.official ? t('badge.official') : t('badge.community')),
                        h(Badge, { tone: plugin.enabled ? 'success' : 'neutral' }, plugin.enabled ? t('badge.enabled') : t('badge.disabled')),
                      ),
                      h('p', { className: 'dgc-list-desc' }, plugin.description || t('plugins.noDescription')),
                      h(
                        'div',
                        { className: 'dgc-list-meta' },
                        h('span', null, `${t('plugins.profile')} ${plugin.profile || profile || '—'}`),
                        plugin.dependency ? h('span', { title: plugin.dependency }, `${t('plugins.dependency')} ${plugin.dependency}`) : null,
                      ),
                    ),
                    h(
                      'div',
                      { className: 'dgc-list-switch' },
                      h(StaticSwitch, {
                        checked: Boolean(plugin.enabled),
                        label: `${plugin.name} ${plugin.enabled ? t('badge.enabled') : t('badge.disabled')}`,
                        onStatic: () => notify(t('plugins.toggleHint')),
                      }),
                    ),
                  ),
                ),
              ),
    ),
  );
}

// ── skills ─────────────────────────────────────────────────────────────────

function SkillsView({ envId, env }) {
  const resource = useEnvResource(envId, '/skills');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('');
  const [detail, setDetail] = useState({ loading: false, error: '', skill: null });
  const skills = resource.data?.skills || [];
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return skills;
    return skills.filter((skill) =>
      [skill.name, skill.description].filter(Boolean).some((value) => String(value).toLowerCase().includes(needle)),
    );
  }, [skills, query]);

  function openSkill(name) {
    setSelected(name);
    setDetail({ loading: true, error: '', skill: null });
    apiRequest(`/api/envs/${encodeURIComponent(envId)}/skills/${encodeURIComponent(name)}`)
      .then((data) => setDetail({ loading: false, error: '', skill: data.skill }))
      .catch((error) => setDetail({ loading: false, error: error.message, skill: null }));
  }

  if (selected) {
    return h(
      'div',
      { className: 'dgc-pane' },
      h(PaneHead, {
        eyebrow: t('nav.skills'),
        eyebrowIcon: 'skill',
        title: detail.skill?.name || selected,
        description: detail.skill?.description || '',
        actions: h(
          React.Fragment,
          null,
          h(Button, { variant: 'ghost', icon: 'arrowLeft', onClick: () => setSelected('') }, t('skills.back')),
          detail.skill ? h(Badge, { tone: detail.skill.enabled ? 'success' : 'neutral' }, detail.skill.enabled ? t('badge.enabled') : t('badge.disabled')) : null,
          h(ReadonlyBadge),
        ),
      }),
      h(
        'div',
        { className: 'dgc-pane-body' },
        detail.loading
          ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
          : detail.error
            ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 20 }), h('p', null, detail.error))
            : h(
                'div',
                { className: 'dgc-skill-detail' },
                h('div', { className: 'dgc-skill-detail-head' }, h(Icon, { name: 'book', size: 14 }), h('span', null, t('skills.content'))),
                h(Markdown, { text: detail.skill?.content || '' }),
              ),
      ),
    );
  }

  return h(
    'div',
    { className: 'dgc-pane' },
    h(PaneHead, {
      eyebrow: t('nav.skills'),
      eyebrowIcon: 'skill',
      title: t('skills.title'),
      description: t('skills.manifestHint'),
      actions: h(ReadonlyBadge),
    }),
    h(
      'div',
      { className: 'dgc-pane-body' },
      h(
        'div',
        { className: 'dgc-pane-toolbar' },
        h(
          'label',
          { className: 'dgc-search-field' },
          h(Icon, { name: 'search', size: 14 }),
          h('input', { type: 'search', value: query, placeholder: t('common.search'), onChange: (event) => setQuery(event.target.value) }),
        ),
        h('span', { className: 'dgc-muted dgc-pane-count' }, t('skills.count', { n: skills.length })),
      ),
      resource.loading
        ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
        : resource.error
          ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 20 }), h('p', null, resource.error), h(Button, { variant: 'secondary', icon: 'refresh', onClick: resource.reload }, t('common.retry')))
          : filtered.length === 0
            ? h('div', { className: 'dgc-empty' }, h(Icon, { name: 'skill', size: 24 }), h('p', null, t('skills.empty')))
            : h(
                'div',
                { className: 'dgc-list' },
                filtered.map((skill) =>
                  h(
                    'article',
                    { className: 'dgc-list-row', key: skill.name },
                    h('button', { type: 'button', className: 'dgc-list-open', onClick: () => openSkill(skill.name), title: t('skills.open') }, h(Icon, { name: 'book', size: 18 })),
                    h(
                      'button',
                      { type: 'button', className: 'dgc-list-main dgc-list-main-btn', onClick: () => openSkill(skill.name) },
                      h(
                        'div',
                        { className: 'dgc-list-title-row' },
                        h('strong', { className: 'dgc-list-title' }, skill.name),
                        h(Badge, { tone: skill.enabled ? 'success' : 'neutral' }, skill.enabled ? t('badge.enabled') : t('badge.disabled')),
                      ),
                      h('p', { className: 'dgc-list-desc' }, skill.description || t('skills.noDescription')),
                      h('div', { className: 'dgc-list-meta' }, h('span', null, `${t('skills.open')} →`)),
                    ),
                    h(
                      'div',
                      { className: 'dgc-list-switch' },
                      h(StaticSwitch, {
                        checked: Boolean(skill.enabled),
                        label: `${skill.name} ${skill.enabled ? t('badge.enabled') : t('badge.disabled')}`,
                        onStatic: () => notify(t('skills.toggleHint')),
                      }),
                    ),
                  ),
                ),
              ),
    ),
  );
}

// ── settings ───────────────────────────────────────────────────────────────

function SettingsView({ envId, env }) {
  const resource = useEnvResource(envId, '/settings');
  const settings = resource.data?.settings;
  const theme = settings?.theme || 'unknown';
  const transcriptView = settings?.transcriptView || 'standard';
  const performanceUsage = settings?.performanceUsage || 'detailed';
  const themeOptions = [
    ['light', 'settings.theme.light'],
    ['dark', 'settings.theme.dark'],
    ['system', 'settings.theme.system'],
  ];
  const transcriptOptions = [
    ['standard', 'settings.transcriptView.standard'],
    ['detailed', 'settings.transcriptView.detailed'],
  ];
  const performanceOptions = [
    ['simple', 'settings.performanceUsage.simple'],
    ['detailed', 'settings.performanceUsage.detailed'],
  ];
  const staticClick = () => notify(t('toast.readOnly'));

  function choiceGroup(label, current, options) {
    return h(
      'div',
      { className: 'dgc-setting-row' },
      h('span', { className: 'dgc-setting-label' }, label),
      h(
        'div',
        { className: 'dgc-segment', role: 'group', 'aria-label': label },
        options.map(([value, key]) =>
          h(
            'button',
            {
              key: value,
              type: 'button',
              className: current === value ? 'is-selected' : '',
              onClick: staticClick,
              'aria-pressed': current === value ? 'true' : 'false',
            },
            t(key),
          ),
        ),
      ),
    );
  }

  return h(
    'div',
    { className: 'dgc-pane' },
    h(PaneHead, {
      eyebrow: t('nav.settings'),
      eyebrowIcon: 'settings',
      title: t('settings.title'),
      description: t('settings.readOnlyHint'),
      actions: h(ReadonlyBadge),
    }),
    h(
      'div',
      { className: 'dgc-pane-body' },
      resource.loading
        ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'refresh', size: 20 }), h('p', null, t('common.loading')))
        : resource.error
          ? h('div', { className: 'dgc-viewer-error' }, h(Icon, { name: 'warning', size: 20 }), h('p', null, resource.error), h(Button, { variant: 'secondary', icon: 'refresh', onClick: resource.reload }, t('common.retry')))
          : h(
              'div',
              { className: 'dgc-settings-grid' },
              h(
                'section',
                { className: 'dgc-vcard dgc-settings-card' },
                h('h4', null, t('settings.appearance')),
                choiceGroup(t('settings.theme'), theme, themeOptions),
                h('p', { className: 'dgc-hint' }, h(Icon, { name: 'info', size: 13 }), t('settings.readOnlyHint')),
              ),
              h(
                'section',
                { className: 'dgc-vcard dgc-settings-card' },
                h('h4', null, t('settings.chat')),
                choiceGroup(t('settings.transcriptView'), transcriptView, transcriptOptions),
                choiceGroup(t('settings.performanceUsage'), performanceUsage, performanceOptions),
              ),
              h(
                'section',
                { className: 'dgc-vcard dgc-settings-card' },
                h('h4', null, t('settings.environment')),
                h(
                  'div',
                  { className: 'dgc-kv' },
                  (settings?.homes || []).map((home, index) =>
                    h(
                      React.Fragment,
                      { key: `${home.home}-${index}` },
                      h('span', { className: 'dgc-kv-key' }, t('settings.home')),
                      h('span', { className: 'dgc-kv-value dgc-mono', title: home.home }, home.home),
                      h('span', { className: 'dgc-kv-key' }, t('settings.profile')),
                      h('span', { className: 'dgc-kv-value' }, home.profile),
                      h('span', { className: 'dgc-kv-key' }, t('settings.bundles')),
                      h('span', { className: 'dgc-kv-value' }, String(home.bundleCount)),
                      h('span', { className: 'dgc-kv-key' }, t('settings.dependencies')),
                      h('span', { className: 'dgc-kv-value' }, String(home.dependencyCount)),
                    ),
                  ),
                ),
              ),
              h(
                'section',
                { className: 'dgc-vcard dgc-settings-card' },
                h('h4', null, t('settings.about')),
                h('p', { className: 'dgc-muted' }, t('settings.aboutText')),
              ),
            ),
    ),
  );
}


// ── 45-embed.js ──────────────────────────────────────────────────────────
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


// ── 40-apply.js ──────────────────────────────────────────────────────────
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

  },
});
