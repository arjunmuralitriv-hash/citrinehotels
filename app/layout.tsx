import type { Metadata, Viewport } from "next";
import { Newsreader, Outfit, Source_Serif_4, Tinos } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { siteUrl } from "@/config/site";
import { Glass } from "@/components/Glass";
import { ScrollMotion } from "@/components/ScrollMotion";
import { ReviewMode } from "@/components/ReviewMode";
import { WhatsAppChat } from "@/components/WhatsAppChat";

// Self-hosted at build time (reference-direction.md §3.2): Newsreader for display and headings, Source Serif 4 for
// reading, Outfit for UI. The hashed families plug into --font-display, --font-body and --font-ui (app/globals.css).
// Newsreader without its optical-size axis and Source Serif without italic (the pages use neither): five preloaded font
// files were 560 KB on a throttled phone, ahead of the hero photo.
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap", style: ["normal", "italic"] });
// The logo tagline as live text (components/Logo.tsx).
const tinos = Tinos({ subsets: ["latin"], weight: "400", variable: "--font-tinos", display: "swap" });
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
  // No icons: none can be made from the raster logo (DESIGN.md §2), so the site ships without a favicon.
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

/* Runs before first paint: marks that JS runs (transparent nav) and, unless reduced motion is set, that entrances may hide content. */
const motionScript = `document.documentElement.setAttribute("data-js","");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-motion","")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${newsreader.variable} ${outfit.variable} ${sourceSerif.variable} ${tinos.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {/* Declares "no icon" so browsers don't request a /favicon.ico that doesn't exist (DESIGN.md §2: no favicon can be made). */}
        <link rel="icon" href="data:," />
      </head>
      <body className="bg-surface-page font-body text-body text-fg-primary">
        {children}
        <SmoothScroll />
        <ScrollMotion />
        <ReviewMode />
        <WhatsAppChat />
        <Glass />
      </body>
    </html>
  );
}
