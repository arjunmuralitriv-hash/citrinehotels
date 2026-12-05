import Image from "@/components/Img";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { getSite } from "@/lib/cms";
import type { InfoPage as Page, InfoSection } from "@/data/info-pages";

const Arrow = () => <span aria-hidden="true">→</span>;

/** One section of a brand page (data/info-pages.ts). Lists from data wrap, never squeeze (data-no-overlap). */
async function Section({ s, i }: { s: InfoSection; i: number }) {
  const { countries, pagePath, properties, pageExists } = await getSite();
  const id = `info-${i}`;
  const band = i % 2 ? "section bg-surface-subtle" : "section";
  switch (s.kind) {
    case "text":
      return (
        <section className={band} aria-labelledby={id}>
          <div className="wrap grid gap-8 lg:grid-cols-12">
            <h2 id={id} className="font-heading text-h2 text-fg-primary lg:col-span-5">{s.heading}</h2>
            <div className="grid content-start gap-5 lg:col-span-7">
              {s.paragraphs.map((p) => (
                <p key={p} className="text-body-lg text-fg-secondary">{p}</p>
              ))}
            </div>
          </div>
        </section>
      );
    case "cards":
      return (
        <section className={band} aria-labelledby={id}>
          <div className="wrap grid gap-10">
            <div className="grid max-w-narrow gap-3">
              <h2 id={id} className="font-heading text-h2 text-fg-primary">{s.heading}</h2>
              {s.intro && <p className="text-body-lg text-fg-secondary">{s.intro}</p>}
            </div>
            <ul className="info-cards" data-no-overlap>
              {s.items.map((c) => {
                const link = c.link && (c.link.href.startsWith("#") || pageExists(c.link.href)) ? c.link : undefined;
                return (
                  <li key={c.title}>
                    <h3 className="font-heading text-h4 text-fg-primary">{c.title}</h3>
                    <p className="text-body text-fg-secondary">{c.text}</p>
                    {link && (
                      <a className="text-link justify-self-start" href={link.href}>
                        {link.label} <Arrow />
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      );
    case "steps":
      return (
        <section className={band} aria-labelledby={id}>
          <div className="wrap grid gap-10">
            <h2 id={id} className="font-heading text-h2 text-fg-primary">{s.heading}</h2>
            <ol className="steps info-steps" data-no-overlap>
              {s.items.map((x) => (
                <li key={x.title} className="grid content-start gap-2">
                  <h3 className="font-heading text-h4 text-fg-primary">{x.title}</h3>
                  <p className="text-body text-fg-secondary">{x.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    case "places":
      // every place, grouped by country from the data, so the list holds for more or fewer places
      return (
        <section id="places" className={band} aria-labelledby={id}>
          <div className="wrap grid gap-10">
            <div className="grid max-w-narrow gap-3">
              <h2 id={id} className="font-heading text-h2 text-fg-primary">{s.heading}</h2>
              <p className="text-body-lg text-fg-secondary">{s.intro}</p>
            </div>
            <div className="info-places" data-no-overlap>
              {countries.map((c) => (
                <div key={c} className="grid content-start gap-3">
                  <h3 className="eyebrow text-fg-muted">{c}</h3>
                  <ul className="grid gap-3">
                    {properties
                      .filter((p) => p.country === c)
                      .map((p) => (
                        <li key={p.slug} className="grid">
                          {pagePath(p) ? (
                            <a className="font-heading text-h5 text-fg-primary underline-offset-4 hover:underline" href={pagePath(p)}>{p.name}</a>
                          ) : (
                            <span className="font-heading text-h5 text-fg-primary">{p.name}</span>
                          )}
                          <span className="text-body-sm text-fg-muted">{p.placeLine}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case "ask":
      return (
        <section className="section" aria-labelledby={id}>
          <div className="wrap">
            <div className="ask-card">
              <div className="grid gap-2">
                <h2 id={id} className="font-heading text-h3">{s.heading}</h2>
                <p className="text-body text-white/75">{s.text}</p>
              </div>
              {s.cta === "enquire" ? (
                <EnquireLink property="" href="/#plan-your-stay" className="btn btn-secondary">
                  Plan your stay
                </EnquireLink>
              ) : (
                <a className="btn btn-secondary" href={s.cta.href}>
                  {s.cta.label}
                </a>
              )}
            </div>
          </div>
        </section>
      );
  }
}

/** A brand page: a photo hero, then its sections (data/info-pages.ts). */
export function InfoPage({ page }: { page: Page }) {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section className="offers-hero" aria-labelledby="info-title">
          <Image src={page.hero.src} alt="" fill preload quality={85} sizes="100vw" className="object-cover" style={{ objectPosition: page.hero.position }} />
          <div className="wrap offers-hero-text">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 id="info-title" className="balance font-display text-h1">{page.h1}</h1>
            <p className="max-w-narrow text-body-lg">{page.intro}</p>
          </div>
        </section>
        {page.sections.map((s, i) => (
          <Section key={i} s={s} i={i} />
        ))}
      </main>
      <SiteFooter />
      <EnquirySheet />
    </>
  );
}
