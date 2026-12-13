# Legacy URL map and redirects

Evidence: live WordPress crawl (internal links), the WordPress REST API (`/wp-json/wp/v2/*`, all post types), `sitemap.xml` and direct status probes, all read-only, December 2026. Nothing here assumes a page is indexed or ranking: the live `sitemap.xml` lists only 7 entries (`/services-2/`, `/`, `/portfolio/`, `/service-area/`, `/about/`, `/contact/`), yet `/services/` and four service pages are public, indexable (no noindex) and cross-linked, so all of them are treated as potentially indexed.

Source of truth: `src/config/redirects.json`. It feeds (1) Vercel edge routes compiled in `vite.config.ts` for the path redirects (301s answered by the CDN; Vercel keeps the query string on these). The WordPress `?p=ID` redirects are answered by the function fallback instead, because Vercel edge redirects append the original query (`/about/?p=18`) and (2) the runtime fallback in `src/lib/edge-rules.ts`, called from `src/server.ts`, which also covers `vite dev`. `npm run check` fails on chains, duplicates or non-canonical targets.

## Live URL -> new URL

| Live WordPress URL | Live status | New URL | Result on the new site |
|---|---|---|---|
| `/` | 200 | `/` | 200 |
| `/about/` | 200 | `/about/` | 200 |
| `/contact/` | 200 | `/contact/` | 200 |
| `/portfolio/` | 200 | `/portfolio/` | 200 |
| `/service-area/` | 200 | `/service-area/` | 200 |
| `/services/` (CPT archive, indexable) | 200 | `/services/` | 200 |
| `/services/residential-painting/` | 200 | same | 200 |
| `/services/commercial-painting/` | 200 | same | 200 |
| `/services/pressure-washing/` | 200 | same | 200 |
| `/services/deck-restoration-staining/` | 200 | same | 200 |
| `/services-2/` (the "Services" nav page) | 200 | `/services/` | **301** |
| `/quote`, `/quote/` (broken link on the old site) | 404 | `/contact/` (has the free-estimate form) | **301** |
| `/portfolio/previous-projects/` | 200 | `/portfolio/` | **301** |
| `/galleries/previous-projects/` | 200 | `/portfolio/` | **301** |
| `/galleries/` | 200 | `/portfolio/` | **301** |
| `/people/christian-fernandez/` | 200 | `/about/` | **301** |
| `/people/` | 200 | `/about/` | **301** |
| `/services/deck-restoration/` | 301 (WP old slug) | `/services/deck-restoration-staining/` | **301** (single hop) |
| `/home/` | 301 to `/` | `/` | **301** |
| `/index.php` | 301 to `/` | `/` | **301** |
| `/wp-sitemap.xml`, `/sitemap_index.xml` | 301 to `/sitemap.xml` | `/sitemap.xml` | **301** |
| `/?p=` or `/?page_id=` 18, 19, 20, 21, 24, 137, 139, 141, 143, 157, 175, 441, 460 | 301 to the page | matching page (see `wpIds`) | **301** |
| No-slash variants of any page | 301 to slash | same page with `/` | **308** (one hop) |

New pages with no WordPress equivalent: `/services/interior-painting/`, `/services/exterior-painting/`, `/services/drywall-repair/`, `/services/ceiling-wall-texturing/`, `/services/gutter-cleaning/`. No legacy URL points at them, so no redirect is needed.

## Deliberately NOT redirected
- `/feed/`, `/comments/feed/`, `/portfolio/feed/`, `/services/feed/`, `/sitemap.rss`, `/wp-json/*`, `/xmlrpc.php`, `/wp-login.php`, `/wp-admin/`: WordPress internals with no equivalent page. They return 404 (a redirect to the homepage would be a soft 404).
- `/author/admin/`, `/category/uncategorized/`, `?s=` search: already `noindex` on WordPress.
- Cabinet and fence painting URLs: already 404 on the live site.
- `/wp-content/uploads/...` image URLs: not redirected (see risks in the migration report).

## Behaviour guarantees (verified)
- Legacy and slash redirects are real HTTP responses (301 or 308 with a `Location` header), never client-side.
- Every redirect is one hop to a URL that returns 200.
- Unknown URLs (including `/nope`, `/wp-login.php`) return 404 immediately, with no redirect first.
- `/robots.txt` and `/sitemap.xml` are generated per request and per host: see `docs/launch-runbook.md`.
