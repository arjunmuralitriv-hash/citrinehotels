/**
 * Line icons for the amenities (data/amenities.ts): 24 px grid, drawn as stroke-only paths (1.5 px, round caps, the ink
 * colour, no fills) in the manner of components/icons.tsx. Plain path data, so lib/amenities.test.ts can check every key.
 */
import type { AmenityKey } from "../data/amenities.ts";

/** A circle as a path, so every icon is paths only. */
const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const wave = (y: number) => `M2 ${y}c1.7 0 1.7-1.2 3.3-1.2s1.7 1.2 3.4 1.2 1.6-1.2 3.3-1.2 1.7 1.2 3.3 1.2 1.7-1.2 3.4-1.2 1.6 1.2 3.3 1.2`;

export const amenityIcons: Record<AmenityKey, string[]> = {
  "welcome-drink": ["M6 4h12l-2 9a4 4 0 0 1-8 0Z", "M12 17v4", "M8.5 21h7", "M6.5 7h11", "M14 4l2-2.5"],
  wifi: ["M5 12.5a10 10 0 0 1 14 0", "M8.5 15.8a5 5 0 0 1 7 0", "M2 9a15 15 0 0 1 20 0", "M12 19.5h.01"],
  pool: ["M8 15V5.5a2 2 0 0 1 4 0", "M16 15V5.5a2 2 0 0 0-2-2", "M8 8h8", "M8 11.5h8", wave(19)],
  "kids-pool": [c(12, 6.5, 2.5), "M9 12.5l3-2.5 3 2.5", wave(16.5), wave(20.5)],
  "kids-play": ["M4 21V9l5-5 5 5v12", "M14 13l6 8", "M4 21h16", "M9 21v-5"],
  games: ["M6 9h12a3.5 3.5 0 0 1 3.4 4.3l-.9 3.6a2.3 2.3 0 0 1-4 .9L15 16H9l-1.5 1.8a2.3 2.3 0 0 1-4-.9l-.9-3.6A3.5 3.5 0 0 1 6 9Z", "M7.5 11.5v3", "M6 13h3", "M15.5 12.5h.01", "M17.5 14h.01"],
  restaurant: ["M6 3v8a2 2 0 0 0 2 2v8", "M10 3v8a2 2 0 0 1-2 2", "M8 3v6", "M17 21V3c-2 1-3 3-3 6v4h3"],
  breakfast: ["M4 10h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z", "M16 11h1.5a2.5 2.5 0 0 1 0 5H15.5", "M8 3.5c.6.8.6 1.7 0 2.5", "M12 3.5c.6.8.6 1.7 0 2.5", "M3 21h14"],
  campfire: ["M12 3c2.5 3 4 5 4 7.5A4 4 0 0 1 8 10.5C8 8.5 9.5 7 10 5c.8 1.2 1.3 2 2 2.5C12 6 12 4.5 12 3Z", "M4 20l16-3", "M4 17l16 3"],
  "jeep-transfer": ["M3 16v-4l2-5h10l3 5h3v4", "M3 16h1.5", "M9.5 16h5", "M19.5 16H21", c(7, 16.5, 2), c(17, 16.5, 2), "M5 12h16"],
  parking: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z", "M10 17V7h3.5a3 3 0 0 1 0 6H10"],
  // a wall-mounted split unit, its vent, and air flowing down (user, 2026-12-02: the asterisk read as a snowflake)
  "air-conditioning": ["M4 4h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z", "M6 9h12", "M17.5 6.5h.01", "M8 15c0 1.5-1 2-1 3.5S8 21 8 21", "M12 15c0 1.5-1 2-1 3.5s1 2.5 1 2.5", "M16 15c0 1.5-1 2-1 3.5s1 2.5 1 2.5"],
  tv: ["M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z", "M8 21h8", "M9 2.5 12 6l3-3.5"],
  kettle: ["M6 9h10l1 10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z", "M8 9V6a3 3 0 0 1 6 0v3", "M16.5 12h2a2 2 0 0 1 0 4h-1.6"],
  minibar: ["M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z", "M5 9h14", "M8 5v1.5", "M8 12v3"],
  balcony: ["M3 10h18", "M4 21V10", "M20 21V10", "M8 21V14", "M12 21V14", "M16 21V14", "M3 14h18", "M7 10V4h10v6"],
  veranda: ["M3 10h18", "M4 21V10", "M20 21V10", "M8 21V14", "M12 21V14", "M16 21V14", "M3 14h18", "M7 10V4h10v6"],
  garden: ["M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z", "M7 16v6", "M13 19v3", "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5", "M2 22h20"],
  lawn: ["M2 20h20", "M5 20v-4", "M5 20c0-1.5-.8-2.6-2-3", "M5 20c0-1.5.8-2.6 2-3", "M11 20v-3", "M11 20c0-1.2-.7-2-1.6-2.5", "M11 20c0-1.2.7-2 1.6-2.5", "M17.5 20v-6", c(17.5, 10, 3.5)],
  boardroom: ["M7 8h10a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Z", "M8 4.5h2", "M14 4.5h2", "M8 19.5h2", "M14 19.5h2", "M2 11v2", "M22 11v2"],
  // an audience of three facing a screen
  "event-space": ["M3 3h18v9H3Z", "M12 12v2", c(6, 16.5, 1.5), "M3 21.5a3 3 0 0 1 6 0", c(12, 16.5, 1.5), "M9 21.5a3 3 0 0 1 6 0", c(18, 16.5, 1.5), "M15 21.5a3 3 0 0 1 6 0"],
  catering: ["M3 17h18", "M4 17a8 8 0 0 1 16 0", "M12 9V7", "M10 7h4", "M2 21h20"],
  spa: ["M12 21c-4.5 0-8-3-8-7 2.8 0 5.5 1 8 4 2.5-3 5.2-4 8-4 0 4-3.5 7-8 7Z", "M12 18c-1.5-2.5-2-5-1-8 .5-1.5 1-3 1-5 0 2 .5 3.5 1 5 1 3 .5 5.5-1 8Z"],
  ayurveda: ["M8 21h8", "M7 13h10l-1 6H8Z", "M12 13V8", "M12 8c-2 0-4-1.5-4-4 2.2 0 4 1.5 4 4Z", "M12 8c2 0 4-1.5 4-4-2.2 0-4 1.5-4 4Z"],
  yoga: [c(12, 4.5, 2), "M12 7v6", "M5 9.5l7 2 7-2", "M7 21l5-8 5 8", "M5 21h14"],
  beach: [c(17, 6, 2.5), "M3 17c3-2 6-2 9 0s6 2 9 0", "M3 21c3-2 6-2 9 0s6 2 9 0", "M7 15V5", "M7 5c-2 0-4 1-4.5 3H11.5C11 6 9 5 7 5Z"],
  "water-park": ["M4 3v14", "M4 5c6 0 10 4 11 12", "M4 9c4 0 7 3 8 8", wave(20.5)],
  gym: ["M6 8v8", "M3 10v4", "M18 8v8", "M21 10v4", "M6 12h12"],
  // a little narrower than the king
  "bed-queen": ["M4 19v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6", "M4 16h16", "M6 11V7.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1V11", "M12 6.5V11"],
  "bed-king": ["M3 19v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6", "M3 16h18", "M5 11V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v4", "M12 6v5"],
  "bed-twin": ["M2 19v-5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 10 14v5", "M2 17h8", "M14 19v-5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 22 14v5", "M14 17h8", "M3.5 12.5V10h5v2.5", "M15.5 12.5V10h5v2.5"],
  "bed-four-poster": ["M4 21V4", "M20 21V4", "M4 5h16", "M4 14h16", "M4 18h16", "M7 14v-2a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2"],
  "sitting-area": ["M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3", "M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4H3Z", "M5 17v3", "M19 17v3"],
  "forest-view": ["M4 3h16v18H4Z", "M12 21v-4", "M12 6l4 6h-2.5l3 4h-9l3-4H8Z"],
  "garden-view": ["M4 3h16v18H4Z", "M12 21v-6", "M12 15c-2.5 0-4-1.5-4-4 2.3 0 4 1.5 4 4Z", "M12 13c2.5 0 4-1.5 4-4-2.3 0-4 1.5-4 4Z"],
  "garden-access": ["M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17", "M3 21h18", "M12 12h.01", "M19 21v-5", "M19 16c-1.7 0-2.8-1-2.8-2.8 1.6 0 2.8 1.1 2.8 2.8Z"],
  desk: ["M3 10h18", "M5 10v10", "M19 10v10", "M14 10v5h5", "M8 10V7l-2-3", "M5 4h3"],
  "living-dining": ["M3 12V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3", "M2 14a1.5 1.5 0 0 1 3 0v1h7v-1a1.5 1.5 0 0 1 3 0v3H2Z", "M4 17v2", "M13 17v2", "M16 11h6", "M17 11v8", "M21 11v8"],
  kitchenette: ["M4 3h16v18H4Z", "M4 9h16", c(8.5, 15, 2), c(15.5, 15, 2), "M7 6h.01", "M10 6h.01"],
  microwave: ["M2 5h20v14H2Z", "M5 8h10v8H5Z", "M18 8v.01", "M18 11v.01", "M17.5 15h1"],
  fridge: ["M6 2h12v20H6Z", "M6 10h12", "M9 5v2", "M9 13v3"],
  safe: ["M3 4h18v15H3Z", c(11, 11.5, 3), "M11 8.5v1", "M17.5 9.5v4", "M5 19v2", "M19 19v2"],
  bathroom: ["M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z", "M6 12V5a2 2 0 0 1 3.5-1.3", "M7 20l-1 2", "M17 20l1 2"],
  "lazy-river": [wave(7), wave(12), wave(17)],
  slide: ["M5 21V4", "M5 4h3", "M8 4c1 9 5 13 13 15", "M5 9h3", "M5 14h4"],
  gazebo: ["M2 9l10-6 10 6", "M4 9h16", "M5 9v12", "M19 9v12", "M3 21h18", "M5 15h14"],
  "sea-sports": ["M12 3v12", "M12 3l7 12h-7", "M10 6l-5 9h5", "M3 17h18l-2.5 3h-13Z"],
  golf: ["M8 20V3l9 4-9 4", "M4 20c2-1.3 4-2 8-2s6 .7 8 2", c(15.5, 16, 1)],
  paddle: ["M9.5 3.5a5 5 0 0 1 7 7l-3 3a2 2 0 0 1-2.8 0l-4.2-4.2a2 2 0 0 1 0-2.8Z", "M8.5 13.5 3 19l2 2 5.5-5.5", c(18.5, 18.5, 2)],
  aviary: ["M16 7h.01", "M13 5a4 4 0 0 1 4 4v1l3 1-3 1c-1 4-4 6-8 6H4l3-3c-2-2-2-6 0-8", "M9 18l-1 3", "M12 18l1 3"],
  steam: ["M8 3c-1 1.5 1 2.5 0 4", "M12 3c-1 1.5 1 2.5 0 4", "M16 3c-1 1.5 1 2.5 0 4", "M3 11h18", "M5 11v9", "M19 11v9", "M3 20h18", "M5 15h14"],
  team: [c(12, 6, 2.5), c(5.5, 8.5, 2), c(18.5, 8.5, 2), "M7.5 20v-3a4.5 4.5 0 0 1 9 0v3", "M2 19v-2a3 3 0 0 1 4-2.8", "M22 19v-2a3 3 0 0 0-4-2.8"],
  target: [c(12, 12, 9), c(12, 12, 5), c(12, 12, 1)],
  "front-desk": [c(12, 12, 9), "M12 7v5l3 2"],
  // a spray bottle with two sparkles
  housekeeping: ["M8 10h6v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1Z", "M9.5 10V7.5h3V10", "M8.5 7.5V4.5h5.5l1.5 2", "M8.5 4.5L6 6", "M19 9.5v5", "M16.5 12h5", "M18.5 3v2.5", "M17.25 4.25h2.5"],
  shuttle: ["M5 3h14a2 2 0 0 1 2 2v12H3V5a2 2 0 0 1 2-2Z", "M3 11h18", "M5 17v3", "M19 17v3", "M7 14h.01", "M17 14h.01"],
  laundry: ["M4 2h16v20H4Z", "M4 6h16", c(12, 14, 4.5), "M7 4h.01"],
  shop: ["M5 8h14l-1 13H6Z", "M9 8V6a3 3 0 0 1 6 0v2"],
  accessible: [c(10, 4, 1.6), "M10 7v6h6l2 6", "M10 9h5", "M7.5 11a6 6 0 1 0 8 7.5"],
  doctor: ["M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7Z"],
  // a bell on the desk
  concierge: ["M3 18h18", "M5 18a7 7 0 0 1 14 0", "M12 11V9", c(12, 7.5, 1.5), "M2 21h20"],
  // a covered plate on a tray
  "in-room-dining": ["M3 16h18", "M4 16a8 8 0 0 1 16 0", "M12 8V6.5", "M10 6.5h4", "M4 19h16"],
  // two speech bubbles
  multilingual: ["M3 3h11a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H8l-3 3v-3H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z", "M18 8h3a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-1v3l-3-3h-5a1 1 0 0 1-1-1v-1"],
  // a cigarette, struck through
  "non-smoking": ["M3 14h14v3H3Z", "M14 14v3", "M20 14v3", "M17 6c0 2 2 2 2 4v1", "M3 3l18 18"],
  // Torres de Selma. A natural pond: bulrushes standing in water, not a pool's ladder.
  pond: ["M15 14V9", "M14 4.5a1 1 0 0 1 2 0v3.5a1 1 0 0 1-2 0Z", "M18.5 14c0-2.5.5-4.5 2-6", "M11.5 14c0-2-.5-3.5-1.5-4.5", wave(17), wave(21)],
  // the estate: two conifers on a rise above a lake
  estate: ["M7 15V3.5l-3.5 7H7", "M7 3.5l3.5 7H7", "M15 15V7l-3 5.5h3", "M15 7l3 5.5h-3", "M2 15c4-1.5 16-1.5 20 0", wave(19.5)],
  // a trail signpost with two arms (a winding path read as the digit 5 at 24px)
  trails: ["M12 21V3", "M12 5.5h6.5l2 2-2 2H12", "M12 12H5.5l-2 2 2 2H12", "M8 21h8"],
  // an open book
  library: ["M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5", "M12 6.5C14 5 17 4.5 21 5v13c-4-.5-7 0-9 1.5", "M12 6.5v13"],
  // a barn (user, 2026-12-02, in place of a horse's head): gambrel roof, walls, braced double doors, hayloft window
  horses: ["M2.5 11 5.5 6 12 3l6.5 3 3 5", "M4 9.5V21", "M20 9.5V21", "M2 21h20", "M8.5 21v-7h7v7", "M8.5 14l7 7", "M15.5 14l-7 7", "M10.5 8h3v2.5h-3Z"],
};
