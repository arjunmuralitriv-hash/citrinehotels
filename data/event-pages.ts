/**
 * Copy for /weddings-and-events and its two paths, from copy/pages/weddings-and-events.md, weddings.md and
 * meetings-and-events.md (reviewed 2026-12-01). Every client question in the copy is left out. Venues, capacities and counts come
 * from data/events.ts; a number written here must also be in that data (lib/events.test.ts). Never say or imply that a
 * venue is outsourced or not Citrine's (CLAUDE.md "Weddings, Events and MICE"). No prices.
 */
import type { Occasion } from "./events.ts";
import type { Faq } from "./home.ts";
import type { SiteImage } from "./properties.ts";
import { contact } from "../config/contact.ts";

export type FormKind = "wedding" | "business";

export type EventPage = {
  path: string;
  seo: { title: string; description: string };
  /** Breadcrumb label. */
  label: string;
  eyebrow: string;
  h1: string;
  lede: string;
  hero: SiteImage;
  /** The page's one primary action; the header shows the same label. */
  primary: string;
  /** Venues with one of these occasions are featured here; the finder's occasion filter offers only these. */
  choices: Occasion[];
  /** Which venue paragraph the cards show (the hub shows confirmed facts instead). */
  blurb?: "weddings" | "meetings";
  /** The form's path; undefined on the hub, where the first question chooses it. */
  form?: FormKind;
  services?: { heading: string; items: { title: string; text: string }[] };
  extra?: { heading: string; text: string; image?: SiteImage };
  finder: { heading: string; lede?: string };
  glance?: { heading: string };
  steps: { heading: string; items: { title: string; text: string }[] };
  brief: { heading: string; text: string };
  /** The child pages put the brief panel before "How it works", as their copy does. */
  briefFirst?: boolean;
  enquiry: { heading: string; text?: string };
  faqs: Faq[];
  serviceType: string;
};

export const empty = "No featured venue fits that yet. Send us the brief and we'll find the right place and arrange it.";

export const hub: EventPage = {
  path: "/weddings-and-events",
  seo: {
    title: "Event Venues in Kerala, the Maldives, Malaysia and Spain · Citrine",
    description: "Weddings, conferences, offsites and incentive trips, planned by one team. Featured venues in Kerala, Malaysia and Spain, or send a brief and we'll find one.",
  },
  label: "Weddings & Events",
  eyebrow: "Weddings, events and MICE",
  h1: "Weddings, meetings and MICE: event venues in Kerala and wherever you need them",
  lede: "A wedding on a garden lawn in the city. A conference by the sea. A leadership retreat in a stone estate in the hills. Citrine plans and arranges all of them, at our featured event venues in Kerala, Malaysia and Spain or at the place your brief calls for. You tell us the occasion, the date and the numbers. One team finds the venue, the rooms, the food and the transfers, and one coordinator sees it through on the day.",
  hero: {
    // user, 2026-12-01: a Lotus Desaru hall laid for a banquet (which hall is not stated)
    src: "/images/lotus-banquet-hall.webp",
    width: 1672,
    height: 941,
    alt: "A banquet hall at Lotus Desaru Beach Resort & Spa, laid with round tables in red and white and a red carpet leading to a stage under a lit ceiling",
    position: "50% 50%",
    positionMobile: "50% 50%",
  },
  primary: "Plan your event",
  choices: ["wedding", "celebration", "meeting", "conference", "offsite", "incentive", "retreat"],
  finder: { heading: "Find a venue", lede: "Tell us three things and we'll show the places that fit." },
  glance: { heading: "At a glance" },
  steps: {
    heading: "How it works",
    items: [
      { title: "Enquire", text: "Tell us the occasion, the date or month, how many people, and where, if you know." },
      { title: "A proposal made for you", text: "We come back with the venue, or a choice of two, and the rooms, menus, set-up and transfers." },
      { title: "See it first", text: "Visit the venue with us, or walk through it on a video call." },
      { title: "One coordinator on the day", text: "The person who planned it with you is there to run it, so you can be a host and not a manager." },
    ],
  },
  brief: {
    heading: "Any venue, anywhere we can reach",
    text: "Our featured venues are where we start, not where we stop. If your brief needs a ballroom in another city, a beach in another country or a hall for more people than any card shows, send it. We'll find the right venue, arrange it, and look after your guests there to the same standard, with the same coordinator.",
  },
  enquiry: { heading: "Plan your event", text: `Tell us what you're planning. We'll reply ${contact.replyTime}, then follow with ideas and a proposal.` },
  faqs: [
    { q: "Can Citrine plan an event at a venue that isn't listed here?", a: "Yes. Send us the brief: the place, the date, the number of people and the occasion. We'll find the right venue and arrange it, with the same coordinator looking after you." },
    { q: "Which venues host weddings?", a: "Amritha Heritage in Thiruvananthapuram and Wave Water Front Resort in Wayanad host weddings, and Lotus Desaru Beach Resort & Spa in Malaysia welcomes weddings too. For anywhere else, send us the brief." },
    { q: "How many guests can you host?", a: "Amritha Heritage has outdoor space for 300 covers. For the other venues, tell us your numbers and we'll confirm what fits." },
    { q: "Do you plan events outside India?", a: "Yes. Lotus Desaru in Malaysia has 13 halls for meetings, conferences and celebrations, and Torres de Selma in Spain can be taken whole for a retreat. For another country, send the brief." },
    { q: "What does an event cost?", a: "Every event is priced for its brief: the date, the numbers, the rooms and the menu. Send yours and we'll reply with a proposal." },
  ],
  serviceType: "Wedding, event and MICE planning",
};

