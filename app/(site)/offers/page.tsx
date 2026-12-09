import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "@/components/Img";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { OfferCard } from "@/components/offers/OfferCard";
import { OfferPrice } from "@/components/offers/OfferPrice";
import { OffersBrowser } from "@/components/offers/OffersBrowser";
import { JsonLd } from "@/components/JsonLd";
import { CheckIcon } from "@/components/icons";
import { featuredOffer, offersPage as page, themes, visibleOffers } from "@/data/offers";
import { getSite } from "@/lib/cms";
import { shareImage, siteUrl } from "@/config/site";
import { faqPage, graph, organization } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: "/offers" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title: page.title, description: page.description, url: "/offers", images: [shareImage] },
};

const groups = [
  { kind: "offer", heading: "Offers", lede: "For a while only: ways to get more from a stay at our places." },
  { kind: "package", heading: "Packages", lede: "Set stays with more included, from a weekend to a full Ayurveda programme." },
] as const;

const word = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * Offers and packages from data/offers.ts: a photo hero, the featured package in the spotlight, then every other one
 * behind the kind and interest filters, how it works, a "not sure" card and questions. Counts come from the data.
 * With nothing to show (only drafts, drafts off) there is no page.
 */
export default async function Offers() {
  const { offers, findProperty, pageExists } = await getSite();
  const shown = visibleOffers(offers);
  if (!shown.length) notFound();
  const star = featuredOffer(shown);
  const rest = shown.filter((o) => o !== star);
  const hero = star?.featured?.featureImage ?? star?.image ?? shown.find((o) => o.image)?.image;
  // the hero takes the wide feature photo, the spotlight the package's own, so the two never repeat
  const spot = star && (star.image && star.image.src !== hero?.src ? star.image : star.featured?.featureImage ?? star.image);
  const places = new Set(shown.map((o) => o.property).filter(Boolean)).size;
  const starPlace = star?.property ? findProperty(star.property) : undefined;
  const enquireHref = (slug?: string) => (slug && pageExists(`/stays/${slug}`) ? `/stays/${slug}#plan-your-stay` : "/#plan-your-stay");

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="offers-hero info-hero" aria-labelledby="offers-title">
          {hero && <Image src={hero.src} alt="" aria-hidden fill quality={85} sizes="100vw" className="hero-backdrop" />}
          {hero && <Image src={hero.src} alt="" fill priority quality={85} sizes="100vw" className="hero-fg object-cover" style={{ objectPosition: hero.position }} />}
          <div className="wrap offers-hero-text">
            <div className="hero-plate">
              <p className="eyebrow">{word(shown.length, "offer or package", "offers and packages")}{places > 0 && ` · ${word(places, "place", "places")}`}</p>
              <h1 id="offers-title" className="info-title">{page.h1}</h1>
              <p className="max-w-narrow text-body-lg">{page.intro}</p>
            </div>
          </div>
        </section>

        {star && (
          <section className="section" aria-labelledby="spotlight-title">
            <div className="wrap offer-spotlight">
              <div className="offer-spotlight-media">
                {spot && <Image src={spot.src} alt={spot.alt} fill quality={85} sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" style={{ objectPosition: spot.position }} />}
              </div>
              <div className="grid content-center gap-6">
                <p className="eyebrow text-fg-muted">{star.featured?.badge}</p>
                <div className="grid gap-3">
                  <h2 id="spotlight-title" className="balance font-display text-h2 text-fg-primary">{star.title}</h2>
                  {starPlace && <p className="font-ui text-label text-fg-secondary">{starPlace.name}, {starPlace.place}</p>}
                </div>
                <OfferPrice price={star.price} />
                <p className="text-body-lg text-fg-secondary">{star.summary}</p>
                {star.includes.length > 0 && (
                  <ul className="offer-includes offer-includes-lg" aria-label={`Included in ${star.title}`}>
                    {star.includes.map((x) => (
                      <li key={x}>
                        <CheckIcon className="size-4 flex-none" aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                )}
                {star.terms && <p className="text-body-sm text-fg-muted">{star.terms}</p>}
                <EnquireLink property={star.property ?? ""} href={enquireHref(star.property)} note={`${star.kind === "offer" ? "Offer" : "Package"}: ${star.title}`} className="btn btn-primary justify-self-start">
                  Enquire about this {star.kind}
                </EnquireLink>
              </div>
            </div>
          </section>
        )}

        {/* offers, then packages, each its own section (user, 2026-12-04: "keep offers and packages separate") */}
        {groups.map((g) => {
          const list = rest.filter((o) => o.kind === g.kind);
          if (!list.length) return null;
          const used = themes.filter((t) => list.some((o) => o.themes?.includes(t)));
          return (
            <section key={g.kind} className="section border-t border-line-subtle" aria-labelledby={`${g.kind}-group-title`}>
              <div className="wrap grid gap-8 lg:gap-10">
                <div className="grid max-w-narrow gap-3">
                  <h2 id={`${g.kind}-group-title`} className="font-heading text-h2 text-fg-primary">{g.heading}</h2>
                  <p className="text-body-lg text-fg-secondary">{g.lede}</p>
                </div>
                <OffersBrowser label={g.heading.toLowerCase()} facets={list.map((o) => ({ id: o.id, themes: o.themes ?? [] }))} themes={used}>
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
            <h2 id="steps-title" className="font-heading text-h2 text-fg-primary">{page.steps.heading}</h2>
            <ol className="steps steps-3">
              {page.steps.items.map((s) => (
                <li key={s.title} className="grid content-start gap-2">
                  <h3 className="font-heading text-h4 text-fg-primary">{s.title}</h3>
                  <p className="text-body text-fg-secondary">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="ask-card">
              <div className="grid gap-2">
                <p className="font-heading text-h3">{page.ask.heading}</p>
                <p className="text-body text-white/75">{page.ask.text}</p>
              </div>
              <EnquireLink property="" href="/#plan-your-stay" className="btn btn-secondary">
                {page.ask.cta}
              </EnquireLink>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-title">
          <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-8">
            <h2 id="faq-title" className="font-heading text-h2 text-fg-primary lg:col-span-4">Questions</h2>
            <div className="divide-y divide-line-subtle border-y border-line-subtle lg:col-span-7 lg:col-start-6">
              {page.faqs.map((f) => (
                <details key={f.q} className="faq group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-heading text-h5 text-fg-primary">
                    {f.q}
                    <span aria-hidden="true" className="transition-transform duration-(--duration-fast) group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-narrow pb-6 text-body text-fg-secondary">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <EnquirySheet />
      <JsonLd
        data={graph(
          organization,
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
              { "@type": "ListItem", position: 2, name: page.h1, item: `${siteUrl}/offers` },
            ],
          },
          faqPage(page.faqs),
        )}
      />
    </>
  );
}
