/** The live origin, for canonical, Open Graph and structured-data URLs. Set NEXT_PUBLIC_SITE_URL on Vercel. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://citrinehotels.com")
).replace(/\/$/, "");

/** The share card for a page with no photo of its own: a page's openGraph replaces the root one whole, so each names it. */
export const shareImage = { url: "/logo.png", width: 1121, height: 451, alt: "Citrine Hotels and Resorts" };

/**
 * The group's other sites, linked from the footer and Partner with us (review meeting, 2026-12-18: link GTM and Citrine
 * Capital from the main site). GTM: gtmt.in, the address in research/citrine-research-compiled.md §3, live on 2026-12-18
 * (to confirm with the client). Citrine Capital has no address yet: set NEXT_PUBLIC_CITRINE_CAPITAL_URL on Vercel.
 * PLACEHOLDER(capital-url): until it is set the footer leaves Capital out and the buy/sell section's button writes to us.
 */
export const citrineCapitalUrl = process.env.NEXT_PUBLIC_CITRINE_CAPITAL_URL?.trim() || "";
export const groupSites = [
  { label: "Global Travel Market (GTM)", href: "https://gtmt.in" },
  { label: "Citrine Capital", href: citrineCapitalUrl },
].filter((s) => s.href);
