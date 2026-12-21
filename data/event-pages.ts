/**
 * Copy for /weddings-and-events and its two paths, from copy/pages/weddings-and-events.md, weddings.md and
 * meetings-and-events.md (reviewed 2026-12-01). Every client question in the copy is left out. Venues, capacities and counts come
 * from data/events.ts; a number written here must also be in that data (lib/events.test.ts). Never say or imply that a
 * venue is outsourced or not Citrine's (docs/site-rules.md "Weddings, Events and MICE"). No prices.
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
  /** A wide photograph before "How it works", so the page does not run as text from the venues to the form. */
  band?: SiteImage;
  /** A last wide photograph with one line under it, just before the enquiry (review meeting 2026-12-18). */
  closing?: { image: SiteImage; caption: string };
  /** Attribution the photographs' licences ask for, shown small at the foot of the page. */
  credits?: { text: string; href: string; licence: string; licenceHref: string }[];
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
    title: "Wedding and Event Venues, Wherever You Need Them · Citrine",
    description: "Weddings, conferences, offsites and incentive trips, planned by one team. Choose a featured venue, or send a brief and we'll find the right one, anywhere.",
  },
  label: "Weddings & Events",
  // the client's copy (user, 2026-12-08); its "source" is written "find" (docs/site-rules.md "Weddings, Events and MICE")
  eyebrow: "Weddings, Meetings & Events",
  h1: "The right setting. Every detail taken care of.",
  lede: "A wedding by the water. A celebration on a garden lawn. A conference overlooking the sea. A leadership retreat in the hills. Whatever brings people together, Citrine helps you find the right setting and bring the occasion to life. We work with a selection of distinctive venues across India and overseas, and can find additional locations when your plans call for something different. From the venue and guest accommodation to menus, décor, transfers and event-day coordination, one team brings the arrangements together. You focus on the occasion. We'll take care of what goes into making it happen.",
  hero: {
    // review meeting 2026-12-18 (Prasad M): a destination beach wedding instead of the banquet hall; Wikimedia Commons, CC BY-SA 4.0 (docs/image-sources.md)
    src: "/images/events/events-beach-wedding-arch.webp",
    width: 2400,
    height: 2067,
    alt: "A wedding arch draped in white fabric and greenery on a beach at sunrise, lanterns either side of the aisle",
    position: "50% 45%",
    positionMobile: "55% 50%",
  },
  primary: "Plan your event",
  choices: ["wedding", "celebration", "meeting", "conference", "offsite", "incentive", "retreat"],
  finder: { heading: "Find a venue", lede: "Every event calls for a different setting. Explore our featured venues and discover the possibilities for your next gathering." },
  glance: { heading: "At a glance" },
  extra: {
    heading: "More than a venue. A team behind the occasion.",
    text: "An event involves more than finding a beautiful place. It takes coordination between venues, accommodation, catering, transport and the people responsible for making everything happen. Citrine brings these arrangements together through one point of contact, whether your event is at one of our featured properties or at a venue found specifically for your brief.",
  },
  band: { src: "/images/amritha/amritha-site-kohinoor-tables.webp", width: 2400, height: 1601, alt: "Kohinoor Restaurant at Amritha Heritage, tables laid in white linen beside tall windows", position: "50% 55%" },
  steps: {
    heading: "From the first conversation to the event day",
    items: [
      { title: "Tell us about your event", text: "Share the occasion, preferred date or month, location, guest count and any requirements you already have. You do not need to have everything finalised." },
      { title: "Receive a tailored proposal", text: "We'll identify a suitable venue or shortlist options, then put together the arrangements for accommodation, menus, event set-up and transfers." },
      { title: "Visit or explore remotely", text: "Visit the shortlisted venue with our team or arrange a video walkthrough to understand the space before making a decision." },
      { title: "One coordinator throughout", text: "The person who has worked with you during planning will coordinate the event on the day, keeping the arrangements on track while you focus on your guests." },
    ],
  },
  brief: {
    heading: "Not sure which venue is right? Tell us what you have in mind.",
    text: "The featured venues are a starting point, not a limit. If your event needs a ballroom in another city, a beachfront setting overseas or a venue with a particular capacity, we can find and coordinate an option around your requirements. Tell us the occasion, location, date and expected number of guests. We'll come back with suitable venues and a proposal.",
  },
  enquiry: { heading: "Let's start with your plans.", text: `Tell us a little about the event and what you need. Our team will get back to you ${contact.replyTime} with initial ideas and the next steps towards a proposal. No booking or payment is required to submit an enquiry.` },
  faqs: [
    { q: "Can Citrine arrange an event at a venue that isn't listed?", a: "Yes. Our featured venues are a starting point. Tell us your preferred location, date, guest count and occasion, and we can find a suitable venue and coordinate the arrangements." },
    { q: "Which venues currently host weddings?", a: "Wave Water Front Resort in Wayanad, Amritha Heritage in Thiruvananthapuram and Lotus Desaru Beach Resort & Spa in Malaysia welcome weddings and celebrations. For other destinations, contact our team." },
    { q: "How many guests can be accommodated?", a: "Lotus Desaru Beach Resort & Spa can host events for up to 1,500 guests, Amritha Heritage up to 200 indoors or outdoors, and Wave Water Front Resort up to 50. Share your guest count and we'll confirm suitable options." },
    { q: "Can Citrine organise events outside India?", a: "Yes. Our featured international venue is Lotus Desaru Beach Resort & Spa in Malaysia. We can also explore other destinations based on your requirements." },
    { q: "Can you arrange accommodation for event guests?", a: "Yes. We can coordinate room requirements and group accommodation at the selected venue, subject to availability." },
    { q: "Can you arrange catering, décor and transfers?", a: "These arrangements can be discussed as part of your event brief. The available services depend on the venue and the requirements of your event." },
    { q: "How much does an event cost?", a: "Every proposal is based on the event date, guest count, venue, accommodation, menus and required arrangements. Send us your brief and we'll prepare a proposal around it." },
    { q: "How soon will Citrine respond to an enquiry?", a: `Our team aims to respond ${contact.replyTime} with initial ideas and the next steps.` },
  ],
  closing: {
    // review meeting 2026-12-18: an international travel trade fair at the foot of the page; ITB Berlin 2013, CC0
    image: { src: "/images/events/events-travel-trade-fair.webp", width: 2400, height: 1596, alt: "Rows of national and exhibitor flags outside the ITB Berlin travel trade fair", position: "50% 40%" },
    caption: "Conferences, congresses and trade fairs, at home or abroad: tell us where your team needs to be.",
  },
  credits: [
    { text: "Beach wedding: Sunny Beach Weddings, Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Sunrise_Wedding_by_Sunny_Beach_Weddings.jpg", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
    { text: "Auditorium: Discott, Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:CTICC_-_main_auditorium_1.JPG", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  ],
  serviceType: "Wedding, event and MICE planning",
};

export const paths = [
  {
    title: "Weddings & Celebrations",
    text: "A setting worthy of the occasion. From intimate ceremonies and engagements to grand receptions and family gatherings, we help you plan celebrations that feel personal and well considered.",
    href: "/weddings-and-events/weddings",
    cta: "Plan a wedding or celebration",
    // card background photos (user, 2026-12-08)
    image: { src: "/images/events/events-wedding-lawn-night.webp", width: 1536, height: 1024, alt: "A garden lawn set for an evening wedding, with a flower-covered mandap, rows of dressed chairs and strings of lights", position: "50% 60%" },
  },
  {
    title: "Meetings, Conferences & Incentives",
    text: "Bring your team together somewhere different. Whether you are organising a board meeting, a conference, a leadership offsite or an incentive trip, Citrine coordinates the venue and arrangements around your agenda.",
    href: "/weddings-and-events/meetings",
    cta: "Plan a meeting or offsite",
    // review meeting 2026-12-18: a large convention-centre interior; Wikimedia Commons, CC BY-SA 3.0 (credited on the page)
    image: { src: "/images/events/events-convention-auditorium.webp", width: 2400, height: 1800, alt: "A large convention-centre auditorium with tiered red seating under rows of ceiling lights", position: "50% 55%" },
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
    src: "/images/amritha/amritha-lawn-wedding-night.webp",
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
      src: "/images/amritha/amritha-lawn-dining.webp",
      width: 1536,
      height: 1024,
      alt: "Tables laid for dinner under green umbrellas on the Amritha Heritage lawn at dusk",
      position: "35% 55%",
      positionMobile: "30% 55%",
    },
  },
  finder: { heading: "Featured wedding venues in Kerala and beyond" },
  band: { src: "/images/events/events-wedding-lawn-night.webp", width: 1536, height: 1024, alt: "A garden lawn set for an evening wedding, with a flower-covered mandap, rows of dressed chairs and strings of lights", position: "50% 60%" },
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
    { q: "How many guests can Amritha Heritage take for a wedding?", a: "Up to 200 guests, across the garden lawn, the courtyard and the central hall. Kohinoor Restaurant & Lounge seats 50." },
    { q: "Can you host a large wedding?", a: "Yes. Lotus Desaru Beach Resort & Spa in Malaysia hosts events for up to 1,500 guests. In India, Amritha Heritage takes up to 200 and Wave Water Front Resort up to 50, so for a larger wedding in India send us the brief and we'll find the right venue and arrange it." },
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
    description: "Conferences, board meetings, team offsites and incentive trips, wherever you need them, with rooms, meals, transfers and one contact. Send a brief.",
  },
  label: "Meetings",
  eyebrow: "Meetings, conferences and incentives",
  h1: "Meetings, offsites and MICE, wherever your people need to be",
  lede: "Your people should spend the time on the work, or on the reward, and not on the logistics. Citrine plans meetings, conferences, team offsites, retreats and incentive trips, and handles MICE from one desk, wherever it takes place. A board meeting in the city, a conference by the sea, a leadership retreat in the mountains, or a trip that moves the group between them. You get one point of contact, one proposal and one coordinator on the ground.",
  hero: {
    src: "/images/amritha/amritha-lawn-dining.webp",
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
    text: "Reward a team with a trip that moves. Days on a beach in Desaru, Malaysia, then the hills of Kerala. Or a quiet week in the Catalan mountains for a leadership group. Citrine plans the whole journey as one trip, across as many countries as it takes, with one point of contact from the first flight to the last night.",
  },
  finder: { heading: "Featured venues for MICE" },
  band: { src: "/images/lotus/lotus-hall-lian-hua.webp", width: 1535, height: 1025, alt: "The Lian Hua hall at Lotus Desaru Beach Resort & Spa, set theatre-style with rows of covered chairs, a lectern and a head table", position: "50% 55%" },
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
    { q: "Where can we hold a large conference?", a: "Lotus Desaru Beach Resort & Spa in Malaysia hosts events for up to 1,500 guests, across 13 halls including a ballroom with stage lighting, an LED screen and a PA system. Tell us your numbers and layout and we'll confirm the right hall, or find a larger venue." },
    { q: "Can you plan an incentive trip across more than one country?", a: "Yes. We plan trips across as many countries as you like as one journey, with one point of contact." },
  ],
  serviceType: "Meetings, incentives, conferences and events (MICE)",
};

