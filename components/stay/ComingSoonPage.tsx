import Image from "@/components/Img";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { getSite } from "@/lib/cms";
import { vAttr } from "@/data/verify";
import { JsonLd } from "@/components/JsonLd";
import { webPage } from "@/lib/schema";
import type { ComingSoon } from "@/data/coming-soon";

const Arrow = () => <span aria-hidden="true">→</span>;

/**
 * A property that is not open yet (data/coming-soon.ts): one full-screen photograph with the name and a "Coming soon"
 * mark between two hairlines that draw in, three things to expect, a graphite "tell me first" card that opens the
 * enquiry with the property chosen, and the stays that are open now. Nothing here a guest could book or price.
 */
export async function ComingSoonPage({ page }: { page: ComingSoon }) {
  const { findProperty, pagePath } = await getSite();
  const p = findProperty(page.slug)!;
  const hero = p.image; // a place added in the CMS before its photo shows the plain panel
  const others = page.meanwhile.slugs.flatMap((s) => findProperty(s) ?? []);
  return (
    <>
      {/* the place is not open, so no Hotel or Resort node (that would read as bookable): the page is about it, coming soon */}
      <JsonLd data={webPage({ path: `/stays/${p.slug}`, name: page.seo.title, description: page.seo.description, crumb: p.name, image: hero?.src, about: { "@type": "Place", name: p.name, address: { "@type": "PostalAddress", addressLocality: p.place, addressRegion: p.region, addressCountry: p.country } } })} />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section id="hero" className="cs-hero on-photo" aria-labelledby="cs-title">
          {hero && <Image src={hero.src} alt="" aria-hidden fill sizes="100vw" quality={85} className="hero-backdrop" />}
          <div className="cs-photo">
            {hero && <Image src={hero.src} alt={hero.alt} fill sizes="100vw" quality={85} preload fetchPriority="high" style={{ objectPosition: hero.position }} />}
          </div>
          <div className="cs-scrim" />
          <div className="cs-copy">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 id="cs-title" className="cs-title">
              {p.name}
            </h1>
            <p className="cs-mark">
              <span aria-hidden="true" className="cs-rule" />
              Coming soon
              <span aria-hidden="true" className="cs-rule" />
            </p>
            <p className="cs-lede" {...vAttr(`property:${p.slug}`)}>
              {page.lede}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <EnquireLink property={p.slug} className="btn btn-primary">
                {page.notify.cta}
              </EnquireLink>
              <a className="btn btn-secondary" href="#meanwhile">
                Stay with us now
              </a>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="cs-expect">
          <Reveal className="wrap grid gap-12">
            <h2 data-reveal id="cs-expect" className="font-heading text-h2 text-fg-primary">
              {page.expect.heading}
            </h2>
            <ol className="cs-expect" {...vAttr(`property:${p.slug}`)}>
              {page.expect.items.map((x, i) => (
                <li key={x.title} data-reveal>
                  <span className="cs-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-h4 text-fg-primary">{x.title}</h3>
                  <p className="text-body text-fg-secondary">{x.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* the graphite card beside the form, which works without JavaScript (every "Tell me first" falls back here) */}
        <section id="plan-your-stay" className="section pt-0" aria-labelledby="cs-notify">
          <div className="wrap grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="cs-notify lg:col-span-5">
              {hero && <Image src={hero.src} alt="" aria-hidden fill sizes="(min-width: 1024px) 40vw, 100vw" className="cs-notify-photo" />}
              <p className="cs-mark cs-mark-sm">
                <span aria-hidden="true" className="cs-rule" />
                Coming soon
              </p>
              <h2 id="cs-notify" className="font-heading text-h2">
                {page.notify.heading}
              </h2>
              <p className="text-body-lg text-white/75">{page.notify.text}</p>
            </div>
            <div className="rounded-card border border-line-subtle bg-surface-raised p-6 md:p-8 lg:col-span-7">
              <EnquiryForm layout="inline" prefill={{ property: p.slug, notes: `Please tell me when ${p.name} opens.` }} whatsapp={false} />
            </div>
          </div>
        </section>

        <section id="meanwhile" className="section bg-surface-subtle" aria-labelledby="cs-meanwhile">
          <div className="wrap grid gap-10">
            <div className="grid max-w-narrow gap-3">
              <h2 id="cs-meanwhile" className="font-heading text-h2 text-fg-primary">
                {page.meanwhile.heading}
              </h2>
              <p className="text-body-lg text-fg-secondary">{page.meanwhile.text}</p>
            </div>
            <ul className="cs-others">
              {others.map((o) => (
                <li key={o.slug} className="cs-other">
                  {o.image && (
                    <div className="relative aspect-3/2 overflow-hidden rounded-card">
                      <Image src={o.image.src} alt={o.image.alt} fill sizes="(min-width: 1024px) 740px, 100vw" className="object-cover" style={{ objectPosition: o.image.position }} />
                    </div>
                  )}
                  <p className="eyebrow text-fg-muted">{o.placeLine}</p>
                  <h3 className="font-heading text-h3 text-fg-primary">{o.name}</h3>
                  <p className="text-body text-fg-secondary">{o.fact}</p>
                  {pagePath(o) ? (
                    <a className="text-link justify-self-start" href={pagePath(o)}>
                      Explore {o.name} <Arrow />
                    </a>
                  ) : (
                    <EnquireLink property={o.slug} className="text-link justify-self-start">
                      Enquire about {o.name} <Arrow />
                    </EnquireLink>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
      <EnquirySheet whatsapp={false} />
    </>
  );
}
