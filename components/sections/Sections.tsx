/** Homepage sections after the hero (research/homepage-flow.md), copy from copy/pages/home.md. Server components unless noted. */
import Image from "@/components/Img";
import { vAttr } from "@/data/verify";
import type { SiteImage } from "@/data/properties";
import { getSite } from "@/lib/cms";
import { bentoStyles } from "@/lib/bento";
import { homeFaqs, journal as plannedGuides, proof as captured } from "@/data/home";
import { contact, mailHref, telHref, whatsappHref } from "@/config/contact";
import { Reveal } from "../Reveal";
import { EnquireLink } from "../enquiry/EnquireLink";
import { EnquiryForm } from "../enquiry/EnquiryForm";
import { WhatsAppIcon, MailIcon, PhoneIcon } from "../icons";
import { PlacesFilter } from "./PlacesFilter";
import { FeatureCarousel } from "./FeatureCarousel";
import { PageLink } from "@/components/PageLink";
import { OfferCard } from "@/components/offers/OfferCard";
import { visibleOffers } from "@/data/offers";

/**
 * A section heading. Where the copy gives a section H2 and a headline H3, the H2 is set small (the eyebrow role)
 * and the H3 large; where it gives only an H2, the H2 is the large heading.
 */
function Heading({ id, label, title, lede }: { id: string; label?: string; title: string; lede?: string }) {
  const big = "balance font-heading text-h2 text-fg-primary";
  return (
    <div className="mb-12 grid max-w-narrow gap-4 lg:mb-16">
      {label ? (
        <>
          <h2 data-reveal id={id} className="eyebrow text-fg-muted">
            {label}
          </h2>
          <h3 data-reveal className={big}>
            {title}
          </h3>
        </>
      ) : (
        <h2 data-reveal id={id} className={big}>
          {title}
        </h2>
      )}
      {lede && (
        <p data-reveal className="text-body-lg text-fg-secondary">
          {lede}
        </p>
      )}
    </div>
  );
}

function Photo({ image, sizes, className = "" }: { image: SiteImage; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: image.position }} />
    </div>
  );
}

const Arrow = () => <span aria-hidden="true">→</span>;

/* 1. About: centred, as in the prototype */
export async function Intro() {
  const { intro } = (await getSite()).home;
  return (
    <section aria-labelledby="intro-title" className="section">
      <Reveal className="wrap grid max-w-[760px] justify-items-center gap-6 text-center">
        <h2 data-reveal id="intro-title" className="max-w-[16em] font-heading text-h2 text-fg-primary">
          {intro.heading}
        </h2>
        {/* the paragraphs read as one block, 16 px apart; the heading and the link keep the 24 px gap */}
        <div className="grid gap-4">
          {intro.paragraphs.map((text) => (
            <p key={text} data-reveal className="text-body-lg text-fg-secondary">
              {text}
            </p>
          ))}
        </div>
        <PageLink data-reveal className="text-link" href={intro.link.href}>
          {intro.link.label} <Arrow />
        </PageLink>
      </Reveal>
    </section>
  );
}

/* 2. Choose your landscape: the bento. Tile shapes follow each photo's own ratio, so every photo shows whole (lib/bento.ts);
   the closing "Not sure yet?" tile ends the last row. No entrance animation: the tiles are content. */

