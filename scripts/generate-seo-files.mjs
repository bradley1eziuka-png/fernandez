// Runs before `npm run build`. Writes public/robots.txt and public/sitemap.xml.
//
// Indexing is OFF unless VITE_ALLOW_INDEXING=true (set only in the Vercel
// Production environment at launch). When off:
//   - robots.txt is "Disallow: /" with no Sitemap line
//   - any previously generated sitemap.xml is removed
// so local, preview, and staging builds can't be crawled by accident. This
// mirrors the noindex meta in src/lib/indexing.ts.
//
// When on, the sitemap lists only COMPLETED routes. Placeholder routes
// stay out until they are finished: see EXCLUDED.
import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const siteUrl = (config.seo?.siteUrl ?? "").replace(/\/+$/, "");
const allowIndexing = process.env.VITE_ALLOW_INDEXING === "true";

const robotsPath = join(root, "public/robots.txt");
const sitemapPath = join(root, "public/sitemap.xml");

if (!allowIndexing) {
  writeFileSync(
    robotsPath,
    '# Indexing is disabled for this build (VITE_ALLOW_INDEXING is not "true").\nUser-agent: *\nDisallow: /\n',
  );
  if (existsSync(sitemapPath)) rmSync(sitemapPath);
  console.log("[seo] indexing OFF: robots.txt = Disallow: /, no sitemap.xml");
  process.exit(0);
}

if (!siteUrl) {
  console.error("[seo] VITE_ALLOW_INDEXING=true but seo.siteUrl is empty. Refusing to build.");
  process.exit(1);
}

// Keep in sync with src/lib/services-data.ts (paths use the trailing-slash convention).
const SERVICE_PATHS = {
  interior: "interior-painting",
  exterior: "exterior-painting",
  residential: "residential-painting",
  commercial: "commercial-painting",
  pressureWashing: "pressure-washing",
  drywallRepair: "drywall-repair",
  ceilingTexturing: "ceiling-wall-texturing",
  deckRestoration: "deck-restoration-staining",
  gutterCleaning: "gutter-cleaning",
};
const STATIC_PAGES = ["/", "/services/", "/about/", "/contact/", "/service-area/", "/portfolio/"];
// Placeholder / unfinished routes: never listed. (Empty now that /portfolio/ is built.)
const EXCLUDED = [];

const paths = [
  ...STATIC_PAGES,
  ...config.services.enabled.map((k) => `/services/${SERVICE_PATHS[k]}/`),
].filter((p) => !EXCLUDED.includes(p));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(sitemapPath, xml);
writeFileSync(robotsPath, `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`[seo] indexing ON: wrote sitemap.xml (${paths.length} URLs) for ${siteUrl}`);
