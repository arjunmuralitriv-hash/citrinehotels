/**
 * Property pages (/stays/<slug>), one entry per property that has reviewed copy. Shaped like CMS documents so the other
 * properties follow without a new layout; a property without an entry here has no page yet.
 * Copy: copy/pages/stays-vanya-nelliampathi.md (reviewed). Facts: the client's details sheet (content/external/vanya-details.md),
 * awards and postal address from the old site. No prices anywhere (CLAUDE.md "Prices"); every client-placeholder part of the
 * copy is left out (lib/content.test.ts checks both).
 */
import { childPolicy } from "./policies.ts";
import type { AmenityKey } from "./amenities.ts";
import type { SiteImage } from "./properties.ts";
import { maldivesStays } from "./stays-maldives.ts";
import { keralaStays } from "./stays-kerala.ts";

/** `value` is optional: a list of places without distances shows the names alone. */
export type Row = { label: string; value?: string };
/** An icon grid in the "Included in every stay" style (water park, things to do). */
/** `image`: one photo shown full width above the section, with an optional caption. */
export type WidePhoto = SiteImage & { caption?: string };
export type IconSection = { heading: string; intro?: string; image?: WidePhoto; items: { icon: AmenityKey; title: string; detail?: string }[]; note?: string };
/** Icons for the "Before you travel" block (lib/travel-icons.ts). */
/** The travel icons, plus every amenity icon (lib/travel-icons.ts). */
export type TravelIcon = AmenityKey | "checkpost" | "jeep" | "check-in" | "id" | "child" | "food" | "pet" | "plane" | "boat" | "train" | "bus";
/** `facts`: short label and value pairs, only from stated data (bed, view, size, guests); absent facts are not shown. */
/** `amenities`: in-room amenities, only where stated (data/amenities.ts); none shows nothing. */
/** `image`: without one on every room, the rooms render as text cards instead of photo rows. */
export type Room = { name: string; tagline?: string; text: string; image?: SiteImage; facts?: { label: string; value: string }[]; amenities?: AmenityKey[] };
/** A titled list of named items with one line each, on a grey band: dining outlets, or a retreat's programmes. */
export type ListBand = { heading: string; intro?: string; image?: WidePhoto; items: { name: string; concept: string }[]; note?: string };

export type StayPage = {
  slug: string;
  seo: { title: string; description: string };
  h1: string;
  /** The line under the name in the hero. */
  lede?: string;
  /** The local place only ("Ambalavayal, Wayanad", "Desaru"); the page adds the region and country from the property. */
  eyebrow: string;
  intro: string[];
  hero: SiteImage;
  /** Beside the intro: the awards and/or `glance` (key facts as a table); with both, the glance sits under the awards. */
  awards?: { heading: string; label?: string; paragraphs: string[] };
  glance?: { heading: string; rows: Row[] };
  /** `common`: in-room amenities shared by every room, shown once above the rooms. */
  /** `tagline`: the large line under the "Rooms" label; `together`: sharing a room, as a titled block (Vanya). */
  /** `image`: one wide photo under the heading, where rooms have no names and so no photo rows (Torres de Selma). */
  rooms: { heading: string; tagline?: string; intro: string; image?: WidePhoto; items: Room[]; note?: string; together?: { heading: string; text: string; items: { label: string; value: string }[] }; common?: { heading: string; items: AmenityKey[]; note?: string } };
  /** Each item an icon (data/amenities.ts), a short title and its condition; the note is what costs extra. */
  included?: { heading: string; items: { icon: AmenityKey; title: string; detail: string }[]; note: { title: string; detail: string; icon?: AmenityKey } };
  /** Beside the intro: the "this is your view" photograph. */
  introImage?: SiteImage;
  /** "At the resort": its photograph; the amenities themselves are data/amenities.ts (the icon panel). */
  amenities?: { heading: string; image: SiteImage };
  activity?: { heading: string; text: string; image: SiteImage };
  /** Sections a larger resort needs; each renders only when present. */
  waterPark?: IconSection;
  dining?: ListBand;
  /** A retreat's programmes, each with its length and what it is for (Torres de Selma); shown like the dining list. */
  programmes?: ListBand;
  recreation?: IconSection;
  /** Halls with their published capacities (shown largest first) and the occasions the venue takes. */
  /** `image`: one hall, shown full width above the list, captioned with its name and capacity. */
  /** `halls`: only with published capacities; a venue without them (an estate taken whole) leaves them out. */
  events?: { heading: string; intro: string; image?: WidePhoto; halls?: { name: string; capacity: number }[]; occasions: string[]; note: string; link: { label: string; href: string } };
  /** Left out where the sources name no nearby places. */
  nearby?: { heading: string; rows: Row[]; note?: string; guide?: { label: string; href: string } };
  /** `mapQuery`: the property's own Google listing, for the map (loaded on request) and the directions link. */
  gettingThere: { heading: string; rows: Row[]; note: string; address: string; mapQuery?: string };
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
  cancellation?: { heading: string; items: string[]; note: string };
  plan: { heading: string; text: string };
  alsoIn?: { heading: string; items: { slug: string; text: string }[] };
  faqs: { q: string; a: string }[];
  /** structured data facts that are not already in the copy above; `country` is the ISO code (default IN) */
  schema: { description: string; streetAddress: string; locality: string; region: string; postalCode: string; country?: string; checkinTime?: string; numberOfRooms?: number; petsAllowed: boolean; award?: string[]; amenities: string[]; /** no parentOrganization: Citrine's role not yet stated (HF-01) */ noParent?: boolean };
};

const img = (src: string, width: number, height: number, alt: string, position = "50% 50%", positionMobile = position): SiteImage => ({ src, width, height, alt, position, positionMobile });

/** Vanya's rooms, stated for every room type: the client's sheet and their confirmation (content/external/vanya-details.md). */
// balcony: every room type has one (client, 2026-12-01)
// queen-size beds in every room (user, 2026-12-02)
// no air-conditioning in any room (user, 2026-12-08)
const vanyaRoom: AmenityKey[] = ["balcony", "wifi", "tv", "kettle", "bed-queen", "breakfast"];
// first read from the client's room photographs; the user's room copy (2026-12-02) lists them, so they stand
const vanyaFromPhotos = {
  Hornbill: ["sitting-area", "forest-view"],
  Woodpecker: ["sitting-area", "garden-view"], // a garden view, not access (user, 2026-12-02)
} satisfies Record<string, AmenityKey[]>;