export const paths = [
  {
    title: "Weddings and celebrations",
    text: "Ceremonies, receptions, engagements, anniversaries and family gatherings. Mandap and décor, bridal preparation, catering, rooms for your guests and someone on hand from the first call to the last goodbye.",
    href: "/weddings-and-events/weddings",
    cta: "Plan a wedding",
  },
  {
    title: "Meetings, conferences and incentives",
    text: "Board meetings, conferences, team offsites, retreats and incentive trips, in one place or across several countries. Room blocks, meals around your agenda, transfers and site visits, with one point of contact.",
    href: "/weddings-and-events/meetings",
    cta: "Plan a meeting or offsite",
  },
];

export const weddings: EventPage = {
  path: "/weddings-and-events/weddings",
  seo: {
    title: "Wedding Venues in Kerala and Beyond · Citrine",
    description: "Ceremonies, receptions and engagements at a heritage bungalow in Trivandrum, a lake in Wayanad or the place you choose, with mandap, food and rooms arranged.",
  },
  label: "Weddings",
  eyebrow: "Weddings and celebrations",
  h1: "Wedding venues in Kerala and beyond, with one team for the whole celebration",
  lede: "Your wedding should feel like yours, not like the last one held in the same hall. Citrine plans ceremonies, receptions, engagements and family celebrations at our wedding venues in Kerala and beyond: a restored bungalow and garden in the middle of Thiruvananthapuram, a resort above a lake in Wayanad, a beach in Malaysia, or the place you already have in mind. We look after the setting, the food, the rooms for your family and the timing of the day, so you can be with your guests.",
  hero: {
    src: "/images/amritha-lawn-wedding-night.webp",
    width: 1672,
    height: 941,
    alt: "The garden lawn at Amritha Heritage set for a wedding at night, with a floral stage and rows of gold chairs",
    position: "50% 55%",
    positionMobile: "50% 55%",
  },
  primary: "Plan your wedding",
  choices: ["wedding", "celebration"],
  blurb: "weddings",
  form: "wedding",
  services: {
    heading: "What we take care of",
    items: [
      { title: "The ceremony", text: "A mandap decorated to your design and your traditions, set where it looks best: on a lawn under old trees, in a courtyard or indoors." },
      { title: "Getting ready", text: "A room set aside for the bride and her family to dress and prepare, on request." },
      { title: "The food", text: "A menu written with you for the day. At Amritha Heritage, Kohinoor's kitchen cooks Kerala dishes and Indian, Indo-Chinese and European food, and a traditional meal on a banana leaf can be arranged." },
      { title: "Rooms for your family", text: "Guests who travel in can stay where you celebrate, or close by. Tell us how many rooms and nights and we'll hold them together." },
      { title: "On the day", text: "One coordinator plans with you and is there on the day to run it: the arrivals, the timings and the hand-offs between ceremony, lunch and reception." },
    ],
  },
  extra: {
    heading: "Not only the wedding",
    text: "Engagements, pre-wedding photo shoots, anniversaries, birthdays, baby showers and family get-togethers: a small dinner or a full house. Tell us what you're celebrating.",
    image: {
      src: "/images/amritha-lawn-dining.webp",
      width: 1536,
      height: 1024,
      alt: "Tables laid for dinner under green umbrellas on the Amritha Heritage lawn at dusk",
      position: "35% 55%",
      positionMobile: "30% 55%",
    },
  },
  finder: { heading: "Featured wedding venues in Kerala and beyond" },
  steps: {
    heading: "How it works",
    items: [
      { title: "Send your date", text: "Or the month, and a rough number of guests." },
      { title: "Get a proposal", text: "With the venue, the spaces for each ceremony, the menu and the rooms." },
      { title: "See the venue", text: "With us, or on a video call." },
      { title: "One coordinator", text: "Plans with you and runs the day." },
    ],
  },
  brief: {
    heading: "Somewhere else in mind?",
    text: "A temple town, a hill station, a hotel ballroom in another city, a beach abroad. Send us the brief: the place, the date, the number of guests and the ceremonies. We'll find the right venue and arrange the wedding there, with the same care and the same coordinator.",
  },
  briefFirst: true,
  enquiry: { heading: "Plan your wedding" },
  faqs: [
    { q: "Where can we hold our wedding?", a: "Our featured wedding venues are Amritha Heritage in Thiruvananthapuram, Wave Water Front Resort in Wayanad and Lotus Desaru Beach Resort & Spa in Malaysia. If you want somewhere else, send us the brief and we'll find and arrange the venue." },
    { q: "How many guests can Amritha Heritage take for a wedding?", a: "It has outdoor space for 300 covers, a central hall indoors, and Kohinoor Restaurant & Lounge for 50." },
    { q: "Can our family stay at the venue?", a: "Amritha Heritage has 5 heritage rooms, and Lotus Desaru has suites of up to four bedrooms that sleep as many as 8. Tell us how many rooms you need and we'll hold them together, at the venue or nearby." },
    { q: "Do you arrange the mandap and the food?", a: "Yes. The mandap is decorated to your design, and the menu is written with you. At Amritha Heritage, Kohinoor caters, and a traditional banana-leaf meal can be arranged." },
    { q: "When is the best time for a wedding in Kerala?", a: "October to March is the usual choice for outdoor ceremonies, when it is drier and cooler. June to September brings the monsoon, so plan an indoor option." },
  ],
  serviceType: "Wedding planning",
};

