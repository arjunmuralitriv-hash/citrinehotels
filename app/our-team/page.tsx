import type { Metadata } from "next";
import Image from "@/components/Img";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { JsonLd } from "@/components/JsonLd";
import { team, teamFaqs, teamPage } from "@/data/team";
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

export default function OurTeam() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="pt-(--nav-height-mobile) lg:pt-(--nav-height)">
        <div className="bg-surface-subtle">
          <div className="wrap py-16 lg:py-24">
            <div className="grid max-w-narrow gap-4">
              <h1 id="team-title" className="balance font-display text-h1 text-fg-primary">
                {teamPage.h1}
              </h1>
              <p className="text-body-lg text-fg-secondary">{teamPage.intro}</p>
            </div>
          </div>
        </div>
        <section aria-labelledby="team-heading" className="section">
          <div className="wrap">
            <h2 id="team-heading" className="mb-8 font-heading text-h3 text-fg-primary lg:mb-10">{teamPage.teamHeading}</h2>
            {/* One calm reveal, in CSS from first paint (globals.css .team-grid), so the portraits never wait for JavaScript. */}
            <ul className="team-grid grid gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-y-16">
              {team.map((m, i) => (
                <li key={m.slug} className="grid content-start gap-4" style={{ "--i": i } as React.CSSProperties}>
                  <div className="relative overflow-hidden rounded-md bg-surface-subtle" style={{ aspectRatio: `${m.photo.width} / ${m.photo.height}` }}>
                    <Image src={m.photo.src} alt={m.photo.alt} fill sizes="(min-width: 1280px) 624px, (min-width: 768px) 48vw, 92vw" className="object-cover" style={{ objectPosition: m.photo.position }} />
                  </div>
                  <div className="grid gap-1">
                    <h3 className="font-heading text-h4 text-fg-primary">{m.name}</h3>
                    <p className="font-ui text-ui font-semibold text-fg-brand">{m.title}</p>
                    <p className="mt-1 max-w-narrow text-body-sm text-fg-secondary">{m.role}</p>
                    {m.bio && <p className="mt-2 max-w-narrow text-body-sm text-fg-secondary">{m.bio}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="work-title" className="section border-t border-line-subtle">
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
            <h2 id="work-title" className="font-heading text-h2 text-fg-primary lg:col-span-4">
              {teamPage.workHeading}
            </h2>
            <div className="grid gap-8 lg:col-span-7 lg:col-start-6">
              <ul className="divide-y divide-line-subtle border-y border-line-subtle">
                {teamPage.work
                  .map((w) => ({ ...w, links: w.links.filter((l) => pageExists(l.href)) }))
                  .filter((w) => w.links.length)
                  .map((w) => (
                  <li key={w.lead} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-5">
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
              {pageExists(teamPage.story.href) && (
                <p className="text-body text-fg-secondary">
                  {teamPage.story.lead}{" "}
                  <a className="text-link" href={teamPage.story.href}>
                    {teamPage.story.label} <Arrow />
                  </a>
                </p>
              )}
              <div className="grid gap-2">
                <h3 className="font-heading text-h5 text-fg-primary">{teamFaqs[0].q}</h3>
                <p className="max-w-narrow text-body text-fg-secondary">{teamFaqs[0].a}</p>
              </div>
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
