import type { NextConfig } from "next";
import { guides } from "./lib/guides";

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    // Photos are compressed in the browser first; Vercel caps request bodies at 4.5 MB.
    serverActions: { bodySizeLimit: "4mb" },
  },
  partialPrefetching: true,
  // One address for search engines. /api and /auth stay: cron jobs and old sign-in links use this host.
  redirects: async () => [{
    source: "/:path((?!api/|auth/).*)", has: [{ type: "host", value: "repairtracker-five.vercel.app" }],
    destination: "https://repairtracker.southsft.com/:path", permanent: true,
  }],
  // Guide pages stream, so an unknown guide would answer "200 OK" with a not-found page. Send it to an address
  // that matches no page instead: search engines then get a real 404.
  rewrites: async () => ({
    beforeFiles: [{ source: `/guides/:slug((?!(?:${guides.map((g) => g.slug).join("|")})$)[^/]+)`, destination: "/_no-such-guide" }],
    afterFiles: [], fallback: [],
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
