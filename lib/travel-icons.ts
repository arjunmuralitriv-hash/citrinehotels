/**
 * Line icons for the "Before you travel" block (data/stays.ts TravelIcon), drawn like lib/amenity-icons.ts (24 px grid,
 * 1.5 px strokes, paths only); the ones the amenities already have are reused, not redrawn.
 */
import { amenityIcons } from "./amenity-icons.ts";
import { amenityLabels } from "../data/amenities.ts";
import type { TravelIcon } from "../data/stays.ts";

const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

// every amenity icon too, so editors can pick any of them in the CMS (user, 2026-12-07)
export const travelIcons: Record<TravelIcon, string[]> = {
  ...amenityIcons,
  checkpost: ["M4 21V8", "M2.5 21h3", "M4 9.5h17v3H4", "M8.5 9.5l3 3", "M14 9.5l3 3", c(4, 6, 1.5)],
  jeep: amenityIcons["jeep-transfer"],
  "check-in": [c(7.5, 15.5, 4.5), "M10.7 12.3 20 3", "M17 6l3 3", "M14.5 8.5l2 2"],
  id: ["M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z", c(8, 10.5, 2), "M5 16c.5-1.6 1.6-2.5 3-2.5s2.5.9 3 2.5", "M14 10h5", "M14 13.5h4"],
  child: [c(12, 5, 2.5), "M12 8.5v6", "M7.5 11l4.5-1.5 4.5 1.5", "M9.5 21l2.5-6.5 2.5 6.5"],
  food: amenityIcons.restaurant,
  pet: [c(6.5, 10, 1.6), c(10, 6.5, 1.6), c(14, 6.5, 1.6), c(17.5, 10, 1.6), "M8.5 16c1-2.2 2-3.3 3.5-3.3s2.5 1.1 3.5 3.3c.8 1.8-.2 3.5-2 3.5-.9 0-1.2-.4-1.5-.4s-.6.4-1.5.4c-1.8 0-2.8-1.7-2-3.5Z"],
  // the Maldives pages: the flight to the atoll and the boat to the island
  plane: ["M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"],
  // a train seen from the front, on rails (user, 2026-12-07: the barrier did not read as a train)
  train: ["M7 3h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z", "M5 10h14", "M9 6h6", "M8.5 13.5h.01", "M15.5 13.5h.01", "M8 17l-3 4", "M16 17l3 4", "M6.5 19h11"],
  // a bus from the side, with its wheels
  bus: ["M4 4h14a3 3 0 0 1 3 3v10H3V5a1 1 0 0 1 1-1Z", "M3 11h18", "M8 4v7", "M13 4v7", c(7, 18, 1.8), c(17, 18, 1.8), "M21 13h-2"],
  boat: ["M2 16h20l-2.5 4h-15Z", "M12 3v13", "M12 4l7 10h-7", "M10 7 5 14h5"],
};

/** Names for the CMS icon picker on "Before you travel": the travel icons, then every amenity icon. */
export const travelIconLabels: Record<TravelIcon, string> = {
  ...amenityLabels,
  checkpost: "Checkpost",
  jeep: "Jeep",
  "check-in": "Check-in key",
  id: "ID card",
  child: "Child",
  food: "Food",
  pet: "Pet",
  plane: "Plane",
  boat: "Boat",
  train: "Train",
  bus: "Bus",
};
