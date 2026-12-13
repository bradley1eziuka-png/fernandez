# Migration inventory — fernandezhomerepair.com (Phase 1, DRAFT)

Superseded for redirects by `docs/migration-redirects.md` (implemented, evidence-based) and `docs/launch-runbook.md`. Source: pre-migration audit of the live WordPress site (IONOS).

## Content URLs (preserved, trailing slash)
| Live URL | New route | Status |
|---|---|---|
| / | / | built |
| /about/ | /about/ | built |
| /contact/ | /contact/ | built |
| /service-area/ | /service-area/ | built (overview only, no city pages) |
| /portfolio/ | /portfolio/ | built in Phase 2 (indexable only when production indexing is enabled; in the sitemap) |
| /services/ | /services/ | built |
| /services/residential-painting/ | same | built |
| /services/commercial-painting/ | same | built |
| /services/pressure-washing/ | same | built |
| /services/interior-painting/, /services/exterior-painting/ | same | built (optional routes) |
| /services/drywall-repair/, /services/ceiling-wall-texturing/ | same | built (optional routes, no photos yet) |
| /services/deck-restoration-staining/ | same | built (client confirmed deck restoration and staining as active services). Exact WordPress path preserved; one consolidated page, no separate deck-restoration or deck-staining pages |
| /services/gutter-cleaning/ | same | NEW path, built (client confirmed gutter cleaning). Not known to exist on WordPress; check the live site and any old gutter URLs before launch |

## Redirects
Implemented in the migration phase from `src/config/redirects.json`. `/quote` is redirected to `/contact/` (it was a broken link on the old site). See `docs/migration-redirects.md`.

## Also in the inventory (decide in Phase 2)
- WordPress `?p=` URLs, sitemap aliases, feed and xmlrpc endpoints found in the audit.
- Removed from active lineup: cabinet painting, fence painting. Old URLs now 404 pending a redirect decision.
- Gutter cleaning: built at /services/gutter-cleaning/. Any legacy gutter URL on WordPress still needs a redirect decision before launch.

## Claims NOT published — verify with client first
- (Now confirmed by the client, see docs/confirmed-business-info.md: established 2015, PA registration, insurance, free estimates, 24/7. Registration still needs independent verification.)
- "2,000+ projects", "1,500+ customers"
- Promos, guarantees (free estimates are now confirmed)
- "Available 24/7" is shown as availability only (not emergency service, dispatch or round-the-clock on-site work)
- BBB accreditation (not claimed)
- Street address (withheld from this public repo; not shown on the site, only Erie, PA)
- Edinboro service area: confirmed by client in the Phase 3 SEO brief (now listed)
- Google rating 4.9 / 77 reviews (shown as text only; no review schema)

## Phase 3 additions
- Texture matching is covered inside /services/ceiling-wall-texturing/ (no separate URL).
- No URLs were renamed or removed in Phase 3. Titles, headings and copy changed; paths and trailing slashes did not.
- Before launch, crawl the live WordPress site once more for any URL not listed here (blog posts, ?p= IDs, attachment pages) and map each to a 200 page or an approved 301.
- See docs/seo-content-audit.md for the page-by-page strategy.

## Business-information phase additions
- New URL: /services/gutter-cleaning/. The deck page now exists at its WordPress path, /services/deck-restoration-staining/.
- Sitemap (production indexing only): 15 URLs (13 before + 2).
- Still no redirects implemented. Before launch, confirm that no other WordPress URLs relate to the deck or gutter services (e.g. a gutter page under a different slug, or a separate deck-staining page) and map each to a 200 page or an approved 301.

## Migration phase additions
- The live site also has `/services/` and four service pages that were NOT in its sitemap; `/galleries/`, `/people/` archives and WordPress `?p=ID` URLs exist too. All mapped in `docs/migration-redirects.md`.
- The live homepage carries a Google Search Console meta verification tag (kept in config).
