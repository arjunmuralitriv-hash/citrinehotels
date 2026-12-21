/**
 * Homepage copy, loaded from copy/pages/home.md (reviewed by the copy session) with names from copy/naming.md.
 * Brand-level copy names no state and no count (docs/site-rules.md, brand scope); lists of places come from data/properties.ts.
 * Anything the copy marks as a CLIENT placeholder is left out, never rendered; lib/content.test.ts checks both.
 */
import { featureEntries } from "./features.ts";
import { placeGroups, type Property, type SiteImage } from "./properties.ts";
import type { Site } from "./content.ts";

export const seo = {
  title: "Citrine Hotels and Resorts · Lake, Forest and Hill Stays",
  description:
    "Hotels and resorts where the landscape comes first: by a lake, by the sea, in a forest, among tea hills. Tell us your dates and we will plan your stay.",
};

export const hero = {
  // copy/pages/home.md: the H1 carries the brand and is visually hidden (prototypes/revised-direction.html);
  // option A is the visible display line.
  h1: "Citrine Hotels and Resorts: places to stay, chosen by landscape",
  headline: "Many destinations. One feeling of belonging.",
};

export const intro = {
  heading: "About us",
  // Client's wording (2026-12-01).
  paragraphs: [
    "Citrine Hotels & Resorts brings together distinctive stays, each shaped by the places they call home.",
    "From the tranquil lakes of Wayanad and the forested landscapes of Nelliampathi to the sun-kissed shores of Johor, Malaysia, every property has its own character, inspired by its surroundings.",
    "Different settings. Different experiences. One enduring spirit of warm hospitality.",
  ],
  link: { label: "Our story", href: "/our-story" },
};

export const places = { heading: "Choose your landscape" };

export type WayToStay = { title: string; text: string; cta: string; href: string; image: SiteImage };

/** Images are the photographs that exist; the copy's alt suggestions describe photos not yet taken. */
export const waysToStay: WayToStay[] = [
  {
    title: "Family holidays",
    text: "Swimming pools, gardens and plenty of room for children to play. Mango Lantern offers a dedicated play area and picnic spots, while Wave and Vanya have pools with scenic views.",
    cta: "See offers and packages",
    href: "/offers",
    image: { src: "/images/wave/wave-aerial.webp", width: 1674, height: 940, alt: "Aerial view of the cottages and pools of Wave Water Front Resort above Karapuzha Lake, Wayanad", position: "50% 50%" },
  },
  {
    title: "Weddings and celebrations",
    text: "Lakeside and hillside settings for the occasions that matter. Share your preferred date and guest list, and we'll help you find a venue that fits.",
    cta: "Plan an event",
    href: "/weddings-and-events",
    image: { src: "/images/amritha/amritha-lawn-wedding-night.webp", width: 1672, height: 941, alt: "The garden lawn at Amritha Heritage set for a wedding ceremony at night, with rows of gold chairs facing a lit stage", position: "50% 55%" },
  },
  {
    title: "Teams and business",
    text: "Le Crown's business-class rooms in Vagamon and Neelagiri Heritage, conveniently located near Calicut Railway Station, offer comfortable settings for business travellers and team stays.",
    cta: "Plan an offsite",
    href: "/weddings-and-events/meetings",
    image: { src: "/images/lecrown/lecrown-dusk.webp", width: 1930, height: 815, alt: "Le Crown Hotel in Vagamon, lit at dusk", position: "48% 50%" },
  },
  {
    title: "Ayurveda and quiet",
    text: "Find time to slow down at Vishram Village, with its dedicated Ayurveda and yoga centres, or unwind with a spa experience at Wave.",
    cta: "Find a quiet stay",
    href: "/stays",
    image: { src: "/images/vishram/vishram-yoga-shala-class.webp", width: 2048, height: 1363, alt: "Guests at yoga in the open-sided shala at Vishram Village", position: "50% 55%" },
  },
];

