import type { NextConfig } from "next";
import { oldSiteRedirects } from "./lib/redirects";

const dev = process.env.NODE_ENV !== "production";
// Vercel's comment toolbar on preview deployments only
const vercelLive = process.env.VERCEL_ENV === "preview" ? " https://vercel.live" : "";

/**
 * Content Security Policy: every host the site may contact, and nothing else. Hosts: Turnstile (forms), YouTube no-cookie
 * (video reviews, on click), Google Maps (stay map), Google reviewer photos, and the GA4, Clarity and Meta tags that load
 * only after consent (lib/trackers.ts). Add a host here before adding a new third-party script, frame or request.
 * shortcut: 'unsafe-inline' scripts, as Next's guide gives "without nonces": nonces need every page rendered per request,
 * which partial prerendering rules out; move to Next's SRI (experimental) once it is stable.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms https://connect.facebook.net${vercelLive}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.googleusercontent.com https://www.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://c.bing.com https://www.facebook.com",
  "font-src 'self' data:",
  "media-src 'self'",
  `connect-src 'self' https://challenges.cloudflare.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com https://www.facebook.com${vercelLive}`,
  `frame-src https://challenges.cloudflare.com https://www.youtube-nocookie.com https://www.google.com${vercelLive}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
];

/** Domains that open straight on one stay page; each must also be added to the Vercel project (Settings > Domains). */
const propertyDomains = [{ host: "(www\\.)?wavewayanad\\.com", page: "/stays/wave-water-front-resort-wayanad" }];

const nextConfig: NextConfig = {
  agentRules: false,
  // the stylesheet (about 36 KB) arrives inside the HTML, so it no longer blocks the first paint (Lighthouse, 21 Dec)
  experimental: { inlineCss: true },
  // The Studio (/studio) loads Sanity's own app and hosts, so it gets the headers but not the site's CSP, only framing rules.
  headers: async () => [
    { source: "/((?!studio).*)", headers: [{ key: "Content-Security-Policy", value: csp }, ...security] },
    { source: "/studio/:path*", headers: [{ key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" }, ...security] },
  ],
  cacheComponents: true,
  // the old WordPress site's addresses to their new pages (301), in one hop: its links end in "/", so each address is matched
  // with and without it; Next's own slash redirect is off (it ran first and made two hops) and the last rule does its job
  skipTrailingSlashRedirect: true,
  redirects: async () => [
    // a page link followed on a property domain continues on the main site; files, Next's own paths and the API stay put
    ...propertyDomains.map(({ host }) => ({ source: "/:path((?!_next|api)[^.]+)", has: [{ type: "host" as const, value: host }], destination: "https://citrinehotels.com/:path", permanent: true })),
    ...Object.entries(oldSiteRedirects).flatMap(([source, destination]) => [source, `${source}/`].map((s) => ({ source: s, destination, statusCode: 301 as const }))),
    { source: "/:path+/", destination: "/:path+", statusCode: 308 as const },
  ],
  // a property's own domain shows its stay page at its own address (user, 2026-12-21: wavewayanad.com, in place of masked
  // forwarding, which the site's frame-ancestors rule would leave blank); the page's canonical stays on citrinehotels.com
  rewrites: async () => ({ beforeFiles: propertyDomains.map(({ host, page }) => ({ source: "/", has: [{ type: "host" as const, value: host }], destination: page })), afterFiles: [], fallback: [] }),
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
