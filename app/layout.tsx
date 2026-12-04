import type { Metadata, Viewport } from "next";
import { Newsreader, Outfit, Source_Serif_4 } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { siteUrl } from "@/config/site";
import { Glass } from "@/components/Glass";
import { ScrollMotion } from "@/components/ScrollMotion";
import { ReviewMode } from "@/components/ReviewMode";
import { WhatsAppChat } from "@/components/WhatsAppChat";
import { ConsentBanner } from "@/components/ConsentBanner";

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
  // Search Console and Bing Webmaster Tools: their verification codes from Vercel's environment; no tag until set.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  // Icons: app/icon.svg and app/apple-icon.png, the butterfly from the client's vector logo (design-system/logo/butterfly.svg).
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

/* Runs before first paint: marks that JS runs (transparent nav) and, unless reduced motion is set, that entrances may hide content. */
const motionScript = `document.documentElement.setAttribute("data-js","");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-motion","")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${newsreader.variable} ${outfit.variable} ${sourceSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="bg-surface-page font-body text-body text-fg-primary">
        {children}
        <SmoothScroll />
        <ScrollMotion />
        <ReviewMode />
        <WhatsAppChat />
        <ConsentBanner />
        <Glass />
      </body>
    </html>
  );
}
