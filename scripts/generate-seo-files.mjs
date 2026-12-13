// Runs before `npm run build` (prebuild). It no longer writes robots.txt or sitemap.xml.
//
// Both files are now generated per request, per HOST, by src/lib/edge-rules.ts
// (called from src/server.ts). That is what lets the production domain be indexed
// while *.vercel.app URLs of the very same build stay noindex. A static file in
// public/ would be served to every host and defeat that, so this script:
//   1. deletes any stale public/robots.txt or public/sitemap.xml, and
//   2. refuses to build with indexing ON unless seo.siteUrl is the https production URL.
//
// Indexing is OFF unless VITE_ALLOW_INDEXING=true (Vercel *Production* env only,
// set at launch after approval). OFF means: noindex meta, X-Robots-Tag on every
// host, robots.txt "Disallow: /", and /sitemap.xml returns 404.
import { readFileSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const siteUrl = (config.seo?.siteUrl ?? "").replace(/\/+$/, "");
const allowIndexing = process.env.VITE_ALLOW_INDEXING === "true";

for (const f of ["public/robots.txt", "public/sitemap.xml"]) {
  const p = join(root, f);
  if (existsSync(p)) {
    rmSync(p);
    console.log(`[seo] removed stale static ${f} (now served dynamically per host)`);
  }
}

if (!allowIndexing) {
  console.log(
    "[seo] indexing OFF: noindex everywhere, robots.txt = Disallow: /, sitemap.xml = 404",
  );
  process.exit(0);
}

if (!/^https:\/\/[a-z0-9.-]+$/i.test(siteUrl)) {
  console.error(
    `[seo] VITE_ALLOW_INDEXING=true but seo.siteUrl ("${siteUrl}") is not an https origin. Refusing to build.`,
  );
  process.exit(1);
}
if (/localhost|vercel\.app/i.test(siteUrl)) {
  console.error(
    `[seo] seo.siteUrl ("${siteUrl}") is a local/preview host. Refusing to build with indexing ON.`,
  );
  process.exit(1);
}
console.log(`[seo] indexing ON for ${siteUrl} only (other hosts stay noindex at request time)`);
