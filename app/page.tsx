import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/hero/Hero";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquiryDock } from "@/components/enquiry/EnquiryDock";
import { Feature, Intro, Journal, Offers, Places, PlanYourStay, Proof, Questions, WaysToStay } from "@/components/sections/Sections";
import { JsonLd } from "@/components/JsonLd";
import { Reviews } from "@/components/reviews/Reviews";
import { FeaturedOffer } from "@/components/offers/FeaturedOffer";
import { featuredOffers } from "@/data/offers";
import { findProperty } from "@/data/properties";
import { properties } from "@/data/properties";
import { faqs, seo } from "@/data/home";
import { faqPage, graph, organization, website } from "@/lib/schema";

// Title and description from copy/pages/home.md.
const { title, description } = seo;
const og = properties.find((p) => p.image)!.image!;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Citrine Hotels and Resorts",
    title,
    description,
    url: "/",
    images: [{ url: og.src, width: og.width, height: og.height, alt: og.alt }],
  },
};

export default function Home() {
  const featured = featuredOffers().map((offer) => {
    const p = offer.property ? findProperty(offer.property) : undefined;
    return { offer, place: p && `${p.name}, ${p.area}` };
  });
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <EnquiryDock />
        <Intro />
        <Places />
        <WaysToStay />
        <Offers />
        <Feature />
        <Proof />
        <Reviews slugs={properties.map((p) => p.slug)} heading="Films and reviews" />
        <PlanYourStay />
        <Questions />
        <Journal />
      </main>
      <SiteFooter />
      <EnquirySheet />
      {featured.length > 0 && <FeaturedOffer items={featured} />}
      <JsonLd data={graph(organization, website, faqPage(faqs))} />
    </>
  );
}
