/**
 * Amenities shown as icons with labels (client, 2026-12-01): property-wide on each stay page, per room in the Rooms rows.
 * A fixed set of keys, each with a label and an icon (lib/amenity-icons.ts). Only confirmed amenities, from the client's
 * own documents: copy/amenities.md replaces these lists when it lands. Nothing from photos or guesswork.
 */

export const amenityLabels = {
  wifi: "Complimentary Wi-Fi",
  "welcome-drink": "Welcome drink",
  pool: "Swimming pool",
  "kids-pool": "Kids' pool",
  "kids-play": "Kids' play area",
  games: "Indoor and outdoor games",
  restaurant: "Restaurant",
  breakfast: "Breakfast included",
  campfire: "Campfire",
  "jeep-transfer": "Jeep transfer",
  parking: "Parking",
  "air-conditioning": "Air-conditioning",
  tv: "Television",
  kettle: "Tea and coffee maker",
  minibar: "Minibar",
  balcony: "Balcony",
  veranda: "Private veranda",
  garden: "Garden",
  lawn: "Lawn",
  boardroom: "Boardroom",
  "event-space": "Event spaces",
  catering: "In-house catering",
  spa: "Spa",
  ayurveda: "Ayurveda",
  yoga: "Yoga",
  beach: "Beach",
  "water-park": "Water park",
  gym: "Gym",
  "bed-king": "King-size bed",
  "bed-queen": "Queen-size bed",
  "bed-twin": "Twin beds",
  "bed-four-poster": "Four-poster bed",
  "sitting-area": "Private sitting area",
  "forest-view": "Forest views",
  "garden-view": "Garden view",
  "garden-access": "Garden access",
  desk: "Desk",
  // Lotus Desaru (content/external/lotus-desaru-factsheet.md)
  "living-dining": "Living and dining area",
  kitchenette: "Kitchenette",
  microwave: "Microwave",
  fridge: "Refrigerator",
  safe: "In-room safe",
  bathroom: "Private bathroom",
  "lazy-river": "Lazy river",
  slide: "Water slides",
  gazebo: "Gazebo",
  "sea-sports": "Sea sports",
  golf: "Mini golf",
  paddle: "Pickleball",
  aviary: "Aviary",
  steam: "Sauna and steam",
  team: "Team building",
  target: "Archery and games",
  "front-desk": "24-hour front desk",
  housekeeping: "Daily housekeeping",
  shuttle: "Airport and local shuttles",
  laundry: "Laundry",
  shop: "Retail shop",
  accessible: "Accessible parking and lifts",
  doctor: "Doctor on call",
  // Neelagiri Heritage (content/external/neelagiri-factsheet.md, the brochure's amenity icons)
  concierge: "Concierge",
  "in-room-dining": "In-room dining",
  multilingual: "Multilingual staff",
  "non-smoking": "Non-smoking rooms",
  // Torres de Selma (content/external/torres-de-selma.md)
  pond: "Natural swimming pond",
  estate: "Forest, gardens and lakes",
  trails: "Walking and cycling routes",
  library: "Library",
  horses: "Horses and donkeys",
} as const;
export type AmenityKey = keyof typeof amenityLabels;
export const amenityKeys = Object.keys(amenityLabels) as AmenityKey[];

/** Property-wide amenities by property slug; a property not listed shows no panel. */
export const propertyAmenities: Record<string, AmenityKey[]> = {
  // content/external/vanya-details.md: "Resort amenities" (p. 4) and "Inclusions" (p. 3)
  "vanya-nelliampathi": ["pool", "kids-pool", "kids-play", "games", "restaurant", "breakfast", "campfire", "jeep-transfer", "wifi"],
  // content/external/amritha-heritage.md: "At a glance" and "Event spaces" (the brochure, with the client's update)
  // content/external/lotus-desaru-factsheet.md: "General facilities" and the facilities sections
  "lotus-desaru-beach-resort": ["beach", "water-park", "pool", "kids-pool", "spa", "gym", "restaurant", "event-space", "wifi", "parking", "front-desk", "housekeeping", "laundry", "shuttle", "shop", "accessible", "doctor", "kids-play"],
  // content/external/wave-factsheet.md: services (p. 2); the pool, spa and games are on the page's "At the resort" grid
  "wave-water-front-resort-wayanad": ["air-conditioning", "restaurant", "wifi", "parking", "front-desk", "housekeeping", "laundry", "doctor", "event-space"],
  // Le Crown, Mango Lantern, Neelagiri: their fact sheets (content/external/<short>-factsheet.md)
  "le-crown-hotel-vagamon": ["pool", "gym", "kids-play", "garden", "campfire", "restaurant", "event-space", "boardroom", "wifi", "parking", "front-desk"],
  "mango-lantern-kollam": ["pool", "garden", "restaurant", "breakfast", "welcome-drink", "wifi", "parking", "front-desk", "air-conditioning"],
  // no sauna or steam, no interconnecting rooms; non-smoking goes without saying (user, 2026-12-07)
  "neelagiri-heritage-calicut": ["spa", "concierge", "in-room-dining", "laundry", "doctor", "multilingual", "wifi", "parking"],
  // the four Maldives resorts: their fact sheets' facilities (content/external/<resort>-factsheet.md)
  "hondaafushi-island-resort": ["beach", "restaurant", "pool", "spa", "gym", "sea-sports", "air-conditioning"],
  "filitheyo-island-resort": ["beach", "restaurant", "pool", "spa", "gym", "sea-sports", "library", "games", "air-conditioning"],
  "medhufushi-island-resort": ["beach", "restaurant", "pool", "spa", "gym", "sea-sports", "games", "shop", "laundry", "wifi", "front-desk", "air-conditioning"],
  "canareef-resort-maldives": ["beach", "restaurant", "pool", "spa", "gym", "sea-sports", "games", "kids-play", "shop", "event-space", "wifi", "air-conditioning"],
  // Citrine's own listing (2026-12-06)
  "vishram-village-varkala": ["air-conditioning", "wifi", "restaurant", "ayurveda", "yoga", "garden"],
  "amritha-heritage-thiruvananthapuram": ["air-conditioning", "wifi", "parking", "restaurant", "catering", "event-space", "boardroom", "garden", "lawn"],
};

export const amenitiesFor = (slug: string): AmenityKey[] => propertyAmenities[slug] ?? [];
