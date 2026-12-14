// `npm run check` — pre-send checklist for a client site.
// Flags placeholders still in site.config.json and any text that looks like
// another business's details leaked into the source.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const problems = [];
const notes = [];

if (cfg.business.name === "Your Painting Company")
  problems.push("business.name is still the placeholder");
if (cfg.business.phone === "(555) 555-0100")
  problems.push("business.phone is still the placeholder");
if (cfg.form.provider === "demo")
  notes.push("form.provider is 'demo' — fine for a Loom preview, but leads are NOT delivered");
if (cfg.form.provider === "formspree" && !cfg.form.formspreeId)
  problems.push("form.provider is formspree but formspreeId is empty");
if (cfg.form.provider === "ghl-webhook" && !cfg.form.webhookUrl)
  problems.push("form.provider is ghl-webhook but webhookUrl is empty");
if (!cfg.seo.siteUrl)
  notes.push(
    "seo.siteUrl is empty — canonical URLs and sitemap are skipped until the domain is known",
  );
if (!cfg.business.address.city)
  notes.push("business.address.city is empty — titles and hero pill aren't localized");
if (/\/maps\/search\//.test(cfg.business.googleReviewsUrl ?? ""))
  notes.push(
    "business.googleReviewsUrl is a Google Maps SEARCH link (unverified). Replace it with the real Google Business Profile reviews link, and re-verify googleRating (4.9 / 77), before launch",
  );
if (cfg.business.contractorRegistration && !cfg.business.contractorRegistrationVerified)
  notes.push(
    `business.contractorRegistration (${cfg.business.contractorRegistration}) is client-confirmed but NOT independently verified, so it is HIDDEN on the public site and in structured data (docs/removed-unverified-claims.md). Verify it before showing it with the registration certificate or the Pennsylvania Attorney General's Home Improvement Contractor Registration office (the online search is bot-protected and has been affected by an outage). It is a registration, not a trade licence: never write "licensed".`,
  );
if (cfg.business.insurance?.insured)
  notes.push(
    "insurance (Erie Insurance, workers' compensation) is client-confirmed. Do not add coverage amounts, bonding or certificate-of-insurance claims without confirmation",
  );
if (!cfg.business.email) notes.push("business.email is empty — email is omitted from the footer");
if (!cfg.branding.logo.src) notes.push("no logo set — the paintbrush mark is shown");
if (cfg.content.testimonials.length === 0)
  notes.push(
    "no testimonials — the reviews section is hidden (correct unless you have real reviews)",
  );

// Strings that must never appear in a generated site's source.
const FORBIDDEN = [
  "(616) 259-4705",
  "6162594705",
  "My Favorite Painters",
  "vibe.filesafe.space",
  "leadconnectorhq.com",
  "tk_a47518d60be74f44a1a014d2d5606d3a",
];
function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (
      ["node_modules", "dist", ".output", ".vercel", ".tanstack", ".nitro", "scripts"].includes(f)
    )
      continue;
    const p = join(dir, f);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}
for (const file of [...walk(join(root, "src")), ...walk(join(root, "public"))]) {
  if (/\.(png|jpe?g|webp|ico|gen\.ts)$/i.test(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const bad of FORBIDDEN)
    if (text.includes(bad)) problems.push(`${relative(root, file)} contains "${bad}"`);
}

// ── Legacy redirect map (src/config/redirects.json) ──────────────────────────
// Every target must be a real canonical page (or /sitemap.xml); no source may also be a target
// (that would be a redirect chain); no duplicate sources; targets keep the trailing slash.
{
  const redirects = JSON.parse(readFileSync(join(root, "src/config/redirects.json"), "utf8"));
  const servicePaths = [
    ...readFileSync(join(root, "src/lib/services-data.ts"), "utf8").matchAll(
      /^\s+path: "(\/services\/[a-z-]+\/)",$/gm,
    ),
  ].map((m) => m[1]);
  const canonical = new Set([
    "/",
    "/services/",
    "/about/",
    "/contact/",
    "/service-area/",
    "/portfolio/",
    ...servicePaths,
  ]);
  const valid = (t) => canonical.has(t) || t === "/sitemap.xml";
  const froms = new Set();
  for (const { from, to } of redirects.paths) {
    if (froms.has(from)) problems.push(`redirects.json: duplicate source ${from}`);
    froms.add(from);
    if (!valid(to)) problems.push(`redirects.json: ${from} -> ${to} is not a canonical page`);
    if (canonical.has(from))
      problems.push(`redirects.json: ${from} is a live page, not a legacy URL`);
  }
  for (const { from, to } of redirects.paths)
    if (froms.has(to)) problems.push(`redirects.json: chain ${from} -> ${to} -> ...`);
  for (const [id, to] of Object.entries(redirects.wpIds))
    if (/^\d+$/.test(id) && !valid(to))
      problems.push(`redirects.json: ?p=${id} -> ${to} is not a canonical page`);
  notes.push(
    `redirects.json: ${redirects.paths.length} path redirects + ${Object.keys(redirects.wpIds).filter((k) => /^\d+$/.test(k)).length} WordPress ?p=ID redirects validated (no chains, all targets are canonical pages)`,
  );
}

// While the registration is unverified it must not appear anywhere public: not in the config copy
// (FAQs, content), and not hard-coded in any source file.
if (cfg.business.contractorRegistration && !cfg.business.contractorRegistrationVerified) {
  const num = cfg.business.contractorRegistration;
  const rest = JSON.stringify({
    ...cfg,
    business: { ...cfg.business, contractorRegistration: "" },
  });
  if (rest.includes(num))
    problems.push(
      `site.config.json shows ${num} in public copy while contractorRegistrationVerified is false`,
    );
  for (const file of walk(join(root, "src"))) {
    if (/\.(png|jpe?g|webp|ico|gen\.ts)$|site\.config\.json$/i.test(file)) continue;
    if (readFileSync(file, "utf8").includes(num))
      problems.push(
        `${relative(root, file)} hard-codes ${num} while the registration is unverified`,
      );
  }
}

for (const n of notes) console.log(`  note: ${n}`);
if (problems.length) {
  console.log("");
  for (const p of problems) console.log(`  FIX:  ${p}`);
  console.log(`\n${problems.length} issue(s) to fix before sending.`);
  process.exit(1);
}
console.log("\nOK — no blocking issues.");
