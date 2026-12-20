# Vendored third-party code: fflate 0.8.2

- Package: `fflate` (https://github.com/101arrowz/fflate)
- Version: 0.8.2 (from `esm/index.mjs` of the installed DSH runtime at `node_modules/fflate`)
- License: MIT — see `LICENSE` in this directory (Copyright (c) 2023 Arjun Barrett)
- Vendored file: `index.js` = upstream `esm/index.mjs`, unmodified.
- Why: the DSH 模拟容器 plugin needs a ZIP writer/reader for snapshot `.zip`
  export/import without adding npm dependencies or requiring network access.
  `lib/zip.js` uses fflate's low-level Deflate/Inflate and Zip/ZipDeflate
  streaming primitives; ZIP container validation (central directory, zip-slip,
  symlinks, encryption, limits) is implemented by this plugin.

`README.md` is the upstream package README for reference.
