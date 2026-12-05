import type { SiteImage } from "./properties.ts";

// Copy for "One place, up close", one entry per property except Vanya (data/home.ts `feature`), in data order.
// Facts only from copy/pages/stays-<slug>.md, content/ and copy/verify-register.md; `unsure` lists lines to check.
export const featureEntries: { slug: string; heading: string; title: string; paragraphs: string[]; thingsToDo: string[]; cta: string; image: SiteImage; unsure?: string[] }[] = [
  {
    slug: "wave-water-front-resort-wayanad",
    heading: "One place, up close: Wave",
    title: "Swim out towards Karapuzha Lake",
    paragraphs: [
      "Wave sits above Karapuzha Lake in Ambalavayal, Wayanad, and the whole place is arranged to face the water. The infinity pool runs out towards the lake, so a morning swim feels like swimming out over it. Every room is air-conditioned and has a private balcony of its own.",
      "Spend the afternoon at the spa, or keep your routine in the gym. When you want to see more of Wayanad, the Edakkal Caves, known for the ancient carvings on their rock walls, are close by. It suits a family holiday, a weekend for two, or a few slow days of swimming, eating well and sleeping.",
    ],
    thingsToDo: ["Infinity pool", "Spa", "Gym", "Edakkal Caves"],
    cta: "Enquire about Wave",
    image: {
      src: "/images/wave/wave-aerial.webp",
      width: 1674,
      height: 940,
      alt: "Aerial view of the cottages and pools of Wave Water Front Resort above Karapuzha Lake, Wayanad",
      position: "50% 50%",
    },
    unsure: [
      "All Wave facts (pool, balconies, spa, gym, Edakkal Caves) are OLD SITE ONLY [W-01]; not yet confirmed by the client.",
      "Image wave-pool.webp comes from the old site's unlinked Wave draft page (/new/); the photo shows a pool by a building, not the lake. (The homepage 'Family holidays' card now uses the aerial, 2026-12-03.)",
      "Left out on purpose: boating, nature walks, spa therapies and international dishes (W-02 draft-only, W-08/W-09 UNCONFIRMED).",
    ],
  },
  {
    slug: "neelagiri-heritage-calicut",
    heading: "One place, up close: Neelagiri Heritage",
    title: "A short walk from the Calicut platform",
    paragraphs: [
      "Step off the train and you are almost there. Neelagiri Heritage is in the heart of Calicut, a short walk from the railway station, so there is no taxi to find and no traffic to sit in. Leave early for a meeting, or for the drive up to Wayanad, without fighting the city.",
      "Outside, the hotel keeps the lines of traditional architecture. Inside, it has the comfort of a modern hotel. Come on business, for a family visit, or for a few days of Calicut's food and history, and come back to somewhere calm after a busy day in town.",
    ],
    thingsToDo: [],
    cta: "Enquire about Neelagiri Heritage",
    image: {
      src: "/images/neelagiri/neelagiri-facade.webp",
      width: 1564,
      height: 1006,
      alt: "Front of Neelagiri Heritage hotel in Calicut, lit at night",
      position: "50% 45%",
    },
    unsure: [
      "'A short walk from the railway station', 'in the heart of Calicut' and 'traditional architecture with modern comfort' are OLD SITE ONLY [N-02].",
      "'Calicut's food and history' and the Wayanad drive are general travel facts carried over from the reviewed stays copy, not hotel facts.",
      "No things to do: the sources state no activities or facilities for Neelagiri [N-03 to N-07 missing].",
      "Image neelagiri.jpg is the old-site photo the facade picture replaced; it shows the same front at night, so it is a near-repeat of the main image. The visible sign also names another business; check before use.",
    ],
  },
  {
    slug: "anubhav-resort-munnar",
    heading: "One place, up close: Anubhav",
    title: "Open the curtains on a Munnar valley",
    paragraphs: [
      "Anubhav Resort is a quiet hill retreat in Devikulam, Munnar, surrounded by tea gardens and misty valleys. The rooms look out over the valley, so the view is there the moment you open the curtains. The city is a long way behind you.",
      "It is a place for couples who want the quiet and the mist, families who want space and cool air, and anyone who simply likes tea slopes and long views. Slow mornings are the point here.",
    ],
    thingsToDo: [],
    cta: "Enquire about Anubhav",
    image: {
      src: "/images/anubhav/anubhav-munnar-valley.webp",
      width: 2560,
      height: 1703,
      alt: "Tea gardens above a winding reservoir in the Munnar hills at sunrise, with mist in the valley",
      position: "50% 50%",
    },
    unsure: [
      "Valley-view rooms, tea plantations and misty valleys, Devikulam are OLD SITE ONLY [AN-01]; whether every room has the view is unconfirmed [AN-07].",
      "No things to do: the stays copy's tea walks and viewpoints sit under a MISSING placeholder [AN-05], so they are left out.",
      "No second photo of Anubhav exists; the main image is reused.",
    ],
  },
  {
    slug: "le-crown-hotel-vagamon",
    heading: "One place, up close: Le Crown",
    title: "Cool air and green hills in Vagamon",
    paragraphs: [
      "Le Crown is a business class hotel set among Vagamon's rolling hills, where the climate stays cool and the views stay green. It is made for two kinds of trip: the one where you work, and the one where you don't.",
      "Travellers on business stay here, and so do holidaymakers. Couples come for the mist and the quiet, families for the space and the cool air, and weekenders for a short break in the hills.",
    ],
    thingsToDo: [],
    cta: "Enquire about Le Crown",
    image: {
      src: "/images/lecrown/lecrown-dusk.webp",
      width: 1930,
      height: 815,
      alt: "Le Crown Hotel in Vagamon, lit at dusk",
      position: "48% 50%",
    },
    unsure: [
      "'Business class hotel' and 'caters to business travellers as well as holidaymakers' are OLD SITE ONLY [LC-02]; 'four-star' left out [LC-01].",
      "No things to do: the sources state none for the hotel itself (Vagamon's meadows, pine forest and lake are destination facts, and the pool is from an OTA only).",
      "Image lecrown.jpg is the old-site photo replaced by lecrown-dusk.webp and is listed as unused and soft (1200 px); swap for the main image if the softness shows.",
    ],
  },
  {
    slug: "mango-lantern-kollam",
    heading: "One place, up close: Mango Lantern",
    title: "A pool, a garden and room to play in Kollam",
    paragraphs: [
      "Mango Lantern is a family resort in Kollam, built around a lush garden and an outdoor swimming pool. The children have a play area of their own, and the family rooms have a private balcony each. There is a shared kitchen for a familiar meal or a cup of tea at midnight.",
      "Breakfast is served by the in-house restaurant, outdoors among the trees if you like, and there are picnic spots around the grounds. When you want to go further, Ashtamudi Lake is 14 km away and Varkala Cliff 31 km.",
    ],
    thingsToDo: ["Outdoor pool", "Children's play area", "Garden picnics", "Ashtamudi Lake", "Varkala Cliff"],
    cta: "Enquire about Mango Lantern",
    image: {
      src: "/images/mango/mango.jpg",
      width: 1200,
      height: 500,
      alt: "A lit pavilion in the garden at Mango Lantern, Kollam, at dusk",
      position: "50% 55%",
    },
    unsure: [
      "All Mango Lantern facts and distances are OLD SITE ONLY [ML-01, ML-02, ML-03].",
      "No second photo of Mango Lantern exists; the main image is reused.",
    ],
  },
  {
    slug: "vishram-village-varkala",
    heading: "One place, up close: Vishram Village",
    title: "A quiet shore on Edava Lake",
    paragraphs: [
      "Vishram Village has six wooden cottages, built to Vastu principles, in three acres of gardens on the shore of Edava Lake. Each has its own veranda over the water or the garden, and there are never more than fifteen guests.",
      "Mornings start with yoga in the open shala by the lake; days are for Ayurvedic treatments, Satvik food from the kitchen and a kayak at sunset. Varkala Cliff is ten minutes away by car.",
    ],
    thingsToDo: ["Ayurveda", "Yoga by the lake", "Kayaking", "Satvik food", "Varkala Cliff"],
    cta: "Enquire about Vishram Village",
    image: {
      src: "/images/vishram/vishram-dock-sunset.webp",
      width: 2048,
      height: 1363,
      alt: "The floating dock at Vishram Village on Edava Lake at dusk, framed by palms",
      position: "50% 55%",
    },
    unsure: [
      "Facts from the property's own site (content/external/vishram-village-web.md, 2026-12-06)."
    ],
  },
  {
    slug: "amritha-heritage-thiruvananthapuram",
    heading: "One place, up close: Amritha Heritage",
    title: "A 1900s bungalow in the middle of the city",
    paragraphs: [
      "Amritha Heritage was built in the early 1900s as Essenden Bungalow, and now stands restored in a garden in Thycaud, a kilometre from Thiruvananthapuram Central station. Five guest rooms sit around a central hall, with verandas, inner courtyards, teak and patterned floors.",
      "Kohinoor, the restaurant film people knew in the 1970s, is back, with seats for 50 and Kerala favourites alongside Indian, Indo-Chinese and European dishes. The house takes up to 200 guests for a wedding or a dinner under the trees, and a boardroom seats 10.",
    ],
    thingsToDo: ["Dinner at Kohinoor", "Weddings on the lawn", "Banana-leaf meal on request", "Boardroom meetings"],
    cta: "Enquire about Amritha Heritage",
    image: {
      src: "/images/amritha/amritha-garden-bungalow.webp",
      width: 1536,
      height: 1024,
      alt: "A table for two under a green umbrella on the lawn at Amritha Heritage, with the tiled-roof bungalow behind",
      position: "50% 50%",
    },
    unsure: [
      "200 guests follows the property's own site, which wins over the client's 300 (user, 2026-12-05); 50 seats follow the client update in content/external/amritha-heritage.md [AM-01].",
      "'Back' for Kohinoor follows the stays copy ('brings back the restaurant film people knew in the 1970s').",
    ],
  },
  {
    slug: "lotus-desaru-beach-resort",
    heading: "One place, up close: Lotus Desaru",
    title: "A suite with the beach at the door",
    paragraphs: [
      "Lotus Desaru Beach Resort & Spa sits on Desaru's long sandy shore in Kota Tinggi, Johor, facing the South China Sea. Every stay is a suite with its own living room and balcony, made for families who want room to spread out. Mornings are for sunrise walks, evenings for a barbecue on the beach.",
      "Inside the grounds, SPLASH Water Park has slides, a lazy river and a giant coconut waterfall, and there are three more pools. Lotus Spa offers massages and facials, among them Abhyanga and Shirodhara. There are eight places to eat, from Malaysian to North and South Indian.",
    ],
    thingsToDo: ["SPLASH Water Park", "Lotus Spa", "Mini golf", "Pickleball", "Sea sports", "Beach barbecue"],
    cta: "Enquire about Lotus Desaru",
    image: {
      src: "/images/lotus/lotus-desaru.webp",
      width: 1536,
      height: 1024,
      alt: "Aerial view of the pools and gardens at Lotus Desaru Beach Resort & Spa",
      position: "50% 65%",
    },
    unsure: [
      "'Three more pools' reads the stays copy's 'also a main pool, a quieter pool for adults, and a children's pool' as three pools besides the water park.",
      "Left out on purpose: check-in times [LD-07 unconfirmed] and the ferry timetable [LD-08].",
      "No second photo of Lotus Desaru exists in public/images; the main image is reused.",
    ],
  },
  {
    slug: "torres-de-selma-catalonia",
    heading: "One place, up close: Torres de Selma",
    title: "Ayurveda behind a thousand years of stone",
    paragraphs: [
      "Torres de Selma is an Ayurveda retreat in the mountains of Aiguamúrcia near Tarragona, about an hour's drive from Barcelona and Reus airports. Two towers stand on a rock where the first stones were laid around the year 945. Inside are eight guest rooms, and around them 37 hectares of forest and garden, with no mobile signal.",
      "Every stay is a personal programme. The resident Ayurvedic doctor sees you first, then sets your treatments, your yoga and meditation, and what you eat. Between sessions, walk the forest paths, swim in the natural pond, or sit in the sauna.",
    ],
    thingsToDo: ["Ayurveda programmes", "Yoga and meditation", "Forest walks", "Natural swimming pond", "Sauna"],
    cta: "Enquire about Torres de Selma",
    image: {
      src: "/images/torres/torres-aerial-mountain.webp",
      width: 2560,
      height: 1707,
      alt: "The Torres de Selma estate on its terraces, with a forested mountain behind",
      position: "50% 50%",
    },
    unsure: [
      "Location kept to the stays copy's wording (Aiguamúrcia near Tarragona, an hour from Barcelona and Reus); the old map pin is wrong [TS-02].",
      "Programme prices left out (no prices on the site; TS-04 also unconfirmed).",
      "Photo from the property's own site (downloaded 2026-12-02); the estate's written permission is still open [TS-03].",
    ],
  },
  // the Maldives (user, 2026-12-03): copy from copy/pages/stays-<slug>.md; photos are the resorts' own, permission still to come
  {
    slug: "hondaafushi-island-resort",
    heading: "One place, up close: Hondaafushi",
    title: "Bungalows between island forest and white sand",
    paragraphs: [
      "Hondaafushi Island Resort sits on a long, green island in Haa Dhaalu Atoll, in the north of the Maldives. Dense island forest runs down to a white sand beach that ends in a spit, and the 59 bungalows are set back in the greenery for privacy.",
      "There are dive sites close to the island, with instructors at the resort, a snorkelling safari, water sports and Veli Spa. From Malé it is a 50-minute flight and a 10-minute speedboat ride.",
    ],
    thingsToDo: ["Infinity pool", "Diving", "Snorkelling safari", "Water sports", "Veli Spa"],
    cta: "Enquire about Hondaafushi",
    image: { src: "/images/hondaafushi/hondaafushi-beach-bungalows.webp", width: 1620, height: 1080, alt: "Bungalow roofs among palms behind a white beach and turquoise shallows at Hondaafushi", position: "50% 50%" },
    unsure: ["Photo from the resort's own site; written permission still open [HF-05]."],
  },
  {
    slug: "filitheyo-island-resort",
    heading: "One place, up close: Filitheyo",
    title: "Thatched villas inside a house reef",
    paragraphs: [
      "Filitheyo Island Resort fills a leafy island of about 21 hectares in Faafu Atoll, and a house reef runs all the way round it. The 125 villas have thatched roofs and sit in the shade of palms, or stand on stilts over the lagoon.",
      "The Werner Lau Diving Centre teaches to SSI, CMAS and PADI standards, and the resort's map marks eight exits through the reef. You come for the reef, the white sand and the quiet.",
    ],
    thingsToDo: ["House reef", "Diving", "Sailing and canoeing", "Filitheyo Spa", "Island hopping"],
    cta: "Enquire about Filitheyo",
    image: { src: "/images/filitheyo/filitheyo-aerial-water-villas.webp", width: 1600, height: 957, alt: "An aerial view of the green island and its curving line of water villas at Filitheyo", position: "50% 50%" },
    unsure: ["Photo from the resort's own site; written permission still open [FT-05]."],
  },
  {
    slug: "medhufushi-island-resort",
    heading: "One place, up close: Medhufushi",
    title: "Water villas over a wide lagoon",
    paragraphs: [
      "Medhufushi Island Resort lies in the heart of Meemu Atoll, a narrow island of palms with a wide turquoise lagoon on every side. Two long rows of water villas reach out over the lagoon, and thatched beach villas line the sand.",
      "Stay on half board, full board or all-inclusive. The spa stands over the lagoon at the end of its own jetty, and the Werner Lau Diving Centre is on the island. From Malé it is 40 minutes by seaplane.",
    ],
    thingsToDo: ["Diving", "Water sports", "Surfing", "Medhufushi Spa", "Weddings on the beach"],
    cta: "Enquire about Medhufushi",
    image: { src: "/images/medhufushi/medhufushi-water-villas.webp", width: 1600, height: 900, alt: "A row of water villas over turquoise shallows at Medhufushi", position: "50% 50%" },
    unsure: ["Photo from the resort's own site; written permission still open [MF-04]."],
  },
  {
    slug: "canareef-resort-maldives",
    heading: "One place, up close: Canareef",
    title: "A long island in the far south",
    paragraphs: [
      "Canareef Resort Maldives fills a narrow island 4.5 km long in Addu, the southernmost atoll of the Maldives. It has 271 villas, three large lakes, two pools and views of the Indian Ocean, and Gan airport is 10 minutes away by speedboat.",
      "Addu has 25 dive sites, with giant manta rays, tiger sharks and the British Loyalty, the largest wreck in the Maldives.",
    ],
    thingsToDo: ["Diving with mantas", "Two pools", "Canareef Spa", "Island tours", "Kids club"],
    cta: "Enquire about Canareef",
    image: { src: "/images/canareef/canareef-pool.webp", width: 2560, height: 1702, alt: "A long pool with palm trees and a sloping thatched roof behind, at Canareef", position: "50% 50%" },
    unsure: ["Photo from the resort's own site; written permission still open [CR-04]."],
  },
];
