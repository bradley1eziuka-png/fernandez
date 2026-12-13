# Launch runbook: fernandezhomerepair.com (WordPress on IONOS -> Vercel)

Do not start until every item in "Blockers" is closed and the owner has given explicit go-ahead.

## Blockers before cutover
1. **Formspree**: recipient confirmed by Formspree, form ID created, a real test submission received in the recipient's inbox. Until then the form stays in demo mode and shows "Please Call to Request Your Free Estimate".
2. **Contractor registration PA130238**: not independently verified. The Attorney General's online search (`hicsearch.attorneygeneral.gov`) is protected by a bot challenge, and the Attorney General's own documents say the online registration and contractor lookup was disrupted by an outage that began in August 2025. Ask Chris for his registration certificate or confirmation letter, or confirm by phone with the Attorney General's Home Improvement Contractor Registration office (717-772-2425). The site calls it a "Pennsylvania Home Improvement Contractor Registration", never a licence.
3. **Google verification**: the live homepage carries a `google-site-verification` meta tag. It is preserved in `site.config.json` (`seo.googleSiteVerification`). The three `google-site-verification` TXT records in DNS must also stay.
4. Final crawl of the live WordPress site on cutover day, to catch any URL added since this audit.

## Production environment variables (Vercel, **Production** environment only)
| Variable | Value | Notes |
|---|---|---|
| `VITE_ALLOW_INDEXING` | `true` | Build-time. Without it the whole site is noindex. Never set in Preview or Development |
| `VITE_FORMSPREE_ID` | the Formspree form ID | Build-time. Set only after the recipient is confirmed. Leave unset to keep the form in demo mode |

Nothing else is required. `seo.siteUrl` (https://fernandezhomerepair.com) lives in `site.config.json`; the build refuses to run with indexing ON if it is not an https production origin. Changing either variable needs a redeploy.

How indexing is decided at request time: the production hostname `fernandezhomerepair.com` with `VITE_ALLOW_INDEXING=true` is indexable. Every other host (`*.vercel.app`, `www`, previews, localhost) receives `X-Robots-Tag: noindex, nofollow`, a robots meta tag, `Disallow: /` in robots.txt and a 404 for `/sitemap.xml`, even when the build has indexing ON.

## Pre-cutover (24-48 hours before)
1. Lower the TTL on the apex and `www` records at IONOS (currently about 1 hour) to 300 seconds.
2. Add `fernandezhomerepair.com` and `www.fernandezhomerepair.com` to the Vercel project (www set to redirect 308 to the apex). Vercel shows the exact records to use; do not trust remembered values.
3. Deploy the approved commit with the Production environment variables above. Check `https://fernandez-upl1.vercel.app/robots.txt` still says `Disallow: /`.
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
