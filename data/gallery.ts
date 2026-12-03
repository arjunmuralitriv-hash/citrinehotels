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
    // the client's Neelagiri shoot (2026-12-01)
    { src: "/images/neelagiri/neelagiri-station-dusk.webp", width: 2560, height: 1707, alt: "Calicut Railway Station at dusk, seen from Neelagiri Heritage: the platforms and footbridge lit below the trees", category: "Grounds & views" },
    { src: "/images/neelagiri/neelagiri-balcony-sunset.webp", width: 2560, height: 1707, alt: "A balcony at Neelagiri Heritage at sunset, looking over the trees to the railway station", category: "Grounds & views" },
    { src: "/images/neelagiri/neelagiri-reception.webp", width: 2560, height: 1707, alt: "The reception at Neelagiri Heritage, a wooden desk under warm lights", category: "Grounds & views" },
    { src: "/images/neelagiri/neelagiri-lounge.webp", width: 2560, height: 1707, alt: "A lounge at Neelagiri Heritage with a deep red corner sofa and a round wooden table", category: "Grounds & views" },
    { src: "/images/neelagiri/neelagiri-room-window.webp", width: 2560, height: 1707, alt: "A Business Suite at Neelagiri Heritage with a king bed, a stone feature wall and a window onto the trees", category: "Rooms" },
    { src: "/images/neelagiri/neelagiri-room.webp", width: 2560, height: 1707, alt: "A Business Suite at Neelagiri Heritage with a king bed, a desk and a mirrored wardrobe", category: "Rooms" },
    { src: "/images/neelagiri/neelagiri-room-desk.webp", width: 2560, height: 1707, alt: "A Business Suite at Neelagiri Heritage with a king bed and a writing desk by the wardrobe", category: "Rooms" },
    { src: "/images/neelagiri/neelagiri-room-twin-view.webp", width: 2560, height: 1707, alt: "A Smart Room at Neelagiri Heritage with a king bed, a wall-mounted TV and a tea tray", category: "Rooms" },
    { src: "/images/neelagiri/neelagiri-room-wide.webp", width: 2560, height: 1786, alt: "The Premium Suite at Neelagiri Heritage, its bed set against a stone feature wall", category: "Rooms" },
    { src: "/images/neelagiri/neelagiri-sitting-corner.webp", width: 2560, height: 1707, alt: "The sitting area of the Premium Suite at Neelagiri Heritage, two armchairs and a lamp on a wooden floor", category: "Rooms" },
    { src: "/images/neelagiri/neelagiri-bathroom.webp", width: 2560, height: 1645, alt: "A bathroom at Neelagiri Heritage with a sculpted basin and a rain shower in grey stone", category: "Rooms" },
    // the client's brochure
    { src: "/images/neelagiri/neelagiri-day.webp", width: 1280, height: 852, alt: "Neelagiri Heritage by day, seen from below through flowering branches", category: "Exterior" },
    { src: "/images/neelagiri/neelagiri-meeting-room.webp", width: 1134, height: 637, alt: "A meeting room at Neelagiri Heritage with a long table and chairs", category: "Events" },
  ],
  "anubhav-resort-munnar": [
    { src: "/images/anubhav/anubhav-munnar-valley.webp", width: 2560, height: 1703, alt: "Tea gardens above a winding reservoir in the Munnar hills at sunrise, with mist in the valley", category: "Surroundings" },
  ],
  "le-crown-hotel-vagamon": [
    { src: "/images/lecrown/lecrown-dusk.webp", width: 1930, height: 815, alt: "Le Crown Hotel in Vagamon, lit at dusk", category: "Exterior" },
    { src: "/images/lecrown/lecrown.jpg", width: 1200, height: 500, alt: "Le Crown Hotel by day, on a hillside above tea gardens, with green hills behind", category: "Exterior" },
    // the hotel's own site, lecrownhotel.com (2026-12-03)
    { src: "/images/lecrown/lecrown-dusk-lit.webp", width: 2000, height: 1100, alt: "Le Crown Hotel in Vagamon lit up at dusk, its terraces glowing above the hills", category: "Exterior" },
    { src: "/images/lecrown/lecrown-lobby.webp", width: 2000, height: 1100, alt: "The lobby at Le Crown, with a reception desk, armchairs and tall windows onto the hills", category: "Grounds & views" },
    { src: "/images/lecrown/lecrown-terrace-dusk.webp", width: 2000, height: 1100, alt: "The open-air terrace at Le Crown at dusk, tables set along the railing above the valley", category: "Dining" },
    { src: "/images/lecrown/lecrown-terrace-from-above.webp", width: 986, height: 658, alt: "The curved wooden terrace at Le Crown seen from above, with parasols and tea gardens beyond", category: "Dining" },
    { src: "/images/lecrown/lecrown-coffee-shop-terrace.webp", width: 981, height: 664, alt: "Tables and a parasol on the coffee shop terrace at Le Crown, the hills behind", category: "Dining" },
    { src: "/images/lecrown/lecrown-restaurant.webp", width: 986, height: 658, alt: "The glass-walled restaurant at Le Crown, tables set before windows onto the hills", category: "Dining" },
    { src: "/images/lecrown/lecrown-restaurant-buffet.webp", width: 986, height: 658, alt: "The restaurant at Le Crown with its buffet counter and tables by the windows", category: "Dining" },
    { src: "/images/lecrown/lecrown-pearl-tiara.webp", width: 1512, height: 1009, alt: "A Pearl Tiara room at Le Crown with a king bed, an armchair and a wall of glass onto the balcony", category: "Rooms" },
    { src: "/images/lecrown/lecrown-pearl-tiara-balcony.webp", width: 1400, height: 933, alt: "The view of tea gardens and hills from a Pearl Tiara balcony at Le Crown", category: "Rooms" },
    { src: "/images/lecrown/lecrown-pearl-tiara-bathroom.webp", width: 1400, height: 933, alt: "A Pearl Tiara bathroom at Le Crown with a basin and a glass shower", category: "Rooms" },
    { src: "/images/lecrown/lecrown-emerald-tiara.webp", width: 1512, height: 1009, alt: "An Emerald Tiara room at Le Crown with a king bed and glass doors onto the balcony", category: "Rooms" },
    { src: "/images/lecrown/lecrown-emerald-tiara-bed.webp", width: 1400, height: 933, alt: "The king bed in an Emerald Tiara room at Le Crown, with towels folded on the cover", category: "Rooms" },
    { src: "/images/lecrown/lecrown-emerald-tiara-balcony.webp", width: 1400, height: 933, alt: "The view from an Emerald Tiara balcony at Le Crown, over forest to a reservoir", category: "Rooms" },
    { src: "/images/lecrown/lecrown-sapphire-tiara.webp", width: 1512, height: 1009, alt: "A Sapphire Tiara room at Le Crown with a king bed, an armchair and a balcony onto the hills", category: "Rooms" },
    { src: "/images/lecrown/lecrown-sapphire-tiara-balcony.webp", width: 1512, height: 1009, alt: "Glass doors open from a Sapphire Tiara room at Le Crown onto a balcony and the tea hills", category: "Rooms" },
    { src: "/images/lecrown/lecrown-ruby-tiara.webp", width: 1512, height: 1009, alt: "A Ruby Tiara room at Le Crown in cream, brown and white, with a king bed and an armchair", category: "Rooms" },
    { src: "/images/lecrown/lecrown-ruby-tiara-balcony.webp", width: 1400, height: 933, alt: "The view from a Ruby Tiara balcony at Le Crown, over misty forest and hills", category: "Rooms" },
    { src: "/images/lecrown/lecrown-diamond-tiara-bedroom.webp", width: 1512, height: 1009, alt: "The bedroom of the Diamond Tiara Suite at Le Crown, with a king bed and windows onto the hills", category: "Rooms" },
    { src: "/images/lecrown/lecrown-diamond-tiara-living.webp", width: 1400, height: 933, alt: "The living area of the Diamond Tiara Suite at Le Crown, with blue armchairs and a sofa", category: "Rooms" },
    { src: "/images/lecrown/lecrown-diamond-tiara-balcony.webp", width: 1400, height: 933, alt: "The wraparound balcony of the Diamond Tiara Suite at Le Crown, over the valley and a reservoir", category: "Rooms" },
    { src: "/images/lecrown/lecrown-diamond-tiara-bathroom.webp", width: 1400, height: 933, alt: "The Diamond Tiara Suite bathroom at Le Crown, with a freestanding tub and a glass shower", category: "Rooms" },
    { src: "/images/lecrown/lecrown-rooftop-pool.webp", width: 981, height: 664, alt: "The rooftop infinity pool at Le Crown, its edge meeting the green hills", category: "Pool & leisure" },
    { src: "/images/lecrown/lecrown-gym.webp", width: 981, height: 664, alt: "The gym at Le Crown, weights by a window", category: "Pool & leisure" },
    { src: "/images/lecrown/lecrown-play-area.webp", width: 981, height: 664, alt: "The children's play area at Le Crown, with a slide and swings on the lawn", category: "Pool & leisure" },
    { src: "/images/lecrown/lecrown-banquet-hall.webp", width: 981, height: 664, alt: "The banquet hall at Le Crown, set theatre-style with rows of chairs facing a stage", category: "Events" },
    { src: "/images/lecrown/lecrown-board-room.webp", width: 981, height: 664, alt: "The board room at Le Crown, a long table with orange chairs and a screen", category: "Events" },
  ],
  "mango-lantern-kollam": [
    { src: "/images/mango/mango.jpg", width: 1200, height: 500, alt: "A lit pavilion in the garden at Mango Lantern, Kollam, at dusk", category: "Grounds & views" },
    // the client's brochure (2026-12-03)
    { src: "/images/mango/mango-cottage.webp", width: 1151, height: 1059, alt: "A garden cottage at Mango Lantern with a gabled roof and glass doors among tropical plants", category: "Rooms" },
    { src: "/images/mango/mango-room.webp", width: 1071, height: 755, alt: "A room at Mango Lantern with a double bed, a padded headboard and a green armchair", category: "Rooms" },
    // the old Citrine site's listing (2026-12-03)
    { src: "/images/mango/mango-pool-night.webp", width: 1200, height: 500, alt: "The swimming pool at Mango Lantern lit at night, edged by flowering shrubs", category: "Pool & leisure" },
    { src: "/images/mango/mango-lakeside-boat.webp", width: 1200, height: 500, alt: "The water's edge at Mango Lantern, with a small boat moored below lamp posts and a railing", category: "Grounds & views" },
    { src: "/images/mango/mango-cottages-garden.webp", width: 1200, height: 500, alt: "Cottages at Mango Lantern behind banana plants and tropical leaves", category: "Grounds & views" },
    { src: "/images/mango/mango-garden-path.webp", width: 1200, height: 500, alt: "A view through open wooden doors down a green garden path at Mango Lantern", category: "Grounds & views" },
    { src: "/images/mango/mango-veranda.webp", width: 1200, height: 500, alt: "A tiled veranda with carved wooden pillars and a clay urn at Mango Lantern", category: "Grounds & views" },
    { src: "/images/mango/mango-garden-pavilion.webp", width: 1200, height: 500, alt: "A table laid in an open garden pavilion at Mango Lantern, among flowering shrubs", category: "Dining" },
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
  // Hondaafushi: the resort's own photographs (content/external/hondaafushi-island-resort-photos.md); permission still to come
  "hondaafushi-island-resort": [
    { src: "/images/hondaafushi/hondaafushi-aerial-pool-palms.webp", width: 1620, height: 1080, alt: "An aerial view of coconut palms on white sand beside a round pool, Hondaafushi", category: "Pool & leisure" },
    { src: "/images/hondaafushi/hondaafushi-aerial-sandbank.webp", width: 1440, height: 962, alt: "An aerial view of a white sandbank in turquoise water, Hondaafushi", category: "Exterior" },
    { src: "/images/hondaafushi/hondaafushi-beach-bungalows.webp", width: 1620, height: 1080, alt: "Bungalow roofs among palms behind a white beach and turquoise shallows, Hondaafushi", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-beach-dinner-night.webp", width: 1280, height: 852, alt: "A draped cabana set for dinner on the beach at night, lit by lanterns, Hondaafushi", category: "Dining" },
    { src: "/images/hondaafushi/hondaafushi-beach-lagoon.webp", width: 1620, height: 1080, alt: "A long white beach curving beside a bright turquoise lagoon, Hondaafushi", category: "Grounds & views" },
    { src: "/images/hondaafushi/hondaafushi-beach-palms-dawn.webp", width: 1620, height: 1080, alt: "Tall coconut palms in a row along a wide white beach under a pale dawn sky, Hondaafushi", category: "Grounds & views" },
    { src: "/images/hondaafushi/hondaafushi-beach-restaurant.webp", width: 1600, height: 1066, alt: "Wooden dining tables set on the sand under palm trees, with the sea beyond, Hondaafushi", category: "Dining" },
    { src: "/images/hondaafushi/hondaafushi-bungalow-bedroom.webp", width: 1600, height: 1067, alt: "A bungalow bedroom with a double bed, patterned cushions and windows onto the garden, Hondaafushi", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-bungalow-garden.webp", width: 1620, height: 1080, alt: "A cream beach bungalow at the end of a sandy path through dense green vegetation, Hondaafushi", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-bungalow-terrace.webp", width: 1600, height: 1067, alt: "A bungalow's shaded wooden terrace with two loungers, set among green shrubs, Hondaafushi", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-bungalow-to-beach.webp", width: 1620, height: 1080, alt: "A view from a bungalow doorway down a sandy path between green shrubs to the sea, Hondaafushi", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-dome-pavilion-night.webp", width: 1620, height: 1080, alt: "The round pavilion lit at night, its timber dome glowing above a long counter, Hondaafushi", category: "Grounds & views" },
    { src: "/images/hondaafushi/hondaafushi-dome-pavilion.webp", width: 1024, height: 1540, alt: "A round pavilion with a radiating timber dome above a sand floor, open to the island, Hondaafushi", category: "Grounds & views" },
    { src: "/images/hondaafushi/hondaafushi-hanging-chair-beach.webp", width: 1600, height: 1066, alt: "A white hanging chair beneath palm trees on a sunny beach, Hondaafushi", category: "Pool & leisure" },
    { src: "/images/hondaafushi/hondaafushi-infinity-pool.webp", width: 1620, height: 1080, alt: "White loungers along the edge of an infinity pool that meets the sea, Hondaafushi", category: "Pool & leisure" },
    { src: "/images/hondaafushi/hondaafushi-manta-ray.webp", width: 1080, height: 1350, alt: "A spotted eagle ray gliding over coral reef, Hondaafushi", category: "Pool & leisure" },
    { src: "/images/hondaafushi/hondaafushi-open-air-bathroom.webp", width: 1620, height: 1080, alt: "An open-air bathroom with twin basins and a stone rain-shower wall among tropical plants, Hondaafushi", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-pool-moonlight.webp", width: 1620, height: 1080, alt: "The infinity pool under a full moon, palms and a lit pavilion silhouetted beyond, Hondaafushi", category: "Pool & leisure" },
    { src: "/images/hondaafushi/hondaafushi-pool-night.webp", width: 1620, height: 1080, alt: "The resort's infinity pool lit blue at night, with palm trees and a lit pavilion beyond the sand, Hondaafushi", category: "Pool & leisure" },
    { src: "/images/hondaafushi/hondaafushi-pool-reflection.webp", width: 1620, height: 1080, alt: "Coconut palms reflected in a still infinity pool at sunset, Hondaafushi", category: "Pool & leisure" },
    { src: "/images/hondaafushi/hondaafushi-pool-through-trees.webp", width: 1600, height: 1066, alt: "The infinity pool and a red-roofed pavilion framed by overhanging branches, Hondaafushi", category: "Pool & leisure" },
    { src: "/images/hondaafushi/hondaafushi-room-sea-view.webp", width: 1620, height: 1080, alt: "A Hondaafushi bungalow bedroom with wooden floors, its glass doors open onto white sand and a turquoise lagoon", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-deluxe-bedroom.webp", width: 1620, height: 1080, alt: "A Deluxe Beach Bungalow bedroom at Hondaafushi with a large bed, armchairs and glass doors onto the garden", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-family-bedroom.webp", width: 1600, height: 900, alt: "A Family Bungalow bedroom at Hondaafushi with a large wooden bed, blue patterned cushions and bedside lamps", category: "Rooms" },
    { src: "/images/hondaafushi/hondaafushi-spa-room.webp", width: 1620, height: 1080, alt: "A spa treatment room with two massage tables laid with towels and orchids, Hondaafushi", category: "Pool & leisure" },
  ],
  // Filitheyo: the resort's own photographs (content/external/filitheyo-island-resort-photos.md); permission still to come
  "filitheyo-island-resort": [
    { src: "/images/filitheyo/filitheyo-aerial-beach.webp", width: 1600, height: 900, alt: "An aerial view of a long white beach between the palms and the lagoon, Filitheyo", category: "Exterior" },
    { src: "/images/filitheyo/filitheyo-aerial-island.webp", width: 1600, height: 900, alt: "An aerial view of the island ringed by its house reef, with a curved jetty of water villas, Filitheyo", category: "Exterior" },
    { src: "/images/filitheyo/filitheyo-aerial-jetty.webp", width: 1600, height: 900, alt: "An aerial view of the jetty running from the island to the water villas, Filitheyo", category: "Exterior" },
    { src: "/images/filitheyo/filitheyo-aerial-pool.webp", width: 1600, height: 900, alt: "An aerial view of the pool and main pavilion beside the lagoon, Filitheyo", category: "Pool & leisure" },
    { src: "/images/filitheyo/filitheyo-aerial-villas-palms.webp", width: 1600, height: 1200, alt: "An aerial view of villa roofs in a line among palms beside the reef, Filitheyo", category: "Rooms" },
    { src: "/images/filitheyo/filitheyo-aerial-water-villas.webp", width: 1600, height: 957, alt: "An aerial view of the green island and its curving line of water villas, Filitheyo", category: "Rooms" },
    { src: "/images/filitheyo/filitheyo-bar.webp", width: 1600, height: 899, alt: "A bar under a timber roof, with stools at a softly lit counter, Filitheyo", category: "Dining" },
    { src: "/images/filitheyo/filitheyo-beach-palms.webp", width: 1620, height: 1080, alt: "A white beach with palm trees and tall white clouds, Filitheyo", category: "Grounds & views" },
    { src: "/images/filitheyo/filitheyo-beach-path.webp", width: 1600, height: 900, alt: "Loungers on a white beach seen through a gap in green foliage, Filitheyo", category: "Grounds & views" },
    { src: "/images/filitheyo/filitheyo-lagoon-island.webp", width: 1620, height: 1080, alt: "The island's palms seen across bright, clear shallows, Filitheyo", category: "Exterior" },
    { src: "/images/filitheyo/filitheyo-leaning-palm.webp", width: 1620, height: 1080, alt: "A palm leaning low over a white beach under a blue sky, Filitheyo", category: "Grounds & views" },
    { src: "/images/filitheyo/filitheyo-library-pavilion.webp", width: 1620, height: 1080, alt: "A boardwalk across a lily pond to a red-roofed pavilion among trees, Filitheyo", category: "Grounds & views" },
    { src: "/images/filitheyo/filitheyo-outdoor-shower.webp", width: 1620, height: 1080, alt: "An open-air shower with a slate wall and a single green plant, Filitheyo", category: "Rooms" },
    { src: "/images/filitheyo/filitheyo-palms-lagoon.webp", width: 1024, height: 1540, alt: "Coconut palms leaning over a clear, shallow lagoon, Filitheyo", category: "Grounds & views" },
    { src: "/images/filitheyo/filitheyo-pool-sunset.webp", width: 1600, height: 900, alt: "The infinity pool at sunset with water villas on the horizon, Filitheyo", category: "Pool & leisure" },
    { src: "/images/filitheyo/filitheyo-reef-fish.webp", width: 1333, height: 1000, alt: "A school of yellow-striped sweetlips over the coral reef, Filitheyo", category: "Pool & leisure" },
    { src: "/images/filitheyo/filitheyo-reef-giant-clam.webp", width: 1620, height: 1080, alt: "A giant clam with blue lips among colourful coral, Filitheyo", category: "Pool & leisure" },
    { src: "/images/filitheyo/filitheyo-restaurant.webp", width: 1620, height: 1080, alt: "A wide timber-roofed restaurant with tables set, the garden beyond, Filitheyo", category: "Dining" },
    { src: "/images/filitheyo/filitheyo-spa-pavilion.webp", width: 1600, height: 899, alt: "A thatched spa pavilion beyond a flowering water lily, Filitheyo", category: "Pool & leisure" },
    { src: "/images/filitheyo/filitheyo-superior-villa.webp", width: 1620, height: 1080, alt: "A red-roofed timber villa on white sand among palm trees, Filitheyo", category: "Rooms" },
    { src: "/images/filitheyo/filitheyo-villa-bedroom.webp", width: 1600, height: 1066, alt: "A villa bedroom with a four-poster bed and doors open to the garden, Filitheyo", category: "Rooms" },
    { src: "/images/filitheyo/filitheyo-villa-veranda.webp", width: 1620, height: 1080, alt: "A shaded villa veranda looking out through palms to the beach, Filitheyo", category: "Rooms" },
    { src: "/images/filitheyo/filitheyo-water-villa-deck.webp", width: 1600, height: 1067, alt: "A water villa's covered deck with a swing seat, the sea at sunset, Filitheyo", category: "Rooms" },
    { src: "/images/filitheyo/filitheyo-water-villa-lounger.webp", width: 1620, height: 1080, alt: "A lounger on a water villa's deck above clear blue water, Filitheyo", category: "Rooms" },
  ],
  // Medhufushi: the resort's own photographs (content/external/medhufushi-island-resort-photos.md); permission still to come
  "medhufushi-island-resort": [
    { src: "/images/medhufushi/medhufushi-aerial-island-long.webp", width: 1600, height: 900, alt: "An aerial view along the length of the island, its beach and jetties, Medhufushi", category: "Exterior" },
    { src: "/images/medhufushi/medhufushi-aerial-island.webp", width: 1600, height: 900, alt: "An aerial view of the island and its reef, with the water-villa jetties, Medhufushi", category: "Exterior" },
    { src: "/images/medhufushi/medhufushi-aerial-pool.webp", width: 1600, height: 900, alt: "An aerial view of a pool among palm trees beside the beach, Medhufushi", category: "Pool & leisure" },
    { src: "/images/medhufushi/medhufushi-aerial-seaplane.webp", width: 1920, height: 1080, alt: "An aerial view of a seaplane moored at a small floating platform in clear water, Medhufushi", category: "Exterior" },
    { src: "/images/medhufushi/medhufushi-aerial-villa-palms.webp", width: 1024, height: 1540, alt: "An aerial view of a red-roofed villa hidden among palm trees, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-aerial-water-villas.webp", width: 1600, height: 900, alt: "An aerial view of two lines of water villas branching from a jetty, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-bar.webp", width: 1600, height: 1066, alt: "A bar with timber walls and woven pendant lamps, Medhufushi", category: "Dining" },
    { src: "/images/medhufushi/medhufushi-beach-villa-suite.webp", width: 1600, height: 1200, alt: "A wooden villa deck with open doors, set among palm trees, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-beach.webp", width: 1600, height: 1067, alt: "A white beach and turquoise lagoon framed by palm fronds, Medhufushi", category: "Grounds & views" },
    { src: "/images/medhufushi/medhufushi-jetty-palms.webp", width: 1600, height: 900, alt: "A wooden jetty leading between palms to a thatched pavilion over the lagoon, Medhufushi", category: "Grounds & views" },
    { src: "/images/medhufushi/medhufushi-lagoon-suite-bathroom.webp", width: 1620, height: 1080, alt: "A suite bathroom with a jacuzzi tub, twin basins and a window onto the sea, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-open-air-bathroom.webp", width: 1620, height: 1080, alt: "An open-air villa bathroom with a stone tub under a small thatched shade, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-overwater-pavilion.webp", width: 1600, height: 1067, alt: "A jetty to an overwater pavilion, framed by green leaves, Medhufushi", category: "Grounds & views" },
    { src: "/images/medhufushi/medhufushi-restaurant-terrace.webp", width: 1600, height: 1067, alt: "A restaurant terrace on stilts over the lagoon with tables set, Medhufushi", category: "Dining" },
    { src: "/images/medhufushi/medhufushi-restaurant.webp", width: 1600, height: 1067, alt: "A restaurant under a high timber roof, lit warm, with tables set, Medhufushi", category: "Dining" },
    { src: "/images/medhufushi/medhufushi-spa-room.webp", width: 1620, height: 1080, alt: "A spa treatment room with two beds and a bathtub before a dark window, Medhufushi", category: "Pool & leisure" },
    { src: "/images/medhufushi/medhufushi-sunset-water-villa.webp", width: 1620, height: 1080, alt: "A water villa silhouetted on a calm lagoon at sunset, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-villa-bedroom.webp", width: 1600, height: 900, alt: "A villa bedroom with a draped four-poster bed and doors onto the garden, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-villa-exterior.webp", width: 1620, height: 1080, alt: "A red-tiled villa with a wooden veranda among palm trees, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-villa-terrace.webp", width: 1600, height: 1067, alt: "A villa terrace with orange armchairs among tropical plants, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-water-villa-bathroom.webp", width: 1600, height: 915, alt: "A villa bathroom with twin basins, a jacuzzi tub and a glass shower, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-water-villa-deck.webp", width: 1600, height: 900, alt: "A water villa's deck with a swing seat over the lagoon, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-water-villa-jetty.webp", width: 1620, height: 1080, alt: "A long wooden jetty leading out to water villas over a clear lagoon, Medhufushi", category: "Rooms" },
    { src: "/images/medhufushi/medhufushi-water-villas.webp", width: 1600, height: 900, alt: "A row of water villas over turquoise shallows, Medhufushi", category: "Rooms" },
  ],
  // Canareef: the resort's own photographs (content/external/canareef-resort-maldives-photos.md); permission still to come
  "canareef-resort-maldives": [
    { src: "/images/canareef/canareef-aerial-island.webp", width: 2560, height: 1858, alt: "An aerial view of a long, narrow island between ocean surf and a turquoise lagoon, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-aerial-lake.webp", width: 2560, height: 1858, alt: "An aerial view of an inland lake encircling a small wooded islet, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-aerial-pool-reef.webp", width: 2560, height: 1858, alt: "An aerial view of a pool beside the beach, with the lagoon and reef beyond, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-aerial-pool.webp", width: 2560, height: 1610, alt: "An aerial view looking straight down on the pool among palm crowns, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-beach-bar-aerial.webp", width: 2560, height: 1858, alt: "An aerial view of a lounge deck in turquoise shallows beside the beach, Canareef", category: "Dining" },
    { src: "/images/canareef/canareef-beach-bar-deck.webp", width: 2560, height: 1858, alt: "A wooden deck over the lagoon with blue loungers and parasols, Canareef", category: "Dining" },
    { src: "/images/canareef/canareef-beach-gazebo-dusk.webp", width: 2560, height: 1658, alt: "A beach gazebo set for dinner, under palms at dusk, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-beach-hut-sunset.webp", width: 2560, height: 1679, alt: "A thatched beach hut with loungers at sunset, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-beach.webp", width: 2560, height: 1858, alt: "A white beach with blue loungers under palm trees and clear water in front, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-dhoni-bar-deck.webp", width: 2560, height: 1705, alt: "A wooden deck with tables and palms beside the beach, Canareef", category: "Dining" },
    { src: "/images/canareef/canareef-dhoni-bar.webp", width: 2560, height: 1706, alt: "A long bar counter with stools under a high thatched roof, Canareef", category: "Dining" },
    { src: "/images/canareef/canareef-kilhi-restaurant.webp", width: 2560, height: 1707, alt: "A restaurant with tables laid in orange cloths under a high timber roof, Canareef", category: "Dining" },
    { src: "/images/canareef/canareef-manta.webp", width: 2560, height: 1706, alt: "A manta ray gliding over the reef among small fish, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-overwater-gazebo.webp", width: 2560, height: 1706, alt: "A gazebo at the end of a jetty over the lagoon at sunset, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-pool-loungers.webp", width: 2560, height: 1707, alt: "A pool edge lined with blue loungers and parasols under palms, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-pool.webp", width: 2560, height: 1702, alt: "A long pool with palm trees and a sloping thatched roof behind, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-reception.webp", width: 2560, height: 1708, alt: "An open reception pavilion looking through to the jetty, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-reef-soft-coral.webp", width: 2560, height: 1706, alt: "Pink soft coral on a reef in deep blue water, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-reef-turtle.webp", width: 1600, height: 1066, alt: "A sea turtle resting on coral surrounded by small fish, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-spa-room.webp", width: 2560, height: 1707, alt: "A spa treatment room with two beds, warm wall lights and a garden window, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-sunset-deck.webp", width: 2560, height: 1857, alt: "The sea at sunset seen from above a wooden deck with tables and palms, Canareef", category: "Pool & leisure" },
    { src: "/images/canareef/canareef-villa-bathroom.webp", width: 2560, height: 1702, alt: "A villa bathroom with twin basins and an open-air section with plants, Canareef", category: "Rooms" },
    { src: "/images/canareef/canareef-villa-bedroom.webp", width: 2560, height: 1705, alt: "A villa bedroom under a timber roof with a double bed and bright cushions, Canareef", category: "Rooms" },
    { src: "/images/canareef/canareef-villa-loungers.webp", width: 2560, height: 1707, alt: "Two blue loungers on the sand, the sea glimpsed through green foliage, Canareef", category: "Rooms" },
    { src: "/images/canareef/canareef-villa-to-beach.webp", width: 2560, height: 1704, alt: "A view from inside a villa through open doors to a terrace and the beach, Canareef", category: "Rooms" },
    { src: "/images/canareef/canareef-villa-whirlpool.webp", width: 2560, height: 1704, alt: "A private whirlpool on a walled villa terrace with a parasol, Canareef", category: "Rooms" },
    { src: "/images/canareef/canareef-whirlpool-villa-bedroom.webp", width: 2560, height: 1705, alt: "A villa bedroom with a draped four-poster bed and bright cushions, Canareef", category: "Rooms" },
    { src: "/images/canareef/canareef-whirlpool-villa.webp", width: 2560, height: 1680, alt: "A wooden beach villa with a blue-cushioned terrace, among palms, Canareef", category: "Rooms" },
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
