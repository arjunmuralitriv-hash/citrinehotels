import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // copy/pages/meetings-and-events.md: the old Corporate and Offsites page moves here (301).
  redirects: async () => [{ source: "/corporate-offsites", destination: "/weddings-and-events/meetings", statusCode: 301 }],
  partialPrefetching: true,
  images: {
    // every photo at 85 (user, 2026-12-08: "sharp at all times"); the sources are already compressed, so 75 showed softness.
    // A quality prop of anything else is served at 85.
    qualities: [85],
    formats: ["image/avif", "image/webp"],
    // photos never change under the same name (a new photo gets a new file), so browsers keep them a month, not 4 hours
    minimumCacheTTL: 2678400,
    // video posters (components/reviews): fetched by the optimiser, so the browser contacts no YouTube host before a play
    // photos uploaded in the CMS (lib/cms/normalize.ts), from the project's own folder only
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "cdn.sanity.io", pathname: `/images/${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "unset"}/**` },
    ],
  },
  turbopack: {
    // A stray package-lock.json in the home folder would otherwise be taken as the workspace root.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
