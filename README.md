# Philosophy 101

A Markdown-first philosophy library for curious beginners, with 32 short chapters, ten guided studies, and a private browser-based study companion. Read an argument, examine an objection, and build a more careful answer of your own.

**Live site — pending deployment verification:** [melvinvarghese.github.io/philosophy-101](https://melvinvarghese.github.io/philosophy-101/).

The supplied production output has been tested locally as static files. This package has not been pushed to GitHub or deployed to that address. Do not interpret this link as a verified deployment.

## What you can do

- Explore ten volumes, from logic and knowledge to mind, ethics, politics, and meaning.
- Work through objectives, reconstructed arguments, objections, practical exercises, and scholarly reading routes in every volume.
- Answer ten knowledge questions and four fallacy exercises with explanations and an answer review.
- Explore three logical forms, compare responses to an ethical dilemma, and use six fixed Socratic prompts.
- Search chapter text; filter 30 glossary terms; review definition cards.
- Mark chapters read, save bookmarks, write reflections, and export your notebook as JSON.
- Choose light or dark reading themes; navigate with a keyboard; print chapters.

All core features run in the browser. No account, database, paid service, AI API, server-side route, or secret is required. Notes use localStorage and are not synchronized. Clearing browser data removes them; export a backup. Quiz answers last for the current page session. JSON backup import is not implemented.

### Offline scope

After a page and its modules have loaded, its quizzes, argument explorer, dilemma, glossary, review cards, notes, and theme controls require no network. Chapter search needs its local static JSON index once per page load. There is no service worker or promise of offline page reloads/navigation. Further-reading links need internet. For reliable use without internet, build first and serve `_site` locally with the included preview server. Do not open HTML using `file://`: module loading and base paths require HTTP.

## Curriculum

The original ten-volume structure and all 32 chapter URLs are retained. Start with [the learning roadmap](pages/roadmap.md), then choose a volume in `volumes/`. The website’s volume pages include the guided studies in `_data/guides.json`. Read [the bibliography](pages/reading-list.md) to move beyond the introductory summaries.

This is a sampler, not a comprehensive global history. The inherited fallacy catalogue mixes fallacies, biases, and rhetorical tactics; its editorial warning explains that limitation. Philosophical claims remain open to argument, and teaching reconstructions are identified as such.

## Install and develop

Requirements: **Node.js 22 or newer**, npm, and **Python 3.10 or newer** for the generated-site tests. Ruby is not required. There are three pinned build dependencies and no downloaded browser runtime dependencies.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/philosophy-101/`. The dev command builds the production pages and serves them; it does not watch for edits. After changes, stop it and run it again. An alternative port is supported with `npm run dev -- --port 4173`.

```sh
npm run lint   # JavaScript syntax checks (not an ESLint style audit)
npm run build  # Generate all HTML, CSS, modules and search data in _site/
npm test       # Run after build: Node behavior tests and Python output tests
npm run check  # Lint, build, and all tests in order
npm audit --omit=dev
```

Build tools only run on your computer or GitHub Actions. The production site consists solely of files in `_site/`. `scripts/serve.mjs` is an optional local testing tool; GitHub Pages does not run it.

## Publish to the existing GitHub repository

1. Download and extract `philosophy-101-github-pages.zip`. Open the single `philosophy-101/` folder.
2. Copy **its contents** into a local clone of `https://github.com/melvinvarghese/philosophy-101`, preserving that clone’s `.git/`. Include hidden `.github/` and `.gitignore`. Do not copy the enclosing folder and create `philosophy-101/philosophy-101/`.
3. Review changes, then commit and push to **main**. The old root `Gemfile` and `Gemfile.lock` are retained under `docs/legacy-build/`; remove their old root copies if you copied files without syncing deletions. Do not delete unrelated repository content blindly.
4. In the repository, open **Settings → Pages → Build and deployment → Source → GitHub Actions**. Do not select “Deploy from a branch.” No custom domain is needed.
5. In **Settings → Actions → General**, allow Actions and the official `actions/*` used in `.github/workflows/deploy.yml`. Organization policies must permit the workflow’s Pages and OIDC permissions.
6. In **Actions**, open **Validate and deploy Pages**. A push to main starts it automatically; **Run workflow** allows a manual run. If Pages was enabled after the first run failed, rerun it.
7. Wait for both build and deploy jobs to succeed. Open the deployment URL, refresh a chapter directly, try the study studio, and check browser errors. Only then mark the live-site link verified.

A local clone preserves and updates existing Git history. The ZIP deliberately excludes `.git/`. GitHub’s web upload can add/replace project files and creates a new commit, but it does not import the source history or remove obsolete files. Be especially careful that the workflow file inside `.github/workflows/` is uploaded; use Git or create that path in GitHub’s editor if your file picker hides dot-directories. Avoid uploading `_site/` or `node_modules/`.

### Automated deployment

`.github/workflows/deploy.yml` runs on main pushes and manual dispatch. It installs using `npm ci` and `package-lock.json`, runs `npm run check`, configures Pages, uploads `_site` with `actions/upload-pages-artifact@v3`, and deploys with `actions/deploy-pages@v5`. Build only has `contents: read`; deploy has `pages: write` and `id-token: write`, targets the `github-pages` environment, and waits for a successful build. Concurrent deployment is serialized. The versions were checked against GitHub’s official static starter workflow during preparation.

## Base path and routing

`_config.yml` sets `baseurl: /philosophy-101` and the canonical origin. `scripts/build.mjs` enforces that expected base and provides `relative_url`/`absolute_url` filters. Every chapter and volume is a real HTML directory with an `index.html`; a direct visit or refresh does not need a client router or rewrite rule. The production `404.html` offers working recovery links.

When adding a link in a template, use Liquid’s base filter, for example `{{ '/practice/' | relative_url }}`. Browser module imports use relative paths. Fonts use the system’s local serif and sans-serif families. There are no external images to fail and no root-level `/assets/...` requests. If you rename the repository, intentionally update the base in configuration, build checks, and tests together.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Styling or scripts missing | Confirm the URL includes `/philosophy-101/`; inspect Network for 404s. Use base-aware template links, rebuild, and deploy the latest commit. |
| A chapter refresh returns 404 | Use its generated trailing-slash URL. Confirm `_site/reading/.../index.html` exists and the artifact path is `_site`. |
| npm install/build fails | Use Node 22+, run `npm ci` at the repository root, and inspect the first failing step. Commit `package.json` and `package-lock.json` together; do not hide failures with `continue-on-error`. |
| Tests fail | Run `npm run check`, not `npm test` against stale or absent output. Python 3.10+ is needed. Fix missing links or content instead of suppressing assertions. |
| Deployment denied or Pages not found | Enable Pages with GitHub Actions as source; permit official actions; check organization policy, `pages: write`, `id-token: write`, and `github-pages` environment protection rules for main. |
| No workflow appears | Check `.github/workflows/deploy.yml` exists at the repository root on main and Actions is enabled. |
| Notes disappear | Use the same browser/profile/origin. Private mode or storage restrictions can prevent persistence; the UI reports write failures. Export before clearing data. |
| Local preview shows the wrong path | Open the printed URL including the base path and serve over HTTP; do not use `file://`. |

## Project structure

| Path | Purpose |
| --- | --- |
| `Vol-01-*` through `Vol-10-*` | Original chapter locations, reviewed and corrected in place |
| `volumes/`, `pages/`, `index.md` | Static page metadata, roadmap, bibliography, tools and notebook |
| `_layouts/`, `_includes/` | Preserved Liquid layouts plus study components |
| `_data/` | Volume navigation, guided studies, quiz and glossary data |
| `assets/css/`, `assets/js/` | Local styles and browser-only interactions |
| `scripts/` | Static generator, local HTTP preview, ZIP integrity utility |
| `tests/` | Behavior and generated-output tests |
| `.github/workflows/deploy.yml` | GitHub Actions-based Pages deployment |
| `docs/` | Audit, architecture, validation and preserved historical plans |
| `package.json`, `package-lock.json` | Reproducible Node build |
| `_site/` | Generated production output; ignored and excluded from ZIP |

See [CONTRIBUTING.md](CONTRIBUTING.md), [CHANGELOG.md](CHANGELOG.md), [docs/AUDIT.md](docs/AUDIT.md), and [ZIP_CONTENTS.md](ZIP_CONTENTS.md). No upstream license file was found; this update does not assign a new license or change ownership. See [RIGHTS.md](RIGHTS.md).
