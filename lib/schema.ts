/**
 * schema.org objects from copy/pages/home.md and our-team.md, with only the fields that are known facts:
 * no street address, Instagram handle or "ml" language until the client confirms them.
 */
import { contact } from "@/config/contact";
import { siteUrl } from "@/config/site";
import type { Faq } from "@/data/home";
import type { Job } from "@/data/jobs";

export const orgId = `${siteUrl}/#organization`;

/** A photo's absolute URL: local files sit under the site, CMS photos on Sanity's CDN already. */
export const absUrl = (src: string) => (/^https?:/.test(src) ? src : `${siteUrl}${src}`);

export const organization = {
  "@type": "Organization",
  "@id": orgId,
  name: "Citrine Hotels and Resorts",
  legalName: contact.company,
  // user, 2026-12-09; the company itself was incorporated in 2018 (its CIN)
  foundingDate: "2016",
  // the two founders, as the Our Story page and their bios state (user, 2026-12-09)
  founder: [
    { "@type": "Person", name: "Prasad Manjali", jobTitle: "CEO and Managing Director", url: `${siteUrl}/our-team/prasad-manjali` },
    { "@type": "Person", name: "Samson Benedict", jobTitle: "COO and Director", url: `${siteUrl}/our-team/samson-benedict` },
  ],
  foundingLocation: { "@type": "Place", name: "Thiruvananthapuram, Kerala, India" },
  url: `${siteUrl}/`,
  logo: `${siteUrl}/logo.png`,
  email: contact.email,
  telephone: "+91-1800-2020-166",
  address: { "@type": "PostalAddress", streetAddress: contact.officeAddress.street, addressLocality: contact.officeAddress.locality, addressRegion: contact.officeAddress.region, postalCode: contact.officeAddress.postalCode, addressCountry: "IN" },
  // areaServed "IN" is about the toll-free number (it only works from India), not the brand; the second number is for callers abroad.
  contactPoint: [
    { "@type": "ContactPoint", contactType: "reservations", telephone: "+91-1800-2020-166", email: contact.email, areaServed: "IN", hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: contact.tollFreeHours.opens, closes: contact.tollFreeHours.closes } },
    { "@type": "ContactPoint", contactType: "reservations", telephone: "+91-73567-77860", email: contact.email, hoursAvailable: { "@type": "OpeningHoursSpecification", opens: contact.reservationHours.opens, closes: contact.reservationHours.closes } },
  ],
  sameAs: contact.social.map((s) => s.href),
};

export const website = { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "Citrine Hotels and Resorts", url: `${siteUrl}/`, publisher: { "@id": orgId } };

export const faqPage = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

const employment = { "Full-time": "FULL_TIME", "Part-time": "PART_TIME", Internship: "INTERN", Seasonal: "TEMPORARY", Contract: "CONTRACTOR" } as const;

/** A JobPosting for an open position on /careers (data/jobs.ts). No salary: the site states no pay. */
export function jobPosting(j: Job, where: { locality: string; region?: string; country: string }) {
  const points = (title: string, xs: string[]) => (xs.length ? `<p>${title}</p><ul>${xs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: j.title,
    description: `<p>${esc(j.summary)}</p>${points("What you will do", j.responsibilities)}${points("What we look for", j.requirements)}`,
    datePosted: j.posted,
    validThrough: `${j.deadline}T23:59:59+05:30`,
    employmentType: employment[j.type],
    hiringOrganization: { "@type": "Organization", "@id": orgId, name: "Citrine Hotels and Resorts", sameAs: `${siteUrl}/`, logo: `${siteUrl}/logo.png` },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: where.locality, ...(where.region && { addressRegion: where.region }), addressCountry: where.country } },
    directApply: false,
    url: `${siteUrl}/careers#job-${j.id}`,
  };
}
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A plain page (brand, legal, coming soon): the brand, the site, the page and its breadcrumb, for search and answer engines. */
export function webPage(p: { path: string; name: string; description: string; crumb: string; type?: string; image?: string; dateModified?: string; about?: object }) {
  const url = `${siteUrl}${p.path}`;
  return graph(
    organization,
    website,
    { "@type": p.type ?? "WebPage", "@id": `${url}#page`, url, name: p.name, description: p.description, inLanguage: "en", isPartOf: { "@id": `${siteUrl}/#website` }, about: p.about ?? { "@id": orgId }, ...(p.image && { primaryImageOfPage: absUrl(p.image) }), ...(p.dateModified && { dateModified: p.dateModified }) },
    { "@type": "BreadcrumbList", itemListElement: [{ name: "Home", item: `${siteUrl}/` }, { name: p.crumb, item: url }].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })) },
  );
}
