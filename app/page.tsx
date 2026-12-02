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
import { featuredOffer } from "@/data/offers";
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
  const featured = featuredOffer();
  const featuredPlace = featured?.property ? findProperty(featured.property) : undefined;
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
      {featured && <FeaturedOffer offer={featured} place={featuredPlace && `${featuredPlace.name}, ${featuredPlace.area}`} />}
      <JsonLd data={graph(organization, website, faqPage(faqs))} />
    </>
  );
}
