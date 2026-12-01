/**
 * Event venues, from copy/events-venues.md (reviewed 2026-12-01). Only confirmed facts: every client question there stays
 * out, a field left out is not shown, and a missing capacity reads "Ask us". A property with no entry here is not a
 * featured venue and never appears in the finder. Never work out a capacity from a floor area. No role line on a card.
 */
import { contact, type Phone } from "../config/contact.ts";
import { properties, type Property, type SiteImage } from "./properties.ts";

export const occasions = {
  wedding: "Weddings",
  celebration: "Celebrations",
  meeting: "Meetings",
  conference: "Conferences",
  offsite: "Offsites",
  incentive: "Incentive trips",
  retreat: "Retreats",
} as const;
export type Occasion = keyof typeof occasions;
export const weddingOccasions: Occasion[] = ["wedding", "celebration"];
export const businessOccasions: Occasion[] = ["meeting", "conference", "offsite", "incentive", "retreat"];

export type EventSpace = { name: string; note?: string; size?: string; capacity?: { label: string; value: number } };
/** A venue's paragraph and call to action on the weddings or meetings page (copy/pages/weddings.md, meetings-and-events.md). */
export type VenueBlurb = { text: string; cta: string };

export type EventVenue = {
  slug: Property["slug"];
  occasions: Occasion[];
  spaces: EventSpace[];
  /** Drives the guest filter and the "Capacity" line; absent = "Ask us". */
  largestConfirmed?: { label: string; value: number };
  roomsOnSite?: number;
  /** Short confirmed lines; a card shows the first four. */
  facts: string[];
  /** "At a glance" cells; absent = "Ask us". */
  glance: { weddings?: string; meetings?: string; retreats?: string };
  blurb: { weddings?: VenueBlurb; meetings?: VenueBlurb };
  /** The card's photograph, where an event photo beats the property's main image. */
  image?: SiteImage;
  /** The venue's own enquiry line; absent = the central desk. */
  phone?: Phone;
  source: string;
};

/** In the site's north-to-south order within each country (finderVenues sorts by the property list). */
export const eventVenues: EventVenue[] = [
  {
    slug: "wave-water-front-resort-wayanad",
    occasions: ["wedding", "celebration", "retreat", "offsite"],
    spaces: [],
    facts: ["Hosts weddings, retreats and corporate gatherings", "Above Karapuzha Lake", "An infinity pool and a spa", "Rooms with private balconies"],
    glance: { weddings: "Yes", meetings: "Yes", retreats: "Yes" },
    blurb: {
      weddings: { text: "Wave hosts weddings above Karapuzha Lake, with an infinity pool for the evening and rooms with balconies for your guests.", cta: "Plan your wedding here" },
      meetings: { text: "Wave hosts retreats and corporate gatherings above Karapuzha Lake, with an infinity pool, a spa and a gym for early starts.", cta: "Plan your offsite here" },
    },
    source: "content/ (the old site's Wave draft pages)",
  },
  {
    slug: "amritha-heritage-thiruvananthapuram",
    occasions: ["wedding", "celebration", "meeting", "conference"],
    spaces: [
      { name: "The Garden Lawn", note: "Under old trees; part of the 300 outdoor covers" },
      { name: "The Cobblestone Courtyard", note: "The round forecourt; part of the 300 outdoor covers" },
      { name: "The Central Hall", note: "Indoor, lit by courtyards" },
      { name: "Kohinoor Restaurant & Lounge", capacity: { label: "covers", value: 50 } },
      { name: "The Boardroom", capacity: { label: "people", value: 10 } },
    ],
    largestConfirmed: { label: "outdoor covers", value: 300 },
    roomsOnSite: 5,
    facts: [
      "Outdoor space for 300 covers",
      "A boardroom for 10",
      "Kohinoor Restaurant & Lounge, 50 covers",
      "5 heritage rooms",
      "The Central Hall and the Cobblestone Courtyard",
      "In-house catering by Kohinoor",
      "Decorated mandap and bridal preparation on request",
      "1 km from Thiruvananthapuram Central railway station; 10 km from the airport",
    ],
    glance: { weddings: "Yes", meetings: "Boardroom for 10; conferences" },
    blurb: {
      weddings: {
        text: "A house built in the early 1900s as Essenden Bungalow, now restored, in a garden in Thycaud, 1 km from Thiruvananthapuram Central. Outdoor space for 300 covers across the Garden Lawn and the Cobblestone Courtyard, the Central Hall indoors, Kohinoor Restaurant & Lounge for 50, and 5 heritage rooms for the family. For a half day or a full day, inside, outside or both.",
        cta: "Plan your wedding here",
      },
      meetings: {
        text: "A boardroom for 10, the Central Hall for conferences and seminars, and outdoor space for 300 covers for the dinner afterwards. Wi-Fi, air conditioning, parking and in-house catering. 5 heritage rooms for visiting guests. It is 1 km from Thiruvananthapuram Central and the bus terminal, and 10 km from the airport.",
        cta: "Plan your meeting here",
      },
    },
    image: {
      src: "/images/amritha-lawn-wedding-night.webp",
      width: 1672,
      height: 941,
      alt: "The garden lawn at Amritha Heritage set for a wedding at night, with a floral stage and rows of gold chairs",
      position: "50% 55%",
    },
    phone: contact.mobiles[2],
    source: "content/external/amritha-heritage.md (the client update block wins over the brochure)",
  },
  {
    slug: "lotus-desaru-beach-resort",
    occasions: ["wedding", "celebration", "meeting", "conference", "incentive", "offsite"],
    // Sizes from the resort's site; no capacities are published.
    spaces: [
      { name: "Seaview", size: "58.60 × 24.0 m" },
      { name: "Sunflower", size: "46.90 × 52.10 m" },
      { name: "Orchid", size: "23.60 × 52.10 m" },
      { name: "Rose", size: "23.60 × 52.10 m" },
      { name: "Ballroom", size: "27.7 × 28.5 m", note: "Stage lights, LED screen, PA" },
      { name: "Lian Hua", size: "21.45 × 23.30 m" },
      { name: "Bougainvillea", size: "22.60 × 14.70 m" },
      { name: "Thamarai", size: "23.45 × 14.30 m" },
      { name: "Dahlia", size: "14.30 × 8.20 m" },
      { name: "Lavender", size: "14.60 × 6.40 m" },
      { name: "Carnation", size: "9.10 × 7.10 m" },
      { name: "Jasmine", size: "10.3 × 5.3 m" },
      { name: "Lily", size: "10.3 × 5.3 m" },
    ],
    roomsOnSite: 793,
    facts: [
      "13 halls, from meeting rooms to a ballroom with stage lights, an LED screen and a PA system",
      "793 apartments, suites and penthouses",
      "On the beach, with the SPLASH water park and eight restaurants",
      "Team building: treasure hunts, archery, paintball",
      "About 10 to 12 minutes from the Desaru Coast ferry terminal (ferry from Singapore, Thursday to Sunday)",
    ],
    glance: { weddings: "Yes", meetings: "13 halls and a ballroom", retreats: "Yes, with team building" },
    blurb: {
      weddings: {
        text: "A beach resort that welcomes weddings and family reunions, with 13 halls including a ballroom with stage lighting and an LED screen. Its suites have up to four bedrooms and sleep as many as 8, so whole families can stay together, and it is a ferry ride from Singapore.",
        cta: "Plan your wedding here",
      },
      meetings: {
        text: "Thirteen halls, from small meeting rooms to a ballroom with stage lighting, an LED screen and a PA system, on Desaru's beach. There are 793 suites and apartments for the group, eight restaurants, and team building with treasure hunts, archery and paintball. A ferry runs from Singapore Thursday to Sunday.",
        cta: "Plan your event here",
      },
    },
    source: "content/external/lotus-desaru.md",
  },
  {
    // No role line on a venue card; the property's own line is "An associated property of Citrine Hotels and Resorts".
    slug: "torres-de-selma-catalonia",
    occasions: ["retreat", "offsite", "meeting"],
    spaces: [{ name: "Practice room", note: "Above the restaurant" }],
    roomsOnSite: 8,
    facts: [
      "The whole estate for your group",
      "8 bedrooms",
      "A practice room above the restaurant",
      "Plant-based meals, Ayurvedic treatments, a pond and a sauna",
      "About an hour from Barcelona and Reus airports",
      "Adults only (18 and over)",
    ],
    glance: { meetings: "Practice room", retreats: "Exclusive hire for retreats" },
    blurb: {
      meetings: {
        text: "For a leadership or coaching retreat, take the whole estate: 8 bedrooms, a practice room above the restaurant, plant-based meals, treatments, a pond and a sauna, an hour from Barcelona and Reus airports. Adults only.",
        cta: "Plan your retreat here",
      },
    },
    source: "content/external/torres-de-selma.md",
  },
];

