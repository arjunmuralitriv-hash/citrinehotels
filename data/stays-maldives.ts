/**
 * The four Maldives stay pages (user, 2026-12-03: "build the Maldives stay pages with the photos"), kept apart from
 * data/stays.ts for length and joined to it there. Copy: copy/pages/stays-<slug>.md, from the client's fact sheets
 * (content/external/<resort>-factsheet.md); every client-placeholder part of the copy is left out. Photos: the resorts'
 * own (content/external/<slug>-photos.md); written permission is still to come (HF-05, FT-05, MF-04, CR-04).
 * No role line and no parentOrganization: no line about Citrine's role here (user, 2026-12-07; HF-01). No prices.
 */
import { childPolicy } from "./policies.ts";
import type { SiteImage } from "./properties.ts";
import type { StayPage, WidePhoto } from "./stays.ts";

const img = (folder: string, file: string, width: number, height: number, alt: string, position = "50% 50%", positionMobile = position): SiteImage => ({ src: `/images/${folder}/${folder}-${file}.webp`, width, height, alt, position, positionMobile });
const wide = (i: SiteImage, caption?: string): WidePhoto => ({ ...i, caption });
const fly: StayPage["beforeYouTravel"]["intro"] = "Read these instructions before you start your journey.";
const details = { icon: "id" as const, title: "Your details", chip: "Before you travel", text: "Send us your flight times when you enquire. Then we can plan the connection with the resort." };

const H = (f: string, w: number, h: number, alt: string, pos?: string) => img("hondaafushi", f, w, h, alt, pos);
const F = (f: string, w: number, h: number, alt: string, pos?: string) => img("filitheyo", f, w, h, alt, pos);
const M = (f: string, w: number, h: number, alt: string, pos?: string) => img("medhufushi", f, w, h, alt, pos);
const C = (f: string, w: number, h: number, alt: string, pos?: string) => img("canareef", f, w, h, alt, pos);

