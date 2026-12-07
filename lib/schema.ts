/**
 * schema.org objects from copy/pages/home.md and our-team.md, with only the fields that are known facts:
 * no street address, Instagram handle or "ml" language until the client confirms them.
 */
import { contact } from "@/config/contact";
import { siteUrl } from "@/config/site";
import type { Faq } from "@/data/home";

export const orgId = `${siteUrl}/#organization`;

/** A photo's absolute URL: local files sit under the site, CMS photos on Sanity's CDN already. */
export const absUrl = (src: string) => (/^https?:/.test(src) ? src : `${siteUrl}${src}`);

export const organization = {
  "@type": "Organization",
  "@id": orgId,
  name: "Citrine Hotels and Resorts",
  legalName: contact.company,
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