export const meetings: EventPage = {
  path: "/weddings-and-events/meetings",
  seo: {
    title: "Meetings, Offsites and MICE in Kerala and Beyond · Citrine",
    description: "Conferences, board meetings, team offsites and incentive trips across Kerala, the Maldives, Malaysia and Spain, with rooms, meals, transfers and one contact. Send a brief.",
  },
  label: "Meetings",
  eyebrow: "Meetings, conferences and incentives",
  h1: "Meetings, offsites and MICE in Kerala, the Maldives, Malaysia and Spain",
  lede: "Your people should spend the time on the work, or on the reward, and not on the logistics. Citrine plans meetings, conferences, team offsites, retreats and incentive trips, and handles MICE in Kerala, the Maldives, Malaysia and Spain from one desk. A board meeting in the city, a conference by the sea, a leadership retreat in the mountains, or a trip that moves the group between them. You get one point of contact, one proposal and one coordinator on the ground.",
  hero: {
    src: "/images/amritha-lawn-dining.webp",
    width: 1536,
    height: 1024,
    alt: "Tables laid for dinner under green umbrellas on the Amritha Heritage lawn at dusk",
    // the right edge shows neighbouring buildings: crop toward the left
    position: "35% 55%",
    positionMobile: "30% 55%",
  },
  primary: "Send your brief",
  choices: ["meeting", "conference", "offsite", "incentive", "retreat"],
  blurb: "meetings",
  form: "business",
  services: {
    heading: "What we arrange",
    items: [
      { title: "Rooms for the group", text: "Room blocks held together, with the nights, the room mix and the names managed for you, at the venue or close to it." },
      { title: "The meeting itself", text: "The right room for the format: a boardroom for a small table, a hall for a conference, a quiet space for a retreat. Tell us your layout and what you need on screen." },
      { title: "Meals around the agenda", text: "Breakfast before the first session, working lunches, tea breaks and a dinner worth staying for, timed to your day." },
      { title: "Getting there", text: "Airport, station and ferry transfers for the group, planned against arrival times." },
      { title: "Site visits", text: "Walk the venue with us before you commit, or see it on a video call." },
      { title: "One point of contact", text: "One person plans it with you and is there on the day. One proposal; one conversation." },
    ],
  },
  extra: {
    heading: "Incentive trips across countries",
    text: "Reward a team with a trip that moves. Days on a beach in Desaru, Malaysia, then the hills of Kerala. Or a quiet week in the Catalan mountains for a leadership group. Citrine plans the whole journey across India, the Maldives, Malaysia and Spain as one trip, with one point of contact from the first flight to the last night.",
  },
  finder: { heading: "Featured venues for MICE in Kerala, Malaysia and Spain" },
  steps: {
    heading: "How it works",
    items: [
      { title: "Send the brief", text: "Dates, numbers, the format and what success looks like." },
      { title: "Get a proposal", text: "With the venue, the rooms, the set-up, the menus and the transfers." },
      { title: "Visit", text: "Or see it on a video call." },
      { title: "One coordinator on the ground", text: "Runs it, and you run the meeting." },
    ],
  },
  brief: {
    heading: "Need a bigger room, or another city?",
    text: "If your conference is larger than any room shown here, or your team needs to meet in another city or country, send us the brief. We'll find the right venue and arrange it, with the same contact and the same standards.",
  },
  briefFirst: true,
  enquiry: { heading: "Send your brief" },
  faqs: [
    { q: "Can you plan a conference in a city where you have no featured venue?", a: "Yes. Send us the brief and we'll find the right venue and arrange it, with the same point of contact." },
    { q: "Do you have a boardroom in Thiruvananthapuram?", a: "Yes. Amritha Heritage in Thycaud has a boardroom for 10, with Wi-Fi, 1 km from the Central railway station." },
    { q: "Where can we hold a large conference?", a: "Lotus Desaru Beach Resort & Spa in Malaysia has 13 halls, including a ballroom with stage lighting, an LED screen and a PA system. Tell us your numbers and layout and we'll confirm the right hall, or find a larger venue." },
    { q: "Can you plan an incentive trip across more than one country?", a: "Yes. We plan trips across India, the Maldives, Malaysia and Spain as one journey, with one point of contact." },
    { q: "Can we take a whole venue for a retreat?", a: "Yes. Torres de Selma in Catalonia can be taken whole by a group, with 8 bedrooms and a practice room. Ask us about the others." },
  ],
  serviceType: "Meetings, incentives, conferences and events (MICE)",
};

export const eventPages = [hub, weddings, meetings];