export const eventPages = [hub, weddings, meetings];

/**
 * More hotels for MICE and destination weddings (user, 2026-12-19; the client has agreed to name them). Names and towns
 * only: no photos, capacities or services, since none are confirmed. Shown by town on every events page.
 */
export const moreVenues: { name: string; town: string }[] = [
  { name: "Grand Hyatt Kochi Bolgatty", town: "Kochi" },
  { name: "Le Méridien Kochi", town: "Kochi" },
  { name: "Ramada Resort by Wyndham", town: "Kochi" },
  { name: "Gokulam Park Hotel & Convention Centre", town: "Kochi" },
  { name: "Kumarakom Lake Resort", town: "Kumarakom" },
  { name: "The Leela Kovalam", town: "Kovalam" },
  { name: "Uday Samudra Leisure Beach Hotel & Spa", town: "Kovalam" },
  { name: "Hyatt Regency", town: "Thrissur" },
  { name: "Poovar Island Resort", town: "Poovar" },
  { name: "Taj Bekal Resort & Spa", town: "Bekal" },
  { name: "The Gateway Bekal", town: "Bekal" },
  { name: "Taj Wayanad Resort & Spa", town: "Wayanad" },
  { name: "Blanket Hotel & Spa", town: "Munnar" },
  { name: "Scenic Munnar, IHCL SeleQtions", town: "Munnar" },
  { name: "Samroha", town: "Athirappilly" },
  { name: "Gokulam Grand", town: "Kozhikode" },
  { name: "O by Tamara", town: "Thiruvananthapuram" },
  { name: "Hyatt Regency", town: "Thiruvananthapuram" },
  { name: "Lemon Tree Premier", town: "Thiruvananthapuram" },
];
