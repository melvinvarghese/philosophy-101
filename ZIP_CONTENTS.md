# Package contents

Archive name: `philosophy-101-github-pages.zip`. All entries are inside one `philosophy-101/` folder. Copy that folder’s contents to the existing repository root, including `.github/` and `.gitignore`.

Included: all 32 chapter sources, ten volume pages, new tool/roadmap/bibliography/notebook/404 sources, original and updated layouts, includes, navigation and study data, CSS and browser modules, local icon, Node generator and preview server, tests, GitHub Actions deployment workflow, pinned package manifest and lockfile, contributor/security/rights documentation, audit/architecture/validation notes, and historical plans and Gem files. `SHA256SUMS.txt` records every packaged source file except itself.

Excluded: `.git/` history, `node_modules/`, generated `_site/`, caches, environment files, credentials, local preview state, temporary scripts, test browser notes, and the ZIP itself. Build output is deliberately regenerated with `npm ci && npm run check`; it is not needed in the source archive.

Before modifying files, verify integrity from the extracted folder:

```sh
python3 scripts/verify-package.py
npm ci
npm run check
npm run dev
```

The integrity script compares each packaged source with its recorded SHA-256. It verifies accidental corruption, not publisher identity. If you intentionally edit a file, its original package hash will no longer match. To recreate a source ZIP, run `python3 scripts/package.py`.

No upstream LICENSE file was present. `RIGHTS.md` documents the unchanged ownership and absence of a new license grant.
