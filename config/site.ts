/** The live origin, for canonical, Open Graph and structured-data URLs. Set NEXT_PUBLIC_SITE_URL on Vercel. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://citrinehotels.com")
).replace(/\/$/, "");

/** The share card for a page with no photo of its own: a page's openGraph replaces the root one whole, so each names it. */
export const shareImage = { url: "/logo.png", width: 1121, height: 451, alt: "Citrine Hotels and Resorts" };
