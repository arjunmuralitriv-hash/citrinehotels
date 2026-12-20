/**
 * Offers and packages (user, 2026-12-03): a page at /offers and a strip on the homepage. Shaped like CMS documents.
 * Live: the packages the client's own documents state (Torres de Selma's programmes, Vanya's jeep safari, the meal
 * plans). The client has sent no offers yet, so the rest are draft slots for them to fill: drafts never show on the live
 * site. Set NEXT_PUBLIC_SHOW_DRAFTS=1 (locally, or on a Vercel preview) to see them, badged as drafts. While nothing is
 * live, the page and the strip are left out and nothing links to /offers (data/pages.ts).
 * Prices: the only place the site may show one (user, 2026-12-05). An editor may give an offer a price as a percentage, a
 * flat rate or free text (`price`); none is filled in from the rates in content/. Every offer still ends in an enquiry.
 */
import type { SiteImage } from "./properties.ts";

/** The interests /offers filters by; the filter lists only those some visible offer carries. */
export const themes = ["Wellness", "Couples", "Family", "Food", "Adventure", "Short breaks"] as const;
export type Theme = (typeof themes)[number];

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
  /** How long it lasts, in words, where it is set ("12 days", "About 2½ hours"). */
  length?: string;
  /** What it is for, to filter by on /offers. Only what the offer itself says. */
  themes?: Theme[];
  image?: SiteImage;
  /** True only once the client has confirmed it. */
  live: boolean;
  /** A sample, live until the client replaces it through the CMS (user, 2026-12-03). Generic: no place, no price. */
  placeholder?: boolean;
  /** A holiday package: shown on /holidays as well as /offers (review meeting, 2026-12-18). */
  holiday?: boolean;
  /**
   * A homepage popup package (components/offers/FeaturedOffer). With more than one, the popup takes them in turn, one
   * per visit (user, 2026-12-04: "alternate between them"); /offers puts the first in its spotlight. `badge` is
   * the small label above its name: "Featured package" until the client can stand behind a sales claim like
   * "Bestseller". `featureImage` is a wider, stronger photo for the popup than the card's.
   */
  featured?: { badge: string; featureImage?: SiteImage };
  /** Optional, as the editor wants it shown (user, 2026-12-05): offers and packages are the only things with a price. */
  price?: OfferPrice;
};

/** A percentage off, a rate with its currency and unit, or the editor's own words ("Stay 3, pay 2"); `note` is a small line under it. */
export type OfferPrice = { kind: "percent" | "flat" | "text"; value?: number; currency?: string; unit?: string; text?: string; note?: string };

/** The price as one line, or nothing when the editor left out what its kind needs. */
export function priceLabel(p?: OfferPrice): string | undefined {
  if (!p) return undefined;
  const unit = p.unit ? ` ${p.unit}` : "";
  if (p.kind === "percent") return p.value != null ? `${p.value}% off${unit}` : undefined;
  if (p.kind === "flat") return p.value != null ? `${p.currency ?? ""}${p.value.toLocaleString(p.currency === "₹" ? "en-IN" : "en-GB")}${unit}` : undefined;
  return p.text?.trim() || undefined;
}

/** A draft's slot for the client, in plain words: data files never carry the copy's client marker (lib/content.test.ts). */
export const TO_FILL = "To fill in:";
const SAMPLE_TERMS = "Ask us which places and dates it applies to when you enquire.";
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

const pic = (src: string, width: number, height: number, alt: string, position = "50% 50%"): SiteImage => ({ src, width, height, alt, position, positionMobile: position });

