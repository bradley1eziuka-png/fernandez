// @leadconnector/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only, jsxSource fallback + tailwind config), @tanstack/devtools-vite source injection (data-tsd-source, dev-only),
//     HMR gate/flush, dev-server bridge controls, server diagnostics, lightningcss, and sandbox detection
//     (secure host allowlist, port/strictPort, watch ignores, and HMR overlay policy).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { readFileSync } from "node:fs";
import { defineConfig } from "@leadconnector/vite-tanstack-config";

// Legacy WordPress redirects (src/config/redirects.json) compiled into Vercel edge routes, so on
// Vercel they are answered by the CDN as permanent 301s before any function runs. The same file
// also drives the runtime fallback in src/lib/edge-rules.ts (used by `vite dev` and non-Vercel hosts).
type RedirectConfig = {
  paths: { from: string; to: string }[];
  wpIds: Record<string, string>;
};
const redirectConfig = JSON.parse(
  readFileSync(new URL("./src/config/redirects.json", import.meta.url), "utf8"),
) as RedirectConfig;
const escapeRe = (v: string) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const vercelRedirectRoutes = [
  ...redirectConfig.paths.map(({ from, to }) => ({
    src: `^${escapeRe(from.replace(/\/$/, ""))}/?$`,
    status: 301,
    headers: { Location: to },
  })),
  ...Object.entries(redirectConfig.wpIds)
    // "/" targets are handled by the runtime fallback only: an edge rule from "/?p=24" to "/" could
    // loop if the platform carries the query string over.
    .filter(([id, to]) => /^\d+$/.test(id) && to !== "/")
    .flatMap(([id, to]) =>
      ["p", "page_id"].map((key) => ({
        src: "^/$",
        has: [{ type: "query", key, value: `^${id}$` }],
        status: 301,
        headers: { Location: to },
      })),
    ),
];

export default defineConfig({
  // Vercel deploys need Nitro's "vercel" output. It is only enabled when the
  // build runs on Vercel (or with DEPLOY_TARGET=vercel) so local builds stay simple.
  ...(process.env["VERCEL"] || process.env["DEPLOY_TARGET"] === "vercel"
    ? { nitro: { preset: "vercel", vercel: { config: { routes: vercelRedirectRoutes } } } }
    : {}),
  // Browser errors stay in the trusted parent-frame console-log flow;
  // do not expose the bridge collector on the public sandbox tunnel.
  devServerBridge: { errorCollector: false },
  // Do not set server.hmr.timeout — Vite 8 deprecated those websocket fields
  // (use server.ws.*). Overlay/host/port are package-owned; default WS timeout is 30s.
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
