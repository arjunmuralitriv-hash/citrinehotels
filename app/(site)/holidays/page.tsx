import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "@/components/Img";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { OfferCard } from "@/components/offers/OfferCard";
import { OffersBrowser } from "@/components/offers/OffersBrowser";
import { JsonLd } from "@/components/JsonLd";
import { holidayPackages, holidaysPage as page, offersPage, themes } from "@/data/offers";
import { getSite } from "@/lib/cms";
import { shareImage, siteUrl } from "@/config/site";
import { graph, organization } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: "/holidays" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title: page.title, description: page.description, url: "/holidays", images: [shareImage] },
};

const ANYWHERE = "Across our places";

/**
 * Holidays (review meeting, 2026-12-18): the holiday packages (data/offers.ts `holiday`), destination by destination
 * ("destination-wise holiday packages", Rajeev VR), each still on /offers too. Destinations are the places' countries, from
 * the data; a package for any of our places sits last. With none live there is no page and no header link.
 */
export default async function Holidays() {
  const { offers, findProperty } = await getSite();
  const shown = holidayPackages(offers);
  if (!shown.length) notFound();
  const where = (slug?: string) => (slug && findProperty(slug)?.country) || ANYWHERE;
  const destinations = [...new Set(shown.map((o) => where(o.property)))].sort((a, b) => Number(a === ANYWHERE) - Number(b === ANYWHERE));
  const hero = shown.find((o) => o.image)?.image;

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="offers-hero info-hero" aria-labelledby="holidays-title">
          {hero && <Image src={hero.src} alt="" aria-hidden fill quality={85} sizes="100vw" className="hero-backdrop" />}
          {hero && <Image src={hero.src} alt="" fill priority quality={85} sizes="100vw" className="hero-fg object-cover" style={{ objectPosition: hero.position }} />}
          <div className="wrap offers-hero-text">
            <div className="hero-plate">
              <h1 id="holidays-title" className="info-title">{page.h1}</h1>
              <p className="max-w-narrow text-body-lg">{page.intro}</p>
            </div>
          </div>
        </section>

        {destinations.map((d, i) => {
          const list = shown.filter((o) => where(o.property) === d);
          const used = themes.filter((t) => list.some((o) => o.themes?.includes(t)));
          const id = `holidays-${i}-title`;
          return (
            <section key={d} className={`section${i ? " border-t border-line-subtle" : ""}`} aria-labelledby={id}>
              <div className="wrap grid gap-8 lg:gap-10">
                <h2 id={id} className="font-heading text-h2 text-fg-primary">{d}</h2>
                <OffersBrowser label={`holiday packages in ${d}`} facets={list.map((o) => ({ id: o.id, themes: o.themes ?? [] }))} themes={used}>
                  {list.map((o) => (
                    <OfferCard key={o.id} offer={o} />
                  ))}
                </OffersBrowser>
              </div>
            </section>
          );
        })}

        <section className="section bg-surface-subtle" aria-labelledby="steps-title">
          <div className="wrap grid gap-10">
            <h2 id="steps-title" className="font-heading text-h2 text-fg-primary">{offersPage.steps.heading}</h2>
            <ol className="steps steps-3">
              {offersPage.steps.items.map((s) => (
                <li key={s.title} className="grid content-start gap-2">
                  <h3 className="font-heading text-h4 text-fg-primary">{s.title}</h3>
                  <p className="text-body text-fg-secondary">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="ask-card">
              <div className="grid gap-2">
                <p className="font-heading text-h3">{offersPage.ask.heading}</p>
                <p className="text-body text-white/75">{offersPage.ask.text}</p>
              </div>
              <EnquireLink property="" href="/#plan-your-stay" className="btn btn-secondary">
                {offersPage.ask.cta}
              </EnquireLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <EnquirySheet />
      <JsonLd
        data={graph(organization, {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: page.h1, item: `${siteUrl}/holidays` },
          ],
        })}
      />
    </>
  );
}
