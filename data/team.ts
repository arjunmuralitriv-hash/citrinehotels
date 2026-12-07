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
  /** Shown in a 4 : 5 portrait frame, anchored to the top (`position`). Today 1600 × 909 landscape files from the current site; portrait replacements are coming (user, 2026-12-04). Without one, the card shows the initials. */
  photo?: SiteImage;
};

export const teamPage = {
  title: "Citrine Hotels Team · Meet Our Directors and People",
  description:
    "Meet the Citrine Hotels team in Trivandrum, led by Prasad Manjali, Smitha Prasad, Ashwadh Prasad and Samson Benedict.",
  h1: "The people behind Citrine Hotels",
  // Le Crown's reception, where guests first meet the team (user, 2026-12-06: a full-screen hero on every page)
  hero: { src: "/images/lecrown/lecrown-lobby.webp", position: "50% 55%" },
  intro:
    "The Citrine Hotels team works from Trivandrum: the directors, and hospitality professionals in hotel management, customer service, operations and accounts, who share one aim: that every guest is comfortable, well looked after, and wants to come back.",
  teamHeading: "Meet the team",
  workHeading: "Work with the team",
  // "For hotel owners" waits for the client to approve that page.
  work: [
    { lead: "Planning a stay?", links: [{ label: "See all our stays", href: "/stays" }, { label: "Plan your stay", href: "/#plan-your-stay", enquire: true }] },
    { lead: "Planning an event or an offsite?", links: [{ label: "Weddings and events", href: "/weddings-and-events" }, { label: "Corporate and offsites", href: "/weddings-and-events/meetings" }] },
    { lead: "A travel agent?", links: [{ label: "Travel trade", href: "/travel-trade" }] },
  ],
  story: { lead: "Want the bigger picture?", label: "Read our story", href: "/our-story" },
};

/** The second FAQ in the copy needs the office street address, so only the first is used. */
export const teamFaqs: Faq[] = [
  {
    q: "Who runs Citrine Hotels and Resorts?",
    a: "Citrine Hospitality Ventures Pvt. Ltd., led by Prasad Manjali, CEO and Managing Director. The other directors are Ashwadh Prasad (Executive Director), Smitha Prasad (Director) and Samson Benedict (COO and Director).",
  },
];

// Shown at the files' own 1600 × 909 shape, anchored to the top: the sources already cut the top of every head, so no pixel above the face is cropped away.
const photo = (slug: string, alt: string): SiteImage => ({ src: `/images/team/${slug}.jpg`, width: 1600, height: 909, alt, position: "50% 0%" });

export const team: TeamMember[] = [
  {
    slug: "prasad-manjali",
    name: "Prasad Manjali",
    title: "CEO and Managing Director",
    role: "Leads Citrine Hospitality Ventures and sets the direction for every property it looks after.",
    bio: [
      "Prasad Manjali founded Citrine Hospitality Ventures in Thiruvananthapuram in 2018, with Samson Benedict, and leads it as CEO and Managing Director.",
      "He is also Secretary General of the South Kerala Hoteliers Forum, working with hoteliers across the region on the future of hospitality.",
    ],
    photo: { ...photo("prasad-manjali-portrait", "Prasad Manjali, CEO and Managing Director, Citrine Hotels and Resorts"), width: 1254, height: 1254 }, // new square portrait (client, 2026-12-07)
  },
  {
    slug: "smitha-prasad",
    name: "Smitha Prasad",
    title: "Director",
    role: "Sits on the board of Citrine and shares in its decisions.",
    photo: photo("smitha-prasad", "Smitha Prasad, Director, Citrine Hotels and Resorts"),
  },
  {
    slug: "ashwadh-prasad",
    name: "Ashwadh Prasad",
    title: "Executive Director",
    role: "Sits on the board and takes an executive role in running the company.",
    photo: photo("ashwadh-prasad", "Ashwadh Prasad, Executive Director, Citrine Hotels and Resorts"),
  },
  {
    slug: "samson-benedict",
    name: "Samson Benedict",
    title: "COO and Director",
    role: "Responsible for operations: how the hotels and resorts are run day to day.",
    bio: ["Samson Benedict founded Citrine Hospitality Ventures in Thiruvananthapuram in 2018, with Prasad Manjali, and runs its operations as Chief Operating Officer."],
    photo: { ...photo("samson-benedict-portrait", "Samson Benedict, COO and Director, Citrine Hotels and Resorts"), width: 1254, height: 1254 }, // new square portrait (client, 2026-12-07)
  },
  // the user's list (2026-12-05); CGM is Corporate General Manager (client, 2026-12-07). Surnames are to be spelt out
  // (client, 2026-12-07), but what "VR" and "MR" stand for is not known yet, so the names stay as given [TM-09]
  { slug: "rajeev-vr", name: "Rajeev VR", title: "Corporate General Manager" },
  { slug: "anu", name: "Anu", title: "Accounts" },
  // no role given (user, 2026-12-05): flagged for the client, not guessed [TM-01]
  { slug: "anju", name: "Anju" },
  // Reservations Executives (user, 2026-12-05; "Anaswar" is the spelling)
  { slug: "anaswar", name: "Anaswar", title: "Reservations Executive" },
  { slug: "shivapriya", name: "Shivapriya", title: "Reservations Executive" },
  { slug: "rajeev-mr", name: "Rajeev MR" },
];

export const findMember = (slug: string) => team.find((m) => m.slug === slug);
/** "Rajeev VR" → "RV": the first letter of the first and last word, for a card without a photograph. */
export const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase();