export const offers: Offer[] = [
  // Live: packages the client's own documents state (user, 2026-12-03: "build it and show it"). Facts only, no prices.
  // Torres de Selma: content/external/torres-de-selma.md (programmes and what each includes)
  {
    id: "torres-weekend-retreat",
    holiday: true,
    // a second popup package, so the popup alternates (user, 2026-12-04); remove `featured` to take it out of turn
    featured: { badge: "Featured package", featureImage: pic("/images/torres/torres-aerial-mountain.webp", 2560, 1707, "The Torres de Selma estate on its terraces, with a forested mountain behind", "50% 50%") },
    length: "3 days", themes: ["Wellness", "Short breaks"],
    kind: "package",
    title: "Weekend Wellness Retreat",
    property: "torres-de-selma-catalonia",
    summary: "Three days, from Friday to Sunday, offering an introduction to Ayurveda in a historic stone estate nestled in the mountains of Catalonia.",
    includes: ["Your room for the weekend", "Consultations with the Ayurvedic doctor", "Treatments prescribed for you", "Daily yoga, pranayama and meditation", "All meals, including herbal teas"],
    terms: "Available on selected dates throughout the year. Arrival is on Friday between 15:00 and 16:00, with the programme concluding on Sunday at 17:00. Flights, transfers and travel insurance are not included.",
    image: pic("/images/torres/torres-treatment-room.webp", 2560, 1707, "An Ayurvedic treatment room at Torres de Selma", "50% 55%"),
    live: true,
  },
  {
    id: "torres-panchakarma",
    length: "12 days", themes: ["Wellness"],
    kind: "package",
    title: "Panchakarma",
    property: "torres-de-selma-catalonia",
    summary: "A twelve-day traditional Ayurvedic programme, guided by the resident doctor and tailored to your individual needs.",
    includes: ["Accommodation throughout the programme", "Consultations with the Ayurvedic doctor", "Prescribed treatments, including selected Panchakarma procedures", "Daily yoga and meditation", "All meals and prescribed herbal remedies"],
    terms: "Available on selected dates throughout the year. Guests must be 18 years or older. Flights, transfers and travel insurance are not included.",
    image: pic("/images/torres/torres-steam-cabin.webp", 2560, 1707, "The cedar-wood steam cabin among the trees at Torres de Selma", "50% 55%"),
    live: true,
  },
  // Vanya: content/external/vanya-details.md (the jeep safari, "2½-hour package")
  {
    id: "vanya-jeep-safari",
    length: "Approximately 2½ hours", themes: ["Adventure"],
    kind: "package",
    title: "Jeep Safari to Meenampara and Mattumala",
    property: "vanya-nelliampathi",
    summary: "Explore two of Nelliampathi's scenic viewpoints on a jeep safari of about two and a half hours. Set out early to experience the hills while the morning mist still lingers over the valleys.",
    includes: ["Visit two viewpoints: Meenampara and Mattumala", "An experience of approximately two and a half hours", "Each jeep accommodates up to seven guests"],
    terms: "Charged separately from your stay. Please enquire about availability and arrangements when making your reservation.",
    image: pic("/images/vanya/vanya-jeep.webp", 1672, 941, "The Vanya Holiday Resort jeep on a wet forest road in the Nelliampathi hills", "45% 55%"),
    live: true,
  },
  // Medhufushi and Wave: their fact sheets' meal plans
  {
    id: "medhufushi-all-inclusive",
    themes: ["Food", "Couples"],
    // the homepage popup (user, 2026-12-03: "a popup for the bestselling package"); no sales figures yet, so "Featured"
    featured: { badge: "Featured package", featureImage: pic("/images/medhufushi/medhufushi-aerial-water-villas.webp", 1600, 900, "An aerial view of two lines of water villas branching from a jetty over the lagoon at Medhufushi Island Resort", "50% 50%") },
    kind: "package",
    title: "Half board to all-inclusive",
    property: "medhufushi-island-resort",
    summary: "Choose how much is included at Medhufushi, in the heart of Meemu Atoll: half board, full board or all-inclusive.",
    includes: ["Half board, full board or all-inclusive", "Buffet at the Malaafaiy Restaurant, beside the infinity pool", "Water villas over the lagoon, or beach villas among the palms"],
    terms: "Tell us your meal plan when you enquire. We'll confirm the details with the resort.",
    image: pic("/images/medhufushi/medhufushi-water-villa-deck.webp", 1600, 900, "A water villa's deck with a swing seat over the lagoon at Medhufushi", "50% 55%"),
    live: true,
  },
  {
    id: "wave-meal-plans",
    themes: ["Food", "Family"],
    kind: "package",
    title: "Your meal plan at Wave",
    property: "wave-water-front-resort-wayanad",
    summary: "Stay by Karapuzha Lake with as much included as you like.",
    includes: ["CP: breakfast", "MAP: breakfast and one main meal", "AP: breakfast, lunch and dinner"],
    terms: "Choose your plan when you enquire. Children under 6 stay free.",
    image: pic("/images/wave/wave-restaurant.webp", 1393, 1129, "The multi-cuisine restaurant at Wave Water Front Resort, with long tables and cushioned benches", "50% 55%"),
    live: true,
  },
  // Samples (user, 2026-12-03: "add placeholder offers and packages for now, the client can change them later through
  // CMS"). Live, generic on purpose: they name no place, promise no figure and end in an enquiry. Replace each with the
  // client's own offer, then drop `placeholder`.
  {
    id: "early-booking",
    kind: "offer",
    title: "Early booking offer",
    summary: "Plan ahead, and enjoy more of your stay.",
    includes: ["Our best terms for guests who book well ahead", "First choice of rooms and dates", "Help changing your dates, if your plans change"],
    terms: SAMPLE_TERMS,
    image: pic("/images/hondaafushi/hondaafushi-beach-lagoon.webp", 1620, 1080, "A long white beach curving beside a bright turquoise lagoon", "50% 55%"),
    live: true,
    placeholder: true,
  },
  {
    id: "stay-longer",
    kind: "offer",
    title: "Stay longer offer",
    summary: "The longer you stay, the more we include.",
    includes: ["More included on longer stays", "Late check-out, where available", "Help planning a stay across more than one of our places"],
    terms: SAMPLE_TERMS,
    image: pic("/images/filitheyo/filitheyo-beach-palms.webp", 1620, 1080, "A white beach with palm trees and tall white clouds", "50% 55%"),
    live: true,
    placeholder: true,
  },
  {
    id: "honeymoon",
    holiday: true,
    themes: ["Couples"],
    kind: "package",
    title: "Honeymoon package",
    summary: "Time for two, by the sea or in the hills.",
    includes: ["A room chosen for the occasion", "A special dinner arranged for you", "A few touches waiting on arrival"],
    terms: SAMPLE_TERMS,
    image: pic("/images/medhufushi/medhufushi-sunset-water-villa.webp", 1620, 1080, "A water villa silhouetted on a calm lagoon at sunset", "50% 55%"),
    live: true,
    placeholder: true,
  },
  {
    id: "family",
    holiday: true,
    themes: ["Family"],
    kind: "package",
    title: "Family holiday package",
    summary: "Room for everyone, and plenty to do.",
    includes: ["Rooms that fit the whole family", "Things to do for children", "A meal plan that suits everyone"],
    terms: SAMPLE_TERMS,
    image: pic("/images/canareef/canareef-pool-loungers.webp", 2560, 1707, "A pool edge lined with loungers and parasols under palms", "50% 55%"),
    live: true,
    placeholder: true,
  },
  {
    id: "wellness",
    holiday: true,
    themes: ["Wellness"],
    kind: "package",
    title: "Ayurveda and wellness package",
    summary: "Slow down, with care shaped around you.",
    includes: ["A consultation to begin", "Treatments chosen for you", "Time for yoga, rest and good food"],
    terms: SAMPLE_TERMS,
    image: pic("/images/torres/torres-rock-terrace.webp", 2560, 1707, "Two loungers on a rock terrace above a forested valley", "50% 55%"),
    live: true,
    placeholder: true,
  },
  {
    id: "weekend",
    holiday: true,
    length: "Two nights", themes: ["Short breaks"],
    kind: "package",
    title: "Weekend getaway",
    summary: "Two nights away, without going far.",
    includes: ["Two nights in a room of your choice", "Breakfast each morning", "Late check-out on Sunday, where available"],
    terms: SAMPLE_TERMS,
    image: pic("/images/vanya/vanya-exterior.webp", 1536, 1024, "A resort building among tall forest trees, with stone steps up the slope", "55% 45%"),
    live: true,
    placeholder: true,
  },
];

