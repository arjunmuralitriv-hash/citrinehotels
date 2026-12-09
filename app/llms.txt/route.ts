import { siteUrl } from "@/config/site";
import { contact, officeLine } from "@/config/contact";
import { getSite } from "@/lib/cms";
import { capacityLine, finderVenues } from "@/data/events";
import { eventPages } from "@/data/event-pages";
import { privacy, terms, cookies } from "@/data/legal";

/**
 * /llms.txt (llmstxt.org): a plain summary of the site and its pages for AI assistants and answer engines. Built from the
 * same CMS content as the pages, so a publish updates it (getSite is cached and revalidated by app/api/revalidate).
 */
export async function GET() {
  const site = await getSite();
  const { properties, countries, pagePath, infoPages, articles, offers, findProperty, comingSoon } = site;
  const soon = new Set(comingSoon.map((c) => c.slug));
  const url = (path: string) => `${siteUrl}${path}`;
  const link = (name: string, path?: string) => (path ? `[${name}](${url(path)})` : name);
  const lines: string[] = [];
  const add = (...xs: string[]) => lines.push(...xs);

  add(
    "# Citrine Hotels and Resorts",
    "",
    `> A hospitality company from Thiruvananthapuram, India, started in 2016. Its places to stay are in ${countries.join(", ").replace(/, ([^,]*)$/, " and $1")}, and it plans weddings, meetings and events at its own venues and wherever a client needs them. It was founded by Mr Prasad Manjali (CEO and Managing Director) and Mr Samson Benedict (COO and Director).`,
    "",
    "## Places to stay",
  );
  for (const country of countries) {
    add("", `### ${country}`, "");
    for (const p of properties.filter((x) => x.country === country)) add(`- ${link(p.name, pagePath(p))}: ${p.placeLine.includes(p.region) ? p.placeLine : `${p.placeLine}, ${p.region}`}. ${soon.has(p.slug) ? "Coming soon to Citrine. " : ""}${p.fact}`);
  }

  add("", "## Weddings, meetings and events", "");
  for (const page of eventPages) add(`- ${link(page.seo.title.replace(/ · Citrine$/, ""), page.path)}: ${page.seo.description}`);
  add("", "Featured venues:", "");
  for (const { venue, property } of finderVenues(site)) add(`- ${link(property.name, pagePath(property))}, ${property.place}, ${property.country}: ${capacityLine(venue)}. ${venue.facts.slice(0, 3).join("; ")}.`);

  const live = offers.filter((o) => o.live);
  if (live.length) {
    add("", "## Offers and packages", "", `- ${link("All offers and packages", "/offers")}`);
    for (const o of live) add(`- ${o.title} (${o.property ? findProperty(o.property)?.name ?? "one of our places" : "any of our places"}): ${o.summary}`);
  }

  add("", "## About Citrine", "");
  for (const p of infoPages) add(`- ${link(p.h1.replace(/\.$/, ""), p.path)}: ${p.seo.description}`);
  add(`- ${link("Our team", "/our-team")}: the people who lead Citrine.`);
  if (articles.length) {
    add(`- ${link("Journal", "/journal")}`);
    for (const a of articles) add(`  - ${link(a.title, `/journal/${a.slug}`)}: ${a.excerpt}`);
  }

  add(
    "",
    "## Contact",
    "",
    `- Toll free in India: ${contact.tollFree.label} (${contact.tollFreeHours.label})`,
    ...contact.mobiles.map((m) => `- Reservations: ${m.label} (${contact.reservationHours.label})`),
    `- WhatsApp: ${contact.whatsapp.label}`,
    `- Email: ${contact.email} (replies ${contact.replyTime})`,
    `- Office: ${officeLine}, India`,
    `- Every way to reach us, and each place's WhatsApp line: ${url("/contact")}`,
    "",
    "## Policies",
    "",
    ...[privacy, terms, cookies].map((d) => `- ${link(d.title, d.path)}`),
    "",
  );
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
