/**
 * Everything the client's team can edit, as one typed object: the contract between the CMS (lib/cms) and the pages.
 * `localContent` is the same object built from the typed files in data/, used when no Sanity project is configured
 * (builds and tests without credentials) and as the source of the first import into Sanity (scripts/cms-seed.mjs).
 * Lists, links, the sitemap and the structured data are all built from a Content, never from the files directly.
 */
import type { PortableTextBlock } from "@portabletext/types";
import { propertyAmenities, type AmenityKey } from "./amenities.ts";
import { comingSoon, type ComingSoon } from "./coming-soon.ts";
import { eventVenues, type EventVenue } from "./events.ts";
import { galleries, type GalleryPhoto } from "./gallery.ts";
import { faqItems, homeCopy, type Faq, type HomeCopy } from "./home.ts";
import { jobs, type Job } from "./jobs.ts";
import { careersPage, partnerPage, storyPage, type InfoPage } from "./info-pages.ts";
import { offers, visibleOffers, type Offer } from "./offers.ts";
import { properties, propertyPath, type Property, type SiteImage } from "./properties.ts";
import { reviews, type PropertyReviews } from "./reviews.ts";
import { stayPages, type StayPage } from "./stays.ts";
import { team, type TeamMember } from "./team.ts";

/** A journal article (/journal/<slug>). The body is Portable Text from the CMS; there are none in data/ yet. */
export type Article = {
  slug: string;
  title: string;
  /** One or two sentences for the list, the search result and the share card. */
  excerpt: string;
  /** ISO date (yyyy-mm-dd). */
  date: string;
  cover?: SiteImage;
  body: PortableTextBlock[];
  seo?: { title?: string; description?: string };
};

export type Content = {
  /** Every text on the homepage (data/home.ts homeCopy). */
  home: HomeCopy;
  /** In the site's order: grouped country, then region (lib/cms keeps CMS data grouped the same way). */
  properties: Property[];
  stayPages: StayPage[];
  comingSoon: ComingSoon[];
  team: TeamMember[];
  eventVenues: EventVenue[];
  offers: Offer[];
  /** The homepage FAQs; the site adds "Where are Citrine's hotels and resorts?" itself, from the properties (homeFaqs). */
  faqs: Faq[];
  /** Brand pages at /<slug> (Our Story, Partner with us, and any the team adds). */
  infoPages: InfoPage[];
  articles: Article[];
  /** Open positions on /careers (data/jobs.ts). */
  jobs: Job[];
  /** Per property slug. */
  reviews: Record<string, PropertyReviews>;
  galleries: Record<string, GalleryPhoto[]>;
  amenities: Record<string, AmenityKey[]>;
};

/** On hold (client, 2026-12-07: "Anubhav: keep on hold, don't publish"; then the user, the same day: keep it in the menu,
 *  its page marked as coming soon). So it keeps its coming-soon page and its place in every list; only the homepage
 *  feature, which presents it as open, leaves it out. Delete the slug here to feature it again. */
export const onHold = new Set(["anubhav-resort-munnar"]);
const live = <T extends { slug: string }>(xs: T[]) => xs.filter((x) => !onHold.has(x.slug));

export const localContent: Content = {
  home: { ...homeCopy, feature: { ...homeCopy.feature, entries: live(homeCopy.feature.entries) } },
  properties,
  stayPages,
  comingSoon,
  team,
  eventVenues,
  offers,
  faqs: faqItems,
  infoPages: [storyPage, partnerPage, careersPage],
  articles: [],
  jobs,
  reviews,
  galleries,
  amenities: propertyAmenities,
};

/** Every page that exists. Navigation that must never 404 (the footer, the nav, cards) links only to these. */
/** The journal's hero, and an article's where it has no cover: the Canareef deck at sunset (user, 2026-12-06). */
export const journalHero = { src: "/images/canareef/canareef-sunset-deck.webp", position: "50% 50%" };

export function sitePagesOf(c: Pick<Content, "team" | "stayPages" | "comingSoon" | "offers" | "infoPages" | "articles">): string[] {
  return [
    "/",
    "/our-team",
    ...c.team.map((m) => `/our-team/${m.slug}`),
    ...c.infoPages.map((p) => p.path),
    "/weddings-and-events",
    "/weddings-and-events/weddings",
    "/weddings-and-events/meetings",
    "/privacy",
    "/terms",
    "/cookies",
    "/cookie-settings",
    ...c.stayPages.map((s) => `/stays/${s.slug}`),
    ...c.comingSoon.map((s) => `/stays/${s.slug}`),
    // only while something is on them: drafts stay off the live site (data/offers.ts)
    ...(visibleOffers(c.offers).length ? ["/offers"] : []),
    ...(c.articles.length ? ["/journal", ...c.articles.map((a) => `/journal/${a.slug}`)] : []),
  ];
}

/** What client components need (small enough to send to the browser), plus the page list. */
export type SiteData = { properties: Property[]; eventVenues: EventVenue[]; sitePages: string[]; hero: HomeCopy["hero"] };

export const siteDataOf = (c: Content): SiteData => ({ properties: c.properties, eventVenues: c.eventVenues, sitePages: sitePagesOf(c), hero: c.home.hero });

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
