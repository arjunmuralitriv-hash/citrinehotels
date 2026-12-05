/**
 * The properties that have a page (/stays/<slug>), kept apart from data/stays.ts so client components can ask without
 * shipping every page's content. lib/content.test.ts fails if it and data/stays.ts disagree.
 */
/** Properties not yet open, each with a "coming soon" page of its own route (app/stays/<slug>/page.tsx), not a stay page. */
export const comingSoonSlugs = ["anubhav-resort-munnar"];

import { visibleOffers } from "./offers.ts";
import { team } from "./team.ts";

export const stayPageSlugs = ["wave-water-front-resort-wayanad", "neelagiri-heritage-calicut", "vanya-nelliampathi", "le-crown-hotel-vagamon", "mango-lantern-kollam", "amritha-heritage-thiruvananthapuram", "hondaafushi-island-resort", "filitheyo-island-resort", "medhufushi-island-resort", "canareef-resort-maldives", "lotus-desaru-beach-resort", "torres-de-selma-catalonia"];

/**
 * Every page that exists (app/ routes and the stay pages above). Navigation that must never 404, such as the footer, is
 * built from this list: a page not listed is left out, not linked. lib/content.test.ts checks each route has its page.
 */
export const sitePages = [
  "/",
  "/our-team",
  ...team.map((m) => `/our-team/${m.slug}`),
  "/our-story",
  "/partner-with-us",
  "/weddings-and-events",
  "/weddings-and-events/weddings",
  "/weddings-and-events/meetings",
  "/privacy",
  "/terms",
  "/cookies",
  "/cookie-settings",
  ...stayPageSlugs.map((s) => `/stays/${s}`),
  ...comingSoonSlugs.map((s) => `/stays/${s}`),
  // only while something is on it: drafts stay off the live site (data/offers.ts)
  ...(visibleOffers().length ? ["/offers"] : []),
];
export const pageExists = (href: string) => sitePages.includes(href.replace(/[?#].*$/, ""));
