import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // copy/pages/meetings-and-events.md: the old Corporate and Offsites page moves here (301).
  redirects: async () => [{ source: "/corporate-offsites", destination: "/weddings-and-events/meetings", statusCode: 301 }],
  partialPrefetching: true,
  images: {
    // 85 for the full-screen hero photos and the stay pages' photos (already compressed sources, so 75 showed banding and softness); 75 elsewhere.
    qualities: [75, 85],
    formats: ["image/avif", "image/webp"],
    // photos never change under the same name (a new photo gets a new file), so browsers keep them a month, not 4 hours
    minimumCacheTTL: 2678400,
    // video posters (components/reviews): fetched by the optimiser, so the browser contacts no YouTube host before a play
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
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