export type FinderVenue = { venue: EventVenue; property: Property };
/** Featured venues in property order (country, region, north to south), optionally only those with one of `of`. */
export const finderVenues = (of?: Occasion[]): FinderVenue[] =>
  properties.flatMap((property) => {
    const venue = eventVenues.find((v) => v.slug === property.slug);
    return venue && (!of || venue.occasions.some((o) => of.includes(o))) ? [{ venue, property }] : [];
  });

/** The finder's guest bands (copy/pages/weddings-and-events.md). "Not sure yet" filters nothing. */
export const guestBands = [
  { label: "Up to 10", min: 1 },
  { label: "11–50", min: 11 },
  { label: "51–150", min: 51 },
  { label: "151–300", min: 151 },
  { label: "More than 300", min: 301 },
];
/** A venue drops out of a band only when its confirmed capacity is below the band; with none confirmed it always stays. */
export const fitsBand = (v: EventVenue, min: number) => !v.largestConfirmed || v.largestConfirmed.value >= min;

/** The finder's occasion filter: each option matches a set of occasions. */
export const occasionFilters: { label: string; of: Occasion[] }[] = [
  { label: "Wedding", of: ["wedding"] },
  { label: "Celebration", of: ["celebration"] },
  { label: "Meeting or conference", of: ["meeting", "conference"] },
  { label: "Offsite or retreat", of: ["offsite", "retreat"] },
  { label: "Incentive trip", of: ["incentive"] },
];

export const capacityLine = (v: EventVenue) => (v.largestConfirmed ? `${v.largestConfirmed.value} ${v.largestConfirmed.label}` : "Ask us");
/** "Weddings, celebrations and retreats". */
export const occasionLine = (v: EventVenue) => {
  const xs = v.occasions.map((o, i) => (i ? occasions[o].toLowerCase() : occasions[o]));
  return xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs[0];
};
/** What a hub card lists: the first four confirmed facts. */
export const cardFacts = (v: EventVenue) => v.facts.slice(0, 4);