/** One property's "One place, up close" story. `verify`: review-mode IDs (data/verify.ts) per paragraph, then for the chips. */
export type FeatureEntry = { slug: string; heading: string; title: string; paragraphs: string[]; thingsToDo: string[]; cta: string; image: SiteImage; verify?: string[]; verifyThings?: string };

export const feature: FeatureEntry = {
  slug: "vanya-nelliampathi",
  heading: "One place, up close: Vanya",
  title: "Wake up to birdsong in Nelliampathi",
  paragraphs: [
    "Set amidst the forests of Nelliampathi, high in the Western Ghats, Vanya offers a welcome escape from the pace of city life. Mornings begin with birdsong, cool mountain air and the quiet of the surrounding trees. Step out for a walk before breakfast and take in the beauty of the forest.",
    "Days here can be as active or as leisurely as you like. Head out on a jeep ride or jungle safari, go trekking, watch birds or explore a nearby tea estate. As evening sets in, gather around a campfire. Or simply spend the day by the pool.",
    "Vanya received both the SATA Award and the Metro Expedition Award for Best Jungle Resort/Lodge in 2022, followed by another SATA Award in 2023.",
  ],
  thingsToDo: ["Jungle safari", "Trekking", "Campfire evenings", "Tea estate walks", "Birdwatching", "Jeep rides"],
  cta: "Enquire about Vanya",
  image: { src: "/images/vanya/vanya-balcony-view.webp", width: 1536, height: 1024, alt: "View from a balcony at Vanya Holiday Resort, Nelliampathi, over the forest grounds, with a gazebo and garden paths among tall trees", position: "45% 50%" },
  verify: ["", "home:feature:activities", "home:feature:award"],
  verifyThings: "home:feature:activities",
};

/** Every property in turn, 30 seconds each (user, 2026-12-01), starting with Vanya. */
export const features: FeatureEntry[] = [feature, ...featureEntries];

export const proof = {
  heading: "Why guests come back",
  // no awards in this band (user, 2026-12-03); one review per open property, up to three, side by side
  quotesTitle: "In our guests' words",
  // Reproduced as captured (copy/pages/home.md). The client is asked for permission to show these names.
  // `rating` (1–5) shows as stars: only a rating the review itself carried, never assumed (docs/site-rules.md "Reviews"); the old
  // site showed none for these two, so they have none until the client gives the source and its rating [B-09].
  quotes: [
    {
      text: "My stay at Varkala Vishram Village was absolutely wonderful. The peaceful atmosphere, clean rooms, and friendly staff made it a perfect getaway. The excellent management by Citrine Hospitality Pvt Ltd truly reflects in the quality of service and overall experience.",
      name: "Sofia, traveller",
      property: "Vishram Village",
    },
    // Anubhav is not open yet (coming soon), so its review is not shown here (user, 2026-12-03)
    // the old site publishes this review cut off mid-word ("…stunning mountain sce", checked on citrinehotels.com,
    // 2026-12-03); shown as its first sentence, word for word, until the client sends the full text [B-09]
    {
      text: "Vanya Holiday Resort offers a wonderful experience in the middle of nature.",
      name: "Vinod Pillai",
      property: "Vanya Holiday Resort",
    },
  ] as { text: string; name: string; property: string; rating?: number }[],
};

export const plan = {
  heading: "Book now",
  title: "Tell us where and when. We'll do the rest.",
  text: "Share your travel plans with us, and a dedicated Citrine representative will take care of the next steps. We'll check your dates with your chosen property and get back to you with the available options and corresponding prices.",
};

export type Faq = { q: string; a: string };

