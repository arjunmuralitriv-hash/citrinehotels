/** /weddings-and-events and its two paths (docs/site-rules.md "Weddings, Events and MICE"; copy reviewed 2026-12-01). Server component. */
import Image from "@/components/Img";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { capacityLine, finderVenues } from "@/data/events";
import { moreVenues, paths, type EventPage } from "@/data/event-pages";
import { getSite } from "@/lib/cms";
import { contact, mailHref, telHref } from "@/config/contact";
import { siteUrl } from "@/config/site";
import { faqPage, graph, orgId } from "@/lib/schema";
import { MailIcon, PhoneIcon } from "../icons";
import { VenueFinder } from "./VenueFinder";
import { EventEnquiryForm } from "./EventEnquiryForm";
import { BriefLink } from "./BriefLink";
import { vAttr } from "@/data/verify";
import { PageLink } from "@/components/PageLink";

/** Steps whose promise the client has not confirmed (copy/verify-register.md B-11, B-12). */
const stepKey = (title: string) => (/coordinator/i.test(title) ? "events:step:coordinator" : /^(See it first|See the venue|Visit)$/.test(title) ? "events:step:visit" : "");

const FORM = "#plan-your-event";
const Arrow = () => <span aria-hidden="true">→</span>;

/** "At a glance" (copy/pages/weddings-and-events.md): only confirmed facts; a blank is "Ask us", never a guess. */
async function Glance({ page }: { page: EventPage }) {
  const list = finderVenues(await getSite(), page.choices);
  const ask = (s?: string | number) => (s === undefined || s === "" ? <span className="text-fg-muted">Ask us</span> : s);
  return (
    <section className="section border-t border-line-subtle" aria-labelledby="glance-title">
      <div className="wrap grid gap-8">
        <h2 id="glance-title" className="font-heading text-h2 text-fg-primary">
          {page.glance!.heading}
        </h2>
        <div className="glance-scroll" tabIndex={0} role="region" aria-label="At a glance, table">
          <table className="glance">
            <thead>
              <tr>
                {["Venue", "Place", "Weddings", "Meetings", "Retreats and offsites", "Largest confirmed space", "Rooms on site"].map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map(({ venue: v, property: p }) => (
                <tr key={p.slug} {...vAttr(`venue:${p.slug}`)}>
                  <th scope="row">{p.name}</th>
                  <td>
                    {p.place}, {p.country}
                  </td>
                  <td>{ask(v.glance.weddings)}</td>
                  <td>{ask(v.glance.meetings)}</td>
                  <td>{ask(v.glance.retreats)}</td>
                  <td>{ask(v.largestConfirmed && capacityLine(v))}</td>
                  <td className="tabular-nums">{ask(v.roomsOnSite)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Steps({ page }: { page: EventPage }) {
  return (
    <section className="section border-t border-line-subtle" aria-labelledby="steps-title">
      <div className="wrap grid gap-10">
        <h2 id="steps-title" className="font-heading text-h2 text-fg-primary">
          {page.steps.heading}
        </h2>
        <ol className="steps">
          {page.steps.items.map((s) => (
            <li key={s.title} className="grid content-start gap-2" {...vAttr(stepKey(s.title))}>
              <h3 className="font-heading text-h4 text-fg-primary">{s.title}</h3>
              <p className="text-body text-fg-secondary">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Brief({ page }: { page: EventPage }) {
  return (
    <section className={`section${page.briefFirst ? "" : " pt-0 lg:pt-0"}`} aria-labelledby="brief-title">
      <div className="wrap">
        <div className="callout grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="brief-title" className="font-heading text-h2 lg:col-span-5">
            {page.brief.heading}
          </h2>
          <div className="grid content-start gap-5 lg:col-span-6 lg:col-start-7">
            <p className="text-body-lg text-white/85">{page.brief.text}</p>
            <BriefLink className="btn btn-secondary justify-self-start" href={FORM}>
              Send your brief
            </BriefLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export async function EventsPage({ page, hub = false }: { page: EventPage; hub?: boolean }) {
  const site = await getSite();
  const { countries, pagePath } = site;
  const url = `${siteUrl}${page.path}`;
  const crumbs: [string, string][] = hub ? [["Home", "/"]] : [["Home", "/"], ["Weddings & Events", "/weddings-and-events"]];
  const venues = finderVenues(site, page.choices);
  return (
    <>
      <SiteHeader plan={{ label: page.primary, href: FORM }} />
      <main id="main" tabIndex={-1}>
        <section id="hero" className="hero stay-hero on-photo" aria-labelledby="event-title">
          <Image src={page.hero.src} alt="" aria-hidden fill sizes="100vw" quality={85} className="hero-backdrop" />
          <div className="hero-media">
            <div className="hero-slide">
              <Image src={page.hero.src} alt={page.hero.alt} fill sizes="100vw" quality={85} preload fetchPriority="high" style={{ "--pos": page.hero.position, "--pos-m": page.hero.positionMobile } as React.CSSProperties} />
            </div>
          </div>
          <div className="hero-scrim" />
          <div className="hero-copy">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 id="event-title" className="hero-title max-w-[18em]">
              {page.h1}
            </h1>
            <div className="flex flex-wrap justify-center gap-3">
              {page.primary === "Send your brief" ? (
                <BriefLink className="btn btn-primary" href={FORM} plan>
                  {page.primary}
                </BriefLink>
              ) : (
                <a className="btn btn-primary" href={FORM} data-plan>
                  {page.primary}
                </a>
              )}
              {page.primary === "Send your brief" ? (
                <a className="btn btn-secondary" href={telHref(contact.mobiles[0])}>
                  Call {contact.mobiles[0].label}
                </a>
              ) : (
                <BriefLink className="btn btn-secondary" href={FORM}>
                  Send your brief
                </BriefLink>
              )}
            </div>
          </div>
        </section>

        <nav aria-label="Breadcrumb" className="wrap pt-6">
          <ol className="flex flex-wrap gap-2 font-ui text-label text-fg-muted">
            {crumbs.map(([label, href]) => (
              <li key={href} className="flex gap-2">
                <PageLink className="-my-3.5 py-3.5 underline-offset-4 hover:underline" href={href} fallback={label}>
                  {label}
                </PageLink>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page" className="text-fg-primary">
              {page.label}
            </li>
          </ol>
        </nav>

        <section className="section" aria-label="Introduction">
          <div className="wrap">
            <p className="event-lede">{page.lede}</p>
          </div>
        </section>

        {hub && (
          <section className="section pt-0 lg:pt-0" aria-labelledby="paths-title">
            <div className="wrap grid gap-8">
              <h2 id="paths-title" className="font-heading text-h2 text-fg-primary">
                Two ways to bring people together
              </h2>
              <ul className="grid gap-6 md:grid-cols-2">
                {paths.map((x) => (
                  <li key={x.href} className="path-card path-card--photo">
                    <Image src={x.image.src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="path-card-photo" style={{ objectPosition: x.image.position }} />
                    <div className="path-card-body">
                      <h3 className="font-heading text-h3">
                        <a href={x.href}>{x.title}</a>
                      </h3>
                      <p className="text-body">{x.text}</p>
                      <span className="text-link justify-self-start" aria-hidden="true">
                        {x.cta} <Arrow />
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {page.services && (
          <section className="section pt-0 lg:pt-0" aria-labelledby="services-title">
            <div className="wrap grid gap-10">
              <h2 id="services-title" className="font-heading text-h2 text-fg-primary">
                {page.services.heading}
              </h2>
              <ul className="services" {...vAttr(page.form === "wedding" ? "events:services:weddings" : "")}>
                {page.services.items.map((s) => (
                  <li key={s.title} className="grid content-start gap-2">
                    <h3 className="font-heading text-h4 text-fg-primary">{s.title}</h3>
                    <p className="text-body text-fg-secondary">{s.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {page.extra && (
          <section className="section bg-surface-subtle" aria-labelledby="extra-title" {...vAttr(page.form === "business" ? "events:incentive" : "")}>
            <div className="wrap grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
              <div className={`grid content-start gap-4 ${page.extra.image ? "lg:col-span-5" : "lg:col-span-12 lg:grid-cols-12"}`}>
                <h2 id="extra-title" className={`font-heading text-h2 text-fg-primary ${page.extra.image ? "" : "lg:col-span-5"}`}>
                  {page.extra.heading}
                </h2>
                <p className={`text-body-lg text-fg-secondary ${page.extra.image ? "" : "lg:col-span-6 lg:col-start-7"}`}>{page.extra.text}</p>
              </div>
              {page.extra.image && (
                <div className="relative overflow-hidden rounded-card lg:col-span-6 lg:col-start-7" style={{ aspectRatio: "3 / 2" }}>
                  <Image src={page.extra.image.src} alt={page.extra.image.alt} fill sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" style={{ objectPosition: page.extra.image.position }} />
                </div>
              )}
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="finder-title">
          <div className="wrap grid gap-10">
            <div className="grid max-w-narrow gap-4">
              <h2 id="finder-title" className="font-heading text-h2 text-fg-primary">
                {page.finder.heading}
              </h2>
              {page.finder.lede && <p className="text-body-lg text-fg-secondary">{page.finder.lede}</p>}
            </div>
            <VenueFinder choices={page.choices} blurb={page.blurb} ctaHref={FORM} />
            {moreVenues.length > 0 && (
              <div className="grid gap-6 border-t border-line-subtle pt-10">
                <div className="grid max-w-narrow gap-2">
                  <h3 className="font-heading text-h3 text-fg-primary">More hotels for your occasion</h3>
                  <p className="text-body text-fg-secondary">We also arrange weddings, meetings and events at these hotels. Send your brief and we&rsquo;ll suggest the right one.</p>
                </div>
                <ul className="more-venues" data-no-overlap>
                  {Object.entries(Object.groupBy(moreVenues, (v) => v.town))
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([town, list]) => (
                      <li key={town}>
                        <p className="font-ui text-label text-fg-muted">{town}</p>
                        <ul>
                          {list!.map((v) => (
                            <li key={v.name} className="text-body text-fg-primary">
                              {v.name}
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                </ul>
              </div>
            )}
            {hub && (
              /* the graphite card, as "Not sure yet?" on the homepage (user, 2026-12-02) */
              <div className="ask-card">
                <div className="grid gap-2">
                  <p className="font-heading text-h3">No featured venue fits?</p>
                  <p className="text-body text-white/75">Send your brief and we&rsquo;ll find the right place and arrange it.</p>
                </div>
                <BriefLink className="btn btn-secondary" href={FORM}>
                  Send your brief
                </BriefLink>
              </div>
            )}
          </div>
        </section>

        {page.glance && <Glance page={page} />}
        {page.band && (
          <div className="wrap">
            <figure className="event-band">
              <Image src={page.band.src} alt={page.band.alt} fill sizes="(min-width: 1440px) 1280px, 100vw" quality={85} className="object-cover" style={{ objectPosition: page.band.position }} />
            </figure>
          </div>
        )}
        {page.briefFirst ? (
          <>
            <Brief page={page} />
            <Steps page={page} />
          </>
        ) : (
          <>
            <Steps page={page} />
            <Brief page={page} />
          </>
        )}

        {page.closing && (
          <div className="wrap pb-16 lg:pb-24">
            <figure className="grid gap-4">
              <div className="event-band">
                <Image src={page.closing.image.src} alt={page.closing.image.alt} fill sizes="(min-width: 1440px) 1280px, 100vw" quality={85} className="object-cover" style={{ objectPosition: page.closing.image.position }} />
              </div>
              <figcaption className="max-w-narrow text-body-lg text-fg-secondary">{page.closing.caption}</figcaption>
            </figure>
          </div>
        )}
        <section id="plan-your-event" className="section bg-surface-subtle" aria-labelledby="plan-title" data-plan>
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="grid content-start gap-5 lg:col-span-4">
              <h2 id="plan-title" className="font-heading text-h2 text-fg-primary">
                {page.enquiry.heading}
              </h2>
              {page.enquiry.text && <p className="text-body-lg text-fg-secondary">{page.enquiry.text}</p>}
              <ul className="grid gap-3 font-ui text-ui text-fg-primary">
                {contact.mobiles.map((m) => (
                  <li key={m.tel}>
                    <a className="-my-3 flex items-center gap-3 py-3 underline-offset-4 hover:underline" href={telHref(m)}>
                      <PhoneIcon className="size-5 flex-none" /> Call {m.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a className="-my-3 flex items-center gap-3 py-3 underline-offset-4 hover:underline" href={telHref(contact.tollFree)}>
                    <PhoneIcon className="size-5 flex-none" /> {contact.tollFree.label} (toll free in India)
                  </a>
                </li>
                <li>
                  <a className="-my-3 flex items-center gap-3 py-3 underline-offset-4 hover:underline" href={mailHref}>
                    <MailIcon className="size-5 flex-none" /> {contact.email}
                  </a>
                </li>
              </ul>
            </div>
            <div className="self-start rounded-card bg-surface-raised p-6 md:p-8 lg:col-span-7 lg:col-start-6">
              <EventEnquiryForm kind={page.form} />
            </div>
          </div>
        </section>

        <section className="section border-t border-line-subtle" aria-labelledby="faq-title">
          <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-8">
            <h2 id="faq-title" className="font-heading text-h2 text-fg-primary lg:col-span-4">
              Questions
            </h2>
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
        {page.credits && (
          <p className="wrap pb-8 text-body-sm text-fg-muted">
            Photographs:{" "}
            {page.credits.map((c, i) => (
              <span key={c.href}>
                {i > 0 && "; "}
                <a className="underline" href={c.href} rel="noopener">{c.text}</a>, <a className="underline" href={c.licenceHref} rel="license noopener">{c.licence}</a>
              </span>
            ))}
            .
          </p>
        )}
      </main>
      <SiteFooter />
      <JsonLd
        data={graph(
          { "@type": "Service", "@id": `${url}#service`, serviceType: page.serviceType, provider: { "@id": orgId }, areaServed: countries.map((c) => ({ "@type": "Country", name: c })) },
          {
            "@type": "ItemList",
            name: page.finder.heading,
            itemListElement: venues.map(({ property: p }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              ...(pagePath(p) && { url: `${siteUrl}${pagePath(p)}` }),
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [...crumbs, [page.label, page.path]].map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${href === "/" ? "/" : href}` })),
          },
          faqPage(page.faqs),
        )}
      />
    </>
  );
}

export const eventMetadata = (page: EventPage): Metadata => ({
  title: { absolute: page.seo.title },
  description: page.seo.description,
  alternates: { canonical: page.path },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Citrine Hotels and Resorts",
    title: page.seo.title,
    description: page.seo.description,
    url: page.path,
    images: [{ url: page.hero.src, width: page.hero.width, height: page.hero.height, alt: page.hero.alt }],
  },
});
