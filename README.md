# Master painting website

Master template. Don't customize here — generate a client with `npm run create-client` from the workspace
root (see `../README.md`). Develop the template itself with:

```bash
npm install
npm run dev        # preview
npm run build      # production build (prebuild checks the indexing safeguards)
npm run check      # pre-launch checks, including redirect map validation
# robots.txt and sitemap.xml are generated per request and host (src/lib/edge-rules.ts)
# See docs/launch-runbook.md for env vars, DNS cutover and rollback
npm run typecheck && npm run lint
```
Config: `src/config/site.config.json` (validated by `src/config/schema.ts`). Default copy: `src/config/defaults.ts`.
