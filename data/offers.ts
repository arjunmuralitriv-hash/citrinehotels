/**
 * Offers and packages (user, 2026-12-03): a page at /offers and a strip on the homepage. Shaped like CMS documents.
 * The client has sent none yet, so every entry below is a draft slot for them to fill: drafts never show on the live
 * site. Set NEXT_PUBLIC_SHOW_DRAFTS=1 (locally, or on a Vercel preview) to see them, badged as drafts. While nothing is
 * live, the page and the strip are left out and nothing links to /offers (data/pages.ts).
 * No prices, ever (CLAUDE.md "Prices"): an offer says what it gives, never a figure; every one ends in an enquiry.
 */
import type { SiteImage } from "./properties.ts";

export type Offer = {
  id: string;
  /** An offer runs for a while (early booking, stay longer); a package is a set stay (honeymoon, Ayurveda). */
  kind: "offer" | "package";
  title: string;
  /** A property slug; none means it applies at any of our places. */
  property?: string;
  summary: string;
  includes: string[];
  /** When it runs and its conditions, in words. */
  terms?: string;
  image?: SiteImage;
  /** True only once the client has confirmed it. */
  live: boolean;
};

/** A draft's slot for the client, in plain words: data files never carry the copy's client marker (lib/content.test.ts). */
export const TO_FILL = "To fill in:";
const ask = (what: string) => `${TO_FILL} ${what}`;
const draft = (id: string, kind: Offer["kind"], title: string): Offer => ({
  id,
  kind,
  title,
  summary: ask("what the guest gets, in a sentence or two"),
  includes: [ask("what is included, one line each")],
  terms: ask("which places, the dates it runs, and any conditions"),
  live: false,
});

export const offers: Offer[] = [
  draft("early-booking", "offer", "Early booking offer"),
  draft("stay-longer", "offer", "Stay longer offer"),
  draft("honeymoon", "package", "Honeymoon package"),
  draft("family", "package", "Family holiday package"),
  draft("wellness", "package", "Ayurveda and wellness package"),
  draft("weekend", "package", "Weekend getaway"),
];

export const showDrafts = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";
/** What the site shows: the live entries, plus the drafts where drafts are switched on. */
export const visibleOffers = (list = offers, drafts = showDrafts) => list.filter((o) => o.live || drafts);

export const offersPage = {
  title: "Offers and Packages · Citrine Hotels and Resorts",
  description: "Current offers and packages at Citrine's places to stay. Send an enquiry and we'll confirm the details for your dates.",
  h1: "Offers and packages",
  intro: "What we're offering now, across our places. Send an enquiry for any of them and we'll confirm the details for your dates.",
};
