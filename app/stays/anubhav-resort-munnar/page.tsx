import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/stay/ComingSoonPage";
import { findComingSoon } from "@/data/coming-soon";
import { findProperty } from "@/data/properties";

// Anubhav Resort is coming soon (user, 2026-12-02): this static route wins over /stays/[slug], which has no page for it.
const page = findComingSoon("anubhav-resort-munnar")!;
const image = findProperty(page.slug)!.image!;

export const metadata: Metadata = {
  title: { absolute: page.seo.title },
  description: page.seo.description,
  alternates: { canonical: `/stays/${page.slug}` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Citrine Hotels and Resorts",
    title: page.seo.title,
    description: page.seo.description,
    url: `/stays/${page.slug}`,
    images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
  },
};

export default function AnubhavComingSoon() {
  return <ComingSoonPage page={page} />;
}