const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}` : xs[0]);

/** "Citrine's collection includes properties across India, Malaysia and Spain. In India, Kerala: Wayanad, … and Varkala. In Malaysia, Johor: Lotus Desaru …", from the data. */
function whereAnswer(properties: Property[], soon: string[]) {
  // a place whose page is "coming soon" says so, so no answer engine lists it as open
  const named = (p: Property, s: string) => (soon.includes(p.slug) ? `${s} (coming soon)` : s);
  const groups = placeGroups(properties).map((g) => `In ${g.label}: ${list(g.properties.length > 1 ? g.properties.map((p) => named(p, p.place)) : g.properties.map((p) => named(p, p.name)))}.`);
  const countries = [...new Set(properties.map((p) => (p.country === "Maldives" ? "the Maldives" : p.country)))];
  return [`Citrine's collection includes properties across ${list(countries)}.`, ...groups].join(" ");
}

const whereQ = "Where are Citrine's hotels and resorts?";

/** The homepage FAQs as shown: the editable ones, with "Where are …" second, its answer built from the properties. */
export const homeFaqs = (properties: Property[], items: Faq[], soon: string[] = []): Faq[] => {
  const rest = items.filter((f) => f.q !== whereQ);
  return [...rest.slice(0, 1), { q: whereQ, a: whereAnswer(properties, soon) }, ...rest.slice(1)];
};

/** The editable homepage FAQs (the CMS's starting set). Every answer is a known fact; an answer still holding a placeholder would be left out. */
export const faqItems: Faq[] = [
  {
    q: "How do I book a stay with Citrine?",
    a: "Send us an enquiry with your preferred destination, travel dates and number of guests. You can also reach us by WhatsApp or phone. A dedicated Citrine representative will check your dates with the property and get back to you with the available options and prices.",
  },
  {
    q: "Which Citrine stay is best for families?",
    a: "Mango Lantern in Kollam is a great choice for families, with dedicated family rooms, an outdoor swimming pool, gardens and a children's play area. Wave Water Front Resort in Wayanad also offers a setting for family holidays, while Vanya Holiday Resort features a pool and a play area for children.",
  },
  {
    q: "Can Citrine host a wedding or a company offsite?",
    a: "Yes. Several Citrine properties offer settings for weddings, celebrations, meetings and corporate gatherings. Share your preferred dates, guest count and requirements, and our team will help you find a suitable venue. Wave Water Front Resort also lists weddings, retreats and corporate gatherings among its event offerings.",
  },
  {
    q: "Does any Citrine property have awards?",
    a: "Yes. Vanya Holiday Resort received the SATA Award and the Metro Expedition Award for Best Jungle Resort/Lodge in 2022, followed by the SATA Award again in 2023.",
  },
];

/** The copy's journal guides (later routes, copy/pages/journal-*.md). */
export const journal = {
  heading: "From the journal",
  links: [
    { title: "Things to do in Nelliampathi, and where to stay", href: "/journal/nelliampathi-travel-guide" },
    { title: "A weekend in Wayanad from Bengaluru", href: "/journal/bangalore-to-wayanad-weekend" },
    { title: "Kappil beach and the backwaters north of Varkala", href: "/journal/kappil-beach-varkala-guide" },
  ],
};

export const footer = {
  tagline: "Citrine Hotels and Resorts. Places to stay, each with its own landscape.",
  /** The closing statement beside the logo (brand-level: no place, no count). */
  statement: "Places to stay, each with its own landscape.",
  /** Shown only when the page exists (data/pages.ts sitePages); the rest wait for their pages. */
  events: [
    { label: "Overview", href: "/weddings-and-events" }, // the group is already headed "Weddings & Events" (user, 2026-12-07)
    { label: "Weddings", href: "/weddings-and-events/weddings" },
    { label: "Meetings and offsites", href: "/weddings-and-events/meetings" },
    { label: "Travel trade", href: "/travel-trade" },
  ],
  // Partner with us: general content until the client answers (research/partner-with-us-plan.md §7)
  /** Offers stand as their own group (user, 2026-12-05), not under Company. */
  offers: [{ label: "Offers and packages", href: "/offers" }, { label: "Holidays", href: "/holidays" }],
  company: [
    { label: "Our story", href: "/our-story" },
    { label: "Our team", href: "/our-team" },
    { label: "Partner with us", href: "/partner-with-us" },
    { label: "Careers", href: "/careers" },
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/contact" },
  ],
};

