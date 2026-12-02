/**
 * Property galleries (client, 2026-12-01): every photo with its own size and a category from a fixed set. The photo
 * session owns the entries (`galleries` below); until a property has its own list, its gallery is seeded from the
 * photographs its stay page already shows, so it is never empty. Only categories that have photos are offered.
 */
import type { SiteImage } from "./properties.ts";
import { findStay } from "./stays.ts";

export const galleryCategories = ["Exterior", "Rooms", "Dining", "Pool & leisure", "Grounds & views", "Events", "Surroundings"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryPhoto = { src: string; width: number; height: number; alt: string; category: GalleryCategory };

/** Each property's own gallery, in the order it should read. Filled by the photo session. */
// Sources and quality per photo, and the facilities captions must not suggest: copy/gallery-plan.md.
export const galleries: Record<string, GalleryPhoto[]> = {
  "vanya-nelliampathi": [
    { src: "/images/vanya/vanya-entrance-sign.webp", width: 1672, height: 941, alt: "The entrance wall at Vanya Holiday Resort, lettered 'Vanya Holiday Resort by Citrine' beside a painted hornbill, with the pool beyond", category: "Exterior" },
    { src: "/images/vanya/vanya-exterior.webp", width: 1536, height: 1024, alt: "The main building at Vanya Holiday Resort among tall forest trees, with stone steps up the slope", category: "Exterior" },
    { src: "/images/vanya/vanya-entrance-walkway.jpg", width: 1280, height: 852, alt: "A railed walkway leading to the entrance of a three-storey building at Vanya Holiday Resort, with brick-red pillars and balconies", category: "Exterior" },
    { src: "/images/vanya/vanya-hornbill-room.webp", width: 1612, height: 976, alt: "Hornbill room at Vanya Holiday Resort, with a glass wall onto the forest, leather sling chairs and a queen-size bed", category: "Rooms" },
    { src: "/images/vanya/vanya-woodpecker-room.webp", width: 1661, height: 947, alt: "Woodpecker room at Vanya Holiday Resort, with a queen-size bed and cane chairs", category: "Rooms" },
    { src: "/images/vanya/vanya-room-bulbul.jpg", width: 692, height: 426, alt: "Bulbul room at Vanya Holiday Resort with a queen-size bed", category: "Rooms" },
    { src: "/images/vanya/vanya-grounds-paths.webp", width: 1672, height: 941, alt: "Winding paths and lawns through the forest grounds at Vanya Holiday Resort, with the gazebo and the hornbill arch", category: "Grounds & views" },
    { src: "/images/vanya/vanya-viewpoint.webp", width: 1536, height: 1024, alt: "A viewpoint on the grounds of Vanya Holiday Resort, with log seats over the Nelliampathi hills and the sun low on the horizon", category: "Grounds & views" },
    { src: "/images/vanya/vanya-grounds-hill.webp", width: 1671, height: 941, alt: "The gazebo and hornbill arch at Vanya Holiday Resort among tall trees, with a green hill beyond", category: "Grounds & views" },
    { src: "/images/vanya/vanya-hornbill-gazebo.jpg", width: 1920, height: 1080, alt: "A garden gazebo among the trees at Vanya Holiday Resort, with painted hornbill figures on a timber arch", category: "Grounds & views" },
    { src: "/images/vanya/vanya-balcony-view.webp", width: 1536, height: 1024, alt: "View from a balcony at Vanya Holiday Resort over the forest grounds, with a gazebo and garden paths among tall trees", category: "Grounds & views" },
    { src: "/images/vanya/vanya-jeep.webp", width: 1672, height: 941, alt: "The Vanya Holiday Resort jeep on a wet forest road in the Nelliampathi hills", category: "Surroundings" },
    { src: "/images/vanya/vanya-forest.jpg", width: 1024, height: 683, alt: "A red-earth track through dense green forest", category: "Surroundings" },
  ],
  "amritha-heritage-thiruvananthapuram": [
    { src: "/images/amritha/amritha-heritage-dusk.webp", width: 1535, height: 1024, alt: "Amritha Heritage, a white tiled-roof bungalow lit at dusk, with a banyan tree and a lawn in front", category: "Exterior" },
    { src: "/images/amritha/amritha-front-day.jpg", width: 1700, height: 1132, alt: "The front of Amritha Heritage by day, a tiled-roof bungalow behind a low white wall, with a patterned forecourt and lawn", category: "Exterior" },
    { src: "/images/amritha/amritha-room-gabled.jpg", width: 1700, height: 1486, alt: "A room at Amritha Heritage under a sloping timber ceiling, with a four-poster bed, a writing desk and a patterned tiled floor", category: "Rooms" },
    { src: "/images/amritha/amritha-room-carved-bed.jpg", width: 1700, height: 1231, alt: "A room at Amritha Heritage with a carved wooden bed, a timber ceiling and a black-and-white tiled floor", category: "Rooms" },
    { src: "/images/amritha/amritha-room-arch.jpg", width: 1700, height: 956, alt: "A room at Amritha Heritage with a carved four-poster bed, an arched doorway and a patterned floor", category: "Rooms" },
    { src: "/images/amritha/amritha-restaurant.jpg", width: 1700, height: 1275, alt: "The restaurant at Amritha Heritage, with dining tables under a timber ceiling, white arches and a patterned floor", category: "Dining" },
    { src: "/images/amritha/amritha-garden-bungalow.webp", width: 1536, height: 1024, alt: "A table for two on the lawn at Amritha Heritage, under a green umbrella, with the bungalow behind", category: "Dining" },
    { src: "/images/amritha/amritha-lawn-wedding-night.webp", width: 1672, height: 941, alt: "The garden lawn at Amritha Heritage set for a wedding ceremony at night, with rows of gold chairs facing a lit stage", category: "Events" },
    { src: "/images/amritha/amritha-lawn-dining.webp", width: 1536, height: 1024, alt: "The lawn at Amritha Heritage set with dining tables under green umbrellas at dusk", category: "Events" },
    { src: "/images/amritha/amritha-courtyard-lanterns.jpg", width: 1700, height: 1275, alt: "A courtyard at Amritha Heritage set for an evening dinner under paper lanterns, string lights and yellow drapes", category: "Events" },
  ],
  "wave-water-front-resort-wayanad": [
    { src: "/images/wave/wave-aerial.webp", width: 1674, height: 940, alt: "Aerial view of the cottages and pools of Wave Water Front Resort above Karapuzha Lake, Wayanad", category: "Exterior" },
    { src: "/images/wave/wave-pool.webp", width: 1944, height: 809, alt: "The pool in front of a tiled cottage at Wave Water Front Resort", category: "Pool & leisure" },
    { src: "/images/wave/wave-pavilion.webp", width: 1945, height: 809, alt: "A tiled pavilion on the lawn beside the lake at Wave Water Front Resort", category: "Grounds & views" },
    // client's fact sheet, 2026-12-02, upscaled by the user
    { src: "/images/wave/wave-infinity-pool.webp", width: 1457, height: 1080, alt: "Infinity pool at Wave Water Front Resort, with tiled roofs, palms and Karapuzha Lake beyond", category: "Pool & leisure" },
    { src: "/images/wave/wave-lake-palms.webp", width: 1476, height: 1066, alt: "Karapuzha Lake through the palms from Wave Water Front Resort", category: "Grounds & views" },
    { src: "/images/wave/wave-double-room.webp", width: 1672, height: 941, alt: "Double room at Wave Water Front Resort with a padded headboard, and the balcony door open onto the trees", category: "Rooms" },
    { src: "/images/wave/wave-twin-room.webp", width: 1455, height: 1081, alt: "Twin room at Wave Water Front Resort with two beds, a desk and table lamps", category: "Rooms" },
    { src: "/images/wave/wave-restaurant.webp", width: 1393, height: 1129, alt: "The multi-cuisine restaurant at Wave Water Front Resort, with long tables and cushioned benches", category: "Dining" },
    { src: "/images/wave/wave-campfire.webp", width: 975, height: 1614, alt: "Campfire at night at Wave Water Front Resort, Wayanad", category: "Grounds & views" },
  ],
  "neelagiri-heritage-calicut": [
    { src: "/images/neelagiri/neelagiri-facade.webp", width: 1564, height: 1006, alt: "Front of Neelagiri Heritage hotel in Calicut, lit at night", category: "Exterior" },
  ],
  "anubhav-resort-munnar": [
    { src: "/images/anubhav/anubhav-munnar-valley.webp", width: 2560, height: 1703, alt: "Tea gardens above a winding reservoir in the Munnar hills at sunrise, with mist in the valley", category: "Surroundings" },
  ],
  "le-crown-hotel-vagamon": [
    { src: "/images/lecrown/lecrown-dusk.webp", width: 1930, height: 815, alt: "Le Crown Hotel in Vagamon, lit at dusk", category: "Exterior" },
    { src: "/images/lecrown/lecrown.jpg", width: 1200, height: 500, alt: "Le Crown Hotel by day, on a hillside above tea gardens, with green hills behind", category: "Exterior" },
  ],
  "mango-lantern-kollam": [
    { src: "/images/mango/mango.jpg", width: 1200, height: 500, alt: "A lit pavilion in the garden at Mango Lantern, Kollam, at dusk", category: "Grounds & views" },
  ],
  "vishram-village-varkala": [
    { src: "/images/vishram/vishram.jpg", width: 1560, height: 660, alt: "A tiled bungalow and a stone path through the hillside garden at Vishram Village", category: "Grounds & views" },
  ],
  "lotus-desaru-beach-resort": [
    { src: "/images/lotus/lotus-desaru.webp", width: 1536, height: 1024, alt: "Aerial view of the pools and gardens at Lotus Desaru Beach Resort & Spa", category: "Pool & leisure" },
    { src: "/images/lotus/lotus-1-bedroom-duplex.webp", width: 1580, height: 995, alt: "Upstairs bedroom of a 1 Bedroom Suite (Duplex) at Lotus Desaru Beach Resort & Spa, with a king-size bed and parquet floor", category: "Rooms" },
    { src: "/images/lotus/lotus-premier-1-bedroom-duplex.webp", width: 952, height: 600, alt: "Bedroom of a Premier 1 Bedroom Suite (Duplex) at Lotus Desaru Beach Resort & Spa, with a king-size bed and a lit headboard wall", category: "Rooms" },
    { src: "/images/lotus/lotus-hall-lian-hua.webp", width: 1535, height: 1025, alt: "The Lian Hua hall at Lotus Desaru Beach Resort & Spa, set theatre-style with rows of covered chairs", category: "Events" },
    { src: "/images/lotus/lotus-banquet-hall.webp", width: 1672, height: 941, alt: "A banquet hall at Lotus Desaru Beach Resort & Spa, laid with round tables and a red carpet leading to a stage", category: "Events" },
    { src: "/images/lotus/lotus-aerial-sea.webp", width: 1448, height: 1086, alt: "Aerial view of Lotus Desaru Beach Resort & Spa with the South China Sea beyond", category: "Exterior" },
    { src: "/images/lotus/lotus-lawn-towers.webp", width: 1447, height: 1087, alt: "The central lawn at Lotus Desaru under an evening sky, with a beach volleyball court and the resort's towered blocks around it", category: "Grounds & views" },
    { src: "/images/lotus/lotus-pool-sunset.webp", width: 1672, height: 941, alt: "The main pool at Lotus Desaru at sunset, with the resort's towers beyond", category: "Pool & leisure" },
    { src: "/images/lotus/lotus-family-suite-dining.webp", width: 1671, height: 941, alt: "Dining area and kitchenette of a 4 Bedroom Family Suite at Lotus Desaru", category: "Rooms" },
    { src: "/images/lotus/lotus-2-bedroom-suite.webp", width: 1674, height: 940, alt: "Bedroom of a 2 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, parquet floor and tall curtained windows", category: "Rooms" },
    { src: "/images/lotus/lotus-premier-2-bedroom-suite.webp", width: 1672, height: 941, alt: "Bedroom of a Premier 2 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, a lit headboard wall and a luggage rack", category: "Rooms" },
    { src: "/images/lotus/lotus-3-bedroom-suite.webp", width: 1674, height: 940, alt: "A bedroom in a 3 Bedroom Suite at Lotus Desaru Beach Resort & Spa, with a king-size bed, a tall wardrobe and the bathroom beyond", category: "Rooms" },
    { src: "/images/lotus/lotus-penthouse.webp", width: 1535, height: 1025, alt: "A twin bedroom in the Penthouse at Lotus Desaru Beach Resort & Spa, with two beds, a writing desk and a built-in wardrobe", category: "Rooms" },
    { src: "/images/lotus/lotus-parasailing.webp", width: 1600, height: 900, alt: "Parasailing off the beach at Lotus Desaru, above a speedboat on the South China Sea", category: "Pool & leisure" },
  ],
  // the property's own photos (content/external/torres-de-selma.md, "Downloaded photographs"); no pools (user, 2026-12-02)
  "torres-de-selma-catalonia": [
    { src: "/images/torres/torres-aerial-estate.webp", width: 2560, height: 1707, alt: "Aerial view of Torres de Selma, stone buildings on a rise among forested hills", category: "Exterior" },
    { src: "/images/torres/torres-aerial-mountain.webp", width: 2560, height: 1707, alt: "The Torres de Selma estate on its terraces, with a forested mountain behind", category: "Exterior" },
    { src: "/images/torres/torres-tower-house.webp", width: 2560, height: 1440, alt: "The old stone tower house of Torres de Selma among oak trees", category: "Exterior" },
    { src: "/images/torres/torres-arched-window.webp", width: 1707, height: 2560, alt: "A small window set deep in a thick stone wall at Torres de Selma", category: "Exterior" },
    { src: "/images/torres/torres-room-beams.webp", width: 2560, height: 1707, alt: "Guest room at Torres de Selma under dark wooden beams", category: "Rooms" },
    { src: "/images/torres/torres-room-warm-light.webp", width: 2560, height: 1707, alt: "Guest room at Torres de Selma with a double bed and warm wall lighting", category: "Rooms" },
    { src: "/images/torres/torres-room-forest-window.webp", width: 2560, height: 1707, alt: "Guest room at Torres de Selma with a window onto the forest", category: "Rooms" },
    { src: "/images/torres/torres-bathroom-rain-shower.webp", width: 2560, height: 1707, alt: "Bathroom with a glass rain shower in a guest room at Torres de Selma", category: "Rooms" },
    { src: "/images/torres/torres-lounge-stone-arch.webp", width: 2048, height: 1365, alt: "A lounge at Torres de Selma under dark beams, opening through a stone arch", category: "Rooms" },
    { src: "/images/torres/torres-nalu-long-table.webp", width: 2560, height: 1707, alt: "The long communal table at Nalú, with glass walls onto the garden", category: "Dining" },
    { src: "/images/torres/torres-treatment-room.webp", width: 2560, height: 1707, alt: "An Ayurvedic treatment room at Torres de Selma", category: "Pool & leisure" },
    { src: "/images/torres/torres-steam-cabin.webp", width: 2560, height: 1707, alt: "The cedar-wood steam cabin among the trees at Torres de Selma", category: "Pool & leisure" },
    { src: "/images/torres/torres-rock-terrace.webp", width: 2560, height: 1707, alt: "Two loungers on a rock terrace above the valley at Torres de Selma", category: "Grounds & views" },
    { src: "/images/torres/torres-practice-room.webp", width: 2560, height: 1707, alt: "The practice room at Torres de Selma, with guests resting on mats", category: "Events" },
  ],
};

const photo = (i: SiteImage, category: GalleryCategory): GalleryPhoto => ({ src: i.src, width: i.width, height: i.height, alt: i.alt, category });

/** The gallery for a stay page: its own list, or the page's photographs (hero, intro, rooms, "At the resort", activity). */
export function galleryFor(slug: string): GalleryPhoto[] {
  if (galleries[slug]?.length) return galleries[slug];
  const s = findStay(slug);
  if (!s) return [];
  const seed = [
    photo(s.hero, "Exterior"),
    ...(s.introImage ? [photo(s.introImage, "Grounds & views")] : []),
    ...s.rooms.items.flatMap((r) => (r.image ? [photo(r.image, "Rooms")] : [])),
    ...(s.amenities ? [photo(s.amenities.image, "Grounds & views")] : []),
    ...(s.activity ? [photo(s.activity.image, "Surroundings")] : []),
  ];
  return seed.filter((p, i) => seed.findIndex((q) => q.src === p.src) === i);
}

/** The categories that have photos, in the fixed order, with their counts. */
export const galleryFilters = (list: GalleryPhoto[]) =>
  galleryCategories.map((c) => ({ category: c, count: list.filter((p) => p.category === c).length })).filter((f) => f.count > 0);
