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
  /** The open positions (data/jobs.ts, or the CMS's job openings); `empty` shows when none is open. */
  | { kind: "jobs"; heading: string; intro?: string; empty: string }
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
    description: "Own a hotel or resort, or preparing to open one? Citrine works alongside owners to manage operations, strengthen sales and create better guest experiences. Let's explore a partnership.",
  },
  // copy: the client's text (user, 2026-12-08); the portfolio list is the places' own data, never typed in
  eyebrow: "Partner with Citrine",
  h1: "A stronger future for your property.",
  intro: "You have built a property with potential. Citrine brings the hospitality experience, operational expertise and commercial approach to help it reach that potential.",
  hero: { src: "/images/brand/partner-handshake-hands.webp", position: "50% 45%" },
  heroCta: { label: "Let’s explore a partnership", href: ownerMail },
  figures: true,
  sections: [
    {
      kind: "cards",
      heading: "Who we work with",
      intro: "Whether you own an established hotel, are preparing for your first opening or are looking to reposition a distinctive property, we work alongside owners to manage operations, strengthen sales and create better guest experiences.",
      items: [
        { title: "Established hotels and resorts", text: "A property can have a good location and strong potential, yet still need a fresh approach to operations, sales or guest experience. We work with owners looking to improve performance, attract more guests or bring renewed direction to their property." },
        { title: "New developments and upcoming openings", text: "The work begins well before the first guest arrives. We support owners through the pre‑opening process, helping shape the concept, prepare the team and bring the property to market." },
        { title: "Heritage hotels and boutique properties", text: "Some properties have a character that cannot be replicated. We work with distinctive homes, estates and boutique hotels to develop their hospitality potential while respecting what makes them special." },
        // shortcut: the countries are typed here (client copy); update this line when the portfolio reaches a new country
        { title: "Properties across destinations", text: "Our portfolio spans India, the Maldives, Malaysia and Spain. If you have a property in another destination, tell us about it. We can discuss whether it is a suitable fit for our operations and capabilities." },
      ],
    },
    {
      kind: "cards",
      heading: "What we bring to your property",
      intro: "Hospitality management goes beyond looking after rooms. It means bringing the different parts of a property together, from the guest experience to the business behind it.",
      style: "numbered",
      items: [
        { title: "Property management", text: "Day‑to‑day operations, team coordination, service standards and the overall guest experience, from arrival to departure." },
        { title: "Sales and marketing", text: "A structured approach to reaching guests, building demand and promoting your property through Citrine’s sales and marketing channels." },
        { title: "Central reservations", text: "A dedicated reservations team handling guest enquiries through phone, WhatsApp and email, helping turn interest into bookings." },
        { title: "Weddings, events and MICE", text: "Opportunities to attract a wider range of business through weddings, celebrations, conferences, corporate retreats and incentive travel." },
        { title: "Food, Ayurveda and wellness", text: "Developing restaurant concepts and wellness offerings, including Ayurveda and yoga programmes, where they complement the property’s setting and positioning." },
      ],
    },
    {
      kind: "cards",
      heading: "Choose the right partnership",
      intro: "There is no single operating model for every property. We work with owners to identify an arrangement that reflects their objectives, the property’s requirements and the level of involvement they want to retain.",
      style: "panels",
      items: [
        { title: "Full management", text: "Your property. Our management. Citrine takes responsibility for the property’s day‑to‑day management, including operations, team coordination, service standards and the guest experience. You retain ownership, with key decisions and responsibilities agreed as part of the management arrangement." },
        { title: "Sales and marketing", text: "You run the property. We help bring in the business. For owners who prefer to manage their own operations, Citrine can support the commercial side of the business through sales, marketing, reservations and event opportunities." },
        { title: "Pre‑opening support", text: "From development plans to your first guests. Preparing a property for its opening takes more than completing the building. We work with owners on the concept, operational preparation, team readiness and launch, helping establish the foundations for a successful opening." },
        // user, 2026-12-08: "Projects" means a renovation or a new hotel being built; wording drafted from that, for the client to confirm
        { title: "Projects", text: "Renovations and new builds. Whether you are renovating an existing hotel or building a new one, we work with you through the project, bringing a hotel operator’s view to the plans so the finished property is ready to welcome guests." },
      ],
    },
    {
      kind: "steps",
      heading: "From first conversation to partnership",
      items: [
        { title: "Tell us about your property", text: "Share its location, size, current status and what you want to achieve. Whether it is already operating or still under development, we would like to understand the opportunity." },
        { title: "Let’s see the property", text: "We arrange a visit to understand the property, its surroundings, facilities and operational requirements, and to meet with you." },
        { title: "Receive a proposal", text: "We put forward a partnership proposal outlining the recommended approach, scope of work and commercial terms." },
        { title: "Begin the partnership", text: "Once the arrangement is agreed, we work towards the management transition or opening, with the aim of bringing the property into operation under the agreed plan." },
      ],
    },
    {
      kind: "places",
      heading: "A growing portfolio across destinations",
      intro: "From hills and coastlines in India to island resorts in the Maldives, beachfront hospitality in Malaysia and wellness retreats in Spain, our portfolio reflects a range of property types and guest experiences.",
    },
    {
      kind: "ask",
      heading: "Let’s talk about your property",
      text: `A conversation is the best place to start. Tell us where your property is, whether it is already operating or under development, and what you are looking for in a hospitality partner. Our team will review the details and get back to you. Your enquiry will be treated in confidence. We aim to respond ${contact.replyTime}.`,
      cta: { label: "Start a conversation", href: ownerMail },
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
  intro: "It began in Thiruvananthapuram in 2016, with two people and a belief about how hotels should be looked after. Since then it has taken us to forests and lakes, hill towns and tea country, heritage houses, beaches and islands, and across borders.",
  hero: { src: "/images/brand/hospitality-lobby.webp", position: "50% 50%" },
  figures: true,
  // Storytelling (user, 2026-12-07: "something people would love to read"), built only from sourced facts:
  // content/external/citrine-company-research.md and content/external/prasad-manjali-due-diligence.md. Gaps: CLIENT-GAPS-story.md
  sections: [
    {
      kind: "text",
      heading: "Where it began",
      paragraphs: [
        "In 2016, Mr Prasad Manjali and Mr Samson Benedict started Citrine in Thiruvananthapuram, and in September 2018 they set it up as Citrine Hospitality Ventures. They started with one conviction, and it still shapes everything we do.",
        // a statement of belief for the client to approve, not a historical claim [ST-01]
        "A hotel is at its best when the people looking after it care for it as its owners do. So that is how we work: we welcome the guests, lead the teams, keep the standards, and fill the rooms through our own sales, marketing and reservations, on behalf of the people who own each place.",
      ],
    },
    {
      kind: "steps",
      heading: "The story so far",
      items: [
        { title: "2016 · A beginning", text: "Two founders in Thiruvananthapuram, with a plan to look after hotels and resorts the way their owners would." },
        // [BK], Brand Kerala, Dec 2019; the client asked for it in the history (2026-12-07)
        { title: "2019 · Care beyond the room", text: "With KIMS Healthcare we launched KIMS Health First, inviting visitors from overseas to Thiruvananthapuram for health check-ups at KIMS." },
        // [TNL], Tourism News Live, Aug 2020
        { title: "2020 · Standing by our people", text: "When the pandemic closed hotels, Mr Prasad Manjali spoke up for the people who keep them running, asking for loan moratoriums and wage support for hospitality staff, and making the case that Wayanad would be the first destination in the state to recover." },
        // [IMP] Dec 2020; outlets from the 2022 site [W-home2022]
        { title: "2020 · Our own kitchen", text: "Eat by Citrine, our own food brand, began serving in Thiruvananthapuram, with outlets later in Wayanad and Nelliampathy." },
        // the 2022 site [W-home2022]: the tagline and the divisions
        { title: "2022 · Hospitality beyond borders", text: "We gave ourselves a line to live up to, and grew to match it: weddings, conferences and incentive trips, wellness and health travel, and food, alongside the stays." },
        // SATA 2022 official winners list (Silver, India (South)); the company category settled by the user, 2026-12-08
        { title: "2022 · Recognised", text: "At the South Asian Travel Awards in the Maldives, Citrine Hospitality Ventures won Silver as Leading Hospitality Company for India (South), and Vanya won Silver as Leading Wildlife Lodge, Tented Camp." },
        // PTI, 25 Sep 2023 (chief coordinator; the user confirmed he was there, 2026-12-08); SATA 2023 official winners list. Awards to properties no longer ours are left out (to confirm with the client)
        { title: "2023 · Bringing the trade together", text: "Mr Prasad Manjali was chief coordinator of the first Global Travel Market in Thiruvananthapuram, which brought travel buyers from around the world to meet local hosts. The same autumn, Vanya won Silver again at the South Asian Travel Awards." },
        // [W-dest2024]: Torres de Selma and Lotus Desaru in the menu by August 2024
        { title: "2024 · Further afield", text: "Places in Spain and Malaysia joined ours: an estate in the Catalan countryside, and a beach resort on the coast of Johor." },
        // [ME] Sep 2025 (SKHF); KTM Society committee 2025-27 (unverified search snippets; user, 2026-12-07, asked for it) [ST-07]
        { title: "2025 · For the whole industry", text: "As Secretary General of the South Kerala Hoteliers Forum, Mr Prasad Manjali welcomed hoteliers to the Hospitality Human Resources Conclave in Thiruvananthapuram, and he serves on the committee of the Kerala Travel Mart Society, which brings the world's travel trade to Kerala." },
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
      intro: "Citrine is still led by the people who started it, with a board and a team that has grown around them. Get to know them.",
      link: { label: "Meet the whole team", href: "/our-team" },
    },
    { kind: "places", heading: "Our places", intro: "Each with its own landscape." },
    { kind: "ask", heading: "Plan your stay", text: `Tell us where and when, and our team will reply ${contact.replyTime}.`, cta: "enquire" },
  ],
};

// applications go to the main inbox until the client names a careers address; no openings are listed until the client sends them
const careersMail = `mailto:${contact.email}?subject=${encodeURIComponent("Careers at Citrine")}`;

/** Careers (user, 2026-12-08): open positions come from the CMS's job openings (data/jobs.ts), each with a deadline; the page
 *  also takes CVs at any time. No pay or benefits are stated. */
export const careersPage: InfoPage = {
  path: "/careers",
  seo: {
    title: "Careers · Citrine Hotels and Resorts",
    description: "Work with Citrine Hotels and Resorts: in our hotels and resorts, or with the central team in reservations, sales and events. Send us your CV.",
  },
  eyebrow: "Careers",
  h1: "Work with us",
  intro: "Every stay is made by people: the ones who welcome guests, cook for them, look after their rooms and plan their journeys. If you care about guests and about doing things well, we would like to hear from you.",
  hero: { src: "/images/lecrown/lecrown-lobby.webp", position: "50% 50%" },
  heroCta: { label: "Send your CV", href: careersMail },
  sections: [
    {
      kind: "jobs",
      heading: "Open positions",
      intro: "The roles open now, each with the last day to apply.",
      empty: "There are no open positions just now. We still read every CV we receive, and keep it in mind for the right role.",
    },
    {
      kind: "cards",
      heading: "Where you could work",
      items: [
        { title: "In our hotels and resorts", text: "Welcoming guests, running the front office, looking after rooms, serving in the restaurant and cooking in the kitchen." },
        { title: "With the central team", text: "Answering guests in reservations, and working in sales, marketing and events, from our office in Thiruvananthapuram.", link: { label: "Meet the team", href: "/our-team" } },
        { title: "In events", text: "Planning and running weddings, conferences, offsites and incentive trips with our events team." },
        { title: "In wellness", text: "Ayurveda, yoga and wellness programmes, at the places that offer them." },
      ],
    },
    {
      kind: "steps",
      heading: "How to apply",
      items: [
        { title: "Send your CV", text: "Email it to us, with a few lines about yourself." },
        { title: "Tell us what you are looking for", text: "The kind of work, and the places or cities that suit you." },
        { title: "We read every application", text: "When a role fits what you are looking for, we will be in touch." },
      ],
    },
    { kind: "places", heading: "Our places", intro: "Where our teams welcome guests." },
    {
      kind: "ask",
      heading: "Send us your CV",
      text: "Write to us with your CV and the kind of work you are looking for. We keep what you send in confidence.",
      cta: { label: "Email your CV", href: careersMail },
    },
  ],
};
