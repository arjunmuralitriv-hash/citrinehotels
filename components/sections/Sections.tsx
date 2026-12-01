/** Homepage sections after the hero (research/homepage-flow.md), copy from copy/pages/home.md. Server components unless noted. */
import Image from "next/image";
import { vAttr } from "@/data/verify";
import { pagePath, properties, type SiteImage } from "@/data/properties";
import { bentoStyles } from "@/lib/bento";
import { faqs, feature, intro, journal, places, plan, proof, waysToStay } from "@/data/home";
import { contact, mailHref, telHref, whatsappHref } from "@/config/contact";
import { Reveal } from "../Reveal";
import { EnquireLink } from "../enquiry/EnquireLink";
import { EnquiryForm } from "../enquiry/EnquiryForm";
import { ChatIcon, MailIcon, PhoneIcon } from "../icons";
import { PlacesFilter } from "./PlacesFilter";
import { PageLink } from "@/components/PageLink";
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

/* 5. One place, up close (one photograph only, so no motion) */
export function Feature() {
  const p = properties.find((x) => x.slug === feature.slug)!;
  return (
    <section aria-labelledby="feature-title" className="section">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Photo image={feature.image} sizes="(min-width: 1280px) 740px, (min-width: 1024px) 58vw, 100vw" className="aspect-3/2 rounded-md" />
        </div>
        <Reveal className="grid gap-6 lg:col-span-5">
          <h2 data-reveal id="feature-title" className="eyebrow text-fg-muted">
            {feature.heading}
          </h2>
          <h3 data-reveal className="balance font-heading text-h2 text-fg-primary">
            {feature.title}
          </h3>
          <div data-reveal className="grid gap-4 text-body text-fg-secondary">
            {feature.paragraphs.map((t, i) => (
              <p key={t} {...vAttr(i === 1 ? "home:feature:activities" : i === 2 ? "home:feature:award" : "")}>
                {t}
              </p>
            ))}
          </div>
          <div data-reveal className="grid gap-3">
            <h4 className="font-ui text-label text-fg-primary">Things to do</h4>
            <ul className="flex flex-wrap gap-2" {...vAttr("home:feature:activities")}>
              {feature.thingsToDo.map((x) => (
                <li key={x} className="rounded-full border border-line-subtle px-3 py-1 font-ui text-label text-fg-primary">
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="flex flex-wrap items-center gap-4">
            <EnquireLink property={p.slug} className="btn btn-primary">
              {feature.cta}
            </EnquireLink>
            {pagePath(p) && (
              <a className="text-link" href={pagePath(p)}>
                Explore {p.name} <Arrow />
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* 6. Why guests come back (no motion; no counters) */
export function Proof() {
  return (
    <section aria-labelledby="proof-title" className="section bg-surface-subtle">
      <div className="wrap">
        <Reveal>
          <Heading id="proof-title" title={proof.heading} />
        </Reveal>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="grid content-start gap-4 lg:col-span-5">
            <h3 className="eyebrow text-fg-muted">{proof.award.title}</h3>
            <p className="balance font-heading text-h4 text-fg-primary" {...vAttr("home:award")}>
              {proof.award.text}
            </p>
          </div>
          <div className="grid content-start gap-6 lg:col-span-6 lg:col-start-7">
            <h3 className="eyebrow text-fg-muted">{proof.quotesTitle}</h3>
            <ul className="grid gap-8 sm:grid-cols-2" {...vAttr("home:quotes")}>
              {proof.quotes.map((q) => (
                <li key={q.name}>
                  <figure className="grid gap-4 border-t-2 border-line-subtle pt-6">
                    <blockquote className="text-body text-fg-secondary">&ldquo;{q.text}&rdquo;</blockquote>
                    <figcaption className="font-ui text-label text-fg-primary">
                      {q.name}
                      <span className="block font-body text-caption font-normal text-fg-muted">{q.property}</span>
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
                <ChatIcon className="size-5 flex-none" /> WhatsApp us: {contact.whatsapp.label}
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
