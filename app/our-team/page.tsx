import type { Metadata } from "next";
import Image from "@/components/Img";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { JsonLd } from "@/components/JsonLd";
import { team, teamFaqs, teamPage } from "@/data/team";
import { countries, properties } from "@/data/properties";
import { contact } from "@/config/contact";
import { siteUrl } from "@/config/site";
import { faqPage, graph, orgId, organization } from "@/lib/schema";
import { pageExists } from "@/data/pages";

// Title, description and copy from copy/pages/our-team.md.
export const metadata: Metadata = {
  title: { absolute: teamPage.title },
  description: teamPage.description,
  alternates: { canonical: "/our-team" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title: teamPage.title, description: teamPage.description, url: "/our-team" },
};

const Arrow = () => <span aria-hidden="true">→</span>;
const word = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const schema = graph(
  organization,
  { "@type": "AboutPage", "@id": `${siteUrl}/our-team#page`, url: `${siteUrl}/our-team`, name: teamPage.h1, about: { "@id": orgId } },
  ...team.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.title, image: `${siteUrl}${m.photo.src}`, worksFor: { "@id": orgId } })),
  {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Our Team", item: `${siteUrl}/our-team` },
    ],
  },
  faqPage(teamFaqs),
);

/**
 * Our Team: an editorial header signed with the logo's butterfly, the leadership as a portrait grid (it wraps,
 * so it holds for any number of people), a strip of facts counted from the data, then where to go next and a closing
 * "Plan your stay" card. Copy from data/team.ts; no biographies until the client supplies them.
 */
export default function OurTeam() {
  const work = teamPage.work.map((w) => ({ ...w, links: w.links.filter((l) => pageExists(l.href)) })).filter((w) => w.links.length);
  const facts = [
    { value: word(team.length, "director", "directors"), label: "lead the company" },
    { value: word(properties.length, "place", "places"), label: `in ${word(countries.length, "country", "countries")}` },
    { value: contact.office.split(",")[0], label: "is where the team works from" },
  ];

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="pt-(--nav-height-mobile) lg:pt-(--nav-height)">
        <section className="team-hero" aria-labelledby="team-title">
          <div className="wrap team-hero-grid">
            <div className="grid content-start gap-5">
              {/* the butterfly from the client's vector logo (design-system/logo/butterfly.svg), as a small signature */}
              {/* eslint-disable-next-line @next/next/no-img-element -- a decorative vector, nothing for next/image to optimise */}
              <img className="team-hero-mark" src="/images/butterfly.svg" alt="" width={109} height={58} />
              <p className="eyebrow text-fg-muted">Our team</p>
              <h1 id="team-title" className="balance font-display text-h1 text-fg-primary">
                {teamPage.h1}
              </h1>
            </div>
            <p className="team-hero-intro text-body-lg text-fg-secondary">{teamPage.intro}</p>
          </div>
        </section>

        <section aria-labelledby="team-heading" className="section pt-0">
          <div className="wrap grid gap-10 lg:gap-14">
            <div className="team-rule">
              <h2 id="team-heading" className="font-heading text-h3 text-fg-primary">
                {teamPage.teamHeading}
              </h2>
              <p className="font-ui text-ui text-fg-muted">{word(team.length, "person", "people")}</p>
            </div>
            {/* One calm reveal, in CSS from first paint (globals.css .team-grid), so the portraits never wait for JavaScript. */}
            <ul className="team-grid" data-no-overlap>
              {team.map((m, i) => (
                <li key={m.slug} className="team-card" style={{ "--i": i } as React.CSSProperties}>
                  <div className="team-photo">
                    <Image src={m.photo.src} alt={m.photo.alt} fill sizes="(min-width: 1280px) 300px, (min-width: 768px) 46vw, 92vw" className="object-cover" style={{ objectPosition: m.photo.position }} />
                  </div>
                  <div className="grid gap-2">
                    <h3 className="font-display text-h4 text-fg-primary">{m.name}</h3>
                    <p className="eyebrow text-fg-muted">{m.title}</p>
                    <p className="mt-2 text-body-sm text-fg-secondary">{m.role}</p>
                    {m.bio && <p className="mt-1 text-body-sm text-fg-secondary">{m.bio}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="Citrine in numbers" className="bg-surface-subtle">
          <ul className="wrap team-facts" data-no-overlap>
            {facts.map((f) => (
              <li key={f.label}>
                <span className="font-display text-h2 text-fg-primary">{f.value}</span>
                <span className="text-body text-fg-secondary">{f.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="work-title" className="section">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="grid content-start gap-4 lg:col-span-4">
              <h2 id="work-title" className="font-heading text-h2 text-fg-primary">
                {teamPage.workHeading}
              </h2>
              {pageExists(teamPage.story.href) && (
                <p className="text-body text-fg-secondary">
                  {teamPage.story.lead}{" "}
                  <a className="text-link" href={teamPage.story.href}>
                    {teamPage.story.label} <Arrow />
                  </a>
                </p>
              )}
            </div>
            <div className="grid gap-10 lg:col-span-7 lg:col-start-6">
              <ul className="divide-y divide-line-subtle border-y border-line-subtle" data-no-overlap>
                {work.map((w) => (
                  <li key={w.lead} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6">
                    <span className="font-heading text-h5 text-fg-primary">{w.lead}</span>
                    <span className="flex flex-wrap gap-x-6 gap-y-2">
                      {w.links.map((l) =>
                        "enquire" in l ? (
                          <EnquireLink key={l.label} property="" plan className="text-link" href={l.href}>
                            {l.label} <Arrow />
                          </EnquireLink>
                        ) : (
                          <a key={l.label} className="text-link" href={l.href}>
                            {l.label} <Arrow />
                          </a>
                        ),
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="grid gap-2">
                <h3 className="font-heading text-h5 text-fg-primary">{teamFaqs[0].q}</h3>
                <p className="max-w-narrow text-body text-fg-secondary">{teamFaqs[0].a}</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Talk to the team" className="section pt-0">
          <div className="wrap">
            <div className="ask-card">
              <div className="grid gap-2">
                <p className="font-heading text-h3">Talk to the team</p>
                <p className="text-body text-white/75">Tell us where and when, and we reply {contact.replyTime}.</p>
              </div>
              <EnquireLink property="" href="/#plan-your-stay" className="btn btn-secondary">
                Plan your stay
              </EnquireLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <EnquirySheet />
      <JsonLd data={schema} />
    </>
  );
}
