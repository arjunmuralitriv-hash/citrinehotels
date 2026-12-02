/** Homepage sections after the hero (research/homepage-flow.md), copy from copy/pages/home.md. Server components unless noted. */
import Image from "@/components/Img";
import { vAttr } from "@/data/verify";
import { pagePath, properties, type SiteImage } from "@/data/properties";
import { bentoStyles } from "@/lib/bento";
import { faqs, features, intro, journal, places, plan, proof, waysToStay } from "@/data/home";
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
import { pageExists } from "@/data/pages";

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
export function Intro() {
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
const tileItems = properties.map((p) => ({ ar: p.image ? p.image.width / p.image.height : 1.5, w: p.image?.width }));
const layout = bentoStyles(tileItems, 1280);

export function Places() {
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
                    <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(min-width: 1024px) 640px, 100vw" style={{ filter: p.image.grade }} />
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
                        Explore
                      </span>
                    )}
                    <EnquireLink property={p.slug} className="enquire">
                      Enquire<span className="sr-only"> about {p.name}</span>
                    </EnquireLink>
                  </div>
                </div>
              </li>
            );
          })}
          <li data-ask className="tile tile-ask" style={{ flex: layout.ask.flex }}>
            <h3 className="tile-name">Not sure yet? Tell us where and when. We&rsquo;ll do the rest.</h3>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {/* not "Plan your stay": the docked bar's button says that, and only one may show at a time (client) */}
              <EnquireLink property="" className="btn btn-secondary">
                Tell us your plans
              </EnquireLink>
            </div>
          </li>
        </PlacesFilter>
      </div>
    </section>
  );
}

/* 4. Ways to stay (no motion: these are navigation) */
export function WaysToStay() {
  return (
    <section aria-labelledby="ways-title" className="section bg-surface-subtle">
      <div className="wrap">
        <Reveal>
          <Heading id="ways-title" title="Ways to stay" />
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {waysToStay.map((w) => (
            <li key={w.title} className="card" {...vAttr(`home:ways:${w.title}`)}>
              <Photo image={w.image} sizes="(min-width: 1024px) 300px, (min-width: 480px) 50vw, 100vw" className="card-media aspect-4/3" />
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
export function Offers() {
  const shown = visibleOffers();
  if (!shown.length) return null;
  return (
    <section aria-labelledby="offers-title" className="section border-t border-line-subtle">
      <div className="wrap">
        <Heading id="offers-title" title="Offers and packages" />
        <ul className="offer-grid" data-no-overlap>
          {shown.slice(0, 3).map((o) => (
            <OfferCard key={o.id} offer={o} />
          ))}
        </ul>
        <PageLink className="text-link mt-8 inline-flex" href="/offers">
          See all offers and packages <Arrow />
        </PageLink>
      </div>
    </section>
  );
}

export function Feature() {
  return (
    <section aria-labelledby="feature-title" className="section">
      <h2 id="feature-title" className="sr-only">
        One place, up close
      </h2>
      <div className="wrap">
        <FeatureCarousel entries={features} />
      </div>
    </section>
  );
}

/* 6. Why guests come back (no motion; no counters) */
/**
 * "Why guests come back", as an editorial graphite band (user, 2026-12-03: "more premium"): the award as a plaque (its
 * category large, each award and its years on a hairline row, then the place), and the guests' words as pull quotes.
 * The quotes stay exactly as captured: reviews are never edited (CLAUDE.md "Reviews").
 */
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

export function Proof() {
  const { award } = proof;
  return (
    <section aria-labelledby="proof-title" className="section proof-band">
      <div className="wrap">
        <Reveal>
          <Heading id="proof-title" title={proof.heading} />
        </Reveal>
        <div className="proof-grid">
          <div className="proof-award" {...vAttr("home:award")}>
            <h3 className="eyebrow">{award.title}</h3>
            <p className="proof-award-category">{award.category}</p>
            <p className="sr-only">{award.text}</p>
            <dl className="proof-award-list" aria-hidden="true">
              {award.awards.map((x) => (
                <div key={x.name}>
                  <dt>{x.name}</dt>
                  <dd>{x.years}</dd>
                </div>
              ))}
            </dl>
            <PageLink className="proof-award-link text-link" href={award.property.href}>
              {award.property.label} <Arrow />
            </PageLink>
          </div>
          <div className="proof-quotes">
            <h3 className="eyebrow">{proof.quotesTitle}</h3>
            <ul data-no-overlap {...vAttr("home:quotes")}>
              {proof.quotes.map((q) => (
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
        </div>
      </div>
    </section>
  );
}

/* 7. Plan your stay: the full enquiry */
export function PlanYourStay() {
  const row = "flex items-center gap-3 text-fg-primary underline-offset-4 hover:underline";
  return (
    <section id="plan-your-stay" aria-labelledby="plan-title" className="section bg-surface-subtle">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Reveal>
            <Heading id="plan-title" label={plan.heading} title={plan.title} lede={plan.text} />
          </Reveal>
          <ul className="grid gap-4 font-ui text-ui">
            <li>
              <a className={row} href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5 flex-none" /> WhatsApp us: {contact.whatsapp.label}
              </a>
            </li>
            <li>
              <a className={row} href={telHref(contact.tollFree)}>
                <PhoneIcon className="size-5 flex-none" /> Call toll free: {contact.tollFree.label}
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
export function Questions() {
  return (
    <section aria-labelledby="faq-title" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Heading id="faq-title" title="Questions" />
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
export function Journal() {
  // hidden until a journal page exists: a list of guides that all 404 helps nobody
  const links = journal.links.filter((j) => pageExists(j.href));
  if (!links.length) return null;
  return (
    <section aria-labelledby="journal-title" className="section border-t border-line-subtle">
      <div className="wrap">
        <Heading id="journal-title" title={journal.heading} />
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
