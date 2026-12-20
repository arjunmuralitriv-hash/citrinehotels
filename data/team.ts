/**
 * Our Team. The first four are the directors listed under "Meet the Team" on the old Our Story page; the others, and the
 * order, are the user's list (2026-12-05). Titles use "and" (copy/naming.md). A member with no `title` has no role from
 * the client yet: the card and profile show none, and content/CLIENT-GAPS-team.md asks for it. `bio` holds only facts
 * already on the site (data/info-pages.ts, Our Story); it renders only when filled.
 */
import type { SiteImage } from "./properties";
import type { Faq } from "./home";

export type TeamMember = {
  slug: string;
  name: string;
  /** Left out until the client gives one (never guessed). */
  title?: string;
  role?: string;
  bio?: string[];
  /** Which heading on Our Team the member sits under (`teamGroups`); without one, they come last under "The team". */
  group?: TeamGroup;
  /** Shown in a 4 : 5 portrait frame, anchored to the top (`position`). Today 1600 × 909 landscape files from the current site; portrait replacements are coming (user, 2026-12-04). Without one, the card shows the initials. */
  photo?: SiteImage;
};

/**
 * Our Team runs by hierarchy, one titled grid per group, in this order (user, 2026-12-19; 2026-12-20): Leadership (the
 * CEO and MD, and the Joint MD), the directors and corporate managers, then the staff, with the unit heads in their own
 * group after the staff.
 */
export const teamGroups = ["Leadership", "Executive Director", "Corporate team", "Sales and Marketing", "Reservations", "Accounts", "Unit heads"] as const;
export type TeamGroup = (typeof teamGroups)[number];

export const teamPage = {
  title: "Citrine Hotels Team · Meet Our Directors and People",
  description:
    "Meet the Citrine Hotels team in Trivandrum, led by Prasad Manjali, Smitha Prasad, Ashwadh Prasad and Samson Benedict.",
  h1: "The people behind Citrine Hotels",
  // Le Crown's reception, where guests first meet the team (user, 2026-12-06: a full-screen hero on every page)
  hero: { src: "/images/lecrown/lecrown-lobby.webp", position: "50% 55%" },
  intro:
    "Every stay begins with a conversation, and the people on the other end are here, in Thiruvananthapuram. They plan the stay with you, look after the places you will stay in, and keep everything running quietly in between. They share one aim: that you are comfortable, well looked after, and want to come back.",
  teamHeading: "Meet the team",
  workHeading: "Work with the team",
  // "For hotel owners" waits for the client to approve that page.
  work: [
    { lead: "Planning a stay?", links: [{ label: "See all our stays", href: "/stays" }, { label: "Book now", href: "/#plan-your-stay", enquire: true }] },
    { lead: "Planning an event or an offsite?", links: [{ label: "Weddings and events", href: "/weddings-and-events" }, { label: "Corporate and offsites", href: "/weddings-and-events/meetings" }] },
    { lead: "A travel agent?", links: [{ label: "Travel trade", href: "/travel-trade" }] },
    { lead: "Want to join the team?", links: [{ label: "Careers at Citrine", href: "/careers" }] },
  ],
  story: { lead: "Want the bigger picture?", label: "Read our story", href: "/our-story" },
};

/** The second FAQ in the copy needs the office street address, so only the first is used. */
export const teamFaqs: Faq[] = [
  {
    q: "Who runs Citrine Hotels and Resorts?",
    a: "Citrine Hospitality Ventures Pvt. Ltd., led by Mr Prasad Manjali, CEO and Managing Director. The other directors are Mr Ashwadh Prasad (Executive Director), Ms Smitha Prasad (Joint Managing Director) and Mr Samson Benedict (COO and Director).",
  },
];

