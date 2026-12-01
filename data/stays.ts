/**
 * Property pages (/stays/<slug>), one entry per property that has reviewed copy. Shaped like CMS documents so the other
 * properties follow without a new layout; a property without an entry here has no page yet.
 * Copy: copy/pages/stays-vanya-nelliampathi.md (reviewed). Facts: the client's details sheet (content/external/vanya-details.md),
 * awards and postal address from the old site. No prices anywhere (CLAUDE.md "Prices"); every client-placeholder part of the
 * copy is left out (lib/content.test.ts checks both).
 */
import type { AmenityKey } from "./amenities.ts";
import type { SiteImage } from "./properties.ts";

export type Row = { label: string; value: string };
/** Icons for the "Before you travel" block (lib/travel-icons.ts). */
export type TravelIcon = "checkpost" | "parking" | "jeep" | "check-in" | "id" | "pool" | "child" | "food" | "pet" | "campfire";
/** `facts`: short label and value pairs, only from stated data (bed, view, size, guests); absent facts are not shown. */
/** `amenities`: in-room amenities, only where stated (data/amenities.ts); none shows nothing. */
export type Room = { name: string; text: string; image: SiteImage; facts?: { label: string; value: string }[]; amenities?: AmenityKey[] };

export type StayPage = {
  slug: string;
  seo: { title: string; description: string };
  h1: string;
  /** The line under the name in the hero. */
  lede?: string;
  eyebrow: string;
  intro: string[];
  hero: SiteImage;
  awards: { heading: string; label?: string; paragraphs: string[] };
  rooms: { heading: string; intro: string; items: Room[]; note: string };
  /** Each item an icon (data/amenities.ts), a short title and its condition; the note is what costs extra. */
  included: { heading: string; items: { icon: AmenityKey; title: string; detail: string }[]; note: { title: string; detail: string } };
  /** Beside the intro: the "this is your view" photograph. */
  introImage?: SiteImage;
  /** "At the resort": its photograph; the amenities themselves are data/amenities.ts (the icon panel). */
  amenities: { heading: string; image: SiteImage };
  activity: { heading: string; text: string; image: SiteImage };
  nearby: { heading: string; rows: Row[]; guide: { label: string; href: string } };
  gettingThere: { heading: string; rows: Row[]; note: string; address: string };
  /**
   * The arrival as a route of stops (each with a key fact as a chip), then the house rules as a grid. `route` is optional:
   * a property with a simple arrival leaves it out. `route.activityPhoto` frames the activity photograph beside the route.
   */
  beforeYouTravel: {
    heading: string;
    intro: string;
    route?: { heading: string; intro?: string; stops: { icon: TravelIcon; title: string; text: string; chip: string }[]; activityPhoto?: boolean };
    tips: { heading: string; items: { icon: TravelIcon; title: string; text: string }[] };
  };
  cancellation: { heading: string; items: string[]; note: string };
  plan: { heading: string; text: string };
  alsoIn: { heading: string; items: { slug: string; text: string }[] };
  faqs: { q: string; a: string }[];
  /** structured data facts that are not already in the copy above */
  schema: { description: string; streetAddress: string; locality: string; region: string; postalCode: string; checkinTime: string; numberOfRooms: number; petsAllowed: boolean; award: string[]; amenities: string[] };
};

const img = (src: string, width: number, height: number, alt: string, position = "50% 50%", positionMobile = position): SiteImage => ({ src, width, height, alt, position, positionMobile });

/** Vanya's rooms, stated for every room type: the client's sheet and their confirmation (content/external/vanya-details.md). */
// balcony: every room type has one (client, 2026-12-01)
const vanyaRoom: AmenityKey[] = ["air-conditioning", "balcony", "wifi", "tv", "kettle", "bed-king", "breakfast"];
// ---- FROM THE CLIENT'S ROOM PHOTOGRAPHS, NOT YET CONFIRMED BY THE CLIENT. To drop one, delete it here. ----
const vanyaFromPhotos = {
  Hornbill: ["sitting-area", "forest-view"],
  Woodpecker: ["sitting-area", "garden-access"],
} satisfies Record<string, AmenityKey[]>;
// ---- end of the unconfirmed block ----