/** The packages the homepage popup takes in turn: the live, featured ones, in order (none, no popup). */
export const featuredOffers = (list = offers) => list.filter((o) => o.live && o.featured);
/** The one /offers puts in its spotlight: the first featured. */
export const featuredOffer = (list = offers) => featuredOffers(list)[0];
/** Which featured package this visit shows: the one after last visit's (`last`, or none yet), round again at the end. */
export const nextFeatured = (last: number | null, count: number) => (count ? (last === null || !Number.isInteger(last) || last < 0 ? 0 : (last + 1) % count) : -1);

export const showDrafts = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";
/** What the site shows: the live entries, plus the drafts where drafts are switched on. */
export const visibleOffers = (list = offers, drafts = showDrafts) => list.filter((o) => o.live || drafts);
/** The holiday packages /holidays shows (the same entries stay on /offers). */
export const holidayPackages = (list = offers, drafts = showDrafts) => visibleOffers(list, drafts).filter((o) => o.holiday);

export const holidaysPage = {
  title: "Holiday Packages · Citrine Hotels and Resorts",
  description: "Holiday packages at Citrine's places to stay, by destination. Send an enquiry and we'll confirm the details for your dates.",
  h1: "Holidays",
  // its own photo (user, 2026-12-19), not the first package's (a dim treatment room)
  hero: pic("/images/hondaafushi/hondaafushi-hanging-chair-beach.webp", 1600, 1066, "A white hanging chair beneath palm trees on a sunny beach, Hondaafushi", "50% 55%"),
  intro: "Holiday packages across our places, by destination. Choose one and send an enquiry, and we'll confirm the details for your dates.",
};