// Shown at the files' own 1600 × 909 shape, anchored to the top: the sources already cut the top of every head, so no pixel above the face is cropped away.
const photo = (slug: string, alt: string): SiteImage => ({ src: `/images/team/${slug}.jpg`, width: 1600, height: 909, alt, position: "50% 0%" });
// the portraits exactly as the client sent them (WebP), not re-saved, so the only compression is the one the site serves
const webp = (slug: string, alt: string): SiteImage => ({ ...photo(slug, alt), src: `/images/team/${slug}.webp` });

export const team: TeamMember[] = [
  {
    slug: "prasad-manjali", group: "Leadership",
    name: "Prasad Manjali",
    title: "CEO and Managing Director",
    role: "Founded Citrine, leads it as CEO and Managing Director, and sets the course for every place we welcome guests to.",
    // built only from sourced facts: content/external/citrine-company-research.md and prasad-manjali-due-diligence.md
    bio: [
      "Mr Prasad Manjali started Citrine in Thiruvananthapuram in 2016 with Mr Samson Benedict, and has led it ever since as CEO and Managing Director.",
      "He was quick to take Citrine beyond rooms. In December 2019, with KIMS Healthcare, Citrine launched KIMS Health First, inviting visitors from overseas to Thiruvananthapuram for health check-ups; Eat by Citrine, the company's own food brand, followed.",
      "When the pandemic closed hotels in 2020, he spoke up for the people who keep them running, asking for loan moratoriums and wage support for hospitality staff, and making the case that Wayanad would be the first destination in the state to recover.",
      // KTM Society committee 2025-27: unverified search snippets; the user asked for it (2026-12-07) [ST-07]
      "Today he works for the whole industry as well as for Citrine. As Secretary General of the South Kerala Hoteliers Forum he welcomed hoteliers to the Hospitality Human Resources Conclave in Thiruvananthapuram in 2025, and he serves on the committee of the Kerala Travel Mart Society.",
    ],
    photo: { ...webp("prasad-manjali", "Prasad Manjali, CEO and Managing Director, Citrine Hotels and Resorts"), width: 1254, height: 1254 }, // new square portrait (client, 2026-12-07)
  },
  {
    slug: "smitha-prasad", group: "Leadership",
    name: "Smitha Prasad",
    title: "Joint Managing Director", // user, 2026-12-19
    role: "Sits on Citrine's board and shares in the decisions that shape where Citrine goes next.",
    photo: { ...webp("smitha-prasad", "Smitha Prasad, Joint Managing Director, Citrine Hotels and Resorts"), width: 1254, height: 1254 }, // new square portrait (client, 2026-12-07)
  },
  {
    slug: "ashwadh-prasad", group: "Executive Director",
    name: "Ashwadh Prasad",
    title: "Executive Director",
    role: "Brings the board's decisions into the everyday running of the company, as Executive Director.",
    photo: { ...webp("ashwadh-prasad", "Ashwadh Prasad, Executive Director, Citrine Hotels and Resorts"), width: 1025, height: 1025 }, // new portrait, cropped square (client, 2026-12-07)
  },
  {
    slug: "samson-benedict", group: "Corporate team",
    name: "Samson Benedict",
    title: "COO and Director",
    role: "Runs operations as COO: everything that has to go right between your first enquiry and the morning you leave.",
    bio: [
      "Mr Samson Benedict started Citrine in Thiruvananthapuram in 2016 with Mr Prasad Manjali, and has been a director from the first day.",
      "As Chief Operating Officer he looks after how our places run day to day: the teams on the ground, the standards they keep, and the many small things a guest should never have to think about.",
    ],
    photo: { ...webp("samson-benedict", "Samson Benedict, COO and Director, Citrine Hotels and Resorts"), width: 1254, height: 1254 }, // new square portrait (client, 2026-12-07)
  },
  // names, titles and bios as the user gave them (2026-12-19), replacing the earlier one-line roles; slugs kept so links still work.
  // CGM is Corporate General Manager (client, 2026-12-07). Portraits from the user (2026-12-08 and 12-10).
  { slug: "rajeev-vr", group: "Corporate team", name: "Rajeev V.R.", title: "Corporate General Manager", bio: ["A hospitality leader with 30+ years of experience in luxury hotels, resorts and multi-property management. Corporate General Manager at Citrine Hotels & Resorts since August 2026, driving operational excellence, revenue growth and guest satisfaction."], photo: { ...webp("rajeev-vr", "Rajeev V.R., Corporate General Manager, Citrine Hotels and Resorts"), width: 1254, height: 1254 } },
  // unit heads (user, 2026-12-19); no portraits yet, so the cards show initials
  { slug: "sarath", group: "Unit heads", name: "Sarath", title: "Unit Head, Wave Wayanad", bio: ["A hospitality professional with 24 years of experience, including 15 years in the Gulf and 9 years in Kerala. With Citrine for 2+ years, skilled in hotel operations, guest relations and team coordination."] },
  { slug: "kiran-menon", group: "Unit heads", name: "Kiran Menon", title: "Operations Manager, Vanya Nelliyampathy", bio: ["Kiran Menon is a hospitality professional with 17+ years of experience in resort operations, guest relations and team leadership. Associated with Vanya since 2023, bringing expertise in resort management, Front Office, Reservations and F&B operations."] },
  { slug: "shaji", group: "Unit heads", name: "Shaji", title: "Operations Manager, Neelagiri / Calicut", bio: ["Shaji is a hospitality professional with 24 years of experience, including 21 years across Goa and Maharashtra with reputed brands like Club Mahindra, Zuri and Country Inn & Suites. With Citrine for 3+ years, he specialises in hotel operations, guest relations and team leadership."] },
  { slug: "anashwar-s-raj", group: "Sales and Marketing", name: "Anaswar S. Raj", title: "Sales and Marketing", bio: ["An MBA graduate in Marketing & HR, working as Business Development Executive. Skilled in sales, customer relations, business development and revenue growth, with a focus on hospitality excellence."], photo: { ...webp("anashwar-s-raj", "Anaswar S. Raj, Sales and Marketing, Citrine Hotels and Resorts"), width: 1254, height: 1254 } },
  { slug: "anju", group: "Sales and Marketing", name: "Anju Sabari Sreenath", title: "Sales and Marketing", bio: ["A Business Development Executive with 11 years of cabin crew experience at Air India. Brings strong expertise in customer service, guest relations, communication and hospitality management."], photo: { ...webp("anju", "Anju Sabari Sreenath, Sales and Marketing, Citrine Hotels and Resorts"), width: 1254, height: 1254 } },
  { slug: "rajeev-mr", group: "Reservations", name: "Rajeev M.R.", title: "Reservations", bio: ["A travel and tourism professional with 17+ years of experience, including 14 years in the UAE and 3 years in India. Specialised in tour guiding, travel coordination, operations and customer relations."], photo: { ...webp("rajeev-mr", "Rajeev M.R., Reservations, Citrine Hotels and Resorts"), width: 1254, height: 1254 } },
  { slug: "siva-priya", group: "Reservations", name: "Siva Priya A.P.", title: "Reservations", bio: ["A Reservations Executive at Citrine Hospitality, holding a BA in Tourism Studies. Experienced in hotel bookings, MICE, sales and client relations, with a strong focus on seamless guest experiences."], photo: { ...webp("siva-priya", "Siva Priya A.P., Reservations, Citrine Hotels and Resorts"), width: 1254, height: 1254 } },
  // "Anu S" (user, 2026-12-10); no portrait, at the user's request (2026-12-10), so the card shows her initials
  { slug: "anu-s", group: "Accounts", name: "Anu S", title: "Accounts", role: "Looks after the accounts, so that every booking, bill and payment adds up." },
];

export const findMember = (slug: string) => team.find((m) => m.slug === slug);
/** "Rajeev VR" → "RV": the first letter of the first and last word, for a card without a photograph. */
export const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase();
