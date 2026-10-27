# Contributing

Start with `README.md` and `docs/ARCHITECTURE.md`. Run `npm ci` and `npm run check` before submitting a change. Keep pull requests focused and explain what a reader can now do, what changed philosophically, and which checks ran.

## Content

Keep existing chapter permalinks stable. A chapter needs YAML front matter: `layout: article`, title, unique description, volume_id, numeric order, and permalink. Keep one H1 matching the title. Add arguments, serious objections, and a reflection; avoid presenting a contested interpretation as consensus. Identify paraphrases and teaching reconstructions. For quotations, verify wording, edition, and location, respect copyright, and include a source. Do not add fabricated endorsements or sources.

For each volume, maintain `_data/guides.json` with specific learning objectives, a reconstruction, an objection, an applied exercise, a synthesis, and credible further reading. The curriculum is introductory and not exhaustive; proposals that deepen underrepresented traditions are welcome.

## Tools and accessibility

Quiz data lives in `_data/tools.json`; answers use zero-based indices. Explain correct and incorrect alternatives in feedback. Use native controls with labels, visible keyboard focus, live status messages, and text as well as color. Test small screens, reduced motion, dark theme, empty results, and unavailable browser storage. Render notes as text, never HTML. Core functions belong in `assets/js/core.mjs` and have behavior tests.

## Build and deployment

The generator intentionally supports the Liquid/front-matter subset in this project; it is not a full Jekyll implementation. Only trusted repository content should be rendered: Markdown can contain HTML. Use base-aware links and keep dependencies pinned with a committed lockfile. Never commit credentials, environment files, generated `_site/`, or node_modules. Pages uses GitHub Actions, never branch-based publishing.

Current tests intentionally assert the 32-chapter, ten-volume structure. When adding a chapter, update those explicit curriculum counts and test new navigation boundaries rather than disabling tests. Build validation must catch missing, duplicated, or inconsistent metadata.