export const maldivesStays: StayPage[] = [
  {
    slug: "hondaafushi-island-resort",
    seo: {
      title: "Hondaafushi Island Resort, Haa Dhaalu, Maldives · Citrine",
      description: "Beach bungalows among green island forest and white sand in Haa Dhaalu Atoll, a flight and a short boat ride from Malé. Diving, spa, water sports. Enquire.",
    },
    h1: "Hondaafushi Island Resort",
    lede: "Beach bungalows between green island forest and white sand, in the north of the Maldives.",
    eyebrow: "Haa Dhaalu Atoll",
    intro: [
      "Hondaafushi Island Resort sits on a long, green island of about 59 hectares in Haa Dhaalu Atoll, in the north of the Maldives. Dense island forest runs down to a white sand beach that ends in a spit, and the bungalows are set back in the greenery for privacy.",
      "From Malé it is a 50-minute domestic flight and a 10-minute speedboat ride.",
    ],
    hero: H("beach-lagoon", 1620, 1080, "A long white beach curving beside a bright turquoise lagoon at Hondaafushi Island Resort", "50% 55%"),
    introImage: H("aerial-pool-palms", 1620, 1080, "An aerial view of coconut palms on white sand at Hondaafushi Island Resort", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Island", value: "About 59 hectares, in Haa Dhaalu Atoll" },
        { label: "Bungalows", value: "59, in three sizes" },
        { label: "From Malé", value: "A 50-minute flight, then 10 minutes by speedboat" },
        { label: "Pool", value: "An infinity pool by the beach" },
        { label: "Diving", value: "Dive sites close to the island" },
        { label: "Spa", value: "Veli Spa" },
      ],
    },
    rooms: {
      heading: "Bungalows",
      tagline: "Between the forest and the sand.",
      intro: "There are 59 bungalows in three sizes, set back in the greenery for privacy.",
      // one editorial row per bungalow, each photo from that bungalow's own page on the resort's site (user, 2026-12-03)
      items: [
        { name: "Superior Beach Bungalow", text: "The resort's most common bungalow, its glass doors opening straight onto the sand and the lagoon.", facts: [{ label: "Bungalows", value: "33" }, { label: "Size", value: "56 m²" }], image: H("room-sea-view", 1620, 1080, "A Superior Beach Bungalow bedroom at Hondaafushi, its glass doors open onto white sand and a turquoise lagoon", "50% 55%") },
        { name: "Deluxe Beach Bungalow", text: "A larger bungalow, with a writing desk, a sitting corner and doors onto the garden, and a sandy path down to the sea.", facts: [{ label: "Bungalows", value: "24" }, { label: "Size", value: "89 m²" }], image: H("deluxe-bedroom", 1620, 1080, "A Deluxe Beach Bungalow bedroom at Hondaafushi with a large bed, armchairs and glass doors onto the garden", "50% 55%") },
        { name: "Family Bungalow", text: "The largest, and there are only two. A large bed in warm wood, under soft wall lamps.", facts: [{ label: "Bungalows", value: "2" }, { label: "Size", value: "138 m²" }], image: H("family-bedroom", 1600, 900, "A Family Bungalow bedroom at Hondaafushi with a large wooden bed, blue patterned cushions and bedside lamps", "50% 55%") },
      ],
      common: { heading: "In every bungalow", items: ["air-conditioning", "minibar", "kettle", "tv", "safe"], note: "Also a telephone and a hair dryer." },
    },
    dining: {
      heading: "Food and drink",
      image: wide(H("beach-restaurant", 1600, 1066, "Wooden dining tables set on the sand under palm trees at Hondaafushi, with the sea beyond", "50% 55%"), "Tables on the sand"),
      items: [
        { name: "Main Restaurant", concept: "An international buffet at breakfast, lunch and dinner" },
        { name: "Thila Bar", concept: "Drinks" },
        { name: "A special occasion", concept: "The kitchen can set a special menu, such as dinner on the beach" },
      ],
    },
    recreation: {
      heading: "In the water",
      intro: "Haa Dhaalu has rich marine life, and there are dive sites close to the island, with instructors at the resort. Snorkellers can go out on a snorkelling safari, and there are water sports with and without engines. On the island, an infinity pool looks out over the sea.",
      image: wide(H("infinity-pool", 1620, 1080, "White loungers along the edge of an infinity pool that meets the sea at Hondaafushi", "50% 55%"), "The infinity pool"),
      items: [
        { icon: "sea-sports", title: "Diving", detail: "With instructors at the resort" },
        { icon: "beach", title: "Snorkelling safari" },
        { icon: "sea-sports", title: "Water sports", detail: "With and without engines" },
        // the pool (user, 2026-12-03; the resort's own photos show it, HF-06)
        { icon: "pool", title: "Infinity pool", detail: "By the beach, among the palms" },
        { icon: "spa", title: "Veli Spa", detail: "Asian massages and local treatments" },
        { icon: "gym", title: "Fitness room" },
      ],
    },
    // the sheet's excursions [p2]
    activity: {
      heading: "Out from the island",
      text: "The resort runs trips out from Hondaafushi: night and morning fishing, island hopping, dolphin watching, a snorkelling safari and an excursion to a sandbank. Tell us which you'd like when you enquire, and we'll arrange them with the resort.",
      image: H("aerial-sandbank", 1440, 962, "An aerial view of a white sandbank in turquoise water near Hondaafushi", "50% 50%"),
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Malé to Haa Dhaalu", value: "About 50 minutes by domestic flight" },
        { label: "The airport to the resort", value: "About 10 minutes by speedboat" },
      ],
      note: "Send us your flight times and we'll plan the connection with the resort.",
      address: "Haa Dhaalu Atoll, Republic of Maldives",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: fly,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "plane", title: "Malé", chip: "About 50 minutes", text: "Fly to Malé. Then take the domestic flight to Haa Dhaalu. The flight takes about 50 minutes." },
          { icon: "boat", title: "Speedboat", chip: "About 10 minutes", text: "Go to the resort by speedboat. The trip takes about 10 minutes." },
          details,
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          childPolicy.tip,
          { icon: "beach", title: "Excursions", text: "Ask us about fishing, island hopping, dolphin watching or a sandbank trip when you enquire." },
          { icon: "boat", title: "Diving", text: "There are dive sites close to the island, and the resort's instructors take you out. Tell us if you'd like to dive." },
          { icon: "food", title: "A special occasion", text: "The kitchen can set a special menu, such as dinner on the beach. Tell us what you're celebrating." },
          { icon: "id", title: "Before you book", text: "The resort says room sizes, capacities and amenities may change without notice. We confirm the details with the resort for your dates." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Hondaafushi", text: "Tell us your dates, how many adults and children, and which bungalow you'd like. We'll check with the resort and confirm availability and the transfer." },
    alsoIn: {
      heading: "Also in the Maldives",
      items: [
        { slug: "filitheyo-island-resort", text: "thatched villas inside a house reef" },
        { slug: "medhufushi-island-resort", text: "water villas over a wide lagoon" },
        { slug: "canareef-resort-maldives", text: "a long island in the far south, with lakes and two pools" },
      ],
    },
    faqs: [
      { q: "Where is Hondaafushi Island Resort?", a: "On an island in Haa Dhaalu Atoll, in the north of the Maldives." },
      { q: "How do I get to Hondaafushi?", a: "Fly to Malé, take the 50-minute domestic flight, then a speedboat for about 10 minutes." },
      { q: "What kinds of rooms are there?", a: "Beach bungalows in three sizes: Superior (56 m²), Deluxe (89 m²) and two Family Bungalows (138 m²)." },
      { q: "Can I dive at Hondaafushi?", a: "Yes. There are dive sites close to the island, and the resort has dive instructors." },
      { q: "Is there a pool?", a: "Yes. An infinity pool by the beach, among the palms." },
      { q: "Is there a spa?", a: "Yes. Veli Spa offers Asian massages and treatments drawn from local tradition." },
      { q: "What is in each bungalow?", a: "Air conditioning, a minibar, tea and coffee making, satellite TV, a telephone, a safe and a hair dryer." },
      { q: "Where can we eat?", a: "The Main Restaurant serves an international buffet at breakfast, lunch and dinner, and Thila Bar serves drinks. For a celebration, the kitchen can set a special menu, such as dinner on the beach." },
      { q: "What else is there to do?", a: "Water sports with and without engines, a snorkelling safari, a fitness room, and excursions: fishing, island hopping, dolphin watching and a sandbank trip." },
      childPolicy.faq,
    ],
    schema: { description: "Beach bungalows on a forested island in Haa Dhaalu Atoll, Maldives, with diving, water sports and a spa.", streetAddress: "", locality: "", region: "Haa Dhaalu Atoll", postalCode: "", country: "MV", numberOfRooms: 59, petsAllowed: false, noParent: true, amenities: ["Restaurant", "Bar", "Infinity pool", "Spa", "Fitness room", "Diving", "Water sports", "Air conditioning"] },
  },
  {
    slug: "filitheyo-island-resort",
    seo: {
      title: "Filitheyo Island Resort, Faafu Atoll, Maldives · Citrine",
      description: "Thatched villas on the beach and over the lagoon, on a leafy island ringed by its own house reef in Faafu Atoll. Diving with Werner Lau, spa, sailing. Enquire.",
    },
    h1: "Filitheyo Island Resort",
    lede: "Thatched villas on a leafy island, with a house reef all the way round.",
    eyebrow: "Faafu Atoll",
    intro: [
      "Filitheyo Island Resort fills a leafy island of about 21 hectares in Faafu Atoll, 118 km south of Malé, and a house reef runs all the way round it. The villas have thatched roofs and sit in the shade of palms, or stand on stilts over the lagoon.",
      "You come for the reef, the white sand and the quiet.",
    ],
    hero: F("aerial-island", 1600, 900, "An aerial view of Filitheyo island ringed by its house reef, with a curved jetty of water villas", "50% 50%"),
    introImage: F("aerial-water-villas", 1600, 957, "An aerial view of the green island and its curving line of water villas at Filitheyo", "50% 55%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Island", value: "About 21 hectares, in Faafu Atoll" },
        { label: "Villas", value: "125, on the beach and over the lagoon" },
        { label: "Reef", value: "A house reef all the way round" },
        { label: "Diving", value: "Werner Lau Diving Centre" },
        { label: "From Malé", value: "118 km" },
      ],
    },
    rooms: {
      heading: "Villas",
      tagline: "Island huts, under thatch.",
      intro: "There are 125 villas, built of wood under thatch so that they look like island huts.",
      // one editorial row per type, each photo from that type's own page on the resort's site (user, 2026-12-04)
      items: [
        { name: "Superior Villa", text: "On the island, in the shade of the palms: a four-poster bed under a netted canopy and a high timber roof.", facts: [{ label: "Villas", value: "94" }, { label: "Size", value: "56 m²" }], image: F("superior-villa-bedroom", 1620, 1080, "A Superior Villa bedroom at Filitheyo with a four-poster bed under a white net and a high timber roof", "50% 55%") },
        { name: "Deluxe Villa", text: "A little larger, also on the island, with room for a day bed beside the four-poster.", facts: [{ label: "Villas", value: "15" }, { label: "Size", value: "67 m²" }], image: F("deluxe-villa-bedroom", 1620, 1080, "A Deluxe Villa bedroom at Filitheyo with a four-poster bed, a day bed and a sliding door to the bathroom", "50% 55%") },
        { name: "Water Villa", text: "On stilts over the lagoon, with glass doors from the bedroom out to the sea.", facts: [{ label: "Villas", value: "16" }, { label: "Size", value: "90 m²" }], image: F("water-villa-bedroom", 1620, 1080, "A Water Villa bedroom at Filitheyo with a four-poster bed and a row of glass doors onto the sea", "50% 55%") },
      ],
      common: { heading: "In every villa", items: ["sitting-area", "air-conditioning", "minibar", "kettle", "tv", "safe"], note: "A wooden sundeck with seating, a CD player, a telephone and a hair dryer." },
    },
    dining: {
      heading: "Food and drink",
      image: wide(F("restaurant", 1620, 1080, "A wide timber-roofed restaurant with tables set, the garden beyond, at Filitheyo", "50% 55%"), "The Main Restaurant"),
      items: [
        { name: "Main Restaurant", concept: "An international buffet at every meal, on a fourteen-day menu" },
        { name: "Sunset Restaurant & Bar", concept: "At the tip of the island: juices, cocktails, coffee, snacks and wines" },
        { name: "Filitheyo Bar", concept: "Under the palms" },
        { name: "A special occasion", concept: "A menu set on the beach, by the pool or in the bar" },
      ],
    },
    recreation: {
      heading: "On and under the water",
      intro: "The Werner Lau Diving Centre teaches courses to SSI, CMAS and PADI standards in several languages, and offers Nitrox. The house reef rings the island, and the resort's map marks eight exits through it for divers.",
      image: wide(F("reef-fish", 1333, 1000, "A school of yellow-striped sweetlips over the coral reef at Filitheyo", "50% 50%"), "On the house reef"),
      items: [
        { icon: "sea-sports", title: "Werner Lau Diving Centre", detail: "SSI, CMAS and PADI courses; Nitrox" },
        { icon: "beach", title: "House reef", detail: "Eight exits for divers" },
        { icon: "sea-sports", title: "Windsurfing, catamaran sailing and canoeing" },
        { icon: "pool", title: "Pool" },
        { icon: "spa", title: "Filitheyo Spa", detail: "Massages, beauty treatments and facials" },
        { icon: "library", title: "Small library" },
        { icon: "gym", title: "Gym" },
        { icon: "games", title: "Volleyball, table tennis, billiards and darts" },
      ],
    },
    // the sheet's excursions [p2]
    activity: {
      heading: "Out from the island",
      text: "The resort runs trips across Faafu Atoll: night and morning fishing, snorkelling trips, honeymoon excursions and island hopping to the local islands around Filitheyo. Tell us which you'd like when you enquire, and we'll arrange them with the resort.",
      image: F("lagoon-island", 1620, 1080, "The palms of Filitheyo seen across bright, clear shallows", "50% 55%"),
    },
    gettingThere: {
      heading: "Getting there",
      rows: [{ label: "Malé International Airport", value: "118 km" }],
      note: "Send us your flight times and we'll plan the connection with the resort.",
      address: "Faafu Atoll, Republic of Maldives",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: fly,
      route: {
        heading: "Your arrival",
        stops: [{ icon: "plane", title: "Malé", chip: "International arrival", text: "Fly to Malé International Airport. The resort is 118 km from the airport." }, details],
      },
      tips: {
        heading: "Good to know",
        items: [
          childPolicy.tip,
          { icon: "beach", title: "The reef", text: "Use the marked exits to reach the house reef. The resort's map shows eight." },
          { icon: "boat", title: "Diving courses", text: "The Werner Lau Diving Centre teaches SSI, CMAS and PADI courses in several languages, and offers Nitrox. Tell us if you'd like to dive." },
          { icon: "plane", title: "The transfer", text: "The resort is 118 km from Malé. We confirm with the resort how you'll travel from the airport and how long it takes." },
          { icon: "food", title: "A special occasion", text: "The kitchen can set a menu for a celebration, on the beach, by the pool or in the bar." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Filitheyo", text: "Tell us your dates, how many adults and children, and whether you'd like a villa on the beach or over the water. We'll check with the resort and confirm availability and the transfer." },
    alsoIn: {
      heading: "Also in the Maldives",
      items: [
        { slug: "hondaafushi-island-resort", text: "beach bungalows on a long green island in the north" },
        { slug: "medhufushi-island-resort", text: "water villas over a wide lagoon" },
        { slug: "canareef-resort-maldives", text: "a long island in the far south, with lakes and two pools" },
      ],
    },
    faqs: [
      { q: "Where is Filitheyo Island Resort?", a: "On its own island in Faafu Atoll, 118 km south of Malé International Airport." },
      { q: "Does Filitheyo have a house reef?", a: "Yes. A house reef runs all the way round the island." },
      { q: "What kinds of villas are there?", a: "Superior Villas (56 m²) and Deluxe Villas (67 m²) on the island, and Water Villas (90 m²) over the lagoon. All have thatched roofs and a wooden sundeck." },
      { q: "Can I learn to dive?", a: "Yes. The Werner Lau Diving Centre runs courses to SSI, CMAS and PADI standards, and offers Nitrox." },
      { q: "Where can we eat?", a: "At the Main Restaurant (buffet), the Sunset Restaurant & Bar at the tip of the island, and Filitheyo Bar. Private dinners can be set on the beach or by the pool." },
      { q: "How do I get to Filitheyo?", a: "Fly to Malé International Airport; the resort is 118 km away. Send us your flight times and we'll confirm the transfer with the resort." },
      { q: "What is in each villa?", a: "Air conditioning, satellite TV, a CD player, a telephone, a hair dryer, tea and coffee making, a minibar, a safe and a wooden sundeck with seating." },
      { q: "Is there a pool and a spa?", a: "Yes. There is a pool, and Filitheyo Spa offers body massages, beauty treatments, hand and foot care and facials." },
      { q: "What else is there to do?", a: "Windsurfing, catamaran sailing and canoeing; volleyball, table tennis, darts, billiards and board games; a gym and a small library; and excursions: fishing, snorkelling trips and island hopping." },
      childPolicy.faq,
    ],
    schema: { description: "Thatched beach and water villas on a leafy island ringed by a house reef in Faafu Atoll, Maldives.", streetAddress: "", locality: "", region: "Faafu Atoll", postalCode: "", country: "MV", numberOfRooms: 125, petsAllowed: false, noParent: true, amenities: ["Restaurant", "Bar", "Pool", "Spa", "Dive centre", "Gym", "Library", "Air conditioning"] },
  },
  {
    slug: "medhufushi-island-resort",
    seo: {
      title: "Medhufushi Island Resort, Meemu Atoll, Maldives · Citrine",
      description: "Water villas over a wide lagoon and thatched beach villas in Meemu Atoll, 40 minutes from Malé by seaplane. Half board to all-inclusive, spa, diving. Enquire.",
    },
    h1: "Medhufushi Island Resort",
    lede: "Water villas over a wide turquoise lagoon, in the heart of Meemu Atoll.",
    eyebrow: "Meemu Atoll",
    intro: [
      "Medhufushi Island Resort lies in the heart of Meemu Atoll, a narrow island of coconut palms with a wide turquoise lagoon on every side. Two long rows of water villas reach out over the lagoon, and thatched beach villas line the sand.",
      "From Malé it is 40 minutes by seaplane or two and a half hours by speedboat.",
    ],
    hero: M("aerial-water-villas", 1600, 900, "An aerial view of two lines of water villas branching from a jetty at Medhufushi Island Resort", "50% 50%"),
    introImage: M("aerial-island-long", 1600, 900, "An aerial view along the length of Medhufushi island, its beach and jetties", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Villas and suites", value: "112, in five types" },
        { label: "Meal plans", value: "Half board, full board or all-inclusive" },
        { label: "From Malé", value: "40 minutes by seaplane, 2 h 30 by speedboat" },
        { label: "Diving", value: "Werner Lau Diving Centre" },
        { label: "Spa", value: "Over the lagoon, at the end of its own jetty" },
      ],
    },
    rooms: {
      heading: "Villas and suites",
      tagline: "On the beach, or over the lagoon.",
      intro: "There are 112 villas and suites in five types. Every one has a shower, air conditioning you control yourself, a ceiling fan, a minibar, tea and coffee making, a safe, a hair dryer, satellite TV and a telephone.",
      // one editorial row per type, each photo from that type's own page on the resort's site (user, 2026-12-04)
      items: [
        { name: "Beach Villas", text: "Thatched villas on the sand, among the palms: 44 Beach Villas and 14 Semi Detached Beach Villas. Both take an extra bed.", facts: [{ label: "Size", value: "65 m²" }, { label: "Beds", value: "King or double" }, { label: "Sleeps", value: "3 adults, or 2 adults and a child" }], image: M("villa-bedroom", 1600, 900, "A Beach Villa bedroom at Medhufushi with a four-poster bed and glass doors onto the garden", "50% 55%") },
        { name: "Beach Villa Suites", text: "The largest rooms on the island, with a bathtub and room for a family of five. There are eight, and an extra bed can be added.", facts: [{ label: "Size", value: "178 m²" }, { label: "Beds", value: "King or double" }, { label: "Sleeps", value: "4 adults, or 3 adults and 2 children" }], image: M("beach-villa-suite-bedroom", 1620, 1080, "A Beach Villa Suite bedroom at Medhufushi with two four-poster beds and doors onto the deck", "50% 55%") },
        { name: "Water Villas", text: "On stilts over the lagoon, for two, with a bathtub. There are 44.", facts: [{ label: "Size", value: "60 m²" }, { label: "Beds", value: "King or double" }, { label: "Sleeps", value: "2 adults" }], image: M("water-villa-bedroom", 1620, 1080, "A Water Villa bedroom at Medhufushi with a large bed, a day bed and dark wooden floors", "50% 55%") },
        { name: "Lagoon Suites", text: "Just two of them, standing on their own in the lagoon, each with an indoor Jacuzzi.", facts: [{ label: "Size", value: "152 m²" }, { label: "Beds", value: "King or double" }, { label: "Sleeps", value: "2 adults" }], image: M("lagoon-suite-bedroom", 1620, 1080, "A Lagoon Suite bedroom at Medhufushi with a four-poster bed and windows onto the lagoon and the island", "50% 55%") },
      ],
    },
    dining: {
      heading: "Food and drink",
      intro: "Stay on half board, full board or all-inclusive.",
      image: wide(M("restaurant-terrace", 1600, 1067, "A restaurant terrace on stilts over the lagoon, tables set, at Medhufushi", "50% 55%"), "Dining over the lagoon"),
      items: [
        { name: "Malaafaiy Restaurant", concept: "Beside the infinity pool above the lagoon: a buffet at every meal" },
        { name: "Alfresco Restaurant", concept: "In the open-air pavilion: à la carte, and drinks at sunset" },
        { name: "The Vilu Bar", concept: "Over the lagoon, for cocktails and snacks" },
        { name: "A special occasion", concept: "Dinner on the beach, on your villa deck or in the sunset pavilion" },
      ],
    },
    // the booklet's services icons [p3]
    included: {
      heading: "For every guest",
      items: [
        { icon: "wifi", title: "Wi-Fi", detail: "On the island" },
        { icon: "front-desk", title: "Guest services", detail: "Open 24 hours" },
        { icon: "front-desk", title: "Wake-up calls", detail: "On request" },
        { icon: "laundry", title: "Laundry service", detail: "On the island" },
        { icon: "air-conditioning", title: "Air conditioning", detail: "You control it, in every villa" },
        { icon: "shop", title: "Souvenir shop", detail: "On the island" },
      ],
      note: { title: "Meal plans", detail: "Half board, full board or all‑inclusive: tell us which, and we'll confirm what it covers", icon: "restaurant" },
    },
    amenities: { heading: "At the resort", image: M("aerial-pool", 1600, 900, "An aerial view of the pool among palm trees beside the beach at Medhufushi", "50% 50%") },
    recreation: {
      heading: "Diving and the water",
      intro: "Medhufushi has no house reef, but there are many dive sites close by, and the Werner Lau Diving Centre is on the island. Most sites in the atoll are sheltered by coral and easy to dive, and on the outer reefs you may meet reef sharks, mantas and, occasionally, whale sharks.",
      image: wide(M("water-villa-jetty", 1620, 1080, "A long wooden jetty leading out to water villas over a clear lagoon at Medhufushi", "50% 55%"), "The water-villa jetty"),
      items: [
        { icon: "sea-sports", title: "Werner Lau Diving Centre", detail: "Coral gardens, a channel dive, the outer reefs" },
        { icon: "sea-sports", title: "Sports centre", detail: "Jet skis, wakeboarding, kayaks, paddle boards" },
        { icon: "beach", title: "Surf points", detail: "Quiet, for every level" },
        { icon: "pool", title: "Infinity pool" },
        { icon: "spa", title: "Medhufushi Spa", detail: "Over the lagoon, with a twin suite for couples" },
        { icon: "gym", title: "Air-conditioned gym" },
        { icon: "games", title: "Beach volleyball, table tennis, billiards" },
      ],
      note: "Excursions: snorkelling trips, sunset, morning and deep-sea fishing, island hopping, dolphin watching and honeymoon excursions.",
    },
    // the booklet's spa page [p13] and island map [p18]
    activity: {
      heading: "A spa over the lagoon",
      text: "Medhufushi Spa stands on its own at the end of a jetty, over the lagoon. It offers classic treatments and therapies inspired by the changing seasons, and a twin treatment suite that couples can reserve. Tell us if you'd like a treatment booked for your stay.",
      image: M("spa-room", 1620, 1080, "A spa treatment room at Medhufushi with two beds and a bathtub before a window", "50% 55%"),
    },
    events: {
      heading: "Weddings and vow renewals",
      intro: "Medhufushi holds wedding ceremonies and vow renewals on the beach, each planned around the couple. Tell us what you have in mind, and we'll plan the day with the resort.",
      image: wide(M("sunset-water-villa", 1620, 1080, "A water villa silhouetted on a calm lagoon at sunset at Medhufushi", "50% 55%"), "Sunset over the lagoon"),
      occasions: ["Weddings on the beach", "Vow renewals"],
      note: "Tell us your dates and the number of guests, and we'll come back with the resort's proposal.",
      link: { label: "Weddings with Citrine", href: "/weddings-and-events/weddings" },
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "By seaplane from Malé", value: "40 minutes" },
        { label: "By speedboat from Malé", value: "2 hours 30 minutes" },
      ],
      note: "Medhufushi is 130 km from Malé. Send us your flight times and we'll plan the transfer with the resort.",
      address: "Meemu Atoll, Republic of Maldives",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: fly,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "plane", title: "Malé", chip: "International arrival", text: "Fly to Malé. Then go to the resort by seaplane or by speedboat." },
          { icon: "plane", title: "Seaplane", chip: "40 minutes", text: "The seaplane trip takes about 40 minutes." },
          { icon: "boat", title: "Speedboat", chip: "2 hours 30 minutes", text: "The speedboat trip takes about 2 hours 30 minutes. Tell us which you prefer when you enquire." },
          { ...details, text: "Send us your flight times when you enquire. Then we can plan the transfer with the resort." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          childPolicy.tip,
          { icon: "food", title: "Meal plans", text: "Choose half board, full board or all-inclusive when you enquire." },
          { icon: "child", title: "Travelling with children", text: "Beach Villas sleep two adults and a child, and Beach Villa Suites three adults and two children. Water Villas and Lagoon Suites are for two adults." },
          { icon: "boat", title: "Diving", text: "There is no house reef. The Werner Lau Diving Centre on the island dives the many sites nearby." },
          { icon: "beach", title: "Surfing", text: "Meemu Atoll has quiet surf points close to each other, for every level." },
          { icon: "food", title: "A special occasion", text: "Dinner can be set on the beach, on your villa deck or in the sunset pavilion. Tell us what you're celebrating." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Medhufushi", text: "Tell us your dates, how many adults and children, which villa you'd like and your meal plan. We'll check with the resort and confirm availability and the transfer." },
    alsoIn: {
      heading: "Also in the Maldives",
      items: [
        { slug: "hondaafushi-island-resort", text: "beach bungalows on a long green island in the north" },
        { slug: "filitheyo-island-resort", text: "thatched villas inside a house reef" },
        { slug: "canareef-resort-maldives", text: "a long island in the far south, with lakes and two pools" },
      ],
    },
    faqs: [
      { q: "Where is Medhufushi Island Resort?", a: "In the heart of Meemu Atoll, 130 km from Malé." },
      { q: "How do I get there?", a: "By seaplane from Malé in 40 minutes, or by speedboat in about two and a half hours." },
      { q: "Is Medhufushi all-inclusive?", a: "You can choose half board, full board or all-inclusive." },
      { q: "Which villas suit a family?", a: "The Beach Villa Suites (178 m²) sleep four adults, or three adults and two children. Beach Villas sleep three, or two adults and a child." },
      { q: "Does Medhufushi have a house reef?", a: "No. But there are many dive sites nearby, and the Werner Lau Diving Centre is on the island." },
      { q: "Can we get married at Medhufushi?", a: "Yes. The resort holds wedding ceremonies and vow renewals on the beach. Tell us your plans and we'll arrange the day with the resort." },
      { q: "What beds are in the villas?", a: "Every villa and suite has a king or a double bed." },
      { q: "Can we add an extra bed?", a: "Yes, in the Beach Villas, the Semi Detached Beach Villas and the Beach Villa Suites. Water Villas and Lagoon Suites are for two adults." },
      { q: "Is there a spa?", a: "Yes. Medhufushi Spa stands over the lagoon at the end of its own jetty, with a twin treatment suite for couples." },
      { q: "What water sports are there?", a: "Jet skis, wakeboarding, fun tubes, banana rides, kayaks and stand-up paddle boards, with windsurfing and sailing courses. Meemu also has quiet surf points for every level." },
      { q: "What services does the resort offer?", a: "Wi-Fi, 24-hour guest services, wake-up calls, a laundry service, a souvenir shop and an air-conditioned gym." },
      childPolicy.faq,
    ],
    schema: { description: "Water villas and thatched beach villas on an island in Meemu Atoll, Maldives, 40 minutes from Malé by seaplane.", streetAddress: "", locality: "", region: "Meemu Atoll", postalCode: "", country: "MV", numberOfRooms: 112, petsAllowed: false, noParent: true, amenities: ["Restaurant", "Bar", "Infinity pool", "Spa", "Dive centre", "Gym", "Wi-Fi", "Air conditioning"] },
  },
  {
    slug: "canareef-resort-maldives",
    seo: {
      title: "Canareef Resort Maldives, Addu Atoll · Citrine",
      description: "A 4.5 km island in Addu, the southernmost atoll: 271 villas, three lakes, two pools and 25 dive sites with mantas and a wartime wreck, 10 minutes from Gan.",
    },
    h1: "Canareef Resort Maldives",
    lede: "A long island of lakes and greenery in Addu, the southernmost atoll of the Maldives.",
    eyebrow: "Addu Atoll",
    intro: [
      "Canareef Resort Maldives fills a long, narrow island in Addu, the southernmost atoll of the Maldives, just south of the Equator. The island is 4.5 km from end to end and only 188 m across, with three large lakes, rich wildlife and views of the Indian Ocean.",
      "A bridge joins it to Hulhumeedhoo, a local island, and Gan International Airport is 10 minutes away by speedboat.",
    ],
    hero: C("aerial-island", 2560, 1858, "An aerial view of Canareef's long, narrow island between ocean surf and a turquoise lagoon", "50% 50%"),
    introImage: C("aerial-pool-reef", 2560, 1858, "An aerial view of a pool beside the beach at Canareef, with the lagoon and reef beyond", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Island", value: "4.5 km long, 188 m across, with three lakes" },
        { label: "Villas", value: "271, in three types" },
        { label: "Pools", value: "Two, one of them Olympic-size" },
        { label: "Diving", value: "25 dive sites in the atoll" },
        { label: "From Gan airport", value: "10 minutes by speedboat" },
        { label: "Check-in", value: "From 14:00; check-out by 12:00" },
      ],
    },
    rooms: {
      heading: "Villas",
      tagline: "Along a 4.5 km island.",
      intro: "There are 271 villas in three types, spread over 42 hectares of greenery. Every villa has a king-size bed and an open-air bathroom.",
      // one editorial row per type, each photo from that type's own page on the resort's site (user, 2026-12-04)
      items: [
        { name: "Sunrise Villa", text: "On the pebble beach, under a high timber roof.", facts: [{ label: "Villas", value: "80" }, { label: "Size", value: "76 m²" }, { label: "Beach", value: "Pebble" }, { label: "Sleeps", value: "1 to 4" }], image: C("sunrise-villa-bedroom", 2560, 1705, "A Sunrise Villa bedroom at Canareef with a king bed, orange cushions and a high timber roof", "50% 55%") },
        { name: "Sunset Beach Villa", text: "On the sandy beach, with a picture of the sea above the bed.", facts: [{ label: "Villas", value: "71" }, { label: "Size", value: "76 m²" }, { label: "Beach", value: "Sand" }, { label: "Sleeps", value: "1 to 4" }], image: C("villa-bedroom", 2560, 1705, "A Sunset Beach Villa bedroom at Canareef with a king bed, a picture of the sea above it and a day bed", "50% 55%") },
        { name: "Jacuzzi Villa", text: "The largest, on the sandy beach: a four-poster bed, and the doors open straight onto the sand.", facts: [{ label: "Villas", value: "120" }, { label: "Size", value: "97 m²" }, { label: "Beach", value: "Sand" }, { label: "Sleeps", value: "1 to 5" }], image: C("jacuzzi-villa-bedroom", 2560, 1704, "A Jacuzzi Villa bedroom at Canareef with a four-poster bed and doors open onto the beach", "50% 55%") },
      ],
      common: { heading: "In every villa", items: ["bed-king", "sitting-area", "bathroom", "wifi", "tv", "air-conditioning", "minibar", "kettle", "safe"], note: "An open-air bathroom with bathrobes, slippers and body-care products, a patio with sun loungers, a hair dryer and a telephone." },
    },
    dining: {
      heading: "Food and drink",
      image: wide(C("kilhi-restaurant", 2560, 1707, "Kilhi Restaurant at Canareef, tables laid in orange cloths under a high timber roof", "50% 55%"), "Kilhi Restaurant"),
      items: [
        { name: "Kilhi Restaurant", concept: "International buffet · breakfast 07:00–09:30, lunch 12:30–14:30, dinner 19:30–21:30" },
        { name: "Dhoni Seafood & Bar", concept: "Light meals and drinks · 09:00–23:00" },
        { name: "Meera Bar", concept: "À la carte and drinks · 10:00–23:00" },
        { name: "Beach Bar", concept: "Snacks and drinks · 09:00–17:00" },
      ],
    },
    // the sheet's transfers [p2] and villa features [p2]; meal plans are not stated (CR-03)
    included: {
      heading: "For every guest",
      items: [
        { icon: "shuttle", title: "Meet and greet", detail: "At Malé and Gan airports" },
        { icon: "front-desk", title: "Airport lounge", detail: "Free for every guest arriving" },
        { icon: "wifi", title: "Free Wi-Fi", detail: "In every villa" },
        { icon: "bathroom", title: "Bathrobes and slippers", detail: "In every villa" },
        { icon: "shop", title: "Gift shop", detail: "On the island" },
      ],
      note: { title: "Meal plans", detail: "Tell us what you'd like and we'll confirm with the resort what your stay includes", icon: "restaurant" },
    },
    amenities: { heading: "At the resort", image: C("reception", 2560, 1708, "The open reception pavilion at Canareef, looking through to the jetty", "50% 50%") },
    recreation: {
      heading: "Diving in Addu",
      intro: "Addu has 25 dive sites. Divers meet giant manta rays and tiger sharks, and the atoll holds the largest shipwreck in the Maldives: the British Loyalty, 140 m long, from the Second World War. Mantas, turtles and sharks are seen all year, and the resort has its own dive centre.",
      image: wide(C("manta", 2560, 1706, "A manta ray gliding over the reef among small fish in Addu Atoll", "50% 50%"), "A manta in Addu"),
      items: [
        { icon: "sea-sports", title: "Dive centre", detail: "Mantas, tiger sharks, the British Loyalty" },
        { icon: "sea-sports", title: "Water sports and snorkelling" },
        { icon: "pool", title: "Two pools", detail: "One of them Olympic-size" },
        { icon: "spa", title: "Canareef Spa" },
        { icon: "gym", title: "Gym" },
        { icon: "paddle", title: "Tennis and volleyball courts" },
        { icon: "kids-play", title: "Kids club" },
        { icon: "trails", title: "Bicycles", detail: "To ride the island" },
      ],
      note: "The resort runs island tours, a dolphin cruise and fishing trips.",
    },
    // the sheet's special features [p2] and icon list [p3]
    activity: {
      heading: "Three lakes on the island",
      text: "Inside Canareef's long, narrow island lie three large lakes, and the greenery around them is rich in wildlife. Ride the island by bicycle, or join one of the resort's tours across Addu: Gan for its wartime history, Hithadhoo for its bird lake, and Hulhumeedhoo across the bridge.",
      image: C("aerial-lake", 2560, 1858, "An aerial view of an inland lake encircling a small wooded islet at Canareef", "50% 50%"),
    },
    events: {
      heading: "Vow renewals and meetings",
      intro: "Canareef holds vow renewals, and has a conference hall for meetings and groups. Tell us what you are planning, and we'll put together the proposal with the resort.",
      image: wide(C("overwater-gazebo", 2560, 1706, "A gazebo at the end of a jetty over the lagoon at sunset, Canareef", "50% 55%"), "A gazebo over the lagoon"),
      occasions: ["Vow renewals", "Meetings and groups"],
      note: "Tell us your dates and the size of your group, and we'll send the proposal.",
      link: { label: "Meetings, offsites and retreats with Citrine", href: "/weddings-and-events/meetings" },
    },
    nearby: {
      heading: "Addu, beyond the island",
      rows: [
        { label: "Gan", value: "The atoll's wartime history and a war memorial" },
        { label: "Hithadhoo", value: "A natural lake that draws migratory birds" },
        { label: "Hulhumeedhoo", value: "Across the bridge: fishing dhonis, farms and Koagannu, the oldest cemetery in the Maldives" },
        { label: "Addu Biosphere Reserve", value: "More than 1,200 species, with Addu Nature Park and Meedhoo Eco Park" },
      ],
    },
    gettingThere: {
      heading: "Getting there",
      rows: [
        { label: "Malé, then a domestic flight to Gan", value: "75 to 95 minutes' flight" },
        { label: "Direct to Gan International Airport", value: "Through Colombo" },
        { label: "Gan to the resort", value: "10 minutes by speedboat" },
      ],
      note: "Resort staff meet you at Malé and at Gan, and you can use the lounge free of charge.",
      address: "Canareef Resort Maldives, 19060, Addu City, Maldives",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: fly,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "plane", title: "Your flights", chip: "Two routes", text: "Fly to Malé, then take the domestic flight to Gan. Or fly to Gan direct, through Colombo." },
          { icon: "id", title: "Your details", chip: "7 days before check-in", text: "Send your flight details 7 days before check-in. The resort uses them to arrange your transfer." },
          { icon: "checkpost", title: "The airport", chip: "Meet and greet", text: "Resort staff meet you at Malé and at Gan. You can use the lounge free of charge." },
          { icon: "boat", title: "Speedboat", chip: "10 minutes", text: "Go from Gan to the resort by speedboat. The trip takes about 10 minutes." },
          { icon: "check-in", title: "Check-in", chip: "From 14:00", text: "Check-in starts at 14:00." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          childPolicy.tip,
          { icon: "check-in", title: "Check-out", text: "Check out by 12:00." },
          { icon: "id", title: "Power", text: "The sockets are UK type G, 220–240 V. Bring an adaptor if you need one." },
          { icon: "id", title: "Time", text: "The Maldives is GMT+5." },
          { icon: "id", title: "Payment", text: "The resort accepts US dollars, euros and pounds sterling, and major credit cards." },
          { icon: "boat", title: "Mantas and turtles", text: "Mantas, turtles and sharks are seen all year in Addu, so any month suits a diver." },
          { icon: "beach", title: "Across the bridge", text: "A bridge joins the resort to Hulhumeedhoo, a local island with fishing dhonis, farms and the oldest cemetery in the Maldives." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Canareef", text: "Tell us your dates, how many adults and children, and which villa you'd like. We'll check with the resort, confirm availability and send the transfer details." },
    alsoIn: {
      heading: "Also in the Maldives",
      items: [
        { slug: "hondaafushi-island-resort", text: "beach bungalows on a long green island in the north" },
        { slug: "filitheyo-island-resort", text: "thatched villas inside a house reef" },
        { slug: "medhufushi-island-resort", text: "water villas over a wide lagoon" },
      ],
    },
    faqs: [
      { q: "Where is Canareef Resort Maldives?", a: "In Addu Atoll, the southernmost atoll of the Maldives, south of the Equator. It is 10 minutes by speedboat from Gan International Airport." },
      { q: "How do I get to Canareef?", a: "Fly to Malé and take a 75 to 95-minute domestic flight to Gan, or fly to Gan direct through Colombo. A speedboat takes you on to the resort in about 10 minutes." },
      { q: "What time is check-in?", a: "Check-in is from 14:00 and check-out by 12:00." },
      { q: "Which villa suits a family?", a: "The Jacuzzi Villas (97 m²) sleep up to five. Sunrise and Sunset Beach Villas (76 m²) sleep up to four. There is also a kids club." },
      { q: "What is the diving like?", a: "Addu has 25 dive sites, with giant manta rays, tiger sharks and the 140 m British Loyalty, the largest wreck in the Maldives." },
      { q: "Can we hold a meeting at Canareef?", a: "Yes. The resort has a conference hall. Tell us your group size and dates and we'll send a proposal." },
      { q: "Will someone meet us at the airport?", a: "Yes. Resort staff meet guests at Malé and at Gan, and the lounge is free for every guest arriving. Send your flight details 7 days before check-in so the resort can arrange the transfer." },
      { q: "Is there Wi-Fi?", a: "Yes. Wi-Fi is free in every villa." },
      { q: "Which villa is on the sandy beach?", a: "Sunset Beach Villas and Jacuzzi Villas are on the sandy beach. Sunrise Villas are on the pebble beach." },
      { q: "What else is there to do?", a: "Two pools, Canareef Spa, a gym, tennis and volleyball courts, table tennis and pool tables, bicycles, a kids club, a dolphin cruise, fishing and island tours." },
      { q: "Which currencies does the resort accept?", a: "US dollars, euros and pounds sterling, and major credit cards." },
      childPolicy.faq,
    ],
    schema: { description: "A 4.5 km island resort in Addu Atoll, the southernmost atoll of the Maldives, with 271 villas, three lakes, two pools and diving with mantas.", streetAddress: "", locality: "Addu City", region: "Addu Atoll", postalCode: "19060", country: "MV", checkinTime: "14:00", numberOfRooms: 271, petsAllowed: false, noParent: true, amenities: ["Two swimming pools", "Spa", "Dive centre", "Water sports", "Gym", "Tennis court", "Kids club", "Conference hall", "Free Wi-Fi", "Air conditioning"] },
  },
];
