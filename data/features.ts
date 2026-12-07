import type { SiteImage } from "./properties.ts";

// Copy for "One place, up close", one entry per property except Vanya (data/home.ts `feature`), in data order.
// Facts only from copy/pages/stays-<slug>.md, content/ and copy/verify-register.md; `unsure` lists lines to check.
export const featureEntries: { slug: string; heading: string; title: string; paragraphs: string[]; thingsToDo: string[]; cta: string; image: SiteImage; unsure?: string[] }[] = [
  {
    slug: "wave-water-front-resort-wayanad",
    heading: "One place, up close: Wave",
    title: "Swim out towards Karapuzha Lake",
    paragraphs: [
      "Set above Karapuzha Lake in Ambalavayal, Wayanad, Wave Water Front Resort is designed around its beautiful lakeside setting. The infinity pool stretches towards the water, making a morning swim all the more memorable. Every room is air-conditioned and comes with a private balcony.",
      "Spend a leisurely afternoon at the spa or keep up with your fitness routine at the gym. When you're ready to explore, the Edakkal Caves, known for their ancient rock carvings, are close by. Whether it's a family holiday, a weekend for two or a few days away from the everyday, Wave offers plenty of reasons to slow down.",
    ],
    thingsToDo: ["Infinity pool", "Spa", "Gym", "Visit the Edakkal Caves"],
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
    title: "A short walk from Calicut Railway Station",
    paragraphs: [
      "Step off the train and you'll find Neelagiri Heritage just a short walk away. Located in the heart of Calicut, the hotel makes getting around the city easy, whether you're heading to a business meeting, setting out for Wayanad or exploring the city.",
      "The exterior retains the charm of traditional architecture, while the interiors offer the comforts of a modern hotel. Whether you're visiting for business, spending time with family or discovering Calicut's food and history, Neelagiri Heritage offers a comfortable place to return to after a day in the city.",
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
    title: "Open the curtains to a Munnar valley",
    paragraphs: [
      "Nestled among the tea gardens and mist-covered valleys of Devikulam, Munnar, Anubhav Resort offers a peaceful setting in the hills. The rooms look out over the valley, bringing the surrounding landscape into view from the moment you open the curtains.",
      "Whether you're a couple looking for a quiet getaway, a family seeking space and fresh mountain air, or simply someone who enjoys rolling tea plantations and sweeping valley views, Anubhav is a place to slow down and enjoy the hills.",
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
      "Set amidst the rolling hills of Vagamon, Le Crown is a business-class hotel surrounded by cool mountain air and green landscapes. It offers a comfortable setting for both business and leisure stays.",
      "Business travellers will appreciate the convenience of a well-appointed stay, while holidaymakers can enjoy the quiet of the hills. Whether you're travelling as a couple, with family or simply looking for a weekend away, Le Crown makes a convenient base in Vagamon.",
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
      "Mango Lantern is a family-friendly resort in Kollam, set around a lush garden and an outdoor swimming pool. Children have a dedicated play area, while the family rooms come with private balconies. There's also a shared kitchen for preparing a familiar meal or enjoying a late-night cup of tea.",
      "Breakfast is served at the in-house restaurant, with the option of dining outdoors among the trees. Picnic spots across the grounds offer another way to enjoy the garden. When you're ready to explore further, Ashtamudi Lake is 14 km away and Varkala Cliff is 31 km away.",
    ],
    thingsToDo: ["Outdoor swimming pool", "Children's play area", "Garden picnics", "Visit Ashtamudi Lake", "Explore Varkala Cliff"],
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
    title: "A veranda overlooking Hariharapuram Lake",
    paragraphs: [
      "Set on a green hillside in Edava, Vishram Village overlooks the tranquil waters of Hariharapuram Lake. Each bungalow opens onto a private garden and veranda, with views of the water beyond. Spacious and air-conditioned, the bungalows bring together Kerala Vastu influences and French-inspired comforts.",
      "The property has dedicated Ayurveda and yoga centres for guests looking to unwind. Take a leisurely country boat ride across the lake or enjoy a short boat journey to the sandy shores of Kappil Beach. Varkala, just four kilometres away, is also within easy reach.",
    ],
    thingsToDo: ["Ayurveda centre", "Yoga", "Country boat rides", "Kappil Beach", "Explore Varkala"],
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
    title: "A 1900s bungalow in the heart of the city",
    paragraphs: [
      "Originally built in the early 1900s as Essenden Bungalow, Amritha Heritage has been restored to its former character and now sits within a garden in Thycaud, just a kilometre from Thiruvananthapuram Central Railway Station. Its five guest rooms are arranged around a central hall, with verandas, inner courtyards, teak details and patterned floors.",
      "The much-loved Kohinoor restaurant, remembered by film enthusiasts from the 1970s, has been brought back to life. With seating for 50, it serves Kerala favourites alongside Indian, Indo-Chinese and European dishes. The garden lawn and courtyard can accommodate up to 200 guests for weddings and dinners, while the boardroom provides seating for 10.",
    ],
    thingsToDo: ["Dining at Kohinoor", "Weddings on the lawn", "Banana-leaf meals on request", "Boardroom meetings"],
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
    title: "A suite with the beach at your doorstep",
    paragraphs: [
      "Set along the sandy shores of Desaru in Kota Tinggi, Johor, Lotus Desaru Beach Resort & Spa overlooks the South China Sea. Every stay comes with a suite featuring its own living room and balcony, offering families plenty of space to relax and spend time together. Start the day with a sunrise walk along the beach and end it with a barbecue by the sea.",
      "Within the resort, SPLASH Water Park features slides, a lazy river and a giant coconut waterfall, alongside three additional swimming pools. Lotus Spa offers a range of massages and facials, including Abhyanga and Shirodhara. With eight dining venues serving everything from Malaysian cuisine to North and South Indian favourites, there's plenty to explore.",
    ],
    thingsToDo: ["SPLASH Water Park", "Lotus Spa", "Mini golf", "Pickleball", "Sea sports", "Beach barbecues"],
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
    title: "Ayurveda surrounded by centuries of history",
    paragraphs: [
      "Set in the mountains of Aiguamúrcia near Tarragona, Torres de Selma is an Ayurveda retreat within a historic stone estate, approximately an hour's drive from Barcelona and Reus airports. Its two towers stand on a rocky outcrop where the first stones were laid around the year 945. The estate houses eight guest rooms and is surrounded by 37 hectares of forest and gardens, offering a setting far removed from the distractions of everyday life.",
      "Each stay follows a personalised programme. Guests begin with a consultation with the resident Ayurvedic doctor, who guides their treatments, yoga, meditation and dietary programme. Between sessions, explore the forest paths, take a swim in the natural pond or unwind in the sauna.",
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
    ],
  },
  // the Maldives (user, 2026-12-03): copy from copy/pages/stays-<slug>.md; photos are the resorts' own, used with permission (client, 2026-12-07)
  {
    slug: "hondaafushi-island-resort",
    heading: "One place, up close: Hondaafushi",
    title: "Bungalows between island forest and white sand",
    paragraphs: [
      "Located in Haa Dhaalu Atoll in the northern Maldives, Hondaafushi Island Resort occupies a long, green island where dense tropical vegetation meets a stretch of white sandy beach. Its 59 bungalows are set among the island's greenery, offering a sense of privacy and a closer connection to the natural surroundings.",
      "With nearby dive sites, an on-site diving centre, snorkelling safaris and water sports, there's plenty to explore beneath and beyond the water. Guests can also unwind at Veli Spa. The journey from Malé includes a 50-minute domestic flight followed by a 10-minute speedboat ride.",
    ],
    thingsToDo: ["Infinity pool", "Diving", "Snorkelling safaris", "Water sports", "Veli Spa"],
    cta: "Enquire about Hondaafushi",
    image: { src: "/images/hondaafushi/hondaafushi-beach-bungalows.webp", width: 1620, height: 1080, alt: "Bungalow roofs among palms behind a white beach and turquoise shallows at Hondaafushi", position: "50% 50%" },
  },
  {
    slug: "filitheyo-island-resort",
    heading: "One place, up close: Filitheyo",
    title: "Thatched villas surrounded by a house reef",
    paragraphs: [
      "Set on a lush island of approximately 21 hectares in Faafu Atoll, Filitheyo Island Resort is surrounded by a vibrant house reef. Its 125 thatched villas are nestled among the palms or set on stilts above the lagoon, bringing guests close to the island's natural beauty.",
      "The Werner Lau Diving Centre offers diving courses to SSI, CMAS and PADI standards, with eight marked access points to the house reef. Whether you're exploring the underwater world, spending time on the white sandy beach or simply enjoying the quiet of island life, Filitheyo offers a relaxed Maldivian escape.",
    ],
    thingsToDo: ["Explore the house reef", "Diving", "Sailing and canoeing", "Filitheyo Spa", "Island hopping"],
    cta: "Enquire about Filitheyo",
    image: { src: "/images/filitheyo/filitheyo-aerial-water-villas.webp", width: 1600, height: 957, alt: "An aerial view of the green island and its curving line of water villas at Filitheyo", position: "50% 50%" },
  },
  {
    slug: "medhufushi-island-resort",
    heading: "One place, up close: Medhufushi",
    title: "Water villas overlooking a turquoise lagoon",
    paragraphs: [
      "Set in the heart of Meemu Atoll, Medhufushi Island Resort is a narrow island fringed with palms and surrounded by a wide turquoise lagoon. Two rows of water villas extend over the lagoon, while thatched beach villas line the sandy shore.",
      "Guests can choose from half-board, full-board or all-inclusive stays. The spa, set over the lagoon at the end of its own jetty, offers a peaceful setting to unwind, while the Werner Lau Diving Centre provides opportunities to explore the surrounding waters. The resort is approximately 40 minutes from Malé by seaplane.",
    ],
    thingsToDo: ["Diving", "Water sports", "Surfing", "Medhufushi Spa", "Beach weddings"],
    cta: "Enquire about Medhufushi",
    image: { src: "/images/medhufushi/medhufushi-water-villas.webp", width: 1600, height: 900, alt: "A row of water villas over turquoise shallows at Medhufushi", position: "50% 50%" },
  },
  {
    slug: "canareef-resort-maldives",
    heading: "One place, up close: Canareef",
    title: "A long island in the southern Maldives",
    paragraphs: [
      "Stretching 4.5 km across Addu Atoll, Canareef Resort Maldives occupies one of the southernmost islands in the Maldives. The resort features 271 villas, three large lakes and two swimming pools, with views extending towards the Indian Ocean. Gan International Airport is just a 10-minute speedboat ride away.",
      "The surrounding waters are home to 25 dive sites, where divers can encounter giant manta rays and tiger sharks, as well as explore the British Loyalty, the largest wreck in the Maldives.",
    ],
    thingsToDo: ["Diving and manta encounters", "Two swimming pools", "Canareef Spa", "Island tours", "Kids' club"],
    cta: "Enquire about Canareef",
    image: { src: "/images/canareef/canareef-pool.webp", width: 2560, height: 1702, alt: "A long pool with palm trees and a sloping thatched roof behind, at Canareef", position: "50% 50%" },
  },
];
