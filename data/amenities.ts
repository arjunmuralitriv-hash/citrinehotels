/**
 * Amenities shown as icons with labels (client, 2026-12-01): property-wide on each stay page, per room in the Rooms rows.
 * A fixed set of keys, each with a label and an icon (lib/amenity-icons.ts). Only confirmed amenities, from the client's
 * own documents: copy/amenities.md replaces these lists when it lands. Nothing from photos or guesswork.
 */

export const amenityLabels = {
  wifi: "Free Wi-Fi",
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
  "bed-twin": "Twin beds",
  "bed-four-poster": "Four-poster bed",
  "sitting-area": "Sitting area",
  "forest-view": "Forest view",
  "garden-view": "Garden view",
  "garden-access": "Opens onto the garden",
  desk: "Desk",
} as const;
export type AmenityKey = keyof typeof amenityLabels;
export const amenityKeys = Object.keys(amenityLabels) as AmenityKey[];

/** Property-wide amenities by property slug; a property not listed shows no panel. */
export const propertyAmenities: Record<string, AmenityKey[]> = {
  // content/external/vanya-details.md: "Resort amenities" (p. 4) and "Inclusions" (p. 3)
  "vanya-nelliampathi": ["pool", "kids-pool", "kids-play", "games", "restaurant", "breakfast", "campfire", "jeep-transfer", "wifi"],
  // content/external/amritha-heritage.md: "At a glance" and "Event spaces" (the brochure, with the client's update)
  "amritha-heritage-thiruvananthapuram": ["air-conditioning", "wifi", "parking", "restaurant", "catering", "event-space", "boardroom", "garden", "lawn"],
};

export const amenitiesFor = (slug: string): AmenityKey[] => propertyAmenities[slug] ?? [];
