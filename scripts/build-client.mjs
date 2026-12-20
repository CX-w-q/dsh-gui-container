import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const clientDir = path.join(root, 'src', 'client');

// Every `*.js` file under src/client is concatenated into one module factory.
// `00-i18n.js` owns the base dictionaries and therefore runs first; extra
// `00-i18n-*.js` files only extend those dictionaries. `40-apply.js` stays last
// so the extension modules above it are initialized before the entry point.
const jsFiles = fs
  .readdirSync(clientDir)
  .filter((name) => name.endsWith('.js'))
  .sort((a, b) => {
    if (a === '00-i18n.js') return -1;
    if (b === '00-i18n.js') return 1;
    if (a === '40-apply.js') return 1;
    if (b === '40-apply.js') return -1;
    return a.localeCompare(b);
  });

const source = jsFiles
  .map((name) => {
    const file = path.join(clientDir, name);
    return `\n// ── ${name} ──────────────────────────────────────────────────────────\n${fs.readFileSync(file, 'utf8')}`;
  })
  .join('\n');

// Keep the base stylesheet first so feature modules can append overrides.
const cssFiles = [
  'style.css',
  ...fs
    .readdirSync(clientDir)
    .filter((name) => name.endsWith('.css') && name !== 'style.css')
    .sort(),
];
const css = cssFiles
  .map((name) => `\n/* ── ${name} ─────────────────────────────────────────────────────────── */\n${fs.readFileSync(path.join(clientDir, name), 'utf8')}`)
  .join('\n');

const out = `window.__ModuleLoader__.load({
  id: '@local/dsh-gui-container',
  factory(require) {
    const CSS = ${JSON.stringify(css)};
${source}
  },
});
`;
fs.writeFileSync(path.join(root, 'client.js'), out, 'utf8');
console.log(`client.js written: ${out.length} chars (${jsFiles.length} js parts, ${cssFiles.length} css files)`);
