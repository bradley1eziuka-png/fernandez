# Migration inventory — fernandezhomerepair.com (Phase 1, DRAFT)

Nothing here is final. No redirects are implemented. Source: pre-migration audit of the live WordPress site (IONOS).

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
| /services/deck-restoration-staining/ | none | INVENTORY ONLY — not built, not redirected, awaiting client. Decks appear only as past work in /portfolio/. If the service is confirmed: build the page; if not: decide a redirect (likely /services/ or /portfolio/) before launch |

## Proposed redirects (NOT final, NOT implemented — need approval)
- /services-2/ → /services/
- /portfolio/previous-projects/ → /portfolio/
- /galleries/previous-projects/ → /portfolio/
- /people/christian-fernandez/ → /about/
- /quote → /contact/
- Non-slash → slash: use 301/308 via Vercel config (dev server currently returns 307).
- Do NOT redirect unrelated URLs to home.

## Also in the inventory (decide in Phase 2)
- WordPress `?p=` URLs, sitemap aliases, feed and xmlrpc endpoints found in the audit.
- Removed from active lineup: cabinet painting, fence painting. Old URLs now 404 pending a redirect decision.
- Gutter cleaning: not built, not confirmed. Any legacy gutter URL needs a redirect decision before launch.

## Claims NOT published — verify with client first
- Founding date / "since 2015"; any licence number, licence or insurance claims
- "2,000+ projects", "1,500+ customers"
- Promos, guarantees, "free estimates"
- "Open 24 hours" (not read as guaranteed emergency service)
- BBB accreditation (not claimed)
- Street address (withheld from this public repo; not shown on the site, only Erie, PA)
- Edinboro service area: confirmed by client in the Phase 3 SEO brief (now listed)
- Google rating 4.9 / 77 reviews (shown as text only; no review schema)

## Phase 3 additions
- Texture matching is covered inside /services/ceiling-wall-texturing/ (no separate URL).
- No URLs were renamed or removed in Phase 3. Titles, headings and copy changed; paths and trailing slashes did not.
- Before launch, crawl the live WordPress site once more for any URL not listed here (blog posts, ?p= IDs, attachment pages) and map each to a 200 page or an approved 301.
- See docs/seo-content-audit.md for the page-by-page strategy.
