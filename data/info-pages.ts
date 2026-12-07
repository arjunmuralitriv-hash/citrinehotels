import { contact } from "../config/contact.ts";

/**
 * Two brand-level pages built from the same parts (components/InfoPage.tsx), as typed copy so they can move to a CMS:
 * - Partner with us (user, 2026-12-05): general content until the client answers research/partner-with-us-plan.md §7.
 * - Our Story (user, 2026-12-05): "the marketable parts" of content/external/citrine-company-research.md §9 and the due
 *   diligence (content/external/prasad-manjali-due-diligence.md), confirmed facts only. No founding year, awards, counts
 *   in copy, "leading", or role lines (CLAUDE.md); counts come from data on the page.
 */
export type InfoSection =
  | { kind: "text"; heading: string; paragraphs: string[] }
  /** `style`: "numbered" (a numbered list of services) or "panels" (grey panels side by side, for options to compare). */
  | { kind: "cards"; heading: string; intro?: string; style?: "numbered" | "panels"; items: { title: string; text: string; link?: { label: string; href: string } }[] }
  | { kind: "steps"; heading: string; items: { title: string; text: string }[] }
  | { kind: "places"; heading: string; intro: string }
  /** The directors' cards from the team (every member whose title names a director), linking to their profiles. */
  | { kind: "team"; heading: string; intro?: string; link?: { label: string; href: string } }
  | { kind: "ask"; heading: string; text: string; cta: { label: string; href: string } | "enquire" };

export type InfoPage = {
  path: string;
  seo: { title: string; description: string };
  eyebrow: string;
  h1: string;
  intro: string;
  hero: { src: string; position?: string };
  /** A button in the hero. */
  heroCta?: { label: string; href: string };
  /** A strip of figures under the hero, counted from the places (never typed in: CLAUDE.md). */
  figures?: boolean;
  sections: InfoSection[];
};

// owner enquiries go to the main inbox until the client names an owner contact (plan §7, question 5)
const ownerMail = `mailto:${contact.email}?subject=${encodeURIComponent("Partnering with Citrine")}`;

export const partnerPage: InfoPage = {
  path: "/partner-with-us",
  seo: {
    title: "Partner with Citrine Hotels and Resorts · For hotel and resort owners",
    description: "Own a hotel or resort, or building one? Citrine looks after properties for their owners: guests, team, sales and the day to day. Start a conversation.",
  },
  eyebrow: "Partner with Citrine · For owners",
  h1: "Your hotel, in good hands",
  intro: "Own a hotel or resort, or building one? Citrine looks after properties on behalf of their owners: the guests, the team, the sales and the day to day, so your property is cared for and full.",
  // Le Crown at dusk: a Citrine hotel at its best, for owners (user, 2026-12-05: "change the hero picture")
  hero: { src: "/images/lecrown/lecrown-dusk-lit.webp", position: "60% 50%" },
  heroCta: { label: "Start a conversation", href: ownerMail },
  figures: true,
  sections: [
    {
      kind: "cards",
      heading: "Who we work with",
      items: [
        { title: "Hotels and resorts already open", text: "Properties that want more guests, steadier results or a fresh start with a new team behind them." },
        { title: "Properties being built", text: "Owners planning an opening, who want the hotel ready for its first guests from the first day." },
        { title: "Heritage and boutique places", text: "Houses, estates and small hotels with a character of their own that deserves to be kept." },
        { title: "Wherever your property is", text: "Tell us where it is. Our places already reach across more than one country." },
      ],
    },
    {
      kind: "cards",
      heading: "What Citrine takes on",
      style: "numbered",
      items: [
        { title: "Running the property", text: "The day-to-day: the team, the standards and the guest’s stay from arrival to departure." },
        { title: "Sales and marketing", text: "Bringing guests in through our own sales and marketing, and the places our guests already book." },
        { title: "Central reservations", text: "Enquiries answered by our reservations team, by phone, WhatsApp and email." },
        { title: "Weddings, events and MICE", text: "Selling and planning weddings, conferences, offsites and incentive trips at your property." },
        { title: "Food and wellness", text: "Restaurant concepts, and Ayurveda, yoga and wellness programmes where they suit the place." },
      ],
    },
    {
      kind: "cards",
      heading: "Ways to work together",
      intro: "Every property is different, so we agree the right arrangement with each owner. Most begin with one of these.",
      style: "panels",
      items: [
        { title: "Full management", text: "Citrine runs the property day to day. You keep the ownership, and the decisions that are yours." },
        { title: "Sales and marketing", text: "You run the property; Citrine brings the guests and the events." },
        { title: "Pre-opening support", text: "From plans to the first guest: the concept, the team and the launch." },
      ],
    },
    {
      kind: "steps",
      heading: "How it works",
      items: [
        { title: "Tell us about your property", text: "Where it is, its stage and what you are looking for." },
        { title: "We visit", text: "We see the property, meet you and understand the place." },
        { title: "A proposal", text: "What we would do, how we would work together, and the terms." },
        { title: "Handover or opening", text: "We take it on and welcome the first guests with you." },
      ],
    },
    { kind: "places", heading: "See our places", intro: "Some of the places guests know us for." },
    {
      kind: "ask",
      heading: "Start a conversation",
      text: `Tell us about your property: where it is, its stage and what you are looking for. We treat what you share in confidence, and reply ${contact.replyTime}.`,
      cta: { label: "Write to us", href: ownerMail },
    },
  ],
};