export const offersPage = {
  title: "Offers and Packages · Citrine Hotels and Resorts",
  description: "Current offers and packages at Citrine's places to stay. Send an enquiry and we'll confirm the details for your dates.",
  h1: "Offers and packages",
  // its own photo (user, 2026-12-20), not the featured package's
  hero: pic("/images/medhufushi/medhufushi-aerial-island.webp", 1600, 900, "An aerial view of the island and its reef, with the water-villa jetties, Medhufushi", "50% 50%"),
  intro: "What we're offering now, across our places. Send an enquiry for any of them and we'll confirm the details for your dates.",
  steps: {
    heading: "How it works",
    items: [
      { title: "Choose", text: "Pick an offer or a package, or tell us what you have in mind." },
      { title: "Enquire", text: "Send us your dates and who is travelling. The offer's name goes with your enquiry." },
      { title: "We confirm", text: "We check with the place, then confirm what is included and the rate for your dates." },
    ],
  },
  ask: { heading: "Not sure which suits you?", text: "Tell us where and when, and we'll suggest the right stay.", cta: "Book now" },
  // only what the page itself does: no promises on combining offers, refunds or availability
  faqs: [
    { q: "How is the rate confirmed?", a: "Rates depend on your dates, your room and how many are travelling. Send an enquiry and we'll confirm the rate for you." },
    { q: "How do I take up an offer?", a: "Choose Enquire on the offer. Its name goes with your enquiry, and we'll confirm the details for your dates." },
    { q: "Do offers apply at every place?", a: "Each offer says where it applies. Some are for one place; others can apply at any of our places. Ask us which suits you." },
  ],
};
