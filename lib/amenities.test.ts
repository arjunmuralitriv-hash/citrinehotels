// Amenities (data/amenities.ts, lib/amenity-icons.ts). Run with `npm test`. The empty-list case is checked in the browser
// (docs/browser-checks-amenities.mjs): Vanya's rooms have no stated amenities, so no room row may render one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { amenityKeys, amenityLabels, propertyAmenities } from "../data/amenities.ts";
import { amenityIcons } from "./amenity-icons.ts";
import { properties } from "../data/properties.ts";
import { stayPages } from "../data/stays.ts";

test("every amenity key has a label and an icon, and every icon a key", () => {
  for (const k of amenityKeys) {
    assert.ok(amenityLabels[k].trim(), `${k} has no label`);
    assert.ok(amenityIcons[k]?.length, `${k} has no icon`);
    for (const d of amenityIcons[k]) assert.match(d, /^[Mm][\d\s.,\-MmLlHhVvCcSsQqTtAaZz]+$/, `${k}: ${d}`);
  }
  assert.deepEqual(Object.keys(amenityIcons).sort(), [...amenityKeys].sort());
});

test("amenity lists name real properties and known keys, each once", () => {
  for (const [slug, list] of Object.entries(propertyAmenities)) {
    assert.ok(properties.some((p) => p.slug === slug), `${slug} is not a property`);
    assert.equal(new Set(list).size, list.length, `${slug} repeats an amenity`);
    for (const k of list) assert.ok(k in amenityLabels, `${slug}: ${k}`);
  }
  for (const room of stayPages.flatMap((s) => s.rooms.items)) for (const k of room.amenities ?? []) assert.ok(k in amenityLabels, `${room.name}: ${k}`);
});

// Client correction (2026-12-01): Vanya has no spa and no conference hall.
test("Vanya lists no spa and no event space", () => {
  for (const k of ["spa", "boardroom", "event-space"]) assert.ok(!propertyAmenities["vanya-nelliampathi"].includes(k as never), k);
});