export const stayPages: StayPage[] = [
  {
    slug: "vanya-nelliampathi",
    seo: {
      title: "Vanya, Award-Winning Jungle Resort in Nelliyampathy",
      description: "SATA Award winner for Best Jungle Resort/Lodge, 2022 and 2023. Forest, birdsong, a pool, safaris and campfires in Nelliampathi. Send an enquiry for your dates.",
    },
    // user, 2026-12-01
    h1: "Vanya Holiday Resort",
    lede: "An award-winning forest retreat, nestled in the untamed beauty of Nelliampathi.",
    eyebrow: "Nelliampathi, Palakkad · Managed by Citrine Hotels and Resorts",
    // intro and awards: the user's copy, 2026-12-01
    intro: [
      "Set high in the forested hills of the Western Ghats, Vanya Holiday Resort is surrounded by towering trees, sprawling tea and coffee estates, and breathtaking viewpoints overlooking mist-filled valleys.",
      "Here, mornings unfold to the sound of birdsong, as mist drifts gently through the hills. Days invite you to slow down, explore the wilderness and take in the beauty of your surroundings. As evening falls, gather around the campfire and let the quiet of the forest take over.",
      "Nelliampathi (also spelt Nelliyampathy) is a destination that rewards those who seek a slower pace of life. At Vanya, that sense of tranquillity is not simply part of the experience. It is the essence of it.",
    ],
    hero: img("/images/vanya-exterior.webp", 1536, 1024, "The main building at Vanya Holiday Resort among tall forest trees, with stone steps up the slope", "55% 40%", "52% 50%"),
    introImage: img("/images/vanya-balcony-view.webp", 1536, 1024, "View from a balcony at Vanya Holiday Resort over the forest grounds, with a gazebo and garden paths among tall trees", "60% 45%"),
    awards: {
      heading: "Recognised among the best in jungle hospitality",
      label: "Best Jungle Resort/Lodge · SATA Awards, 2022 & 2023",
      paragraphs: [
        "Vanya’s distinctive setting and hospitality have earned it recognition on the regional tourism stage. In 2022, the resort received both the SATA Award and the Metro Expedition Award for Best Jungle Resort/Lodge, followed by the SATA Award again in 2023.",
        "Two consecutive years of SATA recognition, and an experience shaped by the very wilderness that surrounds it.",
      ],
    },
    rooms: {
      heading: "Rooms",
      intro: "Fourteen rooms in three styles, each with breakfast included.",
      items: [
        { name: "Hornbill", text: "A wall of glass onto the forest, a sitting area by the window and a king-size bed.", facts: [{ label: "View", value: "The forest, through a wall of glass" }], amenities: [...vanyaRoom, ...vanyaFromPhotos.Hornbill], image: img("/images/vanya-hornbill-room.webp", 1612, 976, "Hornbill room at Vanya Holiday Resort, with a glass wall onto the forest, leather sling chairs and a king-size bed", "45% 55%") },
        { name: "Woodpecker", text: "A king-size bed, a pair of cane chairs and a door that opens onto the green.", facts: [{ label: "Opens onto", value: "The garden" }], amenities: [...vanyaRoom, ...vanyaFromPhotos.Woodpecker], image: img("/images/vanya-woodpecker-room.webp", 1661, 947, "Woodpecker room at Vanya Holiday Resort, with a king-size bed, cane chairs and a door to the garden", "55% 55%") },
        { name: "Bulbul", text: "A restful room built around a king-size bed.", amenities: [...vanyaRoom], image: img("/images/vanya-room-bulbul.jpg", 692, 426, "Bulbul room at Vanya Holiday Resort with a king-size bed") },
      ],
      note: "Extra adults and children can share a room. Children up to 6 stay free, a child rate applies from 7 to 12, and the adult rate from 13.",
    },
    included: {
      heading: "Included in every stay",
      items: [
        { icon: "welcome-drink", title: "Welcome drink", detail: "On arrival" },
        { icon: "breakfast", title: "Buffet breakfast", detail: "Each morning" },
        { icon: "jeep-transfer", title: "Jeep to the resort", detail: "From Pulayampara, up the hill" },
        { icon: "pool", title: "Swimming pool", detail: "Open 7 am to 7 pm" },
        { icon: "campfire", title: "Evening campfire", detail: "Weather permitting" },
        { icon: "kids-play", title: "Children’s park", detail: "For younger guests" },
        { icon: "wifi", title: "Free Wi-Fi", detail: "Included with your room" },
      ],
      note: { title: "Lunch and dinner", detail: "In the resort’s restaurant, at an additional charge" },
    },
    amenities: {
      heading: "At the resort",
      image: img("/images/vanya-hornbill-gazebo.jpg", 1920, 1080, "A garden gazebo among the trees at Vanya Holiday Resort, with painted hornbill figures on a timber arch", "45% 45%"),
    },
    activity: {
      heading: "By jeep to Meenampara and Mattumala",
      text: "The resort’s jeep safari climbs to two of Nelliampathi’s viewpoints, Meenampara and Mattumala, in about two and a half hours, with room for up to seven in each jeep. Set out early, while the mist still fills the valley. The safari is charged separately; ask us about it when you enquire.",
      image: img("/images/vanya-jeep.webp", 1672, 941, "The Vanya Holiday Resort jeep on a wet forest road in the Nelliampathi hills", "45% 55%"),
    },
    nearby: {
      heading: "Nearby",
      rows: [
        { label: "Seetharkundu trails", value: "7 km" },
        { label: "Meenampara viewpoint", value: "8 km" },
        { label: "Mattumala viewpoint", value: "12.8 km" },
        { label: "Pothundi Dam", value: "25.5 km" },
      ],
      guide: { label: "Read our Nelliampathi guide: viewpoints, the best time to go and the way up", href: "/journal/nelliampathi-travel-guide" },
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Cochin International Airport (COK)", value: "110 km" },
        { label: "Palakkad Junction railway station", value: "65 km" },
        { label: "Thrissur bus station", value: "80 km" },
        { label: "Nenmara, the nearest town", value: "22 km" },
      ],
      note: "The nearest hospital is the Government Hospital in Nenmara, 35 km away.",
      address: "Ranimedu Estate, Pulayanpara, Nelliampathi, Muthalamada North, Kerala 678508",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: "A few details make all the difference to your arrival. Please read them before you set off.",
      // ASD-STE100 Simplified Technical English (client, 2026-12-01): short sentences, one instruction each, active voice
      route: {
        heading: "Your arrival",
        intro: "Read these steps before you travel.",
        activityPhoto: true,
        stops: [
          { icon: "checkpost", title: "Pothundi forest check post", text: "Go through the check post before 3 pm. After 3 pm, the Forest Department closes the road.", chip: "Before 3 pm" },
          { icon: "parking", title: "Pulayampara", text: "Park your car in the paid car park on the main road.", chip: "Paid parking" },
          { icon: "jeep", title: "The last 900 metres", text: "The road to the resort is narrow and rough. Only four-wheel-drive vehicles can use it. Our jeep takes you to the resort at no cost.", chip: "Free resort jeep" },
          { icon: "check-in", title: "Check-in", text: "Check-in starts at 2 pm. We keep your room until 6 pm. If you will arrive after 6 pm, tell us before you travel. Early check-in is possible only if a room is available.", chip: "From 2 pm" },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "id", title: "Photo ID", text: "Bring an original photo ID for each adult. Use a passport, an Aadhaar card, a driving licence or a voter ID. Foreign guests must show a passport and a valid visa." },
          { icon: "pool", title: "Pool", text: "The pool is open from 7 am to 7 pm. Wear swimwear made of nylon or polyester. Do not wear cotton clothes in the pool." },
          { icon: "child", title: "Children", text: "Children aged 6 and below stay at no cost. Children aged 7 to 12 pay the child rate. Children above 12 pay the adult rate." },
          { icon: "food", title: "Food", text: "Do not bring food from outside into the resort." },
          { icon: "pet", title: "Pets", text: "Do not bring pets. The resort does not accept pets." },
          { icon: "campfire", title: "Campfire", text: "We make a campfire at no cost when the weather is good." },
        ],
      },
    },
    cancellation: {
      heading: "Cancellation",
      items: ["More than 30 days before your stay: full refund.", "21 to 30 days before: 75 % refund.", "16 to 20 days before: 50 % refund.", "15 days or less: no refund."],
      note: "We keep 10 % of each refund as an administrative charge. A refund takes a minimum of 10 working days. You can change your dates only if rooms are available. A change of dates can cost more. In peak season, we can charge for a change.",
    },
    plan: {
      heading: "Plan your stay at Vanya",
      text: "Tell us your dates, who is travelling and the room you would like. We will confirm availability and the rate, and arrange your jeep from Pulayampara.",
    },
    alsoIn: {
      heading: "Also in the hills",
      items: [
        { slug: "wave-water-front-resort-wayanad", text: "a lake, and an infinity pool above it" },
        { slug: "anubhav-resort-munnar", text: "tea plantations and wide valley views" },
      ],
    },
    faqs: [
      { q: "How do I get to Vanya Holiday Resort?", a: "The nearest airport is Cochin International (110 km) and the nearest railway station is Palakkad Junction (65 km). By bus, come to Thrissur (80 km). The nearest town is Nenmara, 22 km away. Cross the Pothundi forest check post before 3 pm, because the road closes after that." },
      { q: "Can I drive all the way to the resort?", a: "Only in a four-wheel-drive SUV. The last 900 metres are narrow and rough, so most guests use the paid parking near Pulayampara and take the resort’s free jeep up." },
      { q: "What time is check-in?", a: "From 2 pm. Rooms are held until 6 pm, so tell us if you will arrive later." },
      { q: "Are children charged?", a: "Children aged 6 and under stay free. From 7 to 12 a child rate applies, and over 12 the adult rate. Ask us for the rates when you enquire." },
      { q: "What is the cancellation policy?", a: "A full refund more than 30 days before your stay, 75 % at 21 to 30 days, 50 % at 16 to 20 days, and no refund at 15 days or less. A 10 % administrative charge applies to every refund." },
      { q: "What awards has Vanya won?", a: "The SATA Award and the Metro Expedition Award for Best Jungle Resort/Lodge in 2022, and the SATA Award again in 2023." },
    ],
    schema: {
      description: "An award-winning jungle resort in the forest hills of Nelliampathi, in the Western Ghats of Kerala.",
      streetAddress: "Ranimedu Estate, Pulayanpara, Muthalamada North",
      locality: "Nelliampathi",
      region: "Kerala",
      postalCode: "678508",
      checkinTime: "14:00",
      numberOfRooms: 14,
      petsAllowed: false,
      award: ["SATA Award, Best Jungle Resort/Lodge, 2022", "Metro Expedition Award, Best Jungle Resort/Lodge, 2022", "SATA Award, 2023"],
      amenities: ["Swimming pool", "Kids' pool", "Kids' play area", "Indoor and outdoor games", "Restaurant", "Campfire", "Free Wi-Fi", "Breakfast included"],
    },
  },
];

export const findStay = (slug: string) => stayPages.find((s) => s.slug === slug);