export const stayPages: StayPage[] = [
  {
    // Copy: the client's page text (user, 2026-12-05), which replaces copy/pages/stays-wave-water-front-resort-wayanad.md. Facts: the client's fact sheet (content/external/wave-factsheet.md,
    // 2026-12-02), which wins over the old site. Left out until the client answers: room categories and sizes (W-07), event
    // capacities (W-10), postal address and distances (W-11, W-12), cancellation (W-19), "4-Star" (W-18).
    slug: "wave-water-front-resort-wayanad",
    seo: {
      title: "Lake View Resort in Wayanad · Wave Water Front Resort",
      description: "An infinity pool over Karapuzha Lake, 21 rooms with private balconies, a spa, a gym and a campfire in Ambalavayal, near the Edakkal Caves. Send an enquiry.",
    },
    h1: "Wave Water Front Resort",
    lede: "A lakeside retreat in Wayanad, overlooking the tranquil waters of Karapuzha Lake.",
    eyebrow: "Ambalavayal, Wayanad",
    intro: [
      "Set along the banks of Karapuzha Lake in Ambalavayal, Wave Water Front Resort brings together scenic surroundings, comfortable accommodation and a range of experiences for a memorable stay in Wayanad.",
      "The resort features 21 rooms, each with a private balcony, alongside an infinity swimming pool overlooking the lake. Landscaped lawns, a sun deck and inviting communal spaces offer plenty of opportunities to unwind and enjoy the surroundings.",
      "Whether travelling with family, planning a leisurely weekend or seeking a quiet escape for two, Wave offers a setting to experience Wayanad at a relaxed pace.",
    ],
    hero: img("/images/wave/wave-aerial.webp", 1674, 940, "Aerial view of the cottages and pools of Wave Water Front Resort above Karapuzha Lake, Wayanad", "50% 50%", "42% 50%"),
    introImage: img("/images/wave/wave-infinity-pool.webp", 1457, 1080, "A swimming pool with a view of Karapuzha Lake, at Wave Water Front Resort", "50% 62%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Setting", value: "Banks of Karapuzha Lake" },
        { label: "Accommodation", value: "21 rooms" },
        { label: "Room features", value: "Private balcony" },
        { label: "Bed configuration", value: "Twin or double" },
        { label: "Meal plans", value: "Breakfast, half board or full board" },
        { label: "Check-in", value: "From 2 pm" },
        { label: "Check-out", value: "By 11 am" },
        { label: "Nearby attraction", value: "Edakkal Caves" },
      ],
    },
    rooms: {
      heading: "Rooms",
      tagline: "Every room comes with its own private balcony.",
      intro: "Designed for a comfortable stay amidst Wayanad’s natural surroundings, the resort offers 21 air-conditioned rooms, each featuring a private balcony.",
      // one room category only (user, 2026-12-04)
      items: [
        { name: "Wave Exotica", tagline: "Your own balcony on the greenery.", text: "A comfortable accommodation option featuring a double bed or twin beds, air-conditioning and a private balcony overlooking the surrounding greenery.", facts: [{ label: "Beds", value: "A double bed, or two twin beds" }, { label: "Extra guests", value: "Extra mattress, at a charge" }], amenities: ["air-conditioning", "balcony", "bed-twin", "wifi"], image: img("/images/wave/wave-double-room.webp", 1672, 941, "A Wave Exotica room at Wave Water Front Resort with a padded headboard, and the balcony door open onto the trees", "40% 55%") },
      ],
      together: {
        heading: "Staying together",
        text: "Travelling with family or a group? Additional guests can be accommodated in the room with an extra mattress, available at an additional charge.",
        items: childPolicy.rows,
      },
    },
    // services from the fact sheet [p2]
    included: {
      heading: "For every guest",
      items: [
        { icon: "wifi", title: "Free Wi-Fi", detail: "Complimentary for guests" },
        { icon: "parking", title: "Free parking", detail: "At the resort" },
        { icon: "front-desk", title: "Front desk and concierge", detail: "Open 24 hours" },
        { icon: "housekeeping", title: "Housekeeping and laundry", detail: "During your stay" },
        { icon: "doctor", title: "Doctor on call", detail: "Through the front desk" },
        { icon: "accessible", title: "Wheelchair accessible", detail: "For guests who need it" },
      ],
      note: { title: "Airport transfers", detail: "On request, at an additional charge", icon: "shuttle" },
    },
    amenities: {
      heading: "At the resort",
      image: img("/images/wave/wave-pavilion.webp", 1945, 809, "A tiled pavilion on the lawn beside the lake at Wave Water Front Resort", "50% 55%"),
    },
    activity: {
      heading: "Out on Karapuzha Lake",
      text: "The resort sits on the banks of Karapuzha Lake. Boat rides can be arranged on request, as can a jungle safari, water sports, a cooking class or a day of Wayanad sightseeing, including the Edakkal Caves. Tell our team what you would like when you enquire.",
      image: img("/images/wave/wave-lake-palms.webp", 1476, 1066, "Karapuzha Lake through the palms from Wave Water Front Resort", "50% 65%"),
    },
    dining: {
      heading: "Food & dining",
      intro: "Enjoy a selection of dining options at the resort, with a multi-cuisine restaurant and a café for refreshments between meals. Guests can choose from different meal plans when making their reservation, depending on their preferences.",
      image: { ...img("/images/wave/wave-restaurant.webp", 1393, 1129, "The multi-cuisine restaurant at Wave Water Front Resort, with long tables, cushioned benches and windows onto the trees", "50% 55%"), caption: "The restaurant" },
      items: [
        { name: "Restaurant", concept: "A multi-cuisine dining experience with menu options for children." },
        { name: "Café & coffee shop", concept: "A relaxed space for refreshments and coffee throughout the day." },
        { name: "Barbecue", concept: "Barbecue arrangements can be requested when making an enquiry." },
        { name: "Room service", concept: "Dining options delivered to the comfort of your room." },
      ],
    },
    recreation: {
      image: { ...img("/images/wave/wave-pool.webp", 1944, 809, "The pool in front of a tiled cottage at Wave Water Front Resort", "50% 55%"), caption: "The pool beside the cottages" },
      heading: "Experiences at the resort",
      intro: "From leisurely afternoons by the pool to evenings around a campfire, Wave Water Front Resort offers a variety of ways to enjoy your time in Wayanad. Guests can also enquire about curated experiences and activities in and around the destination.",
      items: [
        { icon: "pool", title: "Infinity swimming pool", detail: "Enjoy the pool with views of Karapuzha Lake." },
        { icon: "spa", title: "Spa", detail: "Relax with massages and wellness treatments." },
        { icon: "gym", title: "Gym", detail: "Maintain your fitness routine during your stay." },
        { icon: "paddle", title: "Badminton court", detail: "Enjoy a game during your leisure time." },
        { icon: "games", title: "Game room", detail: "Indoor entertainment for guests." },
        { icon: "kids-play", title: "Children’s play area", detail: "A dedicated space for younger guests." },
        { icon: "campfire", title: "Campfire", detail: "Spend an evening outdoors, weather permitting." },
        { icon: "lawn", title: "Lawns, sun deck & lounge", detail: "Relax and take in the lakeside surroundings." },
      ],
      note: "Experiences available on request: boat rides, jungle safaris, water sports, cooking classes and Wayanad sightseeing can be arranged upon enquiry.",
    },
    events: {
      image: { ...img("/images/wave/wave-campfire.webp", 975, 1614, "Campfire at night on the lawn at Wave Water Front Resort, with a lit pavilion behind", "50% 52%"), caption: "An evening around the campfire." },
      heading: "Celebrations & meetings by the lake",
      intro: "With dedicated event spaces, including a conference room and banquet facility, Wave Water Front Resort offers a setting for private celebrations, social gatherings and professional events. From intimate occasions to corporate meetings and conferences, the resort provides facilities for bringing people together in the scenic surroundings of Karapuzha Lake.",
      occasions: ["Private parties and celebrations", "Meetings and conferences"],
      note: "Share your occasion, preferred dates and expected number of guests with our team to discuss the arrangements.",
      link: { label: "Explore meetings & events", href: "/weddings-and-events/meetings" },
    },
    nearby: {
      heading: "Nearby attractions",
      rows: [
        { label: "Edakkal Caves", value: "Known for their ancient rock engravings and prehistoric carvings, the Edakkal Caves offer a glimpse into the region’s fascinating past." },
        { label: "Wayanad Heritage Museum, Ambalavayal", value: "Explore the cultural heritage and history of Wayanad through the museum’s collection of artefacts and exhibits." },
      ],
      note: "Discover some of Wayanad’s heritage and natural attractions during your stay at Wave Water Front Resort.",
    },
    gettingThere: {
      heading: "Getting there",
      rows: [{ label: "Airport transfers", value: "Available on request, at an additional charge" }, { label: "Parking", value: "Complimentary parking at the resort" }],
      note: "Located in Ambalavayal, Wave Water Front Resort offers access to some of Wayanad’s well-known attractions. Airport transfers can be arranged through our reservations team upon request.",
      address: "Ambalavayal, Wayanad, Kerala, India",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: "A few useful details to help you prepare for your stay.",
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "jeep", title: "Airport transfers", chip: "On request", text: "Airport transfers can be arranged on request at an additional charge. Please inform our reservations team in advance if you require this service." },
          { icon: "parking", title: "Parking", chip: "Complimentary", text: "Complimentary parking is available at the resort for guests." },
          { icon: "check-in", title: "Check-in", chip: "From 2 pm", text: "Check-in begins at 2 pm. All guests must present valid photo identification upon arrival." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "id", title: "Photo identification", text: "Guests must carry valid government-issued photo identification, such as an Aadhaar card, passport or driving licence." },
          { icon: "check-in", title: "Check-out", text: "Check-out is by 11 am." },
          childPolicy.tip,
          { icon: "child", title: "Additional guests", text: "Additional adults and extra mattresses are available at an additional charge." },
          { icon: "food", title: "Outside food", text: "Outside food is not permitted at the resort." },
          { icon: "pet", title: "Pets", text: "Pets are not permitted at the property." },
          { icon: "campfire", title: "Campfire", text: "Campfire arrangements are available in the evenings, subject to weather conditions." },
          { icon: "id", title: "Medical assistance", text: "A doctor is available on call. Guests requiring assistance can contact the front desk." },
          { icon: "id", title: "Accessibility", text: "The resort is wheelchair accessible." },
        ],
      },
    },
    plan: {
      heading: "Plan your stay at Wave Water Front Resort",
      text: "Planning a getaway to Wayanad? Share your travel dates, guest details and preferred meal plan with our reservations team. Our team will assist you with availability, accommodation options and applicable rates.",
    },
    alsoIn: {
      heading: "Also in the hills",
      items: [
        { slug: "vanya-nelliampathi", text: "A forest-side retreat surrounded by the natural landscapes of Nelliampathi." },
        { slug: "neelagiri-heritage-calicut", text: "A heritage-inspired stay in the heart of Calicut, offering convenient access to the city." },
      ],
    },
    faqs: [
      { q: "Where is Wave Water Front Resort located?", a: "Wave Water Front Resort is located in Ambalavayal, Wayanad, Kerala, along the banks of Karapuzha Lake. The property is also conveniently located near the Edakkal Caves." },
      { q: "Does the resort have a swimming pool?", a: "Yes. The resort features an infinity swimming pool overlooking Karapuzha Lake." },
      { q: "How many rooms does the resort have?", a: "The resort has 21 air-conditioned rooms. Each room features a private balcony and offers a choice of twin or double beds." },
      { q: "What are the check-in and check-out timings?", a: "Check-in begins at 2 pm, and check-out is by 11 am." },
      childPolicy.faq,
      { q: "What meal plans are available?", a: "Guests can choose between breakfast only (CP), breakfast and one main meal (MAP), or breakfast, lunch and dinner (AP)." },
      { q: "Is there Wi-Fi and parking?", a: "Yes. Wi-Fi and parking are complimentary for guests." },
      { q: "Can the resort arrange airport transfers?", a: "Yes, on request and at an additional charge. Let our reservations team know your arrival details in advance." },
      { q: "What can we do around the resort?", a: "Boat rides, jungle safaris, water sports, cooking classes and Wayanad sightseeing, including the Edakkal Caves, can be arranged on request. At the resort there is an infinity pool, a spa, a gym, a badminton court, a game room and a children’s play area." },
      { q: "What do we need to bring at check-in?", a: "Valid government-issued photo identification for each guest, such as an Aadhaar card, passport or driving licence." },
      { q: "Are pets or outside food allowed?", a: "No. Pets and outside food are not permitted at the resort." },
      { q: "Is the resort wheelchair accessible?", a: "Yes. The resort is wheelchair accessible, and a doctor is available on call." },
      { q: "Can the resort accommodate private events and corporate meetings?", a: "Yes. The resort has a conference room and banquet facility for private celebrations, gatherings, meetings and conferences. Contact our team with your preferred date and guest count for further details." },
    ],
    schema: {
      description: "A lake view resort in Ambalavayal, Wayanad, on the banks of Karapuzha Lake, with 21 rooms with balconies, an infinity pool, a spa and a gym.",
      streetAddress: "Ambalavayal",
      locality: "Ambalavayal",
      region: "Kerala",
      postalCode: "",
      checkinTime: "14:00",
      numberOfRooms: 21,
      petsAllowed: false,
      amenities: ["Infinity pool", "Spa", "Gym", "Restaurant", "Café", "Kids' play area", "Badminton court", "Free Wi-Fi", "Free parking", "Wheelchair accessible", "Air conditioning"],
    },
  },
  {
    slug: "vanya-nelliampathi",
    seo: {
      title: "Vanya, Award-Winning Jungle Resort in Nelliyampathy",
      description: "SATA Award winner for Best Jungle Resort/Lodge, 2022 and 2023. Forest, birdsong, a pool, safaris and campfires in Nelliampathi. Send an enquiry for your dates.",
    },
    // user, 2026-12-01
    h1: "Vanya Holiday Resort",
    lede: "An award-winning forest retreat, nestled in the untamed beauty of Nelliampathi.",
    // no role line on any property (user, 2026-12-02)
    eyebrow: "Nelliampathi, Palakkad",
    // intro, awards, rooms, safari, arrival and plan: the user's revised copy, 2026-12-08
    intro: [
      "Set high in the forested hills of the Western Ghats, Vanya Holiday Resort is surrounded by towering trees, sprawling tea and coffee estates, and viewpoints overlooking mist-filled valleys.",
      "Mornings begin with birdsong as mist drifts through the hills. Spend your days slowing down, exploring the wilderness and taking in the surrounding landscape. As evening falls, gather around the campfire and enjoy the quiet of the forest.",
      "Nelliampathi (also spelt Nelliyampathy) is a destination for those who enjoy a slower pace of life. At Vanya, that sense of tranquillity is at the heart of the experience.",
    ],
    hero: img("/images/vanya/vanya-exterior.webp", 1536, 1024, "The main building at Vanya Holiday Resort among tall forest trees, with stone steps up the slope", "55% 40%", "52% 50%"),
    introImage: img("/images/vanya/vanya-balcony-view.webp", 1536, 1024, "View from a balcony at Vanya Holiday Resort over the forest grounds, with a gazebo and garden paths among tall trees", "60% 45%"),
    awards: {
      heading: "Recognised among the best in jungle hospitality",
      label: "Best Jungle Resort/Lodge · SATA Awards, 2022 & 2023",
      paragraphs: [
        "Vanya’s distinctive setting and hospitality have earned recognition at the regional tourism level. In 2022, the resort received the SATA Award and the Metro Expedition Award for Best Jungle Resort/Lodge, followed by the SATA Award again in 2023.",
        "Two consecutive years of SATA recognition, shaped by the wilderness that surrounds the resort.",
      ],
    },
    // vanya-details.md; no check-out time until the client confirms it (the sheet says "11.00 PM")
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Rooms", value: "14, in three styles" },
        { label: "Breakfast", value: "Included with every stay" },
        { label: "Check-in", value: "From 2 pm" },
        { label: "Pool", value: "Open 7 am to 7 pm" },
        { label: "The last 900 m", value: "By the resort's free jeep" },
        { label: "Cochin airport", value: "110 km" },
      ],
    },
    rooms: {
      // the user's room copy, 2026-12-02
      heading: "Rooms",
      tagline: "A stay shaped by the forest.",
      intro: "Fourteen thoughtfully appointed rooms across three distinct styles, each offering its own connection to the surrounding greenery. Breakfast is included with every stay.",
      items: [
        { name: "Hornbill", tagline: "A window into the wilderness.", text: "Wake up to views of the forest through a sweeping glass wall. With a comfortable sitting area by the window and a queen-size bed, Hornbill brings the outdoors into your stay.", facts: [{ label: "The view", value: "The forest, framed by a wall of glass." }], amenities: [...vanyaRoom, ...vanyaFromPhotos.Hornbill], image: img("/images/vanya/vanya-hornbill-room.webp", 1612, 976, "Hornbill room at Vanya Holiday Resort, with a glass wall onto the forest, leather sling chairs and a queen-size bed", "45% 55%") },
        { name: "Woodpecker", tagline: "A little closer to nature.", text: "A comfortable queen-size bed, inviting cane chairs and a garden view make Woodpecker a restful retreat for those who enjoy being surrounded by greenery.", facts: [{ label: "The view", value: "Over the garden." }], amenities: [...vanyaRoom, ...vanyaFromPhotos.Woodpecker], image: img("/images/vanya/vanya-woodpecker-room.webp", 1661, 947, "Woodpecker room at Vanya Holiday Resort, with a queen-size bed and cane chairs", "55% 55%") },
        { name: "Bulbul", tagline: "Comfort, simply considered.", text: "Centred around a queen-size bed, Bulbul offers a welcoming space to unwind after a day exploring the hills and forests of Nelliampathi.", amenities: [...vanyaRoom], image: img("/images/vanya/vanya-room-bulbul.webp", 1536, 1024, "Bulbul room at Vanya Holiday Resort, with a queen-size bed, cane chairs and a wide window onto the forest") },
      ],
      together: {
        heading: "Staying together",
        text: "Travelling with family? Additional adults and children can be accommodated in the same room, subject to occupancy limits.",
        items: childPolicy.rows,
      },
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
      image: img("/images/vanya/vanya-hornbill-gazebo.jpg", 1920, 1080, "A garden gazebo among the trees at Vanya Holiday Resort, with painted hornbill figures on a timber arch", "45% 45%"),
    },
    activity: {
      heading: "By jeep to Meenampara and Mattumala",
      text: "The resort’s jeep safari takes you to two of Nelliampathi’s viewpoints, Meenampara and Mattumala, in approximately two and a half hours. Each jeep can accommodate up to seven guests. Set out early to see the valley while it is still covered in mist. The safari is charged separately; ask us about it when you enquire.",
      image: img("/images/vanya/vanya-jeep.webp", 1672, 941, "The Vanya Holiday Resort jeep on a wet forest road in the Nelliampathi hills", "45% 55%"),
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
      // the listing the user shared (share.google, 2026-12-02)
      mapQuery: "Vanya by Citrine, Nelliampathi",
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
      intro: "A few details will help you plan your arrival. Please read them before setting off.",
      // ASD-STE100 Simplified Technical English (client, 2026-12-01): short sentences, one instruction each, active voice
      route: {
        heading: "Your arrival",
        intro: "Read these steps before you travel.",
        activityPhoto: true,
        stops: [
          { icon: "checkpost", title: "Pothundi forest check post", text: "Pass through the check post before 3 pm. The Forest Department closes the road after that.", chip: "Before 3 pm" },
          { icon: "parking", title: "Pulayampara", text: "Park your car in the paid parking area on the main road.", chip: "Paid parking" },
          { icon: "jeep", title: "The last 900 metres", text: "The road to the resort is narrow and rough. Only four-wheel-drive vehicles can use it. Our complimentary resort jeep will bring you up to the property.", chip: "Free resort jeep" },
          { icon: "check-in", title: "Check-in", text: "Check-in begins at 2 pm. Your room will be held until 6 pm. If you expect to arrive later, please inform us in advance. Early check-in is subject to room availability.", chip: "From 2 pm" },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "id", title: "Photo ID", text: "Bring an original photo ID for each adult. Use a passport, an Aadhaar card, a driving licence or a voter ID. Foreign guests must show a passport and a valid visa." },
          { icon: "pool", title: "Pool", text: "The pool is open from 7 am to 7 pm. Wear swimwear made of nylon or polyester. Do not wear cotton clothes in the pool." },
          childPolicy.tip,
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
      text: "Tell us your dates, who is travelling and which room you prefer. We will confirm availability and rates, and arrange your jeep transfer from Pulayampara.",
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
      childPolicy.faq,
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
  {
    // Facts: the client's fact sheet (content/external/lotus-desaru-factsheet.md, 2026-12-01), which wins over the resort's
    // site (content/external/lotus-desaru.md, used only for the house rules). Associated property: never "managed by".
    // Left out on purpose: prices and charges, check-in times (not in the sheet), the sheet's phone number (LD-17).
    slug: "lotus-desaru-beach-resort",
    seo: {
      title: "Lotus Desaru Beach Resort & Spa, Johor, Malaysia · Citrine",
      description: "A family beach resort in Desaru, Johor: suites with up to four bedrooms, the SPLASH water park, eight places to eat and 13 event halls. Send us your dates.",
    },
    h1: "Lotus Desaru Beach Resort & Spa",
    lede: "Malaysia’s largest beach resort, with a water park and the South China Sea at the door.",
    eyebrow: "Desaru",
    intro: [
      "Lotus Desaru Beach Resort & Spa is on the eastern coast of Johor, looking out over the South China Sea. It is a large holiday resort made for families, with the beach at the door and a water park inside the grounds.",
      "The suites give families and groups room to spread out, with living and dining areas, kitchenettes and up to four bedrooms. Between swims there is mini golf, pickleball, sea sports and a spa, and peacocks and parrots in the aviary.",
      "The resort also hosts conferences, team outings, annual dinners and weddings, in thirteen halls of every size.",
    ],
    hero: img("/images/lotus/lotus-aerial-sea.webp", 1448, 1086, "Aerial view of Lotus Desaru Beach Resort & Spa, its pastel blocks with red roofs and white towers set among trees, with the South China Sea beyond", "50% 55%", "45% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Setting", value: "Beachfront" },
        { label: "Grounds", value: "About 25 acres" },
        { label: "Accommodation blocks", value: "18" },
        { label: "Apartments, suites and penthouses", value: "793" },
        { label: "Water park", value: "SPLASH, on site" },
        { label: "Places to eat", value: "8" },
        { label: "Event halls", value: "13" },
      ],
    },
    rooms: {
      heading: "Suites",
      intro: "Eight kinds of suite, from a one-bedroom duplex to a four-bedroom family suite and a penthouse with sea views.",
      common: {
        heading: "In the suites",
        items: ["air-conditioning", "living-dining", "kitchenette", "microwave", "fridge", "tv", "kettle", "bathroom", "safe", "wifi"],
        note: "Features vary by category. Ask us about the suite you have in mind.",
      },
      items: [
        { name: "1 Bedroom Suite (Duplex)", tagline: "Two levels, with the bedroom upstairs.", text: "A suite on two levels, with the king-size bedroom upstairs, a bathroom, and a living and dining area.", facts: [{ label: "Bedrooms", value: "One, upstairs" }, { label: "Bed", value: "King, or twin" }, { label: "Size", value: "59 m²" }, { label: "Sleeps", value: "2 adults and 1 child sharing the bed" }], image: img("/images/lotus/lotus-1-bedroom-duplex.webp", 1580, 995, "Upstairs bedroom of a 1 Bedroom Suite (Duplex) at Lotus Desaru Beach Resort & Spa, with a king-size bed, parquet floor and a railing over the room below", "50% 55%") },
        { name: "Premier 1 Bedroom Suite (Duplex)", tagline: "The duplex, freshly upgraded.", text: "The upgraded version of the duplex suite, with a king-size bedroom.", facts: [{ label: "Bedrooms", value: "One" }, { label: "Bed", value: "King" }, { label: "Size", value: "59 m²" }, { label: "Sleeps", value: "2 adults and 1 child sharing the bed" }], image: img("/images/lotus/lotus-premier-1-bedroom-duplex.webp", 952, 600, "Bedroom of a Premier 1 Bedroom Suite (Duplex) at Lotus Desaru Beach Resort & Spa, with a king-size bed, a lit headboard wall, a dressing table and the bathroom beyond", "50% 55%") },
        { name: "2 Bedroom Suite", tagline: "Two bedrooms for a family of four.", text: "A master bedroom with a king-size bed, and a second bedroom with twin beds.", facts: [{ label: "Bedrooms", value: "Two" }, { label: "Beds", value: "King, and twin" }, { label: "Size", value: "78 m²" }, { label: "Sleeps", value: "Up to 4" }], image: img("/images/lotus/lotus-2-bedroom-suite.webp", 1674, 940, "Bedroom of a 2 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, parquet floor and tall curtained windows", "50% 55%") },
        { name: "Premier 2 Bedroom Suite", tagline: "The two-bedroom suite, freshly upgraded.", text: "The upgraded version of the two-bedroom suite.", facts: [{ label: "Bedrooms", value: "Two" }, { label: "Beds", value: "King, and twin" }, { label: "Size", value: "78 m²" }, { label: "Sleeps", value: "Up to 4" }], image: img("/images/lotus/lotus-premier-2-bedroom-suite.webp", 1672, 941, "Bedroom of a Premier 2 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, a lit headboard wall and a luggage rack", "50% 55%") },
        { name: "3 Bedroom Suite", tagline: "Three bedrooms, for up to six.", text: "Three bedrooms: one with a king-size bed, one with a queen-size bed and one with twin beds.", facts: [{ label: "Bedrooms", value: "Three" }, { label: "Beds", value: "King, queen and twin" }, { label: "Size", value: "117 m²" }, { label: "Sleeps", value: "Up to 6" }], image: img("/images/lotus/lotus-3-bedroom-suite.webp", 1674, 940, "A bedroom in a 3 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, a tall wardrobe and the bathroom beyond", "50% 55%") },
        { name: "Premier 3 Bedroom Suite", tagline: "The three-bedroom suite, freshly upgraded.", text: "The upgraded version of the three-bedroom suite: a king-size master bedroom, a queen bedroom and a twin bedroom.", facts: [{ label: "Bedrooms", value: "Three" }, { label: "Beds", value: "King, queen and twin" }, { label: "Size", value: "117 m²" }, { label: "Sleeps", value: "Up to 6" }], image: img("/images/lotus/lotus-premier-3-bedroom-suite.webp", 1600, 900, "The master bedroom of a Premier 3 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, a lit headboard wall and tall curtained windows", "50% 55%") },
        { name: "4 Bedroom Family Suite", tagline: "The largest suite, for up to eight.", text: "A duplex for the whole family, with four bedrooms and three bathrooms.", facts: [{ label: "Bedrooms", value: "Four" }, { label: "Bathrooms", value: "Three" }, { label: "Beds", value: "King, queen and four singles" }, { label: "Size", value: "210 m²" }, { label: "Sleeps", value: "Up to 8" }], image: img("/images/lotus/lotus-family-suite-bedroom.webp", 1000, 563, "A bedroom in a 4 Bedroom Family Suite at Lotus Desaru Beach Resort & Spa, with a four-poster bed, parquet floor and tall curtained windows", "50% 55%") },
        { name: "Penthouse", tagline: "Sea views from a private balcony.", text: "Three bedrooms, a private balcony and views out to sea.", facts: [{ label: "Bedrooms", value: "Three" }, { label: "Beds", value: "King, queen and two singles" }, { label: "View", value: "The sea" }, { label: "Size", value: "152 m²" }, { label: "Sleeps", value: "Up to 6" }], image: img("/images/lotus/lotus-penthouse.webp", 1535, 1025, "A twin bedroom in the Penthouse at Lotus Desaru Beach Resort & Spa, with two beds, a writing desk and a built-in wardrobe", "50% 55%") },
      ],
      note: "Tell us how many adults and children are travelling, and we will suggest the right suite.",
    },
    // Sizes, beds and guests per suite, and the services below: the resort's own site (content/external/lotus-desaru.md);
    // parking: the client's fact sheet. Charges for sea sports and transfers are not stated, so the note only says they apply.
    included: {
      heading: "For every guest",
      items: [
        { icon: "wifi", title: "Wi-Fi", detail: "In every suite" },
        { icon: "housekeeping", title: "Daily housekeeping", detail: "In every suite" },
        { icon: "shuttle", title: "Buggy service", detail: "Around the grounds" },
        { icon: "gym", title: "Fitness centre", detail: "Free for resort guests, 8 am to 8 pm daily" },
        { icon: "parking", title: "Parking", detail: "On site" },
        { icon: "shop", title: "Convenience store", detail: "In the resort" },
      ],
      note: { title: "At a charge", detail: "Sea sports, pickleball courts and transfers. We will confirm what applies when you enquire.", icon: "sea-sports" },
    },
    introImage: img("/images/lotus/lotus-desaru.webp", 1536, 1024, "Aerial view of the pools and gardens at Lotus Desaru Beach Resort & Spa", "50% 50%"),
    amenities: {
      heading: "At the resort",
      image: img("/images/lotus/lotus-lawn-towers.webp", 1447, 1087, "The central lawn at Lotus Desaru under an evening sky, with a beach volleyball court and the resort's towered blocks around it", "50% 55%"),
    },
    activity: {
      heading: "Room for the whole family",
      text: "The 4 Bedroom Family Suite is a duplex of about 210 m², with four bedrooms, three bathrooms, and a dining area with a kitchenette. Its king, queen and four single beds sleep up to eight, so a whole family can stay under one roof. The kitchenette has a fridge, a microwave and a kettle; cooking in the suites is not allowed.",
      image: img("/images/lotus/lotus-family-suite-dining.webp", 1671, 941, "Dining area and kitchenette of a 4 Bedroom Family Suite at Lotus Desaru Beach Resort & Spa", "50% 55%"),
    },
    waterPark: {
      image: { ...img("/images/lotus/lotus-pool-sunset.webp", 1672, 941, "The main pool at Lotus Desaru at sunset, with loungers, a children's play structure and the resort's towers beyond", "50% 60%"), caption: "The main pool at sunset" },
      heading: "SPLASH Water Park and the pools",
      intro: "The water park is inside the resort grounds. It suits families, children, school groups and day outings.",
      items: [
        { icon: "water-park", title: "Giant Coconut Fall", detail: "A tipping bucket that drenches everyone below" },
        { icon: "lazy-river", title: "Lazy River", detail: "Float slowly round the park" },
        { icon: "slide", title: "Water slides", detail: "In the water park" },
        { icon: "kids-pool", title: "Aqua Play", detail: "Water play for the family" },
        { icon: "pool", title: "Lagoon Pool", detail: "In the water park" },
        { icon: "water-park", title: "Poolside Grotto", detail: "In the water park" },
        { icon: "gazebo", title: "Relaxing Gazebo", detail: "Shade beside the water" },
        { icon: "pool", title: "Main outdoor pool", detail: "With space to relax poolside" },
        { icon: "pool", title: "Adult pool", detail: "A quieter pool for grown-ups" },
        { icon: "kids-pool", title: "Children’s pool", detail: "With a wading area" },
      ],
      note: "Ask us for the water park and pool hours when you enquire.",
    },
    dining: {
      heading: "Eight places to eat",
      intro: "From Malaysian classics to North and South Indian cooking, with vegetarian options, buffets and meals for special events.",
      items: [
        { name: "Teratai Coffee House", concept: "Malaysian classics and Western favourites" },
        { name: "Seafood Restaurant", concept: "Seafood and local cooking" },
        { name: "Beach Hut Bar", concept: "Food and drinks on the beach, with views of the sea" },
        { name: "Lotus Spices", concept: "North and South Indian cooking" },
        { name: "Korean BBQ", concept: "Korean-style grills" },
        { name: "Coffee Lab", concept: "Coffee in a modern café" },
        { name: "Lotus Express", concept: "Quick food for a day at the water park" },
        { name: "DIY Barbecue", concept: "A barbecue you cook yourself" },
      ],
      note: "Menus, opening hours and the outlets open can change. Ask us about them, and about dining packages, for your dates.",
    },
    recreation: {
      image: { ...img("/images/lotus/lotus-parasailing.webp", 1600, 900, "Parasailing off the beach at Lotus Desaru, a rainbow canopy above a speedboat on the South China Sea, with small sailing boats on the horizon", "50% 45%"), caption: "Parasailing off Desaru beach" },
      heading: "Beach, spa and things to do",
      intro: "The resort opens straight onto the beach, with sport, games and a spa in the grounds.",
      items: [
        { icon: "beach", title: "Beach access", detail: "Straight from the resort" },
        { icon: "sea-sports", title: "Sea sports", detail: "Jet ski, banana boat, parasailing, water skiing, canoe and sailing. Weather permitting; may carry a charge." },
        { icon: "golf", title: "Lotus Mini Golf", detail: "18 holes" },
        { icon: "paddle", title: "Lotus Pickleball", detail: "Courts and packages" },
        { icon: "spa", title: "Lotus Spa", detail: "Ayurveda-inspired treatments and massage" },
        { icon: "steam", title: "Sauna and steam", detail: "For relaxing after the spa" },
        { icon: "gym", title: "Fitness centre", detail: "Cardio and strength equipment" },
        { icon: "games", title: "Indoor games and a fun fair", detail: "For all ages" },
        { icon: "team", title: "Team building", detail: "Group activities for companies and families" },
        { icon: "aviary", title: "Aviary", detail: "Peacocks, parrots, geese and ducks" },
        { icon: "target", title: "More to try", detail: "Archery, basketball, volleyball, table tennis and bicycles" },
      ],
    },
    events: {
      image: { ...img("/images/lotus/lotus-hall-lian-hua.webp", 1535, 1025, "The Lian Hua hall at Lotus Desaru Beach Resort & Spa, set theatre-style with rows of covered chairs, a lectern and a head table", "50% 55%"), caption: "Lian Hua, for up to 400 guests" },
      heading: "Meetings and events",
      intro: "Thirteen halls, from rooms for thirty to the Seaview hall for up to a thousand. Tell us about your event and we will plan it with you.",
      halls: [
        { name: "Ballroom", capacity: 500 },
        { name: "Lian Hua", capacity: 400 },
        { name: "Thamarai", capacity: 200 },
        { name: "Sunflower", capacity: 200 },
        { name: "Orchid", capacity: 100 },
        { name: "Rose", capacity: 100 },
        { name: "Dahlia", capacity: 160 },
        { name: "Jasmine", capacity: 30 },
        { name: "Lily", capacity: 30 },
        { name: "Lavender", capacity: 30 },
        { name: "Carnation", capacity: 40 },
        { name: "Bougainvillea", capacity: 150 },
        { name: "Seaview", capacity: 1000 },
      ],
      occasions: ["Corporate meetings", "Conferences and conventions", "Seminars and training", "Team building", "Annual dinners", "Weddings and receptions", "Private functions", "Family reunions"],
      note: "These are the published capacities. Actual seating depends on the layout.",
      link: { label: "Weddings, meetings and events with Citrine", href: "/weddings-and-events" },
    },
    nearby: {
      heading: "Nearby",
      rows: [
        { label: "Desaru Coast Adventure Waterpark" },
        { label: "Desaru Fruit Farm" },
        { label: "The Els Club Desaru Coast (golf)" },
        { label: "Desaru Mini Zoo" },
        { label: "Tanjung Balau Fishermen Museum" },
        { label: "Kota Tinggi Firefly Park" },
        { label: "Kota Tinggi Museum" },
        { label: "Crocodile Farm" },
        { label: "Mangrove Educational Tour" },
      ],
      note: "Entry fees for these places are separate.",
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "By road", value: "Senai–Desaru Expressway (E22)" },
        { label: "Senai International Airport", value: "Airport transfer" },
        { label: "Kuala Lumpur International Airport", value: "Airport transfer" },
        { label: "Desaru Coast Ferry Terminal", value: "Transfer, about 10–12 minutes" },
        { label: "Tanjung Pengelih Ferry Terminal", value: "Transfer" },
        { label: "Larkin Sentral and Bandar Penawar bus terminals", value: "Transfer" },
        { label: "Around Desaru", value: "Local shuttles" },
      ],
      note: "Tell us if you need a transfer when you enquire, and we will confirm the options and any charge.",
      // as on the resort's own site, lotusdesaru.com (user, 2026-12-07: each property's own site wins)
      address: "Lot 1854, Jalan Desaru, Kota Tinggi, 81930, Johor, Malaysia",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: "A few things to know before you arrive.",
      tips: {
        heading: "Good to know",
        items: [
          childPolicy.tip,
          { icon: "pool", title: "Water park and pools", text: "Ask us for the opening hours when you enquire." },
          { icon: "beach", title: "Sea sports", text: "Sea sports depend on the weather. They can carry a charge." },
          { icon: "jeep", title: "Transfers", text: "Tell us if you need an airport or ferry transfer. We will confirm the options." },
          { icon: "child", title: "Younger guests", text: "The water park and the children’s pool suit younger guests. Ask us about age limits." },
          { icon: "pet", title: "House rules", text: "Do not bring pets, durians or mangosteens into the suites. Do not smoke in the suites, on balconies or in walkways." },
          { icon: "food", title: "Cooking", text: "Do not cook in the suites. This is a house rule, even though each suite has a kitchenette with a fridge, a microwave and a kettle." },
          { icon: "boat", title: "From Singapore", text: "A ferry runs from Tanah Merah in Singapore to the Desaru Coast Ferry Terminal on some days. Check the timetable before you travel." },
          { icon: "food", title: "Lotus Express", text: "The water park snack bar opens on weekends and public holidays only." },
          { icon: "campfire", title: "DIY Barbecue", text: "The beach barbecue is open from 6 pm to 11 pm." },
        ],
      },
    },
    plan: {
      heading: "Plan your stay at Lotus Desaru",
      text: "Tell us your dates, how many adults and children are travelling, and the suite you would like. We will check with the resort and reply with the options.",
    },
    alsoIn: {
      heading: "Also by the water",
      items: [
        { slug: "wave-water-front-resort-wayanad", text: "a lake, and an infinity pool above it" },
        { slug: "vishram-village-varkala", text: "wooden cottages on a lake near Varkala, with Ayurveda and yoga" },
      ],
    },
    faqs: [
      { q: "Where is Lotus Desaru Beach Resort & Spa?", a: "On the beach at Desaru, on the eastern coast of Johor, Malaysia, facing the South China Sea. The address is Lot 1854, Jalan Desaru, Kota Tinggi, 81930, Johor." },
      { q: "How do I get there?", a: "By road, take the Senai–Desaru Expressway (E22). Transfers are available from Senai International Airport, Kuala Lumpur International Airport and the Desaru Coast Ferry Terminal. Tell us if you need one when you enquire." },
      { q: "What kinds of suite are there?", a: "Eight: one, two and three bedroom suites, each also in an upgraded Premier version, a four-bedroom family suite on two levels, and a three-bedroom penthouse with sea views." },
      { q: "Is there a water park?", a: "Yes. SPLASH Water Park is inside the resort, with the Giant Coconut Fall, a lazy river, water slides and a lagoon pool. There is also a main pool, an adult pool and a children’s pool." },
      { q: "Is there Indian food?", a: "Yes. Lotus Spices serves North and South Indian food, and there are vegetarian options across the resort." },
      { q: "Can the resort host a conference or a wedding?", a: "Yes. There are thirteen halls. By the published figures, the Seaview hall takes up to 1,000 guests and the Ballroom up to 500; actual seating depends on the layout. Tell us the date and the number of guests." },
      { q: "Are sea sports available?", a: "Jet skiing, banana boat rides, parasailing, water skiing, canoeing and sailing are offered from the beach. They depend on the weather and can carry a charge." },
      { q: "How many guests does a suite sleep?", a: "The one-bedroom duplex suites sleep two adults and one child sharing the bed. The two-bedroom suites sleep up to four, the three-bedroom suites and the penthouse up to six, and the 4 Bedroom Family Suite up to eight." },
      { q: "Can we come from Singapore?", a: "Yes. A ferry runs from Tanah Merah in Singapore to the Desaru Coast Ferry Terminal on some days of the week, and the resort’s transfer from the terminal takes about 10 to 12 minutes. Check the ferry timetable before you travel." },
      { q: "Is there a gym?", a: "Yes. The fitness centre opens from 8 am to 8 pm every day and is free for resort guests." },
      { q: "What does the spa offer?", a: "Lotus Spa offers Ayurveda-inspired massages, including Abhyanga and Shirodhara, as well as body scrubs, body wraps and facials." },
      { q: "Can we cook in the suite?", a: "No. Each suite has a kitchenette with a fridge, a microwave and a kettle, but cooking in the suites is not allowed. There are eight places to eat in the resort, including a beach barbecue." },
      { q: "Are pets allowed?", a: "No. Pets are not allowed in the suites or the grounds around them. Durians, mangosteens and smoking are not allowed either." },
      childPolicy.faq,
    ],
    schema: {
      description: "A family beach resort with a water park on the eastern coast of Johor, Malaysia, facing the South China Sea.",
      streetAddress: "Lot 1854, Jalan Desaru",
      locality: "Kota Tinggi",
      region: "Johor",
      postalCode: "81930",
      country: "MY",
      numberOfRooms: 793,
      petsAllowed: false,
      amenities: ["Beachfront", "Water park", "Outdoor pool", "Adult pool", "Children's pool", "Spa", "Fitness centre", "Mini golf", "Pickleball", "Restaurant", "Free Wi-Fi", "Free parking", "Meeting rooms"],
    },
  },
  {
    // Copy: copy/pages/stays-torres-de-selma-catalonia.md. Facts: the property's own website, re-read 2026-12-02
    // (content/external/torres-de-selma.md). No role line (CLAUDE.md "Role lines"), no prices (rates stay in content/ only).
    // Left out until the client answers: room capacity [TS-06], group size [TS-07], the estate's own photos
    // [TS-03], and bed and breakfast (its dates ended in 2025). "Who it suits" is covered by the intro, programmes and retreat
    // sections. The copy's "Ayurveda in Kerala" link (Vishram) is not used: its Ayurveda centre is unconfirmed [VV-02].
    slug: "torres-de-selma-catalonia",
    seo: {
      title: "Torres de Selma: Ayurveda Retreat in Catalonia · Citrine",
      description: "An Ayurveda retreat in a stone estate begun around 945, in the Catalan mountains an hour from Barcelona: eight rooms, plant-based food, no Wi-Fi, adults only.",
    },
    h1: "Torres de Selma",
    lede: "An Ayurveda retreat in two stone towers and 37 hectares of forest, an hour from Barcelona.",
    eyebrow: "Aiguamúrcia",
    intro: [
      "Torres de Selma is an Ayurveda retreat in the mountains of Aiguamúrcia, in Catalonia, about an hour’s drive from Barcelona and Reus airports. Two stone towers stand on a rock where the first walls went up around the year 945. Around them are 37 hectares of forest, gardens and lakes, and no mobile signal.",
      "You come for a programme of classical Ayurveda, planned for you by the estate’s Ayurvedic doctor, and for the quiet that lets it work. The tradition behind the treatments comes from Kerala, and the programmes sit alongside medical care, never in place of it.",
      "The guesthouse is the oldest part of the estate, restored between 2016 and 2023. The rounded walls and small windows set deep in thick stone were kept; glass doors were added to bring in the light.",
    ],
    // Photos: the property's own site, downloaded at the user's go-ahead (2026-12-02; content/external/torres-de-selma.md,
    // "Downloaded photographs"). Used with permission (client, 2026-12-07). The two pool photos are not used (user).
    hero: img("/images/torres/torres-aerial-estate.webp", 2560, 1707, "Aerial view of Torres de Selma, stone buildings on a rise among forested hills", "50% 45%", "40% 50%"),
    introImage: img("/images/torres/torres-tower-house.webp", 2560, 1440, "The old stone tower house of Torres de Selma among oak trees", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Setting", value: "The mountains of Aiguamúrcia" },
        { label: "Estate", value: "37 hectares of forest, gardens and lakes" },
        { label: "Rooms", value: "8" },
        { label: "Programmes", value: "3 to 14 days" },
        { label: "Food", value: "Vegetarian, at Nalú" },
        { label: "Wi-Fi", value: "None; a wired socket in every room" },
        { label: "Guests", value: "Adults only (18 and over)" },
        { label: "Airports", value: "Barcelona and Reus, about an hour by car" },
      ],
    },
    programmes: {
      heading: "Ayurveda programmes",
      intro: "Every programme starts with the Ayurvedic doctor, who assesses you and sets your treatments, your practice and your meals. It ends with a last consultation and advice to take home.",
      image: { ...img("/images/torres/torres-treatment-room.webp", 2560, 1707, "An Ayurvedic treatment room at Torres de Selma", "50% 55%"), caption: "An Ayurveda treatment room" },
      items: [
        { name: "Weekend Wellness Retreat", concept: "3 days, Friday to Sunday · A first taste of Ayurveda" },
        { name: "Poorva Karma", concept: "7 days · The preparation that comes before Panchakarma" },
        { name: "Ayurvedic Vision and Clarity", concept: "7 days · Traditional eye care and rest from screens" },
        { name: "Boost Your Vitality", concept: "7 days · A follow-up after a cleanse, here or elsewhere" },
        { name: "Panchakarma", concept: "12 days · The classic Ayurvedic cleanse, at a gentle pace" },
        { name: "Ayurvedic Deep Cleansing", concept: "14 days · The estate’s most thorough cleanse" },
        { name: "Gut Health and Digestive Balance", concept: "14 days · Digestion" },
        { name: "Ayurvedic Weight Balance", concept: "14 days · Habits, digestion and metabolism; not a diet" },
        { name: "Body Posture Correction with Marma Therapy", concept: "14 days · Posture, tension and freedom of movement" },
      ],
      note: "Treatments are chosen by the doctor: Abhyanga oil massage, herbal steam in a cedar-wood cabin, herbal powder massage, Marma therapy and, on the cleansing programmes, selected Panchakarma procedures. Programmes run on set dates through the year; between them, the estate also offers single consultations and treatments.",
    },
    rooms: {
      heading: "Rooms",
      intro: "There are eight rooms, and no two are alike. Three are on the first floor of the old building; the others have their own door to the outside.",
      // two group rows (user, 2026-12-04): the site names no room types, only where the rooms are. Which photo shows which
      // group is read from the photos (beams under the roof; a door straight onto a terrace): ask the client to confirm [T-rooms]
      items: [
        { name: "Rooms in the Old Building", tagline: "Under dark beams, in the old building.", text: "Three, on the first floor of the old farmhouse, under dark wooden beams, with a deep-set window.", facts: [{ label: "Rooms", value: "3" }, { label: "Where", value: "First floor" }], image: img("/images/torres/torres-room-beams.webp", 2560, 1707, "A guest room in the old building at Torres de Selma, its bed under dark wooden beams and a deep-set window", "50% 55%") },
        { name: "Rooms with Their Own Entrance", tagline: "A door of your own to the outside.", text: "Five, each with a door of its own to the outside, here opening onto a terrace under the oaks.", facts: [{ label: "Rooms", value: "5" }, { label: "Entrance", value: "Their own, from outside" }], image: img("/images/torres/torres-room-own-entrance.webp", 2560, 1707, "A guest room at Torres de Selma with twin beds, a long wooden desk and a glass door open onto a terrace and oak trees", "50% 55%") },
      ],
      together: {
        heading: "In every room",
        text: "Each room has its own shape and a view of its own.",
        items: [
          { label: "Materials", value: "Natural" },
          { label: "Mattresses", value: "COCO-MAT" },
          { label: "Bathroom", value: "Rain shower and natural soaps" },
          { label: "Linen and towels", value: "Organic cotton" },
          { label: "Cleaning", value: "Every day" },
          { label: "Internet", value: "A wired socket; no Wi-Fi" },
        ],
      },
    },
    included: {
      heading: "Included in every programme",
      items: [
        { icon: "bed-king", title: "Your room", detail: "For every night of your programme" },
        { icon: "doctor", title: "Consultations", detail: "With the Ayurvedic doctor" },
        { icon: "ayurveda", title: "Your treatments", detail: "As prescribed for you" },
        { icon: "yoga", title: "Yoga, pranayama and meditation", detail: "Every day" },
        { icon: "catering", title: "Cooking workshops and talks", detail: "On Ayurveda" },
        { icon: "restaurant", title: "All meals", detail: "With herbal teas and filtered water" },
        { icon: "ayurveda", title: "Herbal remedies", detail: "Those prescribed during your stay" },
        { icon: "steam", title: "The pond and the sauna", detail: "As part of your treatment plan" },
      ],
      note: { title: "Not included", detail: "Flights, airport transfers and travel insurance", icon: "shuttle" },
    },
    amenities: {
      heading: "At the estate",
      image: img("/images/torres/torres-lounge-stone-arch.webp", 2048, 1365, "A lounge at Torres de Selma under dark beams, opening through a stone arch", "50% 55%"),
    },
    // Walks, bike routes, guided walks and the free-roaming animals: the property's own site ([LOC], [HOME]).
    activity: {
      heading: "Walk the 37 hectares",
      text: "The estate is forest, gardens and lakes, with walks from short loops to hikes of several hours and routes for mountain bikes. Regular guided walks go round the lakes and the permaculture gardens that supply the kitchen. Horses and donkeys roam free.",
      image: img("/images/torres/torres-aerial-mountain.webp", 2560, 1707, "The Torres de Selma estate on its terraces, with a forested mountain behind", "50% 50%"),
    },
    dining: {
      heading: "Food at Nalú",
      intro: "Everyone eats together. Meals are vegetarian and largely plant-based, and cooked to suit your programme.",
      image: { ...img("/images/torres/torres-nalu-long-table.webp", 2560, 1707, "The long communal table at Nalú, with glass walls onto the garden", "50% 55%"), caption: "The long table at Nalú" },
      items: [
        { name: "Nalú", concept: "One long table for twenty-two, built in 2022 inside the walls of an old ruin" },
        { name: "From the garden", concept: "Vegetables from the estate’s organic garden and nearby organic farms" },
        { name: "To drink", concept: "Herbal teas from the garden, and a juice of the day" },
      ],
    },
    recreation: {
      image: { ...img("/images/torres/torres-rock-terrace.webp", 2560, 1707, "Two loungers on a rock terrace above the valley at Torres de Selma", "50% 55%"), caption: "A terrace above the valley" },
      heading: "At the estate",
      intro: "The estate makes its own power from the sun, heats with wood in winter and cleans its own water. There is no Wi-Fi, and no mobile signal reaches the valley, so a break from screens comes with the place.",
      items: [
        { icon: "pond", title: "Natural swimming pond" },
        { icon: "steam", title: "Sauna and cedar-wood steam cabin" },
        { icon: "ayurveda", title: "Ayurveda treatment rooms" },
        { icon: "yoga", title: "Practice room", detail: "Above the restaurant" },
        { icon: "sitting-area", title: "Four lounges and terraces" },
        { icon: "library", title: "Library", detail: "In the old tower" },
        { icon: "estate", title: "37 hectares", detail: "Forest, gardens and lakes" },
        { icon: "trails", title: "Walking and mountain-bike routes", detail: "With guided walks" },
        { icon: "horses", title: "Horses and donkeys", detail: "Free on the estate" },
      ],
    },
    events: {
      // guests on mats, faces small: their consent is still to be confirmed with the estate (content file, "Check before use")
      image: { ...img("/images/torres/torres-practice-room.webp", 2560, 1707, "The practice room at Torres de Selma, with guests resting on mats", "50% 70%"), caption: "The practice room" },
      heading: "Host your own retreat",
      intro: "Yoga teachers, coaches, therapists and organisations can take the whole estate for a group. It offers the rooms, the practice room with forest on every side, vegetarian or Ayurvedic meals, treatments and massage, the pond and the sauna, and help with transfers. You lead your programme; the estate looks after everything around it.",
      occasions: ["Yoga retreats", "Coaching and leadership retreats", "Retreats for therapists", "Retreats for organisations"],
      note: "Each request is considered for fit before it is accepted. Tell us your dates, the size of your group and what you will run, and we’ll come back with a proposal.",
      link: { label: "Meetings, offsites and retreats with Citrine", href: "/weddings-and-events/meetings" },
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Barcelona airport", value: "About an hour by car" },
        { label: "Reus airport", value: "About an hour by car" },
      ],
      note: "A rental car is the easiest way to reach the estate. The last 4 km is a forest track that a standard car can drive.",
      address: "Partida Torres de Selma s/n, 43714 El Pla de Manlleu, Tarragona, Spain",
    },
    // ASD-STE100 Simplified Technical English, as on the Vanya page (copy note): one instruction per sentence, at most 20 words.
    beforeYouTravel: {
      heading: "Before you travel",
      intro: "Read these instructions before you start your journey.",
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "checkpost", title: "Your route", chip: "Before you leave", text: "Plan your route before you leave. There is no mobile signal in the valley." },
          { icon: "checkpost", title: "El Pla de Manlleu", chip: "Set your GPS", text: "Set your GPS to the village of El Pla de Manlleu. Do not set it to Torres de Selma. Some GPS systems use unsuitable mountain roads." },
          { icon: "checkpost", title: "The bridge", chip: "Follow the signs", text: "Drive through the village to the bridge. Then follow the signs to Torres de Selma." },
          { icon: "jeep", title: "The last 4 km", chip: "Forest track, about 15 minutes", text: "The last 4 km is a dirt track. A standard car can drive on it. A very low car can have difficulty." },
          { icon: "check-in", title: "Arrival time", chip: "Set by your programme", text: "For a programme of 7 days or more, arrive at 13:00 for lunch. For the weekend retreat, arrive on Friday between 15:00 and 16:00." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "jeep", title: "Car", text: "Rent a car. It is the easiest way to get to the estate." },
          { icon: "child", title: "Age", text: "Guests must be 18 or older to stay. Children can visit only with a parent or guardian." },
          { icon: "id", title: "Access", text: "The buildings are historic and the ground is uneven. The estate is not accessible for wheelchairs." },
          { icon: "food", title: "Before your programme", text: "After you book, the estate sends a health questionnaire and diet advice. Start the diet advice one to two weeks before you arrive." },
          { icon: "id", title: "Health", text: "Tell the estate about medical conditions, medication or recent surgery before you arrive. Continue to take your prescribed medication. Stop only if your doctor tells you to." },
          { icon: "food", title: "Food", text: "The estate serves only vegetarian food." },
          { icon: "food", title: "Dinner", text: "On programmes, dinner at Nalú is served between 19:00 and 20:00." },
          { icon: "campfire", title: "Smoking", text: "Do not smoke anywhere on the estate, indoors or outdoors. Do not light a fire." },
          { icon: "pet", title: "Dogs", text: "Do not bring a dog. Six dogs live at the estate." },
          { icon: "id", title: "Internet", text: "There is no Wi-Fi. Each room has a wired internet socket (RJ45). Bring your own adaptor." },
          { icon: "check-in", title: "Departure", text: "A programme of 7 days or more ends at 11:00 on the last day. The weekend retreat ends on Sunday at 17:00." },
        ],
      },
    },
    cancellation: {
      heading: "Cancellation",
      items: ["More than 30 days before arrival: full refund.", "10 to 30 days before arrival: 50 % refund.", "Less than 10 days before arrival: no refund, unless the estate fills your place."],
      note: "In exceptional cases, you can change your dates. The money you paid then goes to the new dates. For a group that takes the whole estate, the 50 % deposit is not refundable. Pay the remaining 50 % 60 days before the event.",
    },
    plan: {
      heading: "Plan your stay at Torres de Selma",
      text: "Tell us which programme you are interested in, your dates and how many of you are coming. We’ll check with the estate and confirm availability.",
    },
    alsoIn: {
      heading: "Also in the forest",
      items: [{ slug: "vanya-nelliampathi", text: "a jungle resort in the Nelliampathi forests" }],
    },
    faqs: [
      { q: "Where is Torres de Selma?", a: "In the mountains of Aiguamúrcia, in Catalonia, Spain, near the village of El Pla de Manlleu in the province of Tarragona. It is about an hour’s drive from Barcelona and Reus airports." },
      { q: "How do I get there?", a: "By car. Set your GPS to El Pla de Manlleu, not to the retreat, and follow the signs from the bridge. The last 4 km is a forest track of about fifteen minutes; a standard car manages it." },
      { q: "Is there Wi-Fi?", a: "No. There is no Wi-Fi and no mobile signal. Every room has a wired internet socket; bring your own adaptor." },
      { q: "Can children stay?", a: "No. Guests must be 18 or over to stay overnight." },
      { q: "What does a programme include?", a: "Your room, consultations with the Ayurvedic doctor, the treatments prescribed, daily yoga and meditation, workshops, all meals and herbal remedies. Flights, transfers and travel insurance are not included." },
      { q: "What times do programmes start and end?", a: "Programmes of a week or more start at 13:00 with lunch and end by 11:00 on the last day. The weekend retreat runs from Friday afternoon to Sunday at 17:00." },
      { q: "Can we hire Torres de Selma for our own retreat?", a: "Yes. The whole estate can be taken by a group, with rooms, meals, practice space and treatments arranged around your programme." },
      { q: "What is the cancellation policy?", a: "A full refund more than 30 days before arrival, half between 30 and 10 days, and none in the last 10 days unless the place is filled again." },
      { q: "What is the food like?", a: "Vegetarian and largely plant-based, cooked to suit your programme, with vegetables from the estate’s organic garden and nearby organic farms. Everyone eats together at one long table in Nalú." },
      { q: "Is there a pool?", a: "There is a natural swimming pond, and a sauna. Both are used as part of your treatment plan." },
      { q: "Can I come for a single treatment, outside a programme?", a: "Yes. Between programmes the estate offers a single consultation with the Ayurvedic doctor, or single treatments such as Abhyanga and Shirodhara, with the cedar-wood steam cabin if you wish." },
      { q: "Is the estate accessible for wheelchair users?", a: "No. The buildings are historic and the ground is uneven, so the estate is not accessible for wheelchairs." },
      { q: "Can I bring my dog?", a: "No. Six dogs live at the estate, with horses and donkeys, so guests’ dogs are not accepted." },
      { q: "Can I smoke?", a: "No. The whole estate is smoke-free, indoors and outdoors, and no open fire of any kind is allowed." },
    ],
    schema: {
      description: "An Ayurveda retreat in a stone estate begun around 945, in the mountains of Aiguamúrcia, Catalonia, Spain.",
      streetAddress: "Partida Torres de Selma s/n",
      locality: "El Pla de Manlleu",
      region: "Tarragona",
      postalCode: "43714",
      country: "ES",
      numberOfRooms: 8,
      petsAllowed: false,
      noParent: true, // no line about Citrine's role (user, 2026-12-07)
      amenities: ["Natural swimming pond", "Sauna", "Ayurveda treatment rooms", "Yoga and meditation room", "Vegetarian restaurant"],
    },
  },
  ...keralaStays,
  ...maldivesStays,
];

export const findStay = (slug: string) => stayPages.find((s) => s.slug === slug);
