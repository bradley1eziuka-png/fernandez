# Launch runbook: fernandezhomerepair.com (WordPress on IONOS -> Vercel)

## Launch readiness status (updated 14 December 2026)

**Verdict: technically ready. GO for cutover once the three critical items below are closed.** The site, form and redirects are verified on the deployed Vercel build. DNS is unchanged, WordPress is untouched and indexing is OFF.

### Completed
- [x] Site approved by the client; 15 pages, one H1 each, unique titles and descriptions, canonicals on `https://fernandezhomerepair.com`, server-rendered FAQ answers (11 of 11 on the homepage), Service, BreadcrumbList and HousePainter structured data, no review or rating markup.
- [x] 12 legacy path redirects and 13 WordPress `?p=` / `?page_id=` redirects return 301 in one hop on Vercel; slash redirects return 308; unknown URLs return 404 (`docs/migration-redirects.md`). `/quote` redirects to `/contact/`.
- [x] Preview/production indexing separation: only the host `fernandezhomerepair.com` can be indexed (see "Indexing" below). Verified with the built server for both hosts; the live preview is noindex with `Disallow: /` and no sitemap.
- [x] Formspree connected (form ID in `site.config.json`, `provider: "formspree"`). The recipient was verified by Formspree. A single labeled test inquiry was submitted through the deployed contact form: Formspree answered HTTP 200 `{"ok":true}` and the site showed the success state. Error handling (422, 500, network failure, 15 second timeout), validation, honeypot and duplicate-submit prevention verified with intercepted requests.
- [x] Contractor registration PA130238 removed from every public page, the footer, FAQs and structured data because it could not be independently verified (`docs/removed-unverified-claims.md` lists each removal and how to restore it). `npm run check` fails if it reappears.
- [x] Dependencies: TanStack security pins intact; `seroval` and `vite` patched without forced upgrades. The one remaining production advisory (zod 3.x, memory exhaustion on oversized collections) has no exposure: zod only parses the committed `site.config.json` at startup; no user or network input reaches it, and the form does not use zod. The zod 4 migration is deferred until after launch.
- [x] Google Search Console meta verification tag kept; Google and Bing DNS verification records documented as must-keep.
- [x] Browser verification on the deployed site: 15 pages at 1440, 1024, 820, 390 and 360 wide with no overflow, no broken images and no console errors; mobile menu, dropdown, gallery (4 cards), reviews carousel and form.

