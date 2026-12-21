/**
 * Every property in Citrine's portfolio, grouped country, then region, then property (docs/site-rules.md, brand scope).
 * Nothing in the site assumes how many there are or where they are. Shaped like CMS documents (plain data, image as { src, width, height, alt }) so it can move to a CMS later.
 */

export type Landscape = "Hills" | "Forest" | "Water" | "Garden" | "City" | "Beach";

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** object-position on wide screens and on phones (the photos have no separate mobile crops). */
  position?: string;
  positionMobile?: string;
  /** Hero only, measured per photo in prototypes/revised-direction.data.js: the white veil the frosted header needs over it
   *  for ink text at 4.5:1, an extra centre shade where a bright subject sits behind the copy, and a CSS filter grade. */
  navVeil?: number;
  heroShade?: number;
  grade?: string;
};

export type Property = {
  /** Page slug, as in copy/seo-strategy.md (/stays/<slug>/). Also the property id the enquiry form uses. */
  slug: string;
  /** From copy/naming.md. */
  name: string;
  /** Country, then region (a state), as facts about the property. */
  country: string;
  region: string;
  /** Short town for the map and the footer. */
  place: string;
  /** The hero index label, where it differs from place (the index already names the region). */
  short?: string;
  /** Place line under the name (copy/pages/home.md, section 2). */
  placeLine: string;
  /** Place as listed under "Where we are" (first mention of Calicut carries Kozhikode, naming.md). */
  area: string;
  group: Landscape;
  /** One fact for the hero's place line. */
  heroFact: string;
  /** One line for the property card. */
  fact: string;
  /** A stated distance or setting for "Where we are", where the site gives one. */
  locationNote?: string;
  /** From the listing's "Get Directions" link; left out where the pin is known to be wrong. */
  coordinates?: { lat: number; lng: number };
  /** The property's own Google Maps listing (its "cid", from the place's Maps link), for the map and Get directions. A
   * string: the number is too large for a JS number. */
  googleMapsCid?: string;
  /** Left out until a photograph is supplied (the page shows a plain panel). */
  image?: SiteImage;
  /** Citrine's role. Never shown on a page (user, 2026-12-02: no "managed by" or "associated" tags); kept only so structured
   * data leaves associated properties out of Citrine's organisation. */
  role?: string;
};

export const landscapes: Landscape[] = ["Water", "City", "Forest", "Hills", "Garden", "Beach"];

export const propertyPath = (p: Property) => `/stays/${p.slug}`;
// Whether a property has a page: siteOf(...).pagePath (data/site.ts), which follows the CMS.

/**
 * Copy: copy/pages/home.md (reviewed). Facts: content/properties.md. Kept grouped by country, then region
 * (lib/content.test.ts checks it), so every list can run in data order; within Kerala, north to south.
 * Left out until the client answers (copy/client-questions.md): drive times, Vanya's rates on the card, "four-star" for Le Crown.
 */
