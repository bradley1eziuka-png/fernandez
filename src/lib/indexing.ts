// ───────────────────────────────────────────────────────────────────────────
// Search-engine indexing safeguard.
//
// Indexing is OFF unless VITE_ALLOW_INDEXING=true is set at build time. Set it
// ONLY in the Vercel *Production* environment, and only after explicit launch
// approval. Local dev, Vercel preview deployments, and staging therefore stay
// noindex by default, and a forgotten variable fails safe (noindex) rather
// than exposing an unfinished site. There is no hard-coded noindex that could
// follow the site into production.
//
// scripts/generate-seo-files.mjs applies the same switch to robots.txt and
// sitemap.xml at build time.
// ───────────────────────────────────────────────────────────────────────────
export const ALLOW_INDEXING = import.meta.env["VITE_ALLOW_INDEXING"] === "true";
