import type { Metadata, Viewport } from "next";
import { Newsreader, Outfit, Source_Serif_4 } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { siteUrl } from "@/config/site";

// Self-hosted at build time (reference-direction.md §3.2): Newsreader for display and headings, Source Serif 4 for
// reading, Outfit for UI. The hashed families plug into --font-display, --font-body and --font-ui (app/globals.css).
// Newsreader without its optical-size axis and Source Serif without italic (the pages use neither): five preloaded font
// files were 560 KB on a throttled phone, ahead of the hero photo.
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", style: ["normal", "italic"] });
// The logo tagline as live text (components/Logo.tsx).
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  axes: ["opsz"],
});


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Citrine Hotels and Resorts", template: "%s · Citrine Hotels and Resorts" },
  applicationName: "Citrine Hotels and Resorts",
  // the share card for pages without their own (a page's openGraph replaces this whole)
  openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", images: [{ url: "/logo.png", width: 1121, height: 451, alt: "Citrine Hotels and Resorts" }] },
  twitter: { card: "summary_large_image" },
  // a Vercel preview deployment stays out of search (app/robots.ts closes it too)
  ...(process.env.VERCEL_ENV === "preview" && { robots: { index: false, follow: false } }),
  // Search Console and Bing Webmaster Tools: their verification codes from Vercel's environment; no tag until set.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  // Icons: app/icon.svg and app/apple-icon.png, the butterfly from the client's vector logo (design-system/logo/butterfly.svg).
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

/* Runs before first paint: marks that JS runs (transparent nav) and, unless reduced motion is set, that entrances may hide
   content and, on the first homepage load of a visit, that the logo opener shows (components/hero/LogoOpener.tsx; it clears
   the mark itself, and the 5 s timer does if its script never runs). */
const motionScript = `(function(){var d=document.documentElement;d.setAttribute("data-js","");if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-motion","");try{if(location.pathname==="/"&&!sessionStorage.getItem("citrine-intro")){sessionStorage.setItem("citrine-intro","1");d.setAttribute("data-intro","");setTimeout(function(){d.removeAttribute("data-intro")},5000)}}catch(e){}}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${newsreader.variable} ${outfit.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="bg-surface-page font-body text-body text-fg-primary">
        {/* the site's chrome is app/(site)/layout.tsx; /studio (the CMS) has none */}
        {children}
      </body>
    </html>
  );
}
