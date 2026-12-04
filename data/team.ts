/**
 * Our Team, loaded from copy/pages/our-team.md (reviewed). Names and titles are the four listed under "Meet the Team"
 * on the current Our Story page; titles use "and" (copy/naming.md). The role lines describe the role, not the person.
 * The site states no biographies, so `bio` is empty until the client supplies text; it renders only when filled.
 */
import type { SiteImage } from "./properties";
import type { Faq } from "./home";

export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  role: string;
  bio?: string;
  /** Shown in a 4 : 5 portrait frame on /our-team, anchored to the top (`position`). Today 1600 × 909 landscape files from the current site; portrait replacements are coming (user, 2026-12-04). */
  photo: SiteImage;
};

export const teamPage = {
  title: "Citrine Hotels Leadership Team · Meet Our Directors",
  description:
    "Meet the Citrine Hotels leadership team in Trivandrum: Prasad Manjali, Ashwadh Prasad, Smitha Prasad and Samson Benedict.",
  h1: "The Citrine Hotels leadership team",
  intro:
    "The Citrine Hotels leadership team works from Trivandrum. Behind them is a team of hospitality professionals in hotel management, customer service and operations, who share one aim: that every guest is comfortable, well looked after, and wants to come back.",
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
    photo: photo("prasad-manjali", "Prasad Manjali, CEO and Managing Director, Citrine Hotels and Resorts"),
  },
  {
    slug: "ashwadh-prasad",
    name: "Ashwadh Prasad",
    title: "Executive Director",
    role: "Sits on the board and takes an executive role in running the company.",
    photo: photo("ashwadh-prasad", "Ashwadh Prasad, Executive Director, Citrine Hotels and Resorts"),
  },
  {
    slug: "smitha-prasad",
    name: "Smitha Prasad",
    title: "Director",
    role: "Sits on the board of Citrine and shares in its decisions.",
    photo: photo("smitha-prasad", "Smitha Prasad, Director, Citrine Hotels and Resorts"),
  },
  {
    slug: "samson-benedict",
    name: "Samson Benedict",
    title: "COO and Director",
    role: "Responsible for operations: how the hotels and resorts are run day to day.",
    photo: photo("samson-benedict", "Samson Benedict, COO and Director, Citrine Hotels and Resorts"),
  },
];
