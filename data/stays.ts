/**
 * Property pages (/stays/<slug>), one entry per property that has reviewed copy. Shaped like CMS documents so the other
 * properties follow without a new layout; a property without an entry here has no page yet.
 * Copy: copy/pages/stays-vanya-nelliampathi.md (reviewed). Facts: the client's details sheet (content/external/vanya-details.md),
 * awards and postal address from the old site. No prices anywhere (docs/site-rules.md "Prices"); every client-placeholder part of the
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
      description: "SATA Award winner for Best Jungle Resort/Lodge, 2022 and 2023. Forest, birdsong, a pool, safaris and campfires in Nelliampathi. Enquire for your dates.",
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
    // intro to plan card: the client's copy (user, 2026-12-08)
    lede: "Your family holiday, all in one place.",
    eyebrow: "Desaru",
    intro: [
      "A beachfront escape on the eastern coast of Johor, where the South China Sea meets a resort full of things to do. At Lotus Desaru Beach Resort & Spa, the day might begin with a walk along the beach, continue with an afternoon at the water park and end with dinner together after a day of family adventures.",
      "Set across approximately 25 acres, the resort brings together 793 apartments, suites and penthouses across 18 accommodation blocks. There is a water park within the grounds, several swimming pools, eight dining outlets and activities for guests of different ages.",
      "Whether you are planning a family holiday, travelling with a larger group or bringing everyone together for a celebration, there is room to make the stay your own.",
      "More space for everyone. More to enjoy together.",
    ],
    hero: img("/images/lotus/lotus-aerial-sea.webp", 1448, 1086, "Aerial view of Lotus Desaru Beach Resort & Spa, its pastel blocks with red roofs and white towers set among trees, with the South China Sea beyond", "50% 55%", "45% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Location", value: "Desaru, Johor, Malaysia" },
        { label: "Setting", value: "Beachfront, facing the South China Sea" },
        { label: "Grounds", value: "Approximately 25 acres" },
        { label: "Accommodation", value: "793 apartments, suites and penthouses" },
        { label: "Accommodation blocks", value: "18" },
        { label: "Water park", value: "SPLASH, within the resort" },
        { label: "Dining", value: "Eight outlets" },
        { label: "Event venues", value: "13 halls" },
      ],
    },
    rooms: {
      heading: "Suites",
      tagline: "Stay together, with room to spread out",
      intro: "A family holiday is easier when everyone has space. Lotus Desaru offers eight suite categories, from a one-bedroom duplex for a couple or small family to a four-bedroom family suite for a group of eight. Each suite is designed with a living and dining area, kitchenette and the essentials for a comfortable stay. Depending on the category, you can have one, two, three or four bedrooms, with upgraded Premier options available in selected categories.",
      common: {
        heading: "In the suites",
        items: ["air-conditioning", "living-dining", "kitchenette", "microwave", "fridge", "tv", "kettle", "bathroom", "safe", "wifi"],
        note: "Features vary by category. Cooking is not permitted in the suites.",
      },
      items: [
        { name: "1 Bedroom Suite (Duplex)", tagline: "Two levels, with the bedroom upstairs.", text: "A two-level layout with the bedroom upstairs and a living and dining area below. Choose a king-size or twin-bed configuration.", facts: [{ label: "Bedrooms", value: "One, upstairs" }, { label: "Bed", value: "King, or twin" }, { label: "Size", value: "59 m²" }, { label: "Sleeps", value: "2 adults and 1 child sharing the bed" }], image: img("/images/lotus/lotus-1-bedroom-duplex.webp", 1580, 995, "Upstairs bedroom of a 1 Bedroom Suite (Duplex) at Lotus Desaru Beach Resort & Spa, with a king-size bed, parquet floor and a railing over the room below", "50% 55%") },
        { name: "Premier 1 Bedroom Suite (Duplex)", tagline: "The duplex, freshly upgraded.", text: "The upgraded version of the one-bedroom duplex, with a king-size bedroom and a comfortable two-level layout.", facts: [{ label: "Bedrooms", value: "One" }, { label: "Bed", value: "King" }, { label: "Size", value: "59 m²" }, { label: "Sleeps", value: "2 adults and 1 child sharing the bed" }], image: img("/images/lotus/lotus-premier-1-bedroom-duplex.webp", 952, 600, "Bedroom of a Premier 1 Bedroom Suite (Duplex) at Lotus Desaru Beach Resort & Spa, with a king-size bed, a lit headboard wall, a dressing table and the bathroom beyond", "50% 55%") },
        { name: "2 Bedroom Suite", tagline: "Two bedrooms for a family of four.", text: "A practical choice for a family or a small group. The suite has a master bedroom with a king-size bed and a second bedroom with twin beds.", facts: [{ label: "Bedrooms", value: "Two" }, { label: "Beds", value: "King, and twin" }, { label: "Size", value: "78 m²" }, { label: "Sleeps", value: "Up to 4" }], image: img("/images/lotus/lotus-2-bedroom-suite.webp", 1674, 940, "Bedroom of a 2 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, parquet floor and tall curtained windows", "50% 55%") },
        { name: "Premier 2 Bedroom Suite", tagline: "The two-bedroom suite, freshly upgraded.", text: "The upgraded version of the two-bedroom suite, with a king-size master bedroom and a second bedroom with twin beds.", facts: [{ label: "Bedrooms", value: "Two" }, { label: "Beds", value: "King, and twin" }, { label: "Size", value: "78 m²" }, { label: "Sleeps", value: "Up to 4" }], image: img("/images/lotus/lotus-premier-2-bedroom-suite.webp", 1672, 941, "Bedroom of a Premier 2 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, a lit headboard wall and a luggage rack", "50% 55%") },
        { name: "3 Bedroom Suite", tagline: "Three bedrooms, for up to six.", text: "Bring the family together under one roof. The three-bedroom layout includes a king-size bedroom, a queen-size bedroom and a twin bedroom.", facts: [{ label: "Bedrooms", value: "Three" }, { label: "Beds", value: "King, queen and twin" }, { label: "Size", value: "117 m²" }, { label: "Sleeps", value: "Up to 6" }], image: img("/images/lotus/lotus-3-bedroom-suite.webp", 1674, 940, "A bedroom in a 3 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, a tall wardrobe and the bathroom beyond", "50% 55%") },
        { name: "Premier 3 Bedroom Suite", tagline: "The three-bedroom suite, freshly upgraded.", text: "An upgraded three-bedroom option with the same practical arrangement of a king-size master bedroom, queen bedroom and twin bedroom.", facts: [{ label: "Bedrooms", value: "Three" }, { label: "Beds", value: "King, queen and twin" }, { label: "Size", value: "117 m²" }, { label: "Sleeps", value: "Up to 6" }], image: img("/images/lotus/lotus-premier-3-bedroom-suite.webp", 1600, 900, "The master bedroom of a Premier 3 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, a lit headboard wall and tall curtained windows", "50% 55%") },
        { name: "4 Bedroom Family Suite", tagline: "The largest suite, for up to eight.", text: "Designed for larger families and groups, this two-level suite has four bedrooms and three bathrooms. The sleeping arrangement includes a king-size bed, a queen-size bed and four single beds. A dining area and kitchenette give everyone space to gather between activities.", facts: [{ label: "Bedrooms", value: "Four" }, { label: "Bathrooms", value: "Three" }, { label: "Beds", value: "King, queen and four singles" }, { label: "Size", value: "210 m²" }, { label: "Sleeps", value: "Up to 8" }], image: img("/images/lotus/lotus-family-suite-bedroom.webp", 1000, 563, "A bedroom in a 4 Bedroom Family Suite at Lotus Desaru Beach Resort & Spa, with a four-poster bed, parquet floor and tall curtained windows", "50% 55%") },
        { name: "Penthouse", tagline: "Sea views from a private balcony.", text: "A three-bedroom penthouse with a private balcony and views of the sea. With a king-size bedroom, queen-size bedroom and two single beds, it is a spacious option for families or groups looking for a higher-level stay.", facts: [{ label: "Bedrooms", value: "Three" }, { label: "Beds", value: "King, queen and two singles" }, { label: "View", value: "The sea" }, { label: "Size", value: "152 m²" }, { label: "Sleeps", value: "Up to 6" }], image: img("/images/lotus/lotus-penthouse.webp", 1535, 1025, "A twin bedroom in the Penthouse at Lotus Desaru Beach Resort & Spa, with two beds, a writing desk and a built-in wardrobe", "50% 55%") },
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
      heading: "SPLASH Water Park and swimming pools",
      intro: "At Lotus Desaru, the water park is right within the grounds. SPLASH offers water slides, a lazy river, family water-play areas and the Giant Coconut Fall, where a giant tipping bucket sends a cascade of water over everyone below. For a more relaxed afternoon, choose from the resort's swimming pools, including an adult pool and a children's pool.",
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
      note: "Ask our team to confirm the water park and pool operating hours for your dates.",
    },
    dining: {
      heading: "Dining",
      intro: "Eight places to eat, with something for everyone. From Malaysian favourites and fresh seafood to Indian cooking and Korean-style grills, the resort offers a choice of dining experiences across its eight outlets.",
      items: [
        { name: "Teratai Coffee House", concept: "Malaysian classics and Western favourites." },
        { name: "Seafood Restaurant", concept: "Seafood and local cooking." },
        { name: "Beach Hut Bar", concept: "Food and drinks by the beach, with views of the South China Sea." },
        { name: "Lotus Spices", concept: "North and South Indian cooking, with vegetarian options." },
        { name: "Korean BBQ", concept: "Korean-style grills for a different dining experience." },
        { name: "Coffee Lab", concept: "A modern café for coffee and refreshments." },
        { name: "Lotus Express", concept: "Quick food and refreshments for a break at the water park. Open on weekends and public holidays." },
        { name: "DIY Barbecue", concept: "A beachside barbecue experience where you prepare your own meal. Open from 6:00 pm to 11:00 pm." },
      ],
      note: "Menus, opening hours and outlet availability can vary. Ask us about dining packages and the outlets operating during your stay.",
    },
    recreation: {
      image: { ...img("/images/lotus/lotus-parasailing.webp", 1600, 900, "Parasailing off the beach at Lotus Desaru, a rainbow canopy above a speedboat on the South China Sea, with small sailing boats on the horizon", "50% 45%"), caption: "Parasailing off Desaru beach" },
      heading: "Beach, spa and things to do",
      intro: "The resort opens directly onto the beach, where guests can enjoy the sea, take part in water sports or simply spend some time by the shore. For those who prefer to stay active on land, there are sports courts, games and activities across the grounds. Take a break from the day's activities at Lotus Spa. Its treatments include Ayurveda-inspired massages such as Abhyanga and Shirodhara, along with body scrubs, body wraps and facials. The resort also has a sauna and steam facilities, as well as a fitness centre with cardio and strength equipment. The fitness centre is complimentary for resort guests and operates from 8:00 am to 8:00 pm daily.",
      items: [
        { icon: "beach", title: "Beach access", detail: "Straight from the resort" },
        { icon: "sea-sports", title: "Sea sports", detail: "Jet skiing, banana boat rides, parasailing, water skiing, canoeing and sailing. Weather‑dependent; may carry additional charges." },
        { icon: "golf", title: "Mini golf", detail: "18 holes" },
        { icon: "paddle", title: "Pickleball courts" },
        { icon: "spa", title: "Lotus Spa", detail: "Abhyanga, Shirodhara, body scrubs, body wraps and facials" },
        { icon: "steam", title: "Sauna and steam", detail: "For relaxing after the spa" },
        { icon: "gym", title: "Fitness centre", detail: "Complimentary, 8:00 am to 8:00 pm daily" },
        { icon: "games", title: "Indoor games and a fun fair", detail: "For all ages" },
        { icon: "team", title: "Team-building activities" },
        { icon: "aviary", title: "Aviary", detail: "Peacocks, parrots, geese and ducks" },
        { icon: "target", title: "More to try", detail: "Archery, basketball, volleyball, table tennis and bicycles" },
      ],
    },
    events: {
      image: { ...img("/images/lotus/lotus-hall-lian-hua.webp", 1535, 1025, "The Lian Hua hall at Lotus Desaru Beach Resort & Spa, set theatre-style with rows of covered chairs, a lectern and a head table", "50% 55%"), caption: "Lian Hua, for up to 400 guests" },
      heading: "Meetings, weddings and events",
      intro: "With thirteen event halls and a range of accommodation options, Lotus Desaru is equipped for gatherings of different sizes. From corporate conferences and training programmes to annual dinners, weddings and family reunions, the resort offers a destination where guests can stay and meet in the same place.",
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
      note: "The largest venue, Seaview Hall, has a published capacity of up to 1,000 guests. The Ballroom accommodates up to 500, while Lian Hua accommodates up to 400. Actual seating capacity depends on the event layout. Share your event date, expected attendance and requirements with our team for a tailored proposal.",
      link: { label: "Weddings, meetings and events with Citrine", href: "/weddings-and-events" },
    },
    nearby: {
      heading: "Explore Desaru",
      rows: [
        { label: "Desaru Coast Adventure Waterpark", value: "A separate water park destination for a full day out." },
        { label: "Desaru Fruit Farm", value: "Discover tropical fruit cultivation and local produce." },
        { label: "The Els Club Desaru Coast", value: "Golf for those looking to spend time on the course." },
        { label: "Desaru Mini Zoo", value: "A family-friendly outing." },
        { label: "Tanjung Balau Fishermen Museum", value: "Learn about the area's fishing heritage." },
        { label: "Kota Tinggi Firefly Park", value: "A chance to experience the region's mangrove environment." },
        { label: "Mangrove Educational Tour", value: "Explore the local ecosystem." },
      ],
      note: "When you feel like exploring, Desaru has attractions for families, nature enthusiasts and visitors interested in the region's coastal heritage. Admission and activity fees are separate and should be checked before visiting.",
    },
    gettingThere: {
      heading: "Getting to Lotus Desaru",
      rows: [
        { label: "By road", value: "Via the Senai–Desaru Expressway (E22)" },
        { label: "From Senai International Airport", value: "Airport transfers can be arranged; ask our team for the options and charges" },
        { label: "From Kuala Lumpur International Airport", value: "Transfers are available; arrangements and charges confirmed when you enquire" },
        { label: "From Desaru Coast Ferry Terminal", value: "Approximately 10–12 minutes by transfer" },
        { label: "From Singapore", value: "A ferry from Tanah Merah to Desaru Coast Ferry Terminal on selected days" },
      ],
      note: "The resort is on the eastern coast of Peninsular Malaysia. Check the ferry schedule before planning your journey. Local shuttles are also available around Desaru. Let us know your arrival point and we can help coordinate the options.",
      // as on the resort's own site, lotusdesaru.com (user, 2026-12-07: each property's own site wins)
      address: "Lot 1854, Jalan Desaru, Kota Tinggi, 81930, Johor, Malaysia",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: "A few things to know before you arrive.",
      tips: {
        heading: "Good to know",
        items: [
          { ...childPolicy.tip, title: "Travelling with children", text: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults. Ask our team for the applicable child rate." },
          { icon: "pool", title: "Water park and swimming pools", text: "Operating hours can vary. Confirm the timings for your travel dates before arrival." },
          { icon: "beach", title: "Sea sports", text: "Activities such as jet skiing, parasailing and banana boat rides depend on weather conditions and may involve additional charges." },
          { icon: "jeep", title: "Transfers", text: "Airport, ferry terminal and local transfers can be arranged at an additional charge. Confirm availability and pricing when enquiring." },
          { icon: "food", title: "Suite kitchenettes", text: "Suites include a kitchenette with a refrigerator, microwave and kettle. Cooking is not permitted." },
          { icon: "pet", title: "House rules", text: "Pets are not permitted. Durians and mangosteens are not allowed in the suites. Smoking is prohibited in suites, on balconies and in walkways." },
        ],
      },
    },
    plan: {
      heading: "Plan your stay at Lotus Desaru",
      text: "Whether you are planning a family holiday, a weekend by the sea or a getaway with a larger group, Lotus Desaru offers the space and facilities to bring everyone together. Tell us your travel dates, how many adults and children are travelling, and the suite you have in mind. Our reservations team will confirm availability with the resort and help you plan the details of your stay.",
    },
    alsoIn: {
      heading: "Also by the water",
      items: [
        { slug: "wave-water-front-resort-wayanad", text: "a lake, and an infinity pool above it" },
        { slug: "vishram-village-varkala", text: "wooden cottages on a lake near Varkala, with Ayurveda and yoga" },
      ],
    },
    faqs: [
      { q: "Where is Lotus Desaru Beach Resort & Spa?", a: "The resort is located on the beach at Desaru, on the eastern coast of Johor, Malaysia, facing the South China Sea." },
      { q: "Does the resort have a water park?", a: "Yes. SPLASH Water Park is located within the resort grounds and features water slides, a lazy river, the Giant Coconut Fall and family water-play areas." },
      { q: "How many people can stay in a suite?", a: "The one-bedroom duplex suites accommodate two adults and one child sharing the bed. Two-bedroom suites accommodate up to four guests, three-bedroom suites and the penthouse up to six, and the four-bedroom family suite up to eight." },
      { q: "Which suite is best for a large family?", a: "The 4 Bedroom Family Suite offers 210 m² of space, four bedrooms and three bathrooms, accommodating up to eight guests." },
      { q: "Is Indian food available?", a: "Yes. Lotus Spices serves North and South Indian cooking. Vegetarian options are also available across the resort." },
      { q: "Can we cook in the suites?", a: "No. Although the suites have kitchenettes with a refrigerator, microwave and kettle, cooking is not permitted." },
      { q: "What activities are available?", a: "Guests can enjoy the water park, swimming pools, beach activities, sea sports, mini golf, pickleball, indoor games, cycling and more." },
      { q: "Can the resort host weddings and conferences?", a: "Yes. There are thirteen event halls for weddings, conferences, meetings, annual dinners and private functions. The largest published capacity is up to 1,000 guests." },
      { q: "Can I travel to Desaru from Singapore?", a: "Yes. A ferry operates from Tanah Merah to Desaru Coast Ferry Terminal on selected days. From there, the resort is approximately 10–12 minutes away by transfer. Check the ferry schedule before travelling." },
      { q: "Is there a gym?", a: "Yes. The fitness centre is complimentary for resort guests and is open daily from 8:00 am to 8:00 pm." },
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
    // (content/external/torres-de-selma.md). No role line (docs/site-rules.md "Role lines"), no prices (rates stay in content/ only).
    // Left out until the client answers: room capacity [TS-06], group size [TS-07], the estate's own photos
    // [TS-03], and bed and breakfast (its dates ended in 2025). "Who it suits" is covered by the intro, programmes and retreat
    // sections. The copy's "Ayurveda in Kerala" link (Vishram) is not used: its Ayurveda centre is unconfirmed [VV-02].
    slug: "torres-de-selma-catalonia",
    seo: {
      title: "Torres de Selma: Ayurveda Retreat in Catalonia · Citrine",
      description: "An Ayurveda retreat in a stone estate begun around 945, in the Catalan mountains an hour from Barcelona: eight rooms, plant-based food, no Wi-Fi, adults only.",
    },
    h1: "Torres de Selma",
    // intro to plan card: the client's copy (user, 2026-12-08)
    lede: "An Ayurveda retreat in the Catalonian mountains. Some places invite you to slow down. Torres de Selma gives you the space to do it.",
    eyebrow: "Aiguamúrcia",
    intro: [
      "Set within 37 hectares of forest, gardens and lakes in the mountains of Aiguamúrcia, this historic estate brings classical Kerala Ayurveda to the Catalonian countryside. Two ancient stone towers stand at its heart, surrounded by woodland, open landscapes and a quiet that is increasingly difficult to find.",
      "Here, each stay is shaped around you. An Ayurvedic doctor assesses your needs and plans your treatments, daily practice and meals around a personalised programme. Between consultations and treatments, there are walks through the estate, yoga, meditation and time to simply be.",
      "With only eight rooms, vegetarian dining at Nalú and no mobile signal or Wi-Fi, Torres de Selma offers a rare opportunity to step away from everyday distractions and give your wellbeing your full attention.",
      "A different rhythm. A more considered approach to wellbeing.",
    ],
    // Photos: the property's own site, downloaded at the user's go-ahead (2026-12-02; content/external/torres-de-selma.md,
    // "Downloaded photographs"). Used with permission (client, 2026-12-07). The two pool photos are not used (user).
    hero: img("/images/torres/torres-aerial-estate.webp", 2560, 1707, "Aerial view of Torres de Selma, stone buildings on a rise among forested hills", "50% 45%", "40% 50%"),
    introImage: img("/images/torres/torres-tower-house.webp", 2560, 1440, "The old stone tower house of Torres de Selma among oak trees", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Location", value: "Aiguamúrcia, Catalonia, Spain" },
        { label: "Estate", value: "37 hectares of forest, gardens and lakes" },
        { label: "Accommodation", value: "8 individual rooms" },
        { label: "Programmes", value: "3 to 14 days" },
        { label: "Wellness", value: "Classical Ayurveda rooted in Kerala traditions" },
        { label: "Dining", value: "Vegetarian and largely plant-based" },
        { label: "Guests", value: "Adults only, 18 years and above" },
        { label: "Connectivity", value: "No Wi-Fi or mobile signal" },
        { label: "Nearest airports", value: "Barcelona and Reus, approximately one hour by car" },
      ],
    },
    programmes: {
      heading: "Ayurveda programmes",
      intro: "At Torres de Selma, Ayurveda is not a fixed collection of treatments. Each programme begins with a consultation with the estate's Ayurvedic doctor, who assesses your individual needs and develops a plan for your treatments, daily practice and meals. Depending on your programme, this may include Abhyanga oil massage, herbal powder massage, Marma therapy, herbal steam in a cedar-wood cabin and selected Panchakarma procedures. Yoga, pranayama and meditation form part of the daily routine, alongside workshops and talks on Ayurveda. Your stay concludes with a final consultation and guidance to take home.",
      image: { ...img("/images/torres/torres-treatment-room.webp", 2560, 1707, "An Ayurvedic treatment room at Torres de Selma", "50% 55%"), caption: "An Ayurveda treatment room" },
      items: [
        { name: "Weekend Wellness Retreat", concept: "3 days · Friday to Sunday · An introduction to Ayurveda and the retreat's approach to wellbeing. A shorter stay for those looking to experience the setting, treatments and daily practices." },
        { name: "Poorva Karma", concept: "7 days · A preparatory programme that introduces the practices traditionally undertaken before Panchakarma." },
        { name: "Ayurvedic Vision and Clarity", concept: "7 days · A programme focused on traditional Ayurvedic eye care and taking a break from prolonged screen use." },
        { name: "Boost Your Vitality", concept: "7 days · A follow-up programme for guests who have previously completed a cleansing programme, either at Torres de Selma or elsewhere." },
        { name: "Panchakarma", concept: "12 days · A structured programme centred on traditional Ayurvedic cleansing practices, with treatments and daily routines planned by the doctor." },
        { name: "Ayurvedic Deep Cleansing", concept: "14 days · The estate's most comprehensive cleansing programme, combining doctor-prescribed treatments and daily Ayurvedic practice." },
        { name: "Gut Health and Digestive Balance", concept: "14 days · A programme centred on digestion and dietary routines through an Ayurvedic approach." },
        { name: "Ayurvedic Weight Balance", concept: "14 days · A programme exploring habits, digestion and metabolism through Ayurveda, rather than a conventional weight-loss diet." },
        { name: "Body Posture Correction with Marma Therapy", concept: "14 days · A programme focused on posture, physical tension and freedom of movement, incorporating Marma therapy." },
      ],
      note: "Programmes are offered on scheduled dates throughout the year. Individual consultations and selected treatments may also be available between programme dates. Programme availability and suitability are subject to consultation and the estate's scheduled dates.",
    },
    rooms: {
      heading: "Rooms",
      tagline: "Eight rooms, each with its own character",
      intro: "The accommodation at Torres de Selma is part of the estate's history. The original stone walls, deep-set windows and dark timber beams have been carefully retained, while glass doors bring natural light into the restored interiors. There are eight rooms in total, arranged across two distinct settings. Three are located on the first floor of the old building, while five have their own entrance from outside, opening towards terraces beneath the oak trees.",
      // two group rows (user, 2026-12-04): the site names no room types, only where the rooms are. Which photo shows which
      // group is read from the photos (beams under the roof; a door straight onto a terrace): ask the client to confirm [T-rooms]
      items: [
        { name: "Rooms in the Old Building", tagline: "Under dark beams, in the old building.", text: "Located on the first floor of the restored farmhouse, these rooms retain the character of the original architecture, with thick stone walls, deep-set windows and dark wooden beams.", facts: [{ label: "Rooms", value: "3" }, { label: "Where", value: "First floor" }], image: img("/images/torres/torres-room-beams.webp", 2560, 1707, "A guest room in the old building at Torres de Selma, its bed under dark wooden beams and a deep-set window", "50% 55%") },
        { name: "Rooms with Their Own Entrance", tagline: "A door of your own to the outside.", text: "Each of these rooms has an independent entrance from outside, with access to a terrace beneath the surrounding oak trees.", facts: [{ label: "Rooms", value: "5" }, { label: "Entrance", value: "Their own, from outside" }], image: img("/images/torres/torres-room-own-entrance.webp", 2560, 1707, "A guest room at Torres de Selma with twin beds, a long wooden desk and a glass door open onto a terrace and oak trees", "50% 55%") },
      ],
      together: {
        heading: "In every room",
        text: "There is no Wi-Fi or mobile signal at the estate. Each room has a wired internet connection; guests will need to bring their own adaptor.",
        items: [
          { label: "Materials", value: "Natural materials" },
          { label: "Mattresses", value: "COCO-MAT" },
          { label: "Bathroom", value: "Rain shower and natural soaps" },
          { label: "Linen and towels", value: "Organic cotton" },
          { label: "Housekeeping", value: "Daily" },
          { label: "Internet", value: "Wired internet socket" },
        ],
      },
    },
    included: {
      heading: "Your programme includes",
      items: [
        { icon: "bed-king", title: "Accommodation", detail: "For every night of the programme" },
        { icon: "doctor", title: "Consultations", detail: "With the Ayurvedic doctor" },
        { icon: "ayurveda", title: "Treatments", detail: "Prescribed for you" },
        { icon: "yoga", title: "Yoga, pranayama and meditation", detail: "Daily" },
        { icon: "catering", title: "Cooking workshops", detail: "And talks on Ayurveda" },
        { icon: "restaurant", title: "All meals", detail: "With herbal teas and filtered water" },
        { icon: "ayurveda", title: "Herbal remedies", detail: "Prescribed during your stay" },
        { icon: "steam", title: "Natural swimming pond and sauna", detail: "As part of your treatment plan" },
      ],
      note: { title: "Not included", detail: "International and domestic flights, airport transfers and travel insurance", icon: "shuttle" },
    },
    amenities: {
      heading: "At the estate",
      image: img("/images/torres/torres-lounge-stone-arch.webp", 2048, 1365, "A lounge at Torres de Selma under dark beams, opening through a stone arch", "50% 55%"),
    },
    // Walks, bike routes, guided walks and the free-roaming animals: the property's own site ([LOC], [HOME]).
    activity: {
      heading: "Explore the 37-hectare estate",
      text: "The grounds of Torres de Selma are an essential part of the experience. The estate combines forest, gardens and lakes, with walking routes ranging from short loops to hikes lasting several hours. Guided walks take guests around the lakes and through the permaculture gardens that supply the kitchen. Mountain-bike routes offer another way to explore the surrounding landscape, while horses and donkeys roam freely across the estate. You do not need to plan every hour. Sometimes the best part of the stay is having nowhere else to be.",
      image: img("/images/torres/torres-aerial-mountain.webp", 2560, 1707, "The Torres de Selma estate on its terraces, with a forested mountain behind", "50% 50%"),
    },
    dining: {
      heading: "Food at Nalú",
      intro: "Meals are an integral part of the Ayurvedic experience at Torres de Selma. At Nalú, guests gather around one long communal table inside the walls of an old ruin, creating a shared dining experience that feels personal and unhurried. The kitchen serves vegetarian, largely plant-based food, prepared to complement each guest's programme. Vegetables are sourced from the estate's organic garden and nearby organic farms. Herbal teas made with ingredients from the garden and a daily juice complete the experience.",
      image: { ...img("/images/torres/torres-nalu-long-table.webp", 2560, 1707, "The long communal table at Nalú, with glass walls onto the garden", "50% 55%"), caption: "The long table at Nalú" },
      items: [
        { name: "Nalú", concept: "One communal table seating up to 22 guests, in a dining space built within the remains of an old structure in 2022." },
        { name: "From the garden", concept: "Seasonal vegetables from the estate's organic garden and nearby organic farms." },
        { name: "To drink", concept: "Herbal teas from the garden and a juice of the day." },
      ],
    },
    recreation: {
      image: { ...img("/images/torres/torres-rock-terrace.webp", 2560, 1707, "Two loungers on a rock terrace above the valley at Torres de Selma", "50% 55%"), caption: "A terrace above the valley" },
      heading: "Life at the estate",
      intro: "Beyond the treatments and daily practice, the estate offers 37 hectares to explore. Walk through the woodland, follow the paths around the lakes or spend a quiet afternoon on a terrace overlooking the valley. The natural swimming pond and sauna provide further opportunities to unwind, while the cedar-wood steam cabin is used for prescribed treatments.",
      items: [
        { icon: "pond", title: "Natural swimming pond" },
        { icon: "steam", title: "Sauna" },
        { icon: "steam", title: "Cedar-wood steam cabin" },
        { icon: "ayurveda", title: "Ayurveda treatment rooms" },
        { icon: "yoga", title: "Yoga and practice room" },
        { icon: "sitting-area", title: "Four lounges and terraces" },
        { icon: "library", title: "Library in the old tower" },
        { icon: "trails", title: "Forest and garden walking routes" },
        { icon: "trails", title: "Mountain-bike routes" },
        { icon: "estate", title: "Guided walks around the lakes and gardens" },
        { icon: "horses", title: "Horses and donkeys", detail: "Roaming freely on the estate" },
      ],
      note: "The estate also produces its own solar electricity, heats with wood during winter and manages its own water treatment. With no mobile signal or Wi-Fi, the surrounding landscape becomes the natural focus of your stay.",
    },
    events: {
      // guests on mats, faces small: their consent is still to be confirmed with the estate (content file, "Check before use")
      image: { ...img("/images/torres/torres-practice-room.webp", 2560, 1707, "The practice room at Torres de Selma, with guests resting on mats", "50% 70%"), caption: "The practice room" },
      heading: "Host your own retreat",
      intro: "Torres de Selma can also be reserved in its entirety for private groups. The estate provides the accommodation, practice space, meals, treatments and support around the programme, while you bring the expertise and lead the experience. It is suited to yoga teachers, coaches, therapists and organisations looking for a distinctive setting for a residential retreat. The practice room, surrounded by forest, provides a dedicated space for group sessions. Vegetarian or Ayurvedic meals, treatments, massage, the natural swimming pond and sauna can be arranged around the group's requirements.",
      occasions: ["Yoga and meditation retreats", "Coaching and leadership retreats", "Retreats for therapists and wellness practitioners", "Organisational and team retreats"],
      note: "Each request is reviewed individually to ensure the estate is a suitable fit. Share your dates, group size and proposed programme to receive a tailored proposal.",
      link: { label: "Meetings, offsites and retreats with Citrine", href: "/weddings-and-events/meetings" },
    },
    gettingThere: {
      heading: "Getting to Torres de Selma",
      rows: [
        { label: "Barcelona airport", value: "Approximately one hour by car" },
        { label: "Reus airport", value: "Approximately one hour by car" },
      ],
      note: "Torres de Selma is located near El Pla de Manlleu in Aiguamúrcia, Tarragona, Catalonia. A rental car is the easiest way to reach the estate. The final four kilometres follow a forest track, which is suitable for a standard car, although very low vehicles may have difficulty.",
      address: "Partida Torres de Selma s/n, 43714 El Pla de Manlleu, Tarragona, Spain",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: "Mobile signal is unavailable in the valley. Plan your journey before setting off and download your route in advance.",
      route: {
        heading: "Important arrival instructions",
        stops: [
          { icon: "checkpost", title: "Set your GPS", chip: "Step 1", text: "Set your GPS destination to El Pla de Manlleu, not Torres de Selma." },
          { icon: "checkpost", title: "Through the village", chip: "Step 2", text: "Drive through the village towards the bridge." },
          { icon: "checkpost", title: "Follow the signs", chip: "Step 3", text: "Follow the signs to Torres de Selma." },
          { icon: "jeep", title: "The forest track", chip: "About 15 minutes", text: "Continue along the final four-kilometre forest track, which takes approximately 15 minutes." },
          { icon: "check-in", title: "Arrival times", chip: "By programme", text: "Programmes of seven days or more: arrive at 1:00 pm for lunch. Weekend Wellness Retreat: arrive on Friday between 3:00 pm and 4:00 pm. Please follow the arrival instructions provided for your specific programme." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "child", title: "Age requirement", text: "Overnight stays are reserved for guests aged 18 and above. Children may visit only when accompanied by a parent or guardian." },
          { icon: "id", title: "Accessibility", text: "The estate occupies historic buildings with uneven ground and is not wheelchair accessible." },
          { icon: "id", title: "Connectivity", text: "There is no Wi-Fi or mobile signal. Each room has a wired internet socket (RJ45). Bring your own adaptor if you need a wired connection." },
          { icon: "food", title: "Food", text: "The estate serves vegetarian food only. Meals are prepared to suit your programme." },
          { icon: "id", title: "Health information", text: "Before arrival, the estate will send a health questionnaire and dietary guidance. Guests should inform the estate of any medical conditions, medication or recent surgery. Continue prescribed medication unless your own doctor advises otherwise." },
          { icon: "food", title: "Dietary preparation", text: "The estate's dietary advice should be started one to two weeks before arrival, as instructed after booking." },
          { icon: "campfire", title: "Smoking and open fires", text: "Smoking is not permitted anywhere on the estate, indoors or outdoors. Open fires are also prohibited." },
          { icon: "pet", title: "Pets", text: "Guests cannot bring dogs. Six dogs live at the estate, alongside horses and donkeys." },
          { icon: "check-in", title: "Departure", text: "Programmes of seven days or more end at 11:00 am on the final day. The weekend retreat ends on Sunday at 5:00 pm." },
        ],
      },
    },
    cancellation: {
      heading: "Cancellation policy",
      items: ["More than 30 days before arrival: full refund.", "Between 10 and 30 days before arrival: 50% refund.", "Less than 10 days before arrival: no refund, unless the estate is able to fill the place."],
      note: "In exceptional circumstances, guests may request a change of dates, with the amount already paid transferred to the new dates. For groups reserving the entire estate, the 50% deposit is non-refundable. The remaining 50% is payable 60 days before the event.",
    },
    plan: {
      heading: "Plan your stay at Torres de Selma",
      text: "A weekend introduction to Ayurveda, a structured cleansing programme or a private retreat with your own group. Whatever brings you to Torres de Selma, the first step is finding the programme that fits your needs. Tell us which programme interests you, your preferred dates and how many guests will be travelling. Our reservations team will confirm availability with the estate and help coordinate the arrangements.",
    },
    alsoIn: {
      heading: "Also in the forest",
      items: [{ slug: "vanya-nelliampathi", text: "a jungle resort in the Nelliampathi forests" }],
    },
    faqs: [
      { q: "Where is Torres de Selma?", a: "Torres de Selma is in the mountains of Aiguamúrcia, near El Pla de Manlleu in the province of Tarragona, Catalonia, Spain. It is approximately one hour by car from Barcelona and Reus airports." },
      { q: "What kind of retreat is Torres de Selma?", a: "It is an adults-only Ayurveda retreat offering doctor-led programmes rooted in classical Kerala Ayurveda. Stays combine consultations, prescribed treatments, daily yoga and meditation, workshops and vegetarian meals." },
      { q: "Do I need to complete an Ayurveda programme to stay?", a: "The estate offers scheduled programmes throughout the year, as well as individual consultations and selected treatments between programme dates. Contact us to discuss the options available for your dates." },
      { q: "How long are the programmes?", a: "Programmes range from a three-day weekend retreat to longer programmes of up to 14 days." },
      { q: "What treatments are available?", a: "Depending on the doctor's assessment and your programme, treatments may include Abhyanga, herbal powder massage, Marma therapy, cedar-wood herbal steam and selected Panchakarma procedures." },
      { q: "What is included in the programme?", a: "Programmes include accommodation, Ayurvedic consultations, prescribed treatments, daily yoga and meditation, workshops, all meals, herbal teas, filtered water and prescribed herbal remedies. Flights, transfers and travel insurance are not included." },
      { q: "What kind of food is served?", a: "All meals are vegetarian and largely plant-based. The kitchen uses produce from the estate's organic garden and nearby organic farms, with meals prepared to complement your programme." },
      { q: "Is there Wi-Fi or mobile reception?", a: "No. There is no Wi-Fi or mobile signal at the estate. Each room has a wired internet socket." },
      { q: "Can I visit without staying overnight?", a: "Yes. Between scheduled programmes, the estate offers individual consultations and selected treatments, including Abhyanga and Shirodhara. Availability must be confirmed in advance." },
      { q: "Can I book the entire estate for a private retreat?", a: "Yes. The estate can be reserved for groups, with accommodation, meals, practice space and treatments arranged around your programme. Each request is assessed individually." },
      { q: "How do I reach the estate?", a: "The easiest option is to rent a car from Barcelona or Reus airport. Set your GPS to El Pla de Manlleu and follow the estate's directions from the village. The final four kilometres are along a forest track." },
      { q: "Is the retreat suitable for wheelchair users?", a: "No. The historic buildings and uneven terrain make the estate unsuitable for wheelchair access." },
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