export const properties: Property[] = [
  {
    slug: "wave-water-front-resort-wayanad",
    name: "Wave Water Front Resort",
    googleMapsCid: "10666883399348324872",
    country: "India",
    region: "Kerala",
    place: "Wayanad",
    placeLine: "Ambalavayal, Wayanad",
    area: "Ambalavayal, Wayanad",
    group: "Water",
    heroFact: "Overlooking Karapuzha Lake",
    fact: "An infinity pool overlooking the waters of Karapuzha Lake.",
    locationNote: "Near Edakkal Caves.",
    // the property's own Google listing, "The Wave by Citrine" (2026-12-05); the earlier pin was about 13 km off, near Kalpetta
    coordinates: { lat: 11.6091461, lng: 76.190666 },
    image: {
      src: "/images/wave/wave-aerial.webp",
      width: 1674,
      height: 940,
      alt: "Aerial view of the cottages and pools of Wave Water Front Resort above Karapuzha Lake, Wayanad",
      position: "50% 50%",
      positionMobile: "42% 50%",
      navVeil: 0.49,
    },
  },
  {
    slug: "neelagiri-heritage-calicut",
    name: "Neelagiri Heritage",
    googleMapsCid: "10971392875160299528",
    country: "India",
    region: "Kerala",
    place: "Calicut",
    placeLine: "Calicut",
    area: "Calicut (Kozhikode)",
    group: "City",
    heroFact: "A short walk from Calicut Railway Station",
    fact: "Just a short walk from Calicut Railway Station.",
    locationNote: "A short walk from Calicut Railway Station.",
    coordinates: { lat: 11.2452051, lng: 75.7820345 },
    image: {
      src: "/images/neelagiri/neelagiri-facade.webp",
      width: 1564,
      height: 1006,
      alt: "Front of Neelagiri Heritage hotel in Calicut, lit at night",
      position: "50% 45%",
      positionMobile: "50% 50%",
      navVeil: 0.67,
    },
  },
  {
    slug: "vanya-nelliampathi",
    name: "Vanya Holiday Resort",
    googleMapsCid: "11622674447159785710",
    country: "India",
    region: "Kerala",
    place: "Nelliampathi",
    placeLine: "Nelliampathi",
    area: "Nelliampathi, Palakkad",
    group: "Forest",
    heroFact: "In the Nelliampathi forests",
    fact: "Winner of the SATA Award for Best Jungle Resort/Lodge in 2022 and 2023.",
    locationNote: "In the Western Ghats.",
    coordinates: { lat: 10.5165515, lng: 76.7135949 },
    image: {
      // The client's photograph (2026-12-01): the hornbills sit left of centre, the gazebo right.
      src: "/images/vanya/vanya-hornbill-gazebo.jpg",
      width: 1920,
      height: 1080,
      alt: "A garden gazebo among the trees at Vanya Holiday Resort, with painted hornbill figures on a timber arch",
      position: "45% 45%",
      positionMobile: "30% 50%",
      navVeil: 0.51,
      heroShade: 0.2,
    },
  },
  {
    slug: "anubhav-resort-munnar",
    name: "Anubhav Resort",
    country: "India",
    region: "Kerala",
    place: "Munnar",
    placeLine: "Munnar",
    area: "Munnar",
    group: "Hills",
    heroFact: "Among tea plantations and misty valleys",
    fact: "Valley-view rooms set amidst the tea plantations.",
    coordinates: { lat: 10.1431807, lng: 77.0432542 },
    image: {
      src: "/images/anubhav/anubhav-munnar-valley.webp",
      width: 2560,
      height: 1703,
      alt: "Tea gardens above a winding reservoir in the Munnar hills at sunrise, with mist in the valley",
      // Unsplash (Anjith Paul), chosen by the user 2026-12-03: the valley and tea gardens sit low in the frame
      position: "50% 62%",
      positionMobile: "40% 62%",
      navVeil: 0.3,
      heroShade: 0.62,
    },
  },
  {
    slug: "le-crown-hotel-vagamon",
    name: "Le Crown Hotel",
    googleMapsCid: "5333359989183222031",
    country: "India",
    region: "Kerala",
    place: "Vagamon",
    placeLine: "Vagamon",
    area: "Vagamon",
    group: "Hills",
    heroFact: "In Vagamon's rolling hills",
    // "four-star" left out until the client confirms it (copy/pages/home.md fact-check note).
    fact: "A business-class hotel nestled in the green hills of Vagamon.",
    coordinates: { lat: 9.6838897, lng: 76.9072775 },
    image: {
      // 2.4:1, so phones see only the middle fifth: centred on the lit sign.
      src: "/images/lecrown/lecrown-dusk.webp",
      width: 1930,
      height: 815,
      alt: "Le Crown Hotel in Vagamon, lit at dusk",
      position: "48% 50%",
      positionMobile: "49% 50%",
      navVeil: 0.56,
      heroShade: 0.09,
    },
  },
  {
    slug: "mango-lantern-kollam",
    name: "Mango Lantern",
    googleMapsCid: "5922040190689410133",
    country: "India",
    region: "Kerala",
    place: "Kollam",
    placeLine: "Kollam",
    area: "Kollam",
    group: "Garden",
    heroFact: "A garden resort for families",
    fact: "Family rooms, an outdoor pool and a play area for little ones.",
    locationNote: "Kollam Railway Station within 8 km; Thiruvananthapuram International Airport 68 km.",
    coordinates: { lat: 8.9358671, lng: 76.5980152 },
    image: {
      src: "/images/mango/mango.jpg",
      width: 1200,
      height: 500,
      alt: "A lit pavilion in the garden at Mango Lantern, Kollam, at dusk",
      position: "50% 55%",
      positionMobile: "40% 50%",
      navVeil: 0.62,
      heroShade: 0.12,
    },
  },
  {
    slug: "vishram-village-varkala",
    name: "Vishram Village",
    googleMapsCid: "12664547859361927746",
    country: "India",
    region: "Kerala",
    place: "Varkala",
    placeLine: "Edava, near Varkala",
    area: "Edava",
    group: "Water",
    // the property's own site (content/external/vishram-village-web.md, 2026-12-06)
    heroFact: "On the shore of Edava Lake",
    fact: "Private bungalows set on a hillside overlooking Hariharapuram Lake.",
    locationNote: "Ten minutes by car from Varkala Cliff.",
    coordinates: { lat: 8.779549, lng: 76.6978475 },
    image: {
      src: "/images/vishram/vishram-lake-sunset.webp",
      width: 2048,
      height: 1363,
      alt: "Edava Lake at sunset from Vishram Village, with palms leaning over the water",
      position: "50% 55%",
      positionMobile: "45% 55%",
      navVeil: 0.4,
      heroShade: 0.5,
    },
  },
  {
    // Southernmost in Kerala, so last of the Kerala group. Facts: content/external/amritha-heritage.md (client brochure).
    slug: "amritha-heritage-thiruvananthapuram",
    name: "Amritha Heritage",
    googleMapsCid: "5950441461303168262",
    country: "India",
    region: "Kerala",
    place: "Thiruvananthapuram",
    // the hero index column is too narrow for the full name; Trivandrum is the site's own short form (office, Our Team)
    short: "Trivandrum",
    placeLine: "Thycaud, Thiruvananthapuram",
    area: "Thycaud, Thiruvananthapuram",
    group: "City",
    heroFact: "A restored early-1900s bungalow in the city",
    fact: "A restored century-old bungalow with five rooms and a garden for events.",
    locationNote: "1 km from Thiruvananthapuram Central station; 10 km from the airport.",
    // docs/site-rules.md "Associated properties" (2026-12-01): the same line for Amritha, Lotus Desaru and Torres de Selma
    role: "An associated property of Citrine Hotels and Resorts",
    // the property's own site schema (content/external/amritha-heritage-web.md)
    coordinates: { lat: 8.489801, lng: 76.9581736 },
    image: {
      // The client's own photograph, 2026-12-01 (docs/image-sources.md).
      src: "/images/amritha/amritha-site-bungalow-dusk.webp",
      width: 2400,
      height: 1601,
      alt: "Amritha Heritage lit from within at dusk, its tiled roof and verandah behind a patterned stone courtyard and lawn",
      position: "50% 45%",
      positionMobile: "55% 50%",
    },
  },
  // Maldives, north to south. Facts: content/external/maldives.md (client fact sheets, 2026-12-02). Photos: the resorts'
  // own (content/external/<slug>-photos.md), used with permission (client, 2026-12-07). No role line (HF-01).
  // The place shown is the island, not the atoll (user, 2026-12-04); the atoll stays the region. Canareef keeps Addu: no source names its island.
  {
    slug: "hondaafushi-island-resort",
    name: "Hondaafushi Island Resort",
    googleMapsCid: "14319402225647702948",
    country: "Maldives",
    region: "Haa Dhaalu Atoll",
    place: "Hondaafushi",
    placeLine: "Hondaafushi, Maldives",
    area: "Hondaafushi",
    group: "Beach",
    heroFact: "Beach bungalows among dense green vegetation",
    fact: "59 bungalows nestled between lush island greenery and a stretch of white sand beach.",
    locationNote: "A 50-minute domestic flight from Malé, then a 10-minute speedboat ride.",
    // the pin exactly as on the property's own Google Maps listing (user, 2026-12-07)
    coordinates: { lat: 6.7786685, lng: 73.1207721 },
    image: { src: "/images/hondaafushi/hondaafushi-beach-lagoon.webp", width: 1620, height: 1080, alt: "A long white beach curving beside a bright turquoise lagoon at Hondaafushi Island Resort", position: "50% 50%", positionMobile: "50% 50%", navVeil: 0.45 },
  },
  {
    slug: "filitheyo-island-resort",
    name: "Filitheyo Island Resort",
    googleMapsCid: "16428183644958457703",
    country: "Maldives",
    region: "Faafu Atoll",
    place: "Filitheyo",
    placeLine: "Filitheyo, Maldives",
    area: "Filitheyo",
    group: "Beach",
    heroFact: "A lush island encircled by a house reef",
    fact: "Thatched villas along the beach and over the water, surrounded by a vibrant house reef.",
    locationNote: "118 km from Malé International Airport.",
    // the pin exactly as on the property's own Google Maps listing (user, 2026-12-07)
    coordinates: { lat: 3.2123846, lng: 73.0364488 },
    image: { src: "/images/filitheyo/filitheyo-aerial-island.webp", width: 1600, height: 900, alt: "An aerial view of Filitheyo island ringed by its house reef, with a curved jetty of water villas", position: "50% 50%", positionMobile: "50% 50%", navVeil: 0.45 },
  },
  {
    slug: "medhufushi-island-resort",
    name: "Medhufushi Island Resort",
    googleMapsCid: "2830905517967207474",
    country: "Maldives",
    region: "Meemu Atoll",
    place: "Medhufushi",
    placeLine: "Medhufushi, Maldives",
    area: "Medhufushi",
    group: "Beach",
    heroFact: "In the heart of Meemu Atoll",
    fact: "Water and beach villas set along the shores of a beautiful turquoise lagoon.",
    locationNote: "130 km from Malé: 40 minutes by seaplane or 2 hours 30 minutes by speedboat.",
    // the pin exactly as on the property's own Google Maps listing (user, 2026-12-07)
    coordinates: { lat: 2.8862328, lng: 73.5757058 },
    image: { src: "/images/medhufushi/medhufushi-aerial-water-villas.webp", width: 1600, height: 900, alt: "An aerial view of two lines of water villas branching from a jetty at Medhufushi Island Resort", position: "50% 50%", positionMobile: "50% 50%", navVeil: 0.45 },
  },
  {
    slug: "canareef-resort-maldives",
    name: "Canareef Resort Maldives",
    googleMapsCid: "12550990703993378010",
    country: "Maldives",
    region: "Addu Atoll",
    place: "Addu",
    // the hero tab and menu name the resort, not the atoll (user, 2026-12-08)
    short: "Canareef",
    placeLine: "Addu Atoll, Maldives",
    area: "Addu City",
    group: "Beach",
    heroFact: "In Addu, the southernmost atoll",
    fact: "A 4.5 km island with three lakes, two swimming pools and 25 dive sites nearby.",
    locationNote: "A 10-minute speedboat ride from Gan International Airport.",
    // the pin exactly as on the property's own Google Maps listing (user, 2026-12-07)
    coordinates: { lat: -0.624078, lng: 73.22532 },
    image: { src: "/images/canareef/canareef-aerial-island.webp", width: 2560, height: 1858, alt: "An aerial view of Canareef's long, narrow island between ocean surf and a turquoise lagoon", position: "50% 50%", positionMobile: "50% 50%", navVeil: 0.45 },
  },
  {
    slug: "lotus-desaru-beach-resort",
    name: "Lotus Desaru Beach Resort & Spa",
    googleMapsCid: "18218474012205049328",
    country: "Malaysia",
    region: "Johor",
    place: "Johor",
    short: "Desaru",
    placeLine: "Desaru, Johor, Malaysia",
    area: "On the coast of Johor",
    group: "Beach",
    // associated with Citrine (client, 2026-12-01); the earlier "Managed by Citrine" is withdrawn
    role: "An associated property of Citrine Hotels and Resorts",
    heroFact: "A beach resort laid out for families",
    fact: "Family suites for up to eight guests, a water park and direct access to the beach.",
    coordinates: { lat: 1.563356, lng: 104.250578 },
    image: {
      // the aerial with the sea beyond (user, 2026-12-02), as on the stay page's hero
      src: "/images/lotus/lotus-aerial-sea.webp",
      width: 1448,
      height: 1086,
      alt: "Aerial view of Lotus Desaru Beach Resort & Spa, its pastel blocks with red roofs set among trees, with the South China Sea beyond",
      position: "50% 55%",
      positionMobile: "45% 50%",
      navVeil: 0.54,
      heroShade: 0.12,
      grade: "saturate(.8) contrast(.98)",
    },
  },
  {
    // Place from the property's own site (copy/pages/stays-torres-de-selma-catalonia.md). The pin and map are its own Google
    // listing (which links to torresdeselma.com); the old Citrine listing's pin was in Kerala [TS-02].
    slug: "torres-de-selma-catalonia",
    name: "Torres de Selma",
    googleMapsCid: "9606929058286662590",
    country: "Spain",
    region: "Catalonia",
    place: "Catalonia",
    short: "Aiguamúrcia",
    placeLine: "Aiguamúrcia, Catalonia, Spain",
    area: "Aiguamúrcia, Catalonia",
    group: "Forest",
    // no line about Citrine's role here (user, 2026-12-07); structured data leaves it out of Citrine's organisation (noParent)
    heroFact: "An Ayurveda retreat in the Catalan mountains",
    fact: "An Ayurveda retreat in a historic stone estate dating back to around 945.",
    locationNote: "About an hour by car from Barcelona and Reus airports.",
    // exactly as on the property's own Google listing (links to torresdeselma.com), checked 2026-12-07
    coordinates: { lat: 41.3579546, lng: 1.4593513 },
    image: {
      // the property's own photo at full size (content/external/torres-de-selma.md); used with permission (client, 2026-12-07)
      src: "/images/torres/torres-aerial-estate.webp",
      width: 2560,
      height: 1707,
      alt: "Aerial view of Torres de Selma, stone buildings on a rise among forested hills",
      position: "50% 45%",
      positionMobile: "33% 50%",
      navVeil: 0.3,
    },
  },
];

export type PlaceGroup = { country: string; region: string; label: string; properties: Property[] };

/** Properties grouped country, then region, in data order, labelled region first ("Kerala, India"), as in the prototype. */
export const placeGroups = (list = properties): PlaceGroup[] => {
  const groups: PlaceGroup[] = [];
  for (const p of list) {
    const last = groups.at(-1);
    if (last && last.country === p.country && last.region === p.region) last.properties.push(p);
    else groups.push({ country: p.country, region: p.region, label: `${p.region}, ${p.country}`, properties: [p] });
  }
  return groups;
};


/** One group per country, labelled "Kerala, India" where the country has one region and "Maldives" where its places sit in
 *  several (the atolls), so short lists (the hero index, the place filter) never carry a label per single place. */
export const countryGroups = (list = properties) =>
  [...new Set(list.map((p) => p.country))].map((c) => {
    const ps = list.filter((p) => p.country === c);
    return { country: c, label: new Set(ps.map((p) => p.region)).size === 1 ? `${ps[0].region}, ${c}` : c, properties: ps };
  });

export const findProperty = (slug: string) => properties.find((p) => p.slug === slug);
