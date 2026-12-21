import { Fragment } from "react";
import { PhotoHero } from "@/components/PhotoHero";
import { TeamCard } from "@/components/team/TeamCard";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { getOpenJobs, getPageDates, getSite } from "@/lib/cms";
import type { InfoPage as Page, InfoSection } from "@/data/info-pages";
import { JobList, type JobView } from "@/components/careers/JobList";
import { JsonLd } from "@/components/JsonLd";
import { applyHref, longDate } from "@/data/jobs";
import { contact } from "@/config/contact";
import { citrineCapitalUrl } from "@/config/site";
import { PartnerArt, artFor } from "@/components/partner/PartnerArt";
import { PartnerVisuals } from "@/components/partner/PartnerVisuals";
import { jobPosting, webPage } from "@/lib/schema";

const Arrow = () => <span aria-hidden="true">→</span>;

/** One section of a brand page (data/info-pages.ts). Lists from data wrap, never squeeze (data-no-overlap). */
async function Section({ s, i }: { s: InfoSection; i: number }) {
  const { countries, pagePath, properties, pageExists, team, findProperty } = await getSite();
  const id = `info-${i}`;
  const band = i % 2 ? "section bg-surface-subtle" : "section";
  switch (s.kind) {
    case "text":
      return (
        <section className={band} aria-labelledby={id}>
          <div className="wrap grid gap-8 lg:grid-cols-12">
            <h2 id={id} className="info-h2 lg:col-span-5">{s.heading}</h2>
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
            <div className="grid max-w-narrow gap-4">
              <h2 id={id} className="info-h2">{s.heading}</h2>
              {s.intro && <p className="text-body-lg text-fg-secondary">{s.intro}</p>}
            </div>
            {/* option C: the models as one blueprint strip, built left to right (components/partner) */}
            {s.style === "panels" && s.items.some((c) => artFor(c.title)) && (
              <ul className="art-strip" aria-hidden="true">
                {s.items.map((c, k) => {
                  const art = artFor(c.title);
                  return (
                    art && (
                      <li key={c.title} style={{ "--s": k } as React.CSSProperties}>
                        <PartnerArt kind={art} />
                        <p>
                          <span>{String(k + 1).padStart(2, "0")}</span>
                          {c.title}
                        </p>
                      </li>
                    )
                  );
                })}
              </ul>
            )}
            <ul className={s.style === "panels" ? "info-panels" : s.style === "numbered" ? "info-cards info-numbered" : "info-cards"} data-no-overlap>
              {s.items.map((c) => {
                const link = c.link && (c.link.href.startsWith("#") || pageExists(c.link.href)) ? c.link : undefined;
                const art = s.style === "panels" ? artFor(c.title) : undefined;
                return (
                  <li key={c.title}>
                    {art && (
                      <div className="art-tile">
                        <PartnerArt kind={art} />
                      </div>
                    )}
                    <h3 className={s.style === "panels" ? undefined : "font-heading text-h4 text-fg-primary"}>{c.title}</h3>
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
            <h2 id={id} className="info-h2">{s.heading}</h2>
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
              <h2 id={id} className="info-h2">{s.heading}</h2>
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
    case "team": {
      const leaders = team.filter((m) => m.title?.includes("Director"));
      return (
        <section className={band} aria-labelledby={id}>
          <div className="wrap grid gap-10">
            <div className="grid max-w-narrow gap-4">
              <h2 id={id} className="info-h2">{s.heading}</h2>
              {s.intro && <p className="text-body-lg text-fg-secondary">{s.intro}</p>}
            </div>
            <ul className="team-grid team-grid-lead" data-no-overlap>
              {leaders.map((m, k) => (
                <TeamCard key={m.slug} m={m} i={k} />
              ))}
            </ul>
            {s.link && (
              <a className="text-link justify-self-start" href={s.link.href}>
                {s.link.label} <Arrow />
              </a>
            )}
          </div>
        </section>
      );
    }
    case "jobs": {
      // open at build time; the list hides any whose deadline passes before the next publish (JobList)
      const open = (await getOpenJobs()).map((j) => {
        const p = j.property ? findProperty(j.property) : undefined;
        const where = p ? { locality: p.place, region: p.region, country: p.country, label: p.name } : { locality: j.city ?? contact.officeAddress.locality, country: j.country ?? "India", label: j.city ?? contact.officeAddress.locality };
        const view: JobView = { id: j.id, title: j.title, meta: [j.department, j.type, where.label], deadline: j.deadline, deadlineLabel: longDate(j.deadline), summary: j.summary, responsibilities: j.responsibilities, requirements: j.requirements, apply: applyHref(j), linkedin: j.linkedin };
        return { view, ld: jobPosting(j, where) };
      });
      const linkedin = contact.social.find((x) => x.label === "LinkedIn");
      return (
        <section id="open-positions" className={band} aria-labelledby={id}>
          <div className="wrap grid gap-10">
            <div className="grid max-w-narrow gap-4">
              <h2 id={id} className="info-h2">{s.heading}</h2>
              {s.intro && <p className="text-body-lg text-fg-secondary">{s.intro}</p>}
            </div>
            <JobList jobs={open.map((x) => x.view)} empty={<p className="job-empty text-body-lg text-fg-secondary">{s.empty}</p>} />
            {linkedin && (
              <a className="text-link justify-self-start" href={linkedin.href} target="_blank" rel="noopener noreferrer">
                Follow Citrine on LinkedIn for new openings <Arrow />
              </a>
            )}
          </div>
          {open.map((x) => (
            <JsonLd key={x.view.id} data={x.ld} />
          ))}
        </section>
      );
    }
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
                  Book now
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

// owners who want to buy or sell write to us until Citrine Capital has an address (config/site.ts, PLACEHOLDER(capital-url))
const propertyMail = `mailto:${contact.email}?subject=${encodeURIComponent("Buying or selling a hotel property")}`;

/**
 * Buying or selling a hotel or resort: sends people to Citrine Capital (review meeting, 2026-12-18: "a section in partner
 * with us for buying or selling properties that navigates to Citrine Capital"). Copy drafted for the client to confirm.
 */
function CapitalBand() {
  return (
    <section className="section pb-0" aria-labelledby="capital-title">
      <div className="wrap">
        <div className="capital-band">
          <div className="grid content-start gap-4">
            <h2 id="capital-title" className="info-h2">Buying or selling a hotel?</h2>
            <p className="text-body-lg text-fg-secondary">
              If you are looking to buy a hotel or resort, or thinking of selling one, Citrine Capital can help, from finding the right property to bringing buyer and seller together.
            </p>
            {citrineCapitalUrl ? (
              <a className="btn btn-primary justify-self-start" href={citrineCapitalUrl} target="_blank" rel="noopener">
                Visit Citrine Capital<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <a className="btn btn-primary justify-self-start" href={propertyMail}>
                Talk to us about a property
              </a>
            )}
          </div>
          <div className="art-tile">
            <PartnerArt kind="management" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Figures counted from the places, so they hold as places are added (never typed into copy: docs/site-rules.md). */
async function Figures() {
  const { countries, properties } = await getSite();
  const figures = [
    { value: properties.length, label: properties.length === 1 ? "place" : "places" },
    { value: countries.length, label: countries.length === 1 ? "country" : "countries" },
    { value: new Set(properties.map((p) => p.group)).size, label: "landscapes" },
  ];
  return (
    <section className="info-figures-band" aria-label="Citrine in figures">
      <dl className="wrap info-figures" data-no-overlap>
        {figures.map((f) => (
          <div key={f.label}>
            <dt className="eyebrow text-fg-muted">{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** A brand page: a photo hero, then its sections (data/info-pages.ts). */
/** The page's structured data, dated by its last publish in the CMS. */
async function PageLd({ page }: { page: Page }) {
  const dateModified = (await getPageDates())[page.path];
  return <JsonLd data={webPage({ path: page.path, name: page.seo.title, description: page.seo.description, crumb: page.h1.replace(/\.$/, ""), type: page.path === "/our-story" ? "AboutPage" : "WebPage", image: page.hero.src, dateModified })} />;
}

export function InfoPage({ page }: { page: Page }) {
  return (
    <>
      <PageLd page={page} />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <PhotoHero id="info-title" image={page.hero} eyebrow={page.eyebrow} title={page.h1} intro={page.intro}>
          {page.heroCta && (
            <a className="btn btn-secondary justify-self-start" href={page.heroCta.href}>
              {page.heroCta.label}
            </a>
          )}
        </PhotoHero>
        {page.figures && <Figures />}
        {page.sections.map((s, i) => (
          <Fragment key={i}>
            {page.path === "/partner-with-us" && s.kind === "ask" && <CapitalBand />}
            <Section s={s} i={i} />
          </Fragment>
        ))}
        {page.path === "/partner-with-us" && <PartnerVisuals />}
      </main>
      <SiteFooter />
      <EnquirySheet />
    </>
  );
}
