# CLAUDE

## Agent rules (from the owner)

- **Do not run anything**: no `npm run build`, `validate`, `sitemap`, `deploy`, `index:*`, `gsc` or any other script. The owner runs builds and checks himself.
- **Do not commit or push**: no `git commit`, `git push`, `npm run push` or `deploy`. The owner commits himself.
- Only edit source files: page copy lives in `build/en.json` (home) and `build/guides/*.json` (guides); markup in `build/template.html`, `build/guide-template.html`, `build/partials/`. Never edit generated files (`index.html`, `guides/**/index.html`, `llms.txt`, `llms-full.txt`, `urls.txt`, `sitemap.xml`).
- Read `.cursorrules` and `app.md` before changing content.
- Do not use straight double quotes (`"`) inside `title` / `description` values: they end up in HTML attributes. Use “ ” instead.

See also `AGENTS.md` and `.cursorrules`.
