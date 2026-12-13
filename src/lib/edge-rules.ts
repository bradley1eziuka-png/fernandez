// ───────────────────────────────────────────────────────────────────────────
// Request-level SEO rules, applied in src/server.ts before TanStack renders.
// They run on the server, so every result is a real HTTP response (never a
// client-side redirect).
//
//   1. robots.txt / sitemap.xml are generated per request, per HOST, so the
//      production domain can be indexed while *.vercel.app stays blocked even
//      though both are served by the same production build.
//   2. Legacy WordPress URLs get one-hop permanent (301) redirects, driven by
//      src/config/redirects.json (also compiled into Vercel edge routes in
//      vite.config.ts, so the edge answers first on Vercel).
//   3. Known pages without a trailing slash get a permanent (308) redirect to
//      the slash form. Unknown URLs get a genuine 404 straight away, with no
//      redirect first.
//   4. Any host other than the production domain gets X-Robots-Tag: noindex
//      (and a robots meta tag) even when VITE_ALLOW_INDEXING=true.
// ───────────────────────────────────────────────────────────────────────────
import redirects from "@/config/redirects.json";
import { ALLOW_INDEXING } from "./indexing";
import { SITE_URL } from "./site-config";
import { SERVICE_LIST } from "./services-data";

const STATIC_PAGES = ["/", "/services/", "/about/", "/contact/", "/service-area/", "/portfolio/"];

/** Every canonical, indexable page (these are exactly the sitemap URLs). */
export const CANONICAL_PATHS: string[] = [...STATIC_PAGES, ...SERVICE_LIST.map((s) => s.path)];

const KNOWN_PATHS = new Set(CANONICAL_PATHS);
const PATH_REDIRECTS = new Map(redirects.paths.map((r) => [r.from, r.to]));
const WP_IDS = new Map(
  Object.entries(redirects.wpIds).filter(([k]) => /^\d+$/.test(k)) as [string, string][],
);

const PRODUCTION_HOST = SITE_URL ? new URL(SITE_URL).host.toLowerCase() : "";

export function requestHost(request: Request): string {
  const raw =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    new URL(request.url).host;
  return (raw.split(",")[0] ?? "").trim().toLowerCase();
}

/** Only the exact production hostname may be indexed. Previews, *.vercel.app, www, localhost: never. */
export function isProductionHost(host: string): boolean {
  return PRODUCTION_HOST !== "" && host === PRODUCTION_HOST;
}

export function indexingAllowedFor(host: string): boolean {
  return ALLOW_INDEXING && isProductionHost(host);
}

export function robotsTxt(host: string): string {
  if (!indexingAllowedFor(host)) return "User-agent: *\nDisallow: /\n";
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

export function sitemapXml(): string {
  const urls = CANONICAL_PATHS.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

// Hashed build assets and the static folders are real files; leave them alone.
function isAssetPath(pathname: string): boolean {
  return /^\/(assets|images|brand)\//.test(pathname);
}

function redirect(location: string, status: 301 | 308): Response {
  return new Response(null, {
    status,
    headers: { location, "cache-control": "public, max-age=3600" },
  });
}

/**
 * Returns a response when this request is a special file, a legacy redirect or a
 * slash redirect; otherwise returns the (possibly rewritten) request to render.
 */
export function preRender(request: Request): { response: Response } | { request: Request } {
  const url = new URL(request.url);
  const host = requestHost(request);
  const { pathname, search } = url;
  const isRead = request.method === "GET" || request.method === "HEAD";

  if (isRead && pathname === "/robots.txt") {
    return {
      response: new Response(request.method === "HEAD" ? null : robotsTxt(host), {
        status: 200,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "cache-control": "public, max-age=3600",
        },
      }),
    };
  }
  if (isRead && pathname === "/sitemap.xml") {
    if (!indexingAllowedFor(host)) {
      return { response: new Response("Not found", { status: 404 }) };
    }
    return {
      response: new Response(request.method === "HEAD" ? null : sitemapXml(), {
        status: 200,
        headers: {
          "content-type": "application/xml; charset=utf-8",
          "cache-control": "public, max-age=3600",
        },
      }),
    };
  }

  if (!isRead) return { request };

  // WordPress ?p=ID / ?page_id=ID (only at the root, like WordPress itself).
  if (pathname === "/") {
    const id = url.searchParams.get("p") ?? url.searchParams.get("page_id");
    const target = id ? WP_IDS.get(id) : undefined;
    if (target) return { response: redirect(target, 301) };
    return { request };
  }

  // Legacy path (with or without the trailing slash) -> final URL in a single hop.
  const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const legacy = PATH_REDIRECTS.get(withSlash) ?? PATH_REDIRECTS.get(pathname);
  if (legacy) return { response: redirect(`${legacy}${search}`, 301) };

  // Slash normalisation for page-like URLs only (never assets, files or framework paths).
  // Dotted URLs (wp-login.php, xmlrpc.php, sitemap.rss, a missing .jpg ...) that reach this code are
  // unknown: real asset files are served by the CDN / Vite before the app. They answer 404 directly.
  const pageLike =
    !pathname.endsWith("/") &&
    !/^\/(_|@|node_modules\/|src\/)/.test(pathname) &&
    !isAssetPath(pathname);
  if (pageLike) {
    if (KNOWN_PATHS.has(withSlash)) return { response: redirect(`${withSlash}${search}`, 308) };
    // Unknown URL: render the 404 directly instead of redirecting to a slash URL that 404s.
    const rewritten = new URL(request.url);
    rewritten.pathname = withSlash;
    return { request: new Request(rewritten, request) };
  }
  return { request };
}

/** Adds noindex headers (and a robots meta tag) for every host that must not be indexed. */
export async function applyHostPolicy(request: Request, response: Response): Promise<Response> {
  if (indexingAllowedFor(requestHost(request))) return response;

  const headers = new Headers(response.headers);
  headers.set("x-robots-tag", "noindex, nofollow");

  const type = headers.get("content-type") ?? "";
  if (!type.includes("text/html") || response.body === null) {
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  // HTML on a non-indexable host: make sure the document itself says noindex as well.
  let html = await response.text();
  if (!/<meta[^>]+name=["']robots["']/i.test(html)) {
    html = html.replace(
      /<head([^>]*)>/i,
      '<head$1><meta name="robots" content="noindex, nofollow"/>',
    );
  }
  headers.delete("content-length");
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}