### Critical items still open (cutover blockers)
1. **Chris must confirm he received the test notification** from Formspree (sent from the deployed site on 14 December 2026, labeled "TEST - please ignore"). Until then, delivery is unconfirmed.
2. **Decide which Vercel project owns the domain.** GitHub shows two Vercel projects building this repository (`fernandez-upl1`, which serves https://fernandez-upl1.vercel.app/, and `fernandez`). Attach `fernandezhomerepair.com` and set `VITE_ALLOW_INDEXING=true` on **one** project only. Remove or disconnect the other so a second deployment can never confuse DNS or indexing.
3. **Cutover-day tasks that cannot be done before launch:** lower the TTL, take a fresh IONOS backup and record the full DNS zone (see "Rollback"), delete both `AAAA` records at cutover.

### Optional improvements (not blockers)
- Verify PA130238 and restore the registration claims (`docs/removed-unverified-claims.md`).
- Photos for gutter cleaning, drywall repair and texture work; the Facebook video link.
- Turn on Formspree spam protection (reCAPTCHA) in the Formspree dashboard; the form currently has only a honeypot.
- Add an email field to the form if Chris wants to reply by email; Formspree can then reply directly.
- Confirm whether gutter cleaning applies to commercial properties.
- Migrate zod 3 to 4 on a branch, with tests.

### Post-launch
- Run the smoke tests below immediately, then the Search Console checklist.
- Submit `https://fernandezhomerepair.com/sitemap.xml`, inspect the key URLs and the redirects, and watch Pages > Indexing daily for two weeks.
- Compare Search Console performance with the pre-launch export; export 28 days of data before cutover as the baseline.
- Submit one real test inquiry from `https://fernandezhomerepair.com/contact/` after the cutover and confirm delivery.
- Keep the IONOS hosting and the backup until indexing is stable (4 to 6 weeks); do not cancel anything before then.

## Production environment variables (Vercel, **Production** environment only, on the one project that owns the domain)
| Variable | Value | Notes |
|---|---|---|
| `VITE_ALLOW_INDEXING` | `true` | **The only variable required.** Build-time: redeploy after setting. Never set it in Preview or Development |
| `VITE_FORMSPREE_ID` | not needed | The form ID (`xqpbqyvk`) is in `site.config.json`. If set, the variable overrides it |

`seo.siteUrl` (`https://fernandezhomerepair.com`) lives in `site.config.json`; the build refuses to run with indexing ON if it is not an https production origin.

### Indexing: how the preview stays non-indexable
The same production build serves both `fernandezhomerepair.com` and `fernandez-upl1.vercel.app`, so indexing is decided per request by hostname (`src/lib/edge-rules.ts`, called from `src/server.ts`):

| Host | With `VITE_ALLOW_INDEXING=true` |
|---|---|
| `fernandezhomerepair.com` | no noindex tag or header; `robots.txt` = `Allow: /` plus the sitemap line; `/sitemap.xml` lists 15 URLs |
| `fernandez-upl1.vercel.app`, any other `*.vercel.app`, `www`, localhost | `X-Robots-Tag: noindex, nofollow`, a robots meta tag, `robots.txt` = `Disallow: /`, `/sitemap.xml` = 404 |

Without the variable, **every** host is noindex. Canonicals always point at `https://fernandezhomerepair.com`. The preview's `Disallow: /` stops crawlers before they read the noindex tag, which is intended: the preview should not be crawled at all.

Verify after setting the variable and redeploying:
```
curl -sI https://fernandezhomerepair.com/ | grep -i x-robots      # expect nothing
curl -s  https://fernandezhomerepair.com/robots.txt               # expect Allow: / and Sitemap line
curl -sI https://fernandez-upl1.vercel.app/ | grep -i x-robots    # expect noindex, nofollow
curl -s  https://fernandez-upl1.vercel.app/robots.txt             # expect Disallow: /
curl -s -o /dev/null -w "%{http_code}" https://fernandez-upl1.vercel.app/sitemap.xml   # expect 404
```
A custom domain is served from the same deployment, so the first check only works after the domain is attached and DNS has switched. Until then, the host behaviour has been verified with the built server for both hostnames.

## Pre-cutover (24-48 hours before)
1. Lower the TTL on the apex and `www` records at IONOS (currently about 1 hour) to 300 seconds.
2. Add `fernandezhomerepair.com` and `www.fernandezhomerepair.com` to the Vercel project (www set to redirect 308 to the apex). Vercel shows the exact records to use; do not trust remembered values.
3. Set `VITE_ALLOW_INDEXING=true` (Production only) on the project that owns the domain and redeploy. This is safe before the DNS switch: the `*.vercel.app` URL stays noindex because indexing is decided per hostname. Check `https://fernandez-upl1.vercel.app/robots.txt` still says `Disallow: /` and its `X-Robots-Tag` is `noindex, nofollow`.
4. Take a fresh IONOS WordPress backup (files and database) and record its date.
5. Export the current live `sitemap.xml` and a crawl list for later comparison.

## Cutover (DNS at IONOS; nameservers are IONOS `ui-dns`)
Change **only** the web records:
- Apex `A` record: replace the IONOS address with the Vercel address shown in the project's Domains tab.
- **Delete the apex and `www` `AAAA` records** (both currently point at IONOS IPv6). Leaving them sends IPv6 visitors to the old WordPress site.
- `www`: replace the `A` record with the Vercel-provided `CNAME` (or A), as Vercel shows.

Do **not** touch: `MX` records (IONOS mail), the SPF `TXT`, the three Google `TXT` verification records, the Bing verification record, or any other `TXT`/`CNAME`.

Then wait for Vercel to show the domain as valid and issue the certificate.

## Smoke test immediately after cutover
- `curl -sI https://fernandezhomerepair.com/` returns 200 from Vercel; `http://` and `www` redirect with 301/308 to `https://fernandezhomerepair.com/`.
- `/robots.txt` shows `Allow: /` and the sitemap line; `/sitemap.xml` lists 15 URLs, all 200.
- `/services-2/`, `/?p=460`, `/galleries/previous-projects/` return 301; a made-up URL returns 404.
- No page has a noindex tag or `X-Robots-Tag` on the production hostname; `https://fernandez-upl1.vercel.app/` is noindex.
- Click-to-call, estimate buttons, Google reviews link, form (a real submission).

## Rollback
Rollback must restore the **whole** IONOS state, not just two addresses. I have no access to the IONOS panel, so the IONOS-specific items below must be confirmed there before cutover.

### Record before cutover (screenshots or export, stored outside the repo)
1. The complete DNS zone: every record (A, AAAA, CNAME, MX, TXT, SRV, CAA, and any Bing or Google verification records) with its value and TTL. The current zone includes A and AAAA for the apex and `www`, two MX records at IONOS, an SPF TXT and three Google TXT records.
2. Which IONOS product the domain is **connected to** (the WordPress hosting package or webspace, and the target directory), and whether the domain uses the default IONOS nameservers (`ui-dns`).
3. Which records IONOS marks as managed, locked or auto-created by the domain-to-hosting connection. These can be regenerated or reset by IONOS if the connection is edited or removed.
4. The state of the IONOS-issued SSL certificate for the domain.
5. The date of the IONOS WordPress backup (files and database).

### Rules during the cutover window
- Edit records in the IONOS DNS zone only. Do **not** detach the domain from the hosting package, delete the domain connection, change nameservers, transfer the domain or cancel any IONOS contract, because that is what makes rollback instant.
- If the panel refuses to edit the A or AAAA records because IONOS manages them for the connected package, stop and use IONOS's own custom-DNS option for that domain. Confirm in the panel which route applies before the cutover day; do not discover it mid-cutover.
- Leave MX, SPF and every verification TXT untouched.

### Rollback steps
1. Restore the apex and `www` records to exactly the values recorded in step 1 above (A **and** AAAA, same TTLs). If IONOS managed records were altered, use the IONOS option that re-applies the default records for the connected hosting package, then compare against the recorded zone.
2. Confirm the domain is still connected to the WordPress package and the IONOS SSL certificate still serves (`curl -sI https://fernandezhomerepair.com/`; the `Server: Apache` and `X-Powered-By: PHP` headers identify WordPress).
3. Verify against the authoritative nameserver first (`dig @ns1046.ui-dns.de fernandezhomerepair.com A AAAA`), then public resolvers. Expect up to the lowered TTL (5 minutes) plus resolver caches.
4. WordPress itself was never modified, so no restore is needed unless content is damaged; in that case use the recorded IONOS backup.
5. Redeploy Vercel without `VITE_ALLOW_INDEXING` so the Vercel site cannot be indexed alongside WordPress. If Google had already seen the new site, request re-crawl of key URLs in Search Console. Note that the Vercel redirects return 301s that Google may have cached; do not rely on them being forgotten.
6. Keep the TTL at 300 seconds until a second, calmer cutover attempt succeeds. Do not raise it back during an incident.
7. Record what failed, fix it on a preview, and repeat the smoke tests before trying again.

## Post-launch Google Search Console checklist
1. Confirm the existing property still verifies (meta tag and DNS TXT). Do not remove either method.
2. Submit `https://fernandezhomerepair.com/sitemap.xml` and remove old sitemap entries that no longer exist.
3. URL Inspection on `/`, `/services/`, the four WordPress service pages, `/portfolio/`, `/service-area/`, `/about/`, `/contact/`: "URL is available to Google", user-declared canonical equals Google-selected canonical, then "Request indexing" for the homepage and the new gutter and deck pages.
4. Spot-check the redirects with URL Inspection on `/services-2/`, `/galleries/previous-projects/`, `/people/christian-fernandez/`.
5. Pages > Indexing: watch "Not found (404)", "Page with redirect", "Alternate page with proper canonical" and "Excluded by noindex" daily for the first two weeks; investigate any growth.
6. Performance: record clicks, impressions and average position for the previous 28 days before launch, then compare weekly. Compare query-level data for the deck, pressure washing and residential pages.
7. Enhancements: check the business structured data for errors. Check Core Web Vitals after about 28 days of field data.
8. Bing Webmaster Tools: confirm the site still verifies, submit the sitemap, use "Import from Google Search Console" if the property was set up that way.
9. Google Business Profile: confirm the website URL is the non-www https URL and add the UTM-free URL only.
10. After 4-6 weeks with stable indexing, decide whether old IONOS hosting can be retired. Keep the backup.
