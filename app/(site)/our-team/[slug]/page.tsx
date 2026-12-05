import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquirySheet } from "@/components/enquiry/EnquirySheet";
import { EnquireLink } from "@/components/enquiry/EnquireLink";
import { JsonLd } from "@/components/JsonLd";
import { TeamCard, TeamPortrait } from "@/components/team/TeamCard";
import type { TeamMember } from "@/data/team";
import { getContent } from "@/lib/cms";
import { contact } from "@/config/contact";
import { siteUrl } from "@/config/site";
import { absUrl, graph, orgId, organization } from "@/lib/schema";

/**
 * A team member's profile: portrait, name, title and what the role covers, then any biography the site already states
 * (data/team.ts). Nothing is written for a member the client has not described; the page then shows who they are and
 * where they work, and leads on to the rest of the team.
 */
export const generateStaticParams = async () => (await getContent()).team.map((m) => ({ slug: m.slug }));
// a profile published after the build renders on its first visit, as the stay pages (route-segment-config/instant)
export const instant = false;

const findMember = async (slug: string) => (await getContent()).team.find((m) => m.slug === slug);

type Props = { params: Promise<{ slug: string }> };

const heading = (m: TeamMember) => (m.title ? `${m.name}, ${m.title}` : m.name);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = await findMember((await params).slug);
  if (!m) return {};
  const title = `${heading(m)} · Citrine Hotels Team`;
  const description = m.bio?.[0] ?? `${heading(m)}, part of the Citrine Hotels and Resorts team in ${contact.office.split(",")[0]}.`;
  const path = `/our-team/${m.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "profile", locale: "en_IN", siteName: "Citrine Hotels and Resorts", title, description, url: path, ...(m.photo && { images: [{ url: m.photo.src, width: m.photo.width, height: m.photo.height, alt: m.photo.alt }] }) },
  };
}

export default async function TeamProfile({ params }: Props) {
  const { slug } = await params;
  const team = (await getContent()).team;
  const m = team.find((x) => x.slug === slug);
  if (!m) notFound();
  const others = team.filter((o) => o.slug !== m.slug);
  const url = `${siteUrl}/our-team/${m.slug}`;
  const facts = [
    { label: "Company", value: "Citrine Hospitality Ventures Pvt. Ltd." },
    { label: "Office", value: contact.office },
  ];

  const schema = graph(
    organization,
    {
      "@type": "ProfilePage",
      "@id": `${url}#page`,
      url,
      name: heading(m),
      mainEntity: { "@type": "Person", name: m.name, ...(m.title && { jobTitle: m.title }), ...(m.photo && { image: absUrl(m.photo.src) }), worksFor: { "@id": orgId } },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", item: `${siteUrl}/` },
        { name: "Our Team", item: `${siteUrl}/our-team` },
        { name: m.name, item: url },
      ].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
    },
  );

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="pt-(--nav-height-mobile) lg:pt-(--nav-height)">
        <nav aria-label="Breadcrumb" className="wrap pt-6">
          <ol className="flex flex-wrap gap-2 font-ui text-label text-fg-muted">
            {[
              ["Home", "/"],
              ["Our Team", "/our-team"],
            ].map(([label, href]) => (
              <li key={href} className="flex gap-2">
                <a className="underline-offset-4 hover:underline" href={href}>
                  {label}
                </a>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page" className="text-fg-primary">
              {m.name}
            </li>
          </ol>
        </nav>

        <section className="section" aria-labelledby="profile-title">
          <div className="wrap profile-grid">
            <div className="profile-portrait">
              <TeamPortrait m={m} sizes="(min-width: 1024px) 420px, 92vw" />
            </div>
            <div className="grid content-start gap-6">
              <div className="grid gap-3">
                <p className="eyebrow text-fg-muted">Our team</p>
                <h1 id="profile-title" className="balance font-display text-h1 text-fg-primary">
                  {m.name}
                </h1>
                {m.title && <p className="font-heading text-h4 text-fg-secondary">{m.title}</p>}
              </div>
              {m.role && <p className="max-w-narrow text-body-lg text-fg-secondary">{m.role}</p>}
              {m.bio?.map((p) => (
                <p key={p} className="max-w-narrow text-body text-fg-secondary">
                  {p}
                </p>
              ))}
              <dl className="profile-facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="eyebrow text-fg-muted">{f.label}</dt>
                    <dd className="text-body text-fg-primary">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                <a className="text-link" href="/our-team">
                  <span aria-hidden="true">←</span> All of the team
                </a>
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="others-title" className="section pt-0">
          <div className="wrap grid gap-10">
            <div className="team-rule">
              <h2 id="others-title" className="font-heading text-h3 text-fg-primary">
                More of the team
              </h2>
            </div>
            <ul className="team-grid team-grid-small" data-no-overlap>
              {others.map((o, i) => (
                <TeamCard key={o.slug} m={o} i={i} small />
              ))}
            </ul>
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
