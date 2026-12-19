import type { Metadata } from "next";
import { TeamCard } from "@/components/team/TeamCard";
import { SiteHeader } from "@/components/SiteHeader";
import { PhotoHero } from "@/components/PhotoHero";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { JsonLd } from "@/components/JsonLd";
import { teamFaqs, teamGroups, teamPage, type TeamMember } from "@/data/team";
import { getSite } from "@/lib/cms";
import { contact } from "@/config/contact";
import { shareImage, siteUrl } from "@/config/site";
import { absUrl, faqPage, graph, orgId, organization } from "@/lib/schema";

// Title, description and copy from copy/pages/our-team.md.
export const metadata: Metadata = {
  title: { absolute: teamPage.title },
  description: teamPage.description,
  alternates: { canonical: "/our-team" },
  openGraph: { type: "website", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title: teamPage.title, description: teamPage.description, url: "/our-team", images: [shareImage] },
};

const Arrow = () => <span aria-hidden="true">→</span>;
const word = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const schema = (team: TeamMember[]) => graph(
  organization,
  { "@type": "AboutPage", "@id": `${siteUrl}/our-team#page`, url: `${siteUrl}/our-team`, name: teamPage.h1, about: { "@id": orgId } },
  ...team.map((m) => ({ "@type": "Person", name: m.name, url: `${siteUrl}/our-team/${m.slug}`, ...(m.title && { jobTitle: m.title }), ...(m.photo && { image: absUrl(m.photo.src) }), worksFor: { "@id": orgId } })),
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
 * Our Team: an editorial header signed with the logo's butterfly, the team as a portrait grid of cards that each open a
 * profile (app/our-team/[slug]) (it wraps,
 * so it holds for any number of people), a strip of facts counted from the data, then where to go next and a closing
 * "Plan your stay" card. Copy from data/team.ts; no biographies until the client supplies them.
 */
export default async function OurTeam() {
  const { team, properties, countries, pageExists } = await getSite();
  const work = teamPage.work.map((w) => ({ ...w, links: w.links.filter((l) => pageExists(l.href)) })).filter((w) => w.links.length);
  // one grid per group, in hierarchy order; anyone without a known group comes last, so nobody drops off the page
  const known = new Set<string>(teamGroups);
  const groups = [...teamGroups.map((g) => ({ name: g as string, members: team.filter((m) => m.group === g) })), { name: "The team", members: team.filter((m) => !m.group || !known.has(m.group)) }].filter((g) => g.members.length);
  const facts = [
    { value: word(team.filter((m) => m.title?.includes("Director")).length, "director", "directors"), label: "lead the company" },
    { value: word(properties.length, "place", "places"), label: `in ${word(countries.length, "country", "countries")}` },
    { value: contact.office.split(",")[0], label: "is where the team works from" },
  ];

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <PhotoHero id="team-title" image={teamPage.hero} eyebrow="Our team" title={teamPage.h1} intro={teamPage.intro} />

        <section aria-labelledby="team-heading" className="section">
          <div className="wrap grid gap-10 lg:gap-14">
            <div className="team-rule">
              <h2 id="team-heading" className="font-heading text-h3 text-fg-primary">
                {teamPage.teamHeading}
              </h2>
              <p className="font-ui text-ui text-fg-muted">{word(team.length, "person", "people")}</p>
            </div>
            {/* One calm reveal, in CSS from first paint (globals.css .team-grid), so the portraits never wait for JavaScript. */}
            {groups.map((g) => (
              <div key={g.name} className="grid gap-6" data-no-overlap>
                <h3 className="font-heading text-h5 text-fg-primary">{g.name}</h3>
                <ul className="team-grid" data-no-overlap>
                  {g.members.map((m) => (
                    <TeamCard key={m.slug} m={m} i={team.indexOf(m)} />
                  ))}
                </ul>
              </div>
            ))}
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
                Book now
              </EnquireLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <EnquirySheet />
      <JsonLd data={schema(team)} />
    </>
  );
}
