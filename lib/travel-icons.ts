/**
 * Line icons for the "Before you travel" block (data/stays.ts TravelIcon), drawn like lib/amenity-icons.ts (24 px grid,
 * 1.5 px strokes, paths only); the ones the amenities already have are reused, not redrawn.
 */
import { amenityIcons } from "./amenity-icons.ts";
import type { TravelIcon } from "../data/stays.ts";

const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

export const travelIcons: Record<TravelIcon, string[]> = {
  checkpost: ["M4 21V8", "M2.5 21h3", "M4 9.5h17v3H4", "M8.5 9.5l3 3", "M14 9.5l3 3", c(4, 6, 1.5)],
  parking: amenityIcons.parking,
  jeep: amenityIcons["jeep-transfer"],
  "check-in": [c(7.5, 15.5, 4.5), "M10.7 12.3 20 3", "M17 6l3 3", "M14.5 8.5l2 2"],
  id: ["M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z", c(8, 10.5, 2), "M5 16c.5-1.6 1.6-2.5 3-2.5s2.5.9 3 2.5", "M14 10h5", "M14 13.5h4"],
  pool: amenityIcons.pool,
  child: [c(12, 5, 2.5), "M12 8.5v6", "M7.5 11l4.5-1.5 4.5 1.5", "M9.5 21l2.5-6.5 2.5 6.5"],
  food: amenityIcons.restaurant,
  pet: [c(6.5, 10, 1.6), c(10, 6.5, 1.6), c(14, 6.5, 1.6), c(17.5, 10, 1.6), "M8.5 16c1-2.2 2-3.3 3.5-3.3s2.5 1.1 3.5 3.3c.8 1.8-.2 3.5-2 3.5-.9 0-1.2-.4-1.5-.4s-.6.4-1.5.4c-1.8 0-2.8-1.7-2-3.5Z"],
  campfire: amenityIcons.campfire,
  beach: amenityIcons.beach,
  // the Maldives pages: the flight to the atoll and the boat to the island
  plane: ["M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"],
  boat: ["M2 16h20l-2.5 4h-15Z", "M12 3v13", "M12 4l7 10h-7", "M10 7 5 14h5"],
};