export const storyPage: InfoPage = {
  path: "/our-story",
  seo: {
    title: "Our Story · Citrine Hotels and Resorts",
    description: "Citrine is a hospitality company from Thiruvananthapuram that looks after hotels and resorts and welcomes guests to places with a landscape of their own.",
  },
  eyebrow: "Our story",
  // the company's own line from its 2022 site (research §5); the client may confirm or replace it (research §9, question 7)
  h1: "Hospitality beyond borders",
  intro: "Citrine is a hospitality company from Thiruvananthapuram. We look after hotels and resorts, and welcome guests to places that each have a landscape of their own: lakes and forests, hills and tea country, city streets, beaches and islands.",
  hero: { src: "/images/vanya/vanya-exterior.webp", position: "55% 40%" },
  figures: true,
  sections: [
    {
      kind: "text",
      heading: "Where it began",
      paragraphs: [
        "Citrine began in Thiruvananthapuram in 2018, founded by Prasad Manjali, our CEO and Managing Director, and Samson Benedict, our COO and Director.",
        // the client asked for both in the history (2026-12-07); facts from content/external/citrine-company-research.md [BK], §5
        "In December 2019, with KIMS Healthcare, we launched KIMS Health First: medical travel for visitors from overseas, with health check-ups at KIMS. Our own food brand, Eat by Citrine, followed, with outlets in Thiruvananthapuram, Wayanad and Nelliampathy.",
        // a statement of belief for the client to approve, not a historical claim (content/CLIENT-GAPS-story.md)
        "We believe a hotel is at its best when the people looking after it care for it as its owners do. That shapes how we work, from the welcome at the door to the way each stay is planned.",
      ],
    },
    {
      kind: "text",
      heading: "What we do",
      paragraphs: [
        "We look after hotels and resorts on behalf of the people who own them: welcoming guests, leading the teams, keeping the standards, and filling rooms through our own sales, marketing and central reservations.",
        "Our home is Thiruvananthapuram. Our places reach further, from forest retreats and lakeside resorts to heritage houses and islands, in more than one country.",
      ],
    },
    {
      kind: "cards",
      heading: "More than a place to stay",
      items: [
        { title: "Stays", text: "Places chosen for their setting, from forest retreats and lakeside resorts to heritage hotels and island villas.", link: { label: "See our places", href: "#places" } },
        { title: "Weddings and events", text: "Weddings, conferences, offsites and incentive trips, planned and arranged wherever they need to be.", link: { label: "Weddings & Events", href: "/weddings-and-events" } },
        { title: "Wellness", text: "Ayurveda, yoga and wellness retreats, for stays that leave you rested." },
        { title: "For owners", text: "A partner for owners who want their hotel or resort looked after and full.", link: { label: "Partner with us", href: "/partner-with-us" } },
      ],
    },
    {
      kind: "team",
      heading: "Our leadership",
      intro: "Prasad Manjali, our CEO and Managing Director, is also Secretary General of the South Kerala Hoteliers Forum, working with hoteliers across the region on the future of hospitality.",
      link: { label: "Meet the whole team", href: "/our-team" },
    },
    { kind: "places", heading: "Our places", intro: "Each with its own landscape." },
    { kind: "ask", heading: "Plan your stay", text: `Tell us where and when, and our team will reply ${contact.replyTime}.`, cta: "enquire" },
  ],
};
