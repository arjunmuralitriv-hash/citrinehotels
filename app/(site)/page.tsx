import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/hero/Hero";
import { LogoOpener } from "@/components/hero/LogoOpener";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquiryDock } from "@/components/enquiry/EnquiryDock";
import { Feature, Intro, Journal, Offers, Places, PlanYourStay, Proof, Questions, WaysToStay } from "@/components/sections/Sections";
import { JsonLd } from "@/components/JsonLd";
import { Reviews } from "@/components/reviews/Reviews";
import { FeaturedOffer } from "@/components/offers/FeaturedOffer";
import { featuredOffers } from "@/data/offers";
import { homeFaqs } from "@/data/home";
import { getSite } from "@/lib/cms";
import { faqPage, graph, organization, website } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const { properties, home } = await getSite();
  const { title, description } = home.seo;
  const og = properties.find((p) => p.image)?.image;
  return {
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
      ...(og && { images: [{ url: og.src, width: og.width, height: og.height, alt: og.alt }] }),
    },
  };
}

export default async function Home() {
  const { properties, findProperty, offers, faqs, comingSoon } = await getSite();
  const featured = featuredOffers(offers).map((offer) => {
    const p = offer.property ? findProperty(offer.property) : undefined;
    return { offer, place: p && `${p.name}, ${p.area}` };
  });
  return (
    <>
      <LogoOpener />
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
        <Reviews slugs={properties.map((p) => p.slug)} />
        <PlanYourStay />
        <Questions />
        <Journal />
      </main>
      <SiteFooter />
      <EnquirySheet />
      {featured.length > 0 && <FeaturedOffer items={featured} />}
      <JsonLd data={graph(organization, website, faqPage(homeFaqs(properties, faqs, comingSoon.map((c) => c.slug))))} />
    </>
  );
}
