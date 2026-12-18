/** The site's lists and lookups for client components (components/SiteData.tsx). Types only from the content modules, so
 *  importing this never pulls the seed (stays, galleries, amenities) into the browser's JavaScript. */
import type { EventVenue } from "./events.ts";
import type { HomeCopy } from "./home.ts";
import { propertyPath, type Property } from "./properties.ts";

/** What client components need (small enough to send to the browser), plus the page list. */
/** `reviewed`: the properties with reviews to show (videos, a Google listing or copied quotes), for the Testimonials menu. */
export type SiteData = { properties: Property[]; eventVenues: EventVenue[]; sitePages: string[]; hero: HomeCopy["hero"]; reviewed: string[] };

/** Lookups over a SiteData, the same on the server and in the browser. */
export function siteOf<T extends SiteData>(d: T) {
  const pageExists = (href: string) => d.sitePages.includes(href.replace(/[?#].*$/, ""));
  return {
    ...d,
    pageExists,
    /** The property's page, or undefined while it has none: nothing links to a page that would 404. */
    pagePath: (p: Property) => (pageExists(propertyPath(p)) ? propertyPath(p) : undefined),
    findProperty: (slug: string) => d.properties.find((p) => p.slug === slug),
    countries: [...new Set(d.properties.map((p) => p.country))],
  };
}
export type Site = ReturnType<typeof siteOf<SiteData>>;