/**
 * Every text on the homepage that the CMS edits (one "Homepage" document; lib/cms falls back to this). Layout, styles
 * and the order of sections stay in code. Not here: the guest quotes (reviews are never written or edited, so they stay
 * as captured), the journal's planned guides (routes not built yet) and the navigation (its structure is the site's).
 */
export const homeCopy = {
  seo,
  hero,
  intro,
  places: {
    heading: places.heading,
    explore: "Explore",
    enquire: "Enquire",
    ask: { title: "Not sure where to go? Tell us where and when. We’ll help you find the right stay.", cta: "Tell us your plans" },
  },
  ways: { heading: "Ways to stay", items: waysToStay },
  offers: { heading: "Offers and packages", all: "See all offers and packages" },
  feature: { heading: "One place, up close", entries: features },
  proof: { heading: proof.heading },
  plan,
  questions: { heading: "Questions" },
  journal: { heading: journal.heading },
  footer: { statement: footer.statement, events: footer.events, offers: footer.offers, company: footer.company, titles: { events: "Weddings & Events", offers: "Offers & Packages", company: "About" } },
};
export type HomeCopy = typeof homeCopy;

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

/**
 * The top-level labels (DESIGN.md §9.1). "About" is a menu only (user, 2026-12-07): one word for what it holds, no page
 * of its own. Review meeting, 2026-12-18 (Prasad M): Home first, Holidays as its own header (holiday packages, also
 * under Offers & Packages), and Testimonials as a menu of the places with reviews, each opening that place's reviews.
 */
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Stays", href: "/stays" },
  // shown only while a holiday package is live (data/offers.ts `holiday`)
  { label: "Holidays", href: "/holidays" },
  { label: "Weddings & Events", href: "/weddings-and-events" },
  // user, 2026-12-03; shown only while /offers has something live (data/offers.ts)
  { label: "Offers & Packages", href: "/offers" },
  // user, 2026-12-13; content to follow from the client
  { label: "Citrine Rewards", href: "/rewards" },
  // a menu only: its items are the places with reviews (SiteData `reviewed`), filled in by shownNavFor
  { label: "Testimonials", href: "" },
  { label: "About", href: "", children: [{ label: "Our Story", href: "/our-story" }, { label: "Our Team", href: "/our-team" }, { label: "Partner with us", href: "/partner-with-us" }, { label: "Careers", href: "/careers" }] },
  { label: "Contact", href: "/contact" },
];

export type ShownNavItem = { label: string; href: string | null; children: { label: string; href: string }[] };

/**
 * The nav as the header and the mobile menu show it: built from data/pages.ts so it never links to a page that does not
 * exist yet. A missing page keeps its label (as the opener of its menu) but loses its link; missing children are left
 * out. Stays lists the properties that have a page; Testimonials the ones with reviews, each to its Reviews section;
 * Contact points to the footer's contact band until /contact exists.
 */
export const shownNavFor = ({ properties, pageExists, pagePath, reviewed }: Pick<Site, "properties" | "pageExists" | "pagePath" | "reviewed">): ShownNavItem[] =>
  nav
    .map((l) => ({
      label: l.label,
      href: pageExists(l.href) ? l.href : l.label === "Contact" ? "#site-footer" : null,
      children:
        l.label === "Stays"
          ? properties.flatMap((p) => (pagePath(p) ? [{ label: p.name, href: pagePath(p)! }] : []))
          : l.label === "Testimonials"
            ? properties.flatMap((p) => (reviewed.includes(p.slug) && pagePath(p) ? [{ label: p.name, href: `${pagePath(p)}#reviews` }] : []))
            : (l.children ?? []).filter((c) => pageExists(c.href)),
    }))
    .filter((l) => l.href || l.children.length);