export async function Places() {
  const { properties, pagePath, home } = await getSite();
  const places = home.places;
  const tileItems = properties.map((p) => ({ ar: p.image ? p.image.width / p.image.height : 1.5, w: p.image?.width }));
  const layout = bentoStyles(tileItems, 1280);
  return (
    <section id="stays" aria-labelledby="places-title" className="section pt-6 lg:pt-6">
      <div className="wrap">
        <PlacesFilter
          heading={
            <h2 id="places-title" className="max-w-[14em] font-heading text-h2 text-fg-primary">
              {places.heading}
            </h2>
          }
        >
          {properties.map((p, i) => {
            const t = layout.tiles[i];
            return (
              <li
                key={p.slug}
                data-slug={p.slug}
                {...vAttr(`property:${p.slug}`)}
                data-ar={tileItems[i].ar.toFixed(4)}
                data-w={p.image?.width}
                className={`tile${t.wide ? " tile-wide" : ""}${t.short ? " tile-short" : ""}${p.image ? "" : " tile-noimg"}`}
                style={{ flex: t.flex, aspectRatio: t.ar.toFixed(4), "--ar": t.ar.toFixed(4) } as React.CSSProperties}
              >
                {p.image && (
                  <figure className="tile-media">
                    <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes={`(min-width: 1101px) ${t.px ?? 840}px, (min-width: 1024px) 840px, 100vw`} style={{ filter: p.image.grade }} />
                  </figure>
                )}
                <div className="tile-body">
                  <p className="eyebrow">
                    {p.placeLine} · {p.group}
                  </p>
                  {/* the whole tile links to the property's page once it has one; until then the tile offers Enquire only */}
                  <h3 className="tile-name">
                    {pagePath(p) ? (
                      <a className="tile-link" href={pagePath(p)}>
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                  </h3>
                  <p className="tile-line">{p.fact}</p>
                  <div className="tile-actions">
                    {pagePath(p) && (
                      <span className="explore" aria-hidden="true">
                        {places.explore}
                      </span>
                    )}
                    <EnquireLink property={p.slug} className="enquire">
                      {places.enquire}<span className="sr-only"> about {p.name}</span>
                    </EnquireLink>
                  </div>
                </div>
              </li>
            );
          })}
          <li data-ask className="tile tile-ask" style={{ flex: layout.ask.flex }}>
            <h3 className="tile-name">{places.ask.title}</h3>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {/* not "Plan your stay": the docked bar's button says that, and only one may show at a time (client) */}
              <EnquireLink property="" className="btn btn-secondary">
                {places.ask.cta}
              </EnquireLink>
            </div>
          </li>
        </PlacesFilter>
      </div>
    </section>
  );
}

/* 4. Ways to stay (no motion: these are navigation) */
export async function WaysToStay() {
  const { ways } = (await getSite()).home;
  return (
    <section aria-labelledby="ways-title" className="section bg-surface-subtle">
      <div className="wrap">
        <Reveal>
          <Heading id="ways-title" title={ways.heading} />
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ways.items.map((w) => (
            <li key={w.title} className="card" {...vAttr(`home:ways:${w.title}`)}>
              <Photo image={w.image} sizes="(min-width: 1024px) 330px, (min-width: 480px) 50vw, 100vw" className="card-media aspect-4/3" />
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-heading text-h5 text-fg-primary">{w.title}</h3>
                <p className="text-body-sm text-fg-muted">{w.text}</p>
                <PageLink className="card-link text-link mt-auto pt-2" href={w.href}>
                  {w.cta} <Arrow />
                </PageLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 5. One place, up close: every property in turn (FeatureCarousel) */
/** Up to three offers or packages, then the page with all of them; absent while nothing is live (data/offers.ts). */
export async function Offers() {
  const { offers, home } = await getSite();
  const shown = visibleOffers(offers);
  if (!shown.length) return null;
  return (
    <section aria-labelledby="home-offers-title" className="section border-t border-line-subtle">
      <div className="wrap">
        <Heading id="home-offers-title" title={home.offers.heading} />
        <ul className="offer-grid" data-no-overlap>
          {shown.slice(0, 3).map((o) => (
            <OfferCard key={o.id} offer={o} />
          ))}
        </ul>
        <PageLink className="text-link mt-8 inline-flex" href="/offers">
          {home.offers.all} <Arrow />
        </PageLink>
      </div>
    </section>
  );
}

export async function Feature() {
  const { feature } = (await getSite()).home;
  return (
    <section aria-labelledby="feature-title" className="section">
      <h2 id="feature-title" className="sr-only">
        {feature.heading}
      </h2>
      <div className="wrap">
        <FeatureCarousel entries={feature.entries} />
      </div>
    </section>
  );
}

/* 6. Why guests come back (no motion; no counters) */
/** Five stars filled to a review's own rating, read as "Rated 4 out of 5". */
function Stars({ value }: { value: number }) {
  return (
    <p className="proof-stars" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" aria-hidden className={i <= Math.round(value) ? undefined : "off"}>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8Z" />
        </svg>
      ))}
    </p>
  );
}

/**
 * "Why guests come back": three guests, three places, side by side on a graphite band (user, 2026-12-03: no awards,
 * "3 reviews of different properties"). Each is a pull quote with its guest and place; a review that carries a rating
 * shows it as stars. The words stay exactly as captured: reviews are never edited (docs/site-rules.md "Reviews").
 */
export async function Proof() {
  const { proof } = (await getSite()).home;
  return (
    <section aria-labelledby="proof-title" className="section proof-band">
      <div className="wrap">
        <Reveal>
          <Heading id="proof-title" title={proof.heading} />
        </Reveal>
        <ul className="proof-quotes" data-no-overlap {...vAttr("home:quotes")}>
          {captured.quotes.map((q) => (
            <li key={q.name}>
              <figure>
                {q.rating !== undefined && <Stars value={q.rating} />}
                <blockquote>
                  <p>{q.text}</p>
                </blockquote>
                <figcaption>
                  <span className="proof-quote-name">{q.name}</span>
                  <span className="proof-quote-place">{q.property}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 7. Plan your stay: the full enquiry */
export async function PlanYourStay() {
  const { plan } = (await getSite()).home;
  const row = "-my-3 flex items-center gap-3 py-3 text-fg-primary underline-offset-4 hover:underline"; // 44 px tall rows (Fitts's law)
  return (
    <section id="plan-your-stay" aria-labelledby="plan-title" className="section bg-surface-subtle">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Reveal>
            <Heading id="plan-title" label={plan.heading} title={plan.title} lede={plan.text} />
          </Reveal>
          <ul className="grid gap-6 font-ui text-ui">
            <li>
              <a className={row} href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5 flex-none" /> WhatsApp us: {contact.whatsapp.label}
              </a>
            </li>
            <li>
              <a className={row} href={telHref(contact.tollFree)}>
                <PhoneIcon className="size-5 flex-none" /> Call toll free, {contact.tollFreeHours.label}: {contact.tollFree.label}
              </a>
            </li>
            <li>
              <a className={row} href={mailHref}>
                <MailIcon className="size-5 flex-none" /> Email: {contact.email}
              </a>
            </li>
          </ul>
        </div>
        <div className="rounded-2xl bg-surface-raised p-6 md:p-8 lg:col-span-7 lg:col-start-6">
          <EnquiryForm layout="inline" />
        </div>
      </div>
    </section>
  );
}

/* FAQ: native disclosures, so it works without JavaScript and keeps the screen short */
export async function Questions() {
  const site = await getSite();
  const faqs = homeFaqs(site.properties, site.faqs, site.comingSoon.map((c) => c.slug));
  return (
    <section aria-labelledby="faq-title" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Heading id="faq-title" title={site.home.questions.heading} />
        </div>
        <div className="divide-y divide-line-subtle border-y border-line-subtle lg:col-span-7 lg:col-start-6">
          {faqs.map((f) => (
            <details key={f.q} className="faq group" {...vAttr(`home:faq:${f.q}`)}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-heading text-h5 text-fg-primary">
                {f.q}
                <span aria-hidden="true" className="text-fg-brand transition-transform duration-(--duration-fast) ease-standard group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-narrow pb-6 text-body text-fg-secondary">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 8. From the journal (no motion; the guides are later routes) */
export async function Journal() {
  const { articles, pageExists, home } = await getSite();
  // the newest articles from the CMS, then the copy's planned guides once their pages exist; hidden while there are none
  const links = [...articles.map((a) => ({ title: a.title, href: `/journal/${a.slug}` })), ...plannedGuides.links.filter((j) => pageExists(j.href))]
    .filter((j, i, all) => all.findIndex((x) => x.href === j.href) === i)
    .slice(0, 3);
  if (!links.length) return null;
  return (
    <section aria-labelledby="journal-title" className="section border-t border-line-subtle">
      <div className="wrap">
        <Heading id="journal-title" title={home.journal.heading} />
        <ul className="grid border-t border-line-subtle md:grid-cols-3 md:border-t-0 md:gap-8">
          {links.map((j) => (
            <li key={j.href} className="border-b border-line-subtle md:border-t md:border-b-0">
              <a className="flex min-h-14 items-start justify-between gap-4 py-5 font-heading text-h5 text-fg-primary no-underline hover:text-fg-brand" href={j.href}>
                {j.title} <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
