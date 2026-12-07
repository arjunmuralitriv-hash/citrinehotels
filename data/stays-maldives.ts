/**
 * The four Maldives stay pages (user, 2026-12-03: "build the Maldives stay pages with the photos"), kept apart from
 * data/stays.ts for length and joined to it there. Copy: copy/pages/stays-<slug>.md, from the client's fact sheets
 * (content/external/<resort>-factsheet.md); every client-placeholder part of the copy is left out. Photos: the resorts'
 * own (content/external/<slug>-photos.md); used with permission (client, 2026-12-07).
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
    // intro to plan card: the client's copy (user, 2026-12-08)
    lede: "Your island escape in the northern Maldives. White sands, turquoise waters and a little more room to escape.",
    eyebrow: "Haa Dhaalu Atoll",
    intro: [
      "Set in the beautiful Haa Dhaalu Atoll in the north of the Maldives, Hondaafushi Island Resort occupies a lush tropical island of approximately 59 hectares. Dense green vegetation gives way to long stretches of white sand, with clear turquoise waters surrounding the island.",
      "The 59 beach bungalows are nestled among the greenery, offering a comfortable retreat with the beach and lagoon close by. Spend your days swimming in the sea, exploring the island's marine life, or simply enjoying the slower rhythm of island living. As the sun goes down, settle in for a drink at Thila Bar or arrange a special dinner on the beach.",
      "Whether you're planning a romantic escape, a family holiday or a few days of doing very little, Hondaafushi offers a chance to experience the Maldives at its natural best.",
      "An island resort in Haa Dhaalu Atoll, surrounded by white sandy beaches and tropical greenery.",
    ],
    hero: H("beach-lagoon", 1620, 1080, "A long white beach curving beside a bright turquoise lagoon at Hondaafushi Island Resort", "50% 55%"),
    introImage: H("aerial-pool-palms", 1620, 1080, "An aerial view of coconut palms on white sand at Hondaafushi Island Resort", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Island", value: "Approximately 59 hectares" },
        { label: "Accommodation", value: "59 beach bungalows across three categories" },
        { label: "Location", value: "Haa Dhaalu Atoll, northern Maldives" },
        { label: "Arrival", value: "50-minute domestic flight from Malé, followed by a 10-minute speedboat transfer" },
        { label: "Swimming", value: "Beachside infinity pool" },
        { label: "Experiences", value: "Diving, snorkelling, fishing and island excursions" },
        { label: "Wellness", value: "Veli Spa and fitness room" },
      ],
    },
    rooms: {
      heading: "Beach bungalows",
      tagline: "Your own place on the island",
      intro: "Set back among the island's greenery, Hondaafushi's 59 bungalows offer a comfortable base from which to enjoy the beach and lagoon. Choose from three categories, each offering a different amount of space and its own connection to the surrounding landscape.",
      // one editorial row per bungalow, each photo from that bungalow's own page on the resort's site (user, 2026-12-03)
      items: [
        { name: "Superior Beach Bungalow", tagline: "Step straight onto the sand.", text: "The resort's most popular accommodation category, the Superior Beach Bungalow opens directly onto the white sand and turquoise lagoon through its glass doors. At 56 m², it offers a comfortable island retreat with the beach just outside.", facts: [{ label: "Number of bungalows", value: "33" }, { label: "Size", value: "56 m²" }], image: H("room-sea-view", 1620, 1080, "A Superior Beach Bungalow bedroom at Hondaafushi, its glass doors open onto white sand and a turquoise lagoon", "50% 55%") },
        { name: "Deluxe Beach Bungalow", tagline: "More space, with the garden at your doorstep.", text: "At 89 m², the Deluxe Beach Bungalow offers additional room to settle in. A writing desk and comfortable sitting corner make it easy to unwind indoors, while the doors open onto the garden and a sandy path leads towards the sea.", facts: [{ label: "Number of bungalows", value: "24" }, { label: "Size", value: "89 m²" }], image: H("deluxe-bedroom", 1620, 1080, "A Deluxe Beach Bungalow bedroom at Hondaafushi with a large bed, armchairs and glass doors onto the garden", "50% 55%") },
        { name: "Family Bungalow", tagline: "Space for the whole family.", text: "The largest accommodation option at Hondaafushi, the Family Bungalow offers 138 m² of space. With only two available across the resort, these bungalows provide a more spacious setting for families travelling together.", facts: [{ label: "Number of bungalows", value: "2" }, { label: "Size", value: "138 m²" }], image: H("family-bedroom", 1600, 900, "A Family Bungalow bedroom at Hondaafushi with a large wooden bed, blue patterned cushions and bedside lamps", "50% 55%") },
      ],
      common: { heading: "In every bungalow", items: ["air-conditioning", "minibar", "kettle", "tv", "safe"], note: "Every bungalow also has a telephone and a hair dryer." },
    },
    dining: {
      heading: "Dining on the island",
      intro: "From relaxed buffet meals to a special dinner under the stars, dining at Hondaafushi is part of the island experience.",
      image: wide(H("beach-restaurant", 1600, 1066, "Wooden dining tables set on the sand under palm trees at Hondaafushi, with the sea beyond", "50% 55%"), "Tables on the sand"),
      items: [
        { name: "Main Restaurant", concept: "Enjoy an international buffet for breakfast, lunch and dinner, with a selection of dishes throughout the day." },
        { name: "Thila Bar", concept: "Take a break between swims or settle in as the evening draws in. Thila Bar serves drinks in a relaxed island setting." },
        { name: "A dinner to remember", concept: "Celebrating something special? The resort's kitchen can arrange a customised menu, including a private dinner on the beach. Let us know what you're celebrating when you enquire." },
      ],
    },
    recreation: {
      heading: "Life in and around the water",
      intro: "The waters around Haa Dhaalu Atoll are home to rich marine life and dive sites close to the island. Whether you're an experienced diver or looking to explore the underwater world for the first time, the resort's diving instructors can help you plan an experience. Prefer to stay closer to the surface? Join a snorkelling safari, explore the lagoon or try one of the available water sports.",
      image: wide(H("infinity-pool", 1620, 1080, "White loungers along the edge of an infinity pool that meets the sea at Hondaafushi", "50% 55%"), "The infinity pool"),
      items: [
        { icon: "sea-sports", title: "Diving", detail: "Explore nearby dive sites with instructors based at the resort." },
        { icon: "beach", title: "Snorkelling", detail: "Discover the marine life around the island on a guided snorkelling safari." },
        { icon: "sea-sports", title: "Water sports", detail: "Choose from a range of motorised and non‑motorised water activities." },
        // the pool (user, 2026-12-03; the resort's own photos show it, HF-06)
        { icon: "pool", title: "Infinity pool", detail: "Enjoy a swim in the beachside infinity pool, surrounded by palms and overlooking the sea." },
        { icon: "spa", title: "Veli Spa", detail: "Unwind with Asian massages and treatments inspired by local traditions." },
        { icon: "gym", title: "Fitness room", detail: "Keep up with your fitness routine while enjoying your island stay." },
      ],
    },
    // the sheet's excursions [p2]
    activity: {
      heading: "Beyond the beach",
      text: "There is more to Hondaafushi than its beautiful shoreline. Set out on an excursion and experience the surrounding waters and islands from a different perspective. Join a morning or night fishing trip, head out to a nearby sandbank, watch dolphins in their natural surroundings or spend the day exploring neighbouring islands. Excursions can be arranged through the resort. Let us know what interests you when you plan your stay.",
      image: H("aerial-sandbank", 1440, 962, "An aerial view of a white sandbank in turquoise water near Hondaafushi", "50% 50%"),
    },
    gettingThere: {
      heading: "Getting to Hondaafushi",
      rows: [
        { label: "Malé to Haa Dhaalu", value: "Approximately 50 minutes by domestic flight" },
        { label: "Airport to resort", value: "Approximately 10 minutes by speedboat" },
      ],
      note: "Hondaafushi is located in Haa Dhaalu Atoll, in the northern Maldives. Your journey begins in Malé, followed by a domestic flight to Haa Dhaalu and a short speedboat transfer to the island. Share your international flight details when you enquire. Our reservations team will coordinate with the resort to plan your onward connection.",
      address: "Haa Dhaalu Atoll, Republic of Maldives",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: fly,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "plane", title: "Your arrival", chip: "Malé", text: "Fly into Velana International Airport in Malé. From there, take a domestic flight to Haa Dhaalu, followed by a speedboat transfer to Hondaafushi." },
          { icon: "boat", title: "Transfer arrangements", chip: "About 50 + 10 minutes", text: "The domestic flight takes approximately 50 minutes, followed by a 10-minute speedboat ride. Send us your flight timings when you enquire so the resort can coordinate your transfer." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { ...childPolicy.tip, text: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
          { icon: "beach", title: "Excursions", text: "Fishing trips, island hopping, dolphin watching and sandbank excursions can be arranged through the resort." },
          { icon: "boat", title: "Diving", text: "Dive sites are located close to the island, with instructors available at the resort. Let us know if you would like to include diving in your stay." },
          { icon: "food", title: "Special occasions", text: "The resort can arrange special dining experiences, including dinner on the beach. Share your occasion and preferences when enquiring." },
          { icon: "id", title: "Room details", text: "Room sizes, capacities and amenities are subject to change. We will confirm the details with the resort for your selected dates." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Hondaafushi", text: "A few days in the Maldives can feel like a world away. Tell us when you'd like to travel, how many adults and children are coming, and which bungalow category interests you. Our reservations team will confirm availability with the resort and help coordinate your domestic flight and speedboat transfer." },
    alsoIn: {
      heading: "Also in the Maldives",
      items: [
        { slug: "filitheyo-island-resort", text: "thatched villas inside a house reef" },
        { slug: "medhufushi-island-resort", text: "water villas over a wide lagoon" },
        { slug: "canareef-resort-maldives", text: "a long island in the far south, with lakes and two pools" },
      ],
    },
    faqs: [
      { q: "Where is Hondaafushi Island Resort?", a: "The resort is located on Hondaafushi Island in Haa Dhaalu Atoll, in the northern Maldives." },
      { q: "How do I get to Hondaafushi?", a: "Fly from Malé to Haa Dhaalu on a domestic flight of approximately 50 minutes. A speedboat transfer of around 10 minutes will take you from the airport to the resort." },
      { q: "What types of accommodation are available?", a: "The resort offers three categories of beach bungalow: Superior Beach Bungalows (56 m²), Deluxe Beach Bungalows (89 m²) and Family Bungalows (138 m²)." },
      { q: "Can I stay directly on the beach?", a: "The Superior Beach Bungalows open directly onto the sand and lagoon. The Deluxe Beach Bungalows are set among the gardens, with a sandy path leading towards the sea." },
      { q: "Is there a swimming pool?", a: "Yes. The resort has an infinity pool by the beach, surrounded by tropical palms and overlooking the sea." },
      { q: "Can I go diving at Hondaafushi?", a: "Yes. There are dive sites close to the island, and the resort has diving instructors who can help arrange your experience." },
      { q: "Is snorkelling available?", a: "Yes. Snorkelling safaris are available, allowing guests to explore the marine life around the island." },
      { q: "What dining options are available?", a: "The Main Restaurant serves an international buffet at breakfast, lunch and dinner. Thila Bar serves drinks, and special dining arrangements such as dinner on the beach can also be organised." },
      { q: "Does the resort have a spa?", a: "Yes. Veli Spa offers Asian massages and treatments inspired by local traditions." },
      { q: "What activities are available?", a: "Guests can enjoy diving, snorkelling, motorised and non-motorised water sports, fishing, island hopping, dolphin watching and sandbank excursions." },
      { ...childPolicy.faq, a: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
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
    // intro to plan card: the client's copy (user, 2026-12-08)
    lede: "An island surrounded by life beneath the water.",
    eyebrow: "Faafu Atoll",
    intro: [
      "A green tropical island, white-sand beaches and a house reef that stretches all the way around it. Filitheyo Island Resort offers a quieter side of the Maldives, where days can be spent exploring the reef, relaxing beneath the palms or watching the lagoon from your own wooden sundeck.",
      "Set across approximately 21 hectares in Faafu Atoll, 118 km south of Malé, the island is home to 125 thatched villas. Choose a villa tucked among the palms or stay above the lagoon in an overwater villa, with the sea just beyond your doors.",
      "The reef is never far away. The rest of the day is yours.",
    ],
    hero: F("aerial-island", 1600, 900, "An aerial view of Filitheyo island ringed by its house reef, with a curved jetty of water villas", "50% 50%"),
    introImage: F("aerial-water-villas", 1600, 957, "An aerial view of the green island and its curving line of water villas at Filitheyo", "50% 55%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Location", value: "Faafu Atoll, Maldives" },
        { label: "Island", value: "Approximately 21 hectares" },
        { label: "Accommodation", value: "125 villas" },
        { label: "Stay options", value: "Beachside and overwater villas" },
        { label: "House reef", value: "Encircles the island" },
        { label: "Diving", value: "Werner Lau Diving Centre" },
        { label: "Distance from Malé", value: "118 km" },
      ],
    },
    rooms: {
      heading: "Villas",
      tagline: "Your own place beneath the palms or above the lagoon",
      intro: "Built with natural timber and traditional thatched roofs, Filitheyo's villas take their character from the island around them. The beachside villas sit in the shade of the palms, while the Water Villas stand above the lagoon, with glass doors opening towards the sea. Each villa comes with a private sitting area and a wooden sundeck with seating, alongside the comforts you need for a relaxed island stay.",
      // one editorial row per type, each photo from that type's own page on the resort's site (user, 2026-12-04)
      items: [
        { name: "Superior Villa", text: "Set among the island's palms, Superior Villas offer a comfortable retreat with a four-poster bed beneath a netted canopy and a high timber ceiling. Step outside to your private wooden sundeck and enjoy the shade and greenery of the island.", facts: [{ label: "Villas", value: "94" }, { label: "Size", value: "56 m²" }], image: F("superior-villa-bedroom", 1620, 1080, "A Superior Villa bedroom at Filitheyo with a four-poster bed under a white net and a high timber roof", "50% 55%") },
        { name: "Deluxe Villa", text: "With a little more room to settle in, Deluxe Villas feature a four-poster bed and an additional day bed. Set within the island, they offer the same natural surroundings and easy access to the beach.", facts: [{ label: "Villas", value: "15" }, { label: "Size", value: "67 m²" }], image: F("deluxe-villa-bedroom", 1620, 1080, "A Deluxe Villa bedroom at Filitheyo with a four-poster bed, a day bed and a sliding door to the bathroom", "50% 55%") },
        { name: "Water Villa", text: "Wake up above the lagoon. Set on stilts over the water, these villas feature glass doors that open from the bedroom towards the sea, bringing the changing colours of the lagoon into your stay.", facts: [{ label: "Villas", value: "16" }, { label: "Size", value: "90 m²" }], image: F("water-villa-bedroom", 1620, 1080, "A Water Villa bedroom at Filitheyo with a four-poster bed and a row of glass doors onto the sea", "50% 55%") },
      ],
      common: { heading: "In every villa", items: ["air-conditioning", "minibar", "kettle", "tv", "safe", "sitting-area"], note: "Every villa also has a wooden sundeck with seating." },
    },
    dining: {
      heading: "Food and drink",
      intro: "From relaxed buffet meals to a drink as the sun goes down, Filitheyo offers several places to pause between days on the water.",
      image: wide(F("restaurant", 1620, 1080, "A wide timber-roofed restaurant with tables set, the garden beyond, at Filitheyo", "50% 55%"), "The Main Restaurant"),
      items: [
        { name: "Main Restaurant", concept: "Enjoy international buffet dining for breakfast, lunch and dinner, with a menu that follows a fourteen-day cycle." },
        { name: "Sunset Restaurant & Bar", concept: "Located at the tip of the island, this is a place to settle in with a coffee, fresh juice, cocktail, snack or glass of wine." },
        { name: "Filitheyo Bar", concept: "A relaxed spot beneath the palms for drinks throughout the day." },
        { name: "Private dining", concept: "For a special occasion, the kitchen can arrange a dedicated menu on the beach, beside the pool or at the bar." },
      ],
    },
    recreation: {
      heading: "On and under the water",
      intro: "The house reef is one of Filitheyo's defining features. Encircling the island, it offers opportunities to explore the underwater world close to the resort. Marked access points make it easier for divers to enter the reef, with eight exits shown on the resort's diving map. At the Werner Lau Diving Centre, guests can take courses to SSI, CMAS and PADI standards, with instruction available in several languages. Nitrox is also offered. Beyond diving, the lagoon and surrounding waters invite you to try windsurfing, catamaran sailing and canoeing.",
      image: wide(F("reef-fish", 1333, 1000, "A school of yellow-striped sweetlips over the coral reef at Filitheyo", "50% 50%"), "On the house reef"),
      items: [
        { icon: "sea-sports", title: "Werner Lau Diving Centre", detail: "SSI, CMAS and PADI courses; Nitrox" },
        { icon: "beach", title: "House reef", detail: "Eight marked exits for divers" },
        { icon: "sea-sports", title: "Windsurfing, catamaran sailing and canoeing" },
        { icon: "pool", title: "Swimming pool" },
        { icon: "spa", title: "Filitheyo Spa", detail: "Massages, beauty treatments and facials" },
        { icon: "gym", title: "Gym" },
        { icon: "games", title: "Volleyball" },
        { icon: "games", title: "Table tennis" },
        { icon: "games", title: "Billiards and darts" },
        { icon: "library", title: "Small library" },
      ],
    },
    // the sheet's excursions [p2]
    activity: {
      heading: "Out from the island",
      text: "There is more to discover beyond the beach. Filitheyo arranges excursions across Faafu Atoll, offering a chance to experience the surrounding islands and waters. Choose from morning or night fishing, snorkelling trips, honeymoon excursions and island hopping to nearby local islands. Let us know what interests you when you enquire, and we can coordinate the arrangements with the resort.",
      image: F("lagoon-island", 1620, 1080, "The palms of Filitheyo seen across bright, clear shallows", "50% 55%"),
    },
    gettingThere: {
      heading: "Getting to Filitheyo",
      rows: [{ label: "Malé International Airport", value: "118 km" }],
      note: "Filitheyo Island Resort is located approximately 118 km south of Malé International Airport. Fly into Malé and share your international flight details with our reservations team. We will coordinate with the resort and confirm the onward transfer arrangements, including the journey time.",
      address: "Faafu Atoll, Republic of Maldives",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: fly,
      route: {
        heading: "Your arrival",
        stops: [{ icon: "plane", title: "Malé", chip: "118 km", text: "Fly into Malé and share your international flight details with our reservations team. We will coordinate with the resort and confirm the onward transfer arrangements, including the journey time." }],
      },
      tips: {
        heading: "Good to know",
        items: [
          { ...childPolicy.tip, title: "Travelling with children", text: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate; please ask our team for the applicable rate. Guests above 12 years are counted as adults." },
          { icon: "beach", title: "Exploring the house reef", text: "The resort's reef map identifies eight marked exits for divers. Follow the resort's guidance when accessing the reef." },
          { icon: "boat", title: "Diving courses", text: "The Werner Lau Diving Centre offers SSI, CMAS and PADI courses in several languages, as well as Nitrox." },
          { icon: "food", title: "Special occasions", text: "The resort can arrange a special dining menu on the beach, beside the pool or at the bar." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Filitheyo", text: "A villa beneath the palms or a stay above the lagoon? Tell us your preferred dates, the number of guests and the kind of villa you have in mind. Our reservations team will confirm availability with the resort and coordinate the transfer arrangements for your journey to Filitheyo." },
    alsoIn: {
      heading: "Also in the Maldives",
      items: [
        { slug: "hondaafushi-island-resort", text: "beach bungalows on a long green island in the north" },
        { slug: "medhufushi-island-resort", text: "water villas over a wide lagoon" },
        { slug: "canareef-resort-maldives", text: "a long island in the far south, with lakes and two pools" },
      ],
    },
    faqs: [
      { q: "Where is Filitheyo Island Resort?", a: "Filitheyo is located on its own island in Faafu Atoll, approximately 118 km south of Malé International Airport." },
      { q: "Does the resort have a house reef?", a: "Yes. A house reef surrounds the island, with eight marked exits indicated on the resort's diving map." },
      { q: "What types of villas are available?", a: "There are three categories: Superior Villas (56 m²) and Deluxe Villas (67 m²), located on the island, and Water Villas (90 m²), positioned above the lagoon." },
      { q: "Can I go diving at the resort?", a: "Yes. The Werner Lau Diving Centre offers SSI, CMAS and PADI courses, as well as Nitrox." },
      { q: "What dining options are available?", a: "Guests can dine at the Main Restaurant, which serves international buffets, or visit the Sunset Restaurant & Bar and Filitheyo Bar. Special dining arrangements can also be made for occasions." },
      { q: "How do I get to the resort?", a: "Fly to Malé International Airport. The resort is approximately 118 km away. Share your flight details with our reservations team so we can coordinate the onward transfer with the resort." },
      { q: "What facilities are available at the resort?", a: "The resort has a swimming pool, spa, gym, library, beach and a range of indoor and outdoor activities, including windsurfing, catamaran sailing, canoeing and table tennis." },
      { ...childPolicy.faq, a: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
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
    // intro to plan card: the client's copy (user, 2026-12-08)
    lede: "A lagoon-side escape in the Maldives.",
    eyebrow: "Meemu Atoll",
    intro: [
      "A wide turquoise lagoon, a palm-lined island and villas that let you experience the Maldives from the beach or above the water. Medhufushi Island Resort offers a choice of island living and overwater stays in the heart of Meemu Atoll.",
      "Follow the sandy paths beneath the coconut palms, spend the day by the infinity pool or head out across the lagoon. As evening approaches, settle in for dinner overlooking the water or enjoy a drink as the sun sets.",
      "With 112 villas and suites, several dining options and a spa at the end of its own jetty, Medhufushi makes it easy to find your own pace on the island.",
      "A beach villa, a private stretch of deck above the lagoon, or something in between.",
    ],
    hero: M("aerial-water-villas", 1600, 900, "An aerial view of two lines of water villas branching from a jetty at Medhufushi Island Resort", "50% 50%"),
    introImage: M("aerial-island-long", 1600, 900, "An aerial view along the length of Medhufushi island, its beach and jetties", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Location", value: "Meemu Atoll, Maldives" },
        { label: "Accommodation", value: "112 villas and suites" },
        { label: "Stay options", value: "Beach Villas, Semi Detached Beach Villas, Beach Villa Suites, Water Villas and Lagoon Suites" },
        { label: "Dining", value: "Half board, full board and all-inclusive options" },
        { label: "Diving", value: "Werner Lau Diving Centre" },
        { label: "Spa", value: "Over the lagoon" },
        { label: "Journey from Malé", value: "Approximately 40 minutes by seaplane or 2 hours 30 minutes by speedboat" },
      ],
    },
    rooms: {
      heading: "Villas and suites",
      tagline: "Choose how you want to experience the island",
      intro: "At Medhufushi, your accommodation can be part of the experience. Stay among the palms with the beach close by, choose a spacious suite for a family holiday or wake up above the lagoon in an overwater villa. All villas and suites have air-conditioning, a ceiling fan, minibar, tea and coffee-making facilities, an in-room safe, hair dryer, satellite television and telephone.",
      // one editorial row per type, each photo from that type's own page on the resort's site (user, 2026-12-04)
      items: [
        { name: "Beach Villas", text: "Set among the palms along the beach, these thatched villas offer a relaxed island stay with a king or double bed. They accommodate up to three adults, or two adults and one child, with an extra bed available.", facts: [{ label: "Size", value: "65 m²" }, { label: "Villas", value: "44 Beach Villas and 14 Semi Detached Beach Villas" }, { label: "Beds", value: "King or double" }, { label: "Sleeps", value: "3 adults, or 2 adults and a child" }], image: M("villa-bedroom", 1600, 900, "A Beach Villa bedroom at Medhufushi with a four-poster bed and glass doors onto the garden", "50% 55%") },
        { name: "Beach Villa Suites", text: "For families or guests who appreciate more room, the Beach Villa Suites are the largest accommodation option on the island. Each offers generous living space and a bathtub, with capacity for up to four adults or three adults and two children. An extra bed can also be added.", facts: [{ label: "Size", value: "178 m²" }, { label: "Suites", value: "8" }, { label: "Beds", value: "King or double" }, { label: "Sleeps", value: "4 adults, or 3 adults and 2 children" }], image: M("beach-villa-suite-bedroom", 1620, 1080, "A Beach Villa Suite bedroom at Medhufushi with two four-poster beds and doors onto the deck", "50% 55%") },
        { name: "Water Villas", text: "Set on stilts above the lagoon, Water Villas bring you closer to the water. With a king or double bed and a bathtub, they are designed for two adults seeking an overwater stay.", facts: [{ label: "Size", value: "60 m²" }, { label: "Villas", value: "44" }, { label: "Beds", value: "King or double" }, { label: "Sleeps", value: "2 adults" }], image: M("water-villa-bedroom", 1620, 1080, "A Water Villa bedroom at Medhufushi with a large bed, a day bed and dark wooden floors", "50% 55%") },
        { name: "Lagoon Suites", text: "For a more private stay, the two Lagoon Suites stand independently over the lagoon. Each features an indoor Jacuzzi and accommodates two adults.", facts: [{ label: "Size", value: "152 m²" }, { label: "Suites", value: "2" }, { label: "Beds", value: "King or double" }, { label: "Sleeps", value: "2 adults" }], image: M("lagoon-suite-bedroom", 1620, 1080, "A Lagoon Suite bedroom at Medhufushi with a four-poster bed and windows onto the lagoon and the island", "50% 55%") },
      ],
    },
    dining: {
      heading: "Food and drink",
      intro: "Whether you prefer the flexibility of a buffet or a more intimate meal, Medhufushi offers several ways to enjoy dining on the island. Choose between half board, full board and all-inclusive meal plans when enquiring. Our team can confirm the inclusions for your chosen package.",
      image: wide(M("restaurant-terrace", 1600, 1067, "A restaurant terrace on stilts over the lagoon, tables set, at Medhufushi", "50% 55%"), "Dining over the lagoon"),
      items: [
        { name: "Malaafaiy Restaurant", concept: "Beside the infinity pool, overlooking the lagoon, Malaafaiy serves buffet dining for breakfast, lunch and dinner." },
        { name: "Alfresco Restaurant", concept: "An open-air setting for à la carte dining, with drinks to enjoy as the sun goes down." },
        { name: "The Vilu Bar", concept: "Set above the lagoon, Vilu Bar is a relaxed place for cocktails and snacks." },
        { name: "Private dining", concept: "Mark a special occasion with a private dinner on the beach, on your villa deck or in the sunset pavilion. Arrangements can be made with the resort." },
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
      heading: "Diving, water sports and island activities",
      intro: "Medhufushi does not have a house reef, but the surrounding atoll has a variety of dive sites to explore. The Werner Lau Diving Centre on the island offers access to nearby coral gardens, channel dives and outer reefs, where divers may encounter reef sharks, manta rays and, occasionally, whale sharks. For a different perspective of the lagoon, the resort offers a range of water sports and excursions.",
      image: wide(M("water-villa-jetty", 1620, 1080, "A long wooden jetty leading out to water villas over a clear lagoon at Medhufushi", "50% 55%"), "The water-villa jetty"),
      items: [
        { icon: "sea-sports", title: "Werner Lau Diving Centre", detail: "Coral gardens, channel dives and outer reefs" },
        { icon: "sea-sports", title: "Water sports", detail: "Jet skiing, wakeboarding, kayaking, stand‑up paddleboarding, fun tubes and banana rides" },
        { icon: "sea-sports", title: "Windsurfing and sailing courses" },
        { icon: "beach", title: "Surf points", detail: "Quieter surf points suited to different experience levels" },
        { icon: "pool", title: "Infinity swimming pool" },
        { icon: "gym", title: "Air-conditioned gym" },
        { icon: "games", title: "Beach volleyball" },
        { icon: "games", title: "Table tennis" },
        { icon: "games", title: "Billiards" },
      ],
      note: "Excursions: snorkelling trips, dolphin watching, island hopping, morning, sunset and deep-sea fishing, and honeymoon excursions.",
    },
    // the booklet's spa page [p13] and island map [p18]
    activity: {
      heading: "Medhufushi Spa",
      text: "Set at the end of its own jetty, Medhufushi Spa offers a peaceful setting above the water. Choose from classic treatments and therapies inspired by the changing seasons, or book the twin treatment suite for a couples' experience. If you would like to arrange a treatment during your stay, let our reservations team know when you enquire.",
      image: M("spa-room", 1620, 1080, "A spa treatment room at Medhufushi with two beds and a bathtub before a window", "50% 55%"),
    },
    events: {
      heading: "Weddings and vow renewals",
      intro: "With the lagoon and island as a natural backdrop, Medhufushi offers a setting for beach wedding ceremonies and vow renewals. Each celebration is planned around the couple. Whether you are marking a wedding or renewing your vows, our team can coordinate with the resort to discuss the arrangements.",
      image: wide(M("sunset-water-villa", 1620, 1080, "A water villa silhouetted on a calm lagoon at sunset at Medhufushi", "50% 55%"), "Sunset over the lagoon"),
      occasions: ["Beach wedding ceremonies", "Vow renewals"],
      note: "Tell us your dates and the number of guests, and we'll come back with the resort's proposal.",
      link: { label: "Weddings with Citrine", href: "/weddings-and-events/weddings" },
    },
    gettingThere: {
      heading: "Getting to Medhufushi",
      rows: [
        { label: "Seaplane", value: "Approximately 40 minutes" },
        { label: "Speedboat", value: "Approximately 2 hours and 30 minutes" },
      ],
      note: "Medhufushi Island Resort is approximately 130 km from Malé International Airport. Share your international flight details and preferred transfer option with our reservations team. We will coordinate the onward journey with the resort and confirm the arrangements.",
      address: "Meemu Atoll, Republic of Maldives",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: fly,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "plane", title: "Seaplane", chip: "About 40 minutes", text: "From Malé, reach the island by seaplane in approximately 40 minutes." },
          { icon: "boat", title: "Speedboat", chip: "About 2 h 30", text: "Or by speedboat, in approximately 2 hours and 30 minutes." },
          { ...details, text: "Share your international flight details and preferred transfer option with our reservations team. We will coordinate the onward journey with the resort and confirm the arrangements." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "food", title: "Meal plans", text: "Choose between half board, full board and all-inclusive. The inclusions depend on the selected plan and will be confirmed when you enquire." },
          { ...childPolicy.tip, title: "Travelling with children", text: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
          // the copy says "two adults and one child" here and "three adults, or two adults and one child" for the rooms; the rooms' figure is used (to confirm with the client)
          { icon: "child", title: "Accommodation for families", text: "Beach Villas accommodate up to three adults, or two adults and one child, while Beach Villa Suites can accommodate up to four adults or three adults and two children. Water Villas and Lagoon Suites are designed for two adults." },
          { icon: "boat", title: "Diving and snorkelling", text: "The resort does not have a house reef. However, the Werner Lau Diving Centre offers trips to nearby dive sites." },
          { icon: "food", title: "Special occasions", text: "Private dining can be arranged on the beach, on your villa deck or in the sunset pavilion." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Medhufushi", text: "A beach villa for a family holiday, an overwater stay for two or a spacious Lagoon Suite for a special occasion. Tell us what you have in mind. Share your travel dates, the number of adults and children, your preferred villa category and meal plan. Our reservations team will confirm availability with the resort and coordinate your transfer from Malé." },
    alsoIn: {
      heading: "Also in the Maldives",
      items: [
        { slug: "hondaafushi-island-resort", text: "beach bungalows on a long green island in the north" },
        { slug: "filitheyo-island-resort", text: "thatched villas inside a house reef" },
        { slug: "canareef-resort-maldives", text: "a long island in the far south, with lakes and two pools" },
      ],
    },
    faqs: [
      { q: "Where is Medhufushi Island Resort?", a: "The resort is located in Meemu Atoll, Maldives, approximately 130 km from Malé." },
      { q: "How do I get to Medhufushi?", a: "You can travel from Malé by seaplane in approximately 40 minutes or by speedboat in around two and a half hours." },
      { q: "Does Medhufushi offer all-inclusive stays?", a: "Yes. Guests can choose between half board, full board and all-inclusive meal plans. Ask our reservations team to confirm the inclusions." },
      { q: "Does the resort have a house reef?", a: "No. Medhufushi does not have a house reef, but several dive sites are located nearby and can be explored through the Werner Lau Diving Centre." },
      { q: "Which accommodation is best for families?", a: "The Beach Villa Suites offer the most space, with 178 m² of accommodation and capacity for up to four adults or three adults and two children. Beach Villas are another option for smaller families." },
      { q: "Are there overwater villas?", a: "Yes. Medhufushi has 44 Water Villas and two Lagoon Suites, all positioned above the lagoon." },
      { q: "Is there a spa at the resort?", a: "Yes. Medhufushi Spa is located over the lagoon at the end of its own jetty. It also has a twin treatment suite for couples." },
      { q: "Can I arrange a wedding at Medhufushi?", a: "Yes. The resort holds beach wedding ceremonies and vow renewals. Arrangements can be discussed with our team." },
      { q: "What activities are available?", a: "Guests can enjoy diving, snorkelling excursions, fishing, dolphin watching, island hopping, jet skiing, wakeboarding, kayaking, paddleboarding and other activities." },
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
    // intro to plan card: the client's copy (user, 2026-12-08)
    lede: "Discover a different side of the Maldives.",
    eyebrow: "Addu Atoll",
    intro: [
      "A long, green island at the southern edge of the Maldives, where natural lakes sit among tropical greenery and the Indian Ocean stretches out on either side. Canareef Resort Maldives offers a different kind of island escape: one shaped by open landscapes, wildlife, long beaches and the distinctive character of Addu Atoll.",
      "Stretching 4.5 kilometres from end to end, the island is home to 271 villas spread across 42 hectares of greenery. Three natural lakes lie within the island, while a bridge connects the resort to Hulhumeedhoo, a local island where traditional Maldivian life continues.",
      "Spend the day cycling beneath the palms, relaxing by one of the resort's two pools or exploring the waters around Addu. For divers, the atoll offers 25 dive sites, including encounters with manta rays and the historic British Loyalty shipwreck.",
      "An island to explore, not just a beach to stay on.",
    ],
    hero: C("aerial-island", 2560, 1858, "An aerial view of Canareef's long, narrow island between ocean surf and a turquoise lagoon", "50% 50%"),
    introImage: C("aerial-pool-reef", 2560, 1858, "An aerial view of a pool beside the beach at Canareef, with the lagoon and reef beyond", "50% 50%"),
    glance: {
      heading: "At a glance",
      rows: [
        { label: "Location", value: "Addu Atoll, Maldives" },
        { label: "Island", value: "4.5 km long and 188 m across" },
        { label: "Greenery", value: "42 hectares" },
        { label: "Accommodation", value: "271 villas" },
        { label: "Natural features", value: "Three large inland lakes" },
        { label: "Swimming pools", value: "Two, including an Olympic-size pool" },
        { label: "Diving", value: "25 dive sites across Addu Atoll" },
        { label: "Airport", value: "10 minutes by speedboat from Gan International Airport" },
        { label: "Check-in", value: "From 2:00 pm" },
        { label: "Check-out", value: "By 12:00 noon" },
      ],
    },
    rooms: {
      heading: "Villas",
      tagline: "Space to settle into island life",
      intro: "Canareef's villas are spread along the island, each offering a private setting with a king-size bed, a sitting area and an open-air bathroom. Step onto your patio, stretch out on the sun loungers and enjoy the tropical surroundings. Choose between a villa on the pebble beach, one on the sandy beach or a larger Jacuzzi Villa with direct access to the sand.",
      // one editorial row per type, each photo from that type's own page on the resort's site (user, 2026-12-04)
      items: [
        { name: "Sunrise Villa", text: "Set along the island's pebble beach, Sunrise Villas offer a comfortable island retreat beneath high timber roofs. A good choice for guests who enjoy a quieter beachside setting, with room for up to four guests.", facts: [{ label: "Villas", value: "80" }, { label: "Size", value: "76 m²" }, { label: "Beach", value: "Pebble" }, { label: "Sleeps", value: "Up to 4" }], image: C("sunrise-villa-bedroom", 2560, 1705, "A Sunrise Villa bedroom at Canareef with a king bed, orange cushions and a high timber roof", "50% 55%") },
        { name: "Sunset Beach Villa", text: "Located along the sandy beach, Sunset Beach Villas bring you closer to the shoreline. Wake up to the sea, spend the day by the water and return to your private patio to unwind.", facts: [{ label: "Villas", value: "71" }, { label: "Size", value: "76 m²" }, { label: "Beach", value: "Sand" }, { label: "Sleeps", value: "Up to 4" }], image: C("villa-bedroom", 2560, 1705, "A Sunset Beach Villa bedroom at Canareef with a king bed, a picture of the sea above it and a day bed", "50% 55%") },
        { name: "Jacuzzi Villa", text: "The largest of the three villa categories, Jacuzzi Villas open directly onto the sandy beach. With a four-poster bed and additional space, they are well suited to families or guests looking for a more spacious stay.", facts: [{ label: "Villas", value: "120" }, { label: "Size", value: "97 m²" }, { label: "Beach", value: "Sand" }, { label: "Sleeps", value: "Up to 5" }], image: C("jacuzzi-villa-bedroom", 2560, 1704, "A Jacuzzi Villa bedroom at Canareef with a four-poster bed and doors open onto the beach", "50% 55%") },
      ],
      common: { heading: "In every villa", items: ["bed-king", "sitting-area", "bathroom", "wifi", "tv", "air-conditioning", "minibar", "kettle", "safe"], note: "Also an open-air private bathroom, a patio with sun loungers, a hair dryer, a telephone, bathrobes and slippers, and body-care products." },
    },
    dining: {
      heading: "Food and drink",
      intro: "From buffet meals to seafood and relaxed drinks by the beach, Canareef has several dining and bar options spread across the island.",
      image: wide(C("kilhi-restaurant", 2560, 1707, "Kilhi Restaurant at Canareef, tables laid in orange cloths under a high timber roof", "50% 55%"), "Kilhi Restaurant"),
      items: [
        { name: "Kilhi Restaurant", concept: "The resort's main restaurant serves international buffet meals throughout the day. Breakfast 7:00 am – 9:30 am, lunch 12:30 pm – 2:30 pm, dinner 7:30 pm – 9:30 pm." },
        { name: "Dhoni Seafood & Bar", concept: "Enjoy light meals and drinks in a relaxed setting, with seafood among the highlights." },
        { name: "Meera Bar", concept: "A place for à la carte dining and drinks, open throughout the day and into the evening." },
        { name: "Beach Bar", concept: "Stop by for snacks and refreshments between 9:00 am and 5:00 pm." },
      ],
      note: "Meal plans are available. Ask our reservations team to confirm the options and inclusions for your travel dates.",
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
      heading: "Diving and water activities",
      intro: "The waters around Addu offer a varied diving experience, with 25 dive sites across the atoll. Manta rays, turtles and sharks are seen throughout the year, making the region an appealing destination for divers. One of the area's most remarkable sites is the British Loyalty, a 140-metre Second World War shipwreck and the largest wreck in the Maldives. The resort has its own dive centre, along with opportunities for snorkelling and other water sports.",
      image: wide(C("manta", 2560, 1706, "A manta ray gliding over the reef among small fish in Addu Atoll", "50% 50%"), "A manta in Addu"),
      items: [
        { icon: "sea-sports", title: "Dive centre", detail: "25 dive sites across Addu Atoll" },
        { icon: "beach", title: "Snorkelling" },
        { icon: "sea-sports", title: "Water sports" },
        { icon: "pool", title: "Two swimming pools", detail: "Including an Olympic-size pool" },
        { icon: "spa", title: "Canareef Spa" },
        { icon: "gym", title: "Gym" },
        { icon: "paddle", title: "Tennis and volleyball courts" },
        { icon: "games", title: "Table tennis and billiards" },
        { icon: "kids-play", title: "Kids club" },
        { icon: "trails", title: "Bicycles", detail: "For exploring the island" },
        { icon: "shop", title: "Gift and retail shop" },
        { icon: "games", title: "Indoor and outdoor games" },
        { icon: "event-space", title: "Event and conference facilities" },
      ],
      note: "More ways to enjoy the island: dolphin cruises, fishing trips, snorkelling, water sports and island tours.",
    },
    // the sheet's special features [p2] and icon list [p3]
    activity: {
      heading: "Three lakes. One long island. Plenty to explore.",
      text: "Canareef's landscape is one of its defining features. Three large lakes sit within the island, surrounded by greenery and wildlife. Rather than spending the entire stay in one spot, guests can explore the island by bicycle and discover its different landscapes at their own pace.",
      image: C("aerial-lake", 2560, 1858, "An aerial view of an inland lake encircling a small wooded islet at Canareef", "50% 50%"),
    },
    events: {
      heading: "Weddings, vow renewals and meetings",
      intro: "With its long island landscape and views across the Indian Ocean, Canareef offers a distinctive setting for vow renewals and special occasions. The resort also has a conference hall for meetings and group events. Whether you are planning a gathering, a corporate retreat or a celebration, our team can coordinate with the resort to prepare a proposal around your requirements.",
      image: wide(C("overwater-gazebo", 2560, 1706, "A gazebo at the end of a jetty over the lagoon at sunset, Canareef", "50% 55%"), "A gazebo over the lagoon"),
      occasions: ["Vow renewals", "Special occasions", "Meetings and group events", "Corporate retreats"],
      note: "Tell us your dates and the size of your group, and we'll send the proposal.",
      link: { label: "Meetings, offsites and retreats with Citrine", href: "/weddings-and-events/meetings" },
    },
    nearby: {
      heading: "More than a beach resort",
      rows: [
        { label: "Gan", value: "Explore the atoll's wartime history and visit its war memorial." },
        { label: "Hithadhoo", value: "Visit the natural lake known for attracting migratory birds." },
        { label: "Hulhumeedhoo", value: "Cross the bridge to this local island, known for its fishing dhonis, farms and Koagannu, the oldest cemetery in the Maldives." },
        { label: "Addu Biosphere Reserve", value: "Discover the wider natural environment of Addu, including Addu Nature Park and Meedhoo Eco Park." },
      ],
      note: "Beyond the resort, Addu offers a glimpse of another side of the Maldives.",
    },
    gettingThere: {
      heading: "Getting to Canareef",
      rows: [
        { label: "Via Malé", value: "A domestic flight to Gan of approximately 75 to 95 minutes" },
        { label: "Via Colombo", value: "Fly directly to Gan, subject to available flight connections" },
        { label: "Gan to the resort", value: "10 minutes by speedboat" },
      ],
      note: "Canareef is located in Addu Atoll, in the southernmost part of the Maldives. Resort staff meet guests at Malé and Gan airports, and guests can use the airport lounge free of charge. Please share your flight details at least seven days before check-in so the resort can arrange your transfers.",
      address: "Canareef Resort Maldives, 19060, Addu City, Maldives",
    },
    beforeYouTravel: {
      heading: "Before you travel",
      intro: fly,
      route: {
        heading: "Your arrival",
        stops: [
          { icon: "plane", title: "Via Malé", chip: "75 to 95 minutes", text: "Fly into Malé International Airport and take a domestic flight to Gan. The flight takes approximately 75 to 95 minutes, followed by a 10-minute speedboat journey to the resort." },
          { icon: "plane", title: "Via Colombo", chip: "Direct to Gan", text: "You can also fly directly to Gan through Colombo, subject to available flight connections." },
          { icon: "checkpost", title: "Airport assistance", chip: "Meet and greet", text: "Resort staff meet guests at Malé and Gan airports. Airport lounge access is complimentary." },
          { icon: "id", title: "Sending flight details", chip: "7 days before", text: "Send your flight information at least seven days before arrival to allow the resort to coordinate transfers." },
          { icon: "boat", title: "Speedboat", chip: "10 minutes", text: "The resort is just 10 minutes by speedboat from Gan International Airport." },
        ],
      },
      tips: {
        heading: "Good to know",
        items: [
          { icon: "check-in", title: "Check-in and check-out", text: "Check-in begins at 2:00 pm. Check-out is by 12:00 noon." },
          { ...childPolicy.tip, title: "Travelling with children", text: "Children up to 6 years stay free. Children aged 6 to 12 are charged a percentage of the room rate. Guests above 12 years are counted as adults." },
          { icon: "beach", title: "Choosing a villa", text: "Sunrise Villas are on a pebble beach. Sunset Beach Villas and Jacuzzi Villas are on sandy beaches. Jacuzzi Villas offer the most space and accommodate up to five guests." },
          { icon: "id", title: "Electricity and adaptors", text: "The resort uses UK Type G sockets, with a voltage of 220–240 V. Bring a suitable adaptor if needed." },
          { icon: "id", title: "Local time", text: "The Maldives follows GMT+5." },
          { icon: "id", title: "Payment", text: "The resort accepts US dollars, euros and pounds sterling, along with major credit cards." },
        ],
      },
    },
    plan: { heading: "Plan your stay at Canareef", text: "Some holidays are best spent by the beach. Others are made for exploring. At Canareef, you can do both. Tell us your travel dates, the number of adults and children, and your preferred villa category. Our reservations team will confirm availability with the resort and help coordinate your flights and transfers to the island." },
    alsoIn: {
      heading: "Also in the Maldives",
      items: [
        { slug: "hondaafushi-island-resort", text: "beach bungalows on a long green island in the north" },
        { slug: "filitheyo-island-resort", text: "thatched villas inside a house reef" },
        { slug: "medhufushi-island-resort", text: "water villas over a wide lagoon" },
      ],
    },
    faqs: [
      { q: "Where is Canareef Resort Maldives?", a: "Canareef is located in Addu Atoll, the southernmost atoll of the Maldives, just south of the Equator." },
      { q: "How do I get to the resort?", a: "Fly to Malé and take a domestic flight to Gan, or travel to Gan through Colombo. From Gan International Airport, the resort is approximately 10 minutes away by speedboat." },
      { q: "What makes Canareef different from other Maldives resorts?", a: "Canareef occupies a long, narrow island with three natural lakes, extensive greenery and a bridge connecting it to the local island of Hulhumeedhoo. It offers more opportunities to explore the island and the wider Addu region." },
      { q: "Which villa is best for families?", a: "The Jacuzzi Villa is the largest category at 97 m² and accommodates up to five guests. Sunrise and Sunset Beach Villas are 76 m² and accommodate up to four." },
      { q: "Are the villas directly on the beach?", a: "Sunrise Villas are located on a pebble beach, while Sunset Beach Villas and Jacuzzi Villas are on sandy beaches. Jacuzzi Villas open directly onto the sand." },
      { q: "What is the diving experience like?", a: "Addu Atoll has 25 dive sites, with opportunities to encounter manta rays, turtles and sharks. The British Loyalty shipwreck is another notable dive site in the region." },
      { q: "Are there activities for children?", a: "Yes. The resort has a kids club, two swimming pools, bicycles and indoor and outdoor recreational facilities." },
      { q: "Can I visit local islands from Canareef?", a: "Yes. A bridge connects the resort to Hulhumeedhoo. The resort also arranges island tours to places such as Gan and Hithadhoo." },
      { q: "Does the resort have meeting facilities?", a: "Yes. Canareef has a conference hall for meetings and groups. Contact our team with your dates and group size for a proposal." },
      childPolicy.faq,
    ],
    schema: { description: "A 4.5 km island resort in Addu Atoll, the southernmost atoll of the Maldives, with 271 villas, three lakes, two pools and diving with mantas.", streetAddress: "", locality: "Addu City", region: "Addu Atoll", postalCode: "19060", country: "MV", checkinTime: "14:00", numberOfRooms: 271, petsAllowed: false, noParent: true, amenities: ["Two swimming pools", "Spa", "Dive centre", "Water sports", "Gym", "Tennis court", "Kids club", "Conference hall", "Free Wi-Fi", "Air conditioning"] },
  },
];
