// Property galleries (data/gallery.ts). Run with `npm test`. The lightbox's keyboard use is checked in the browser
// (docs/browser-checks-gallery.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { galleries, galleryCategories, galleryFilters, galleryFor, type GalleryPhoto } from "../data/gallery.ts";
import { stayPages } from "../data/stays.ts";
import { properties } from "../data/properties.ts";

test("every stay page has a gallery, each photo once, in a known category, with its size", () => {
  for (const s of stayPages) {
    const list = galleryFor(s.slug);
    assert.ok(list.length > 0, `${s.slug} has no photos`);
    assert.equal(new Set(list.map((p) => p.src)).size, list.length, `${s.slug} repeats a photo`);
    for (const p of list) {
      assert.ok(galleryCategories.includes(p.category), `${p.src}: ${p.category}`);
      assert.ok(p.width > 0 && p.height > 0 && p.alt.trim(), p.src);
    }
  }
  for (const slug of Object.keys(galleries)) assert.ok(properties.some((p) => p.slug === slug), `${slug} is not a property`);
});

test("filters count each category's photos, add up to the whole, and never offer an empty category", () => {
  const list: GalleryPhoto[] = ["Rooms", "Rooms", "Exterior", "Surroundings", "Rooms"].map((category, i) => ({ src: `/t${i}.jpg`, width: 3, height: 2, alt: "Test", category: category as GalleryPhoto["category"] }));
  assert.deepEqual(galleryFilters(list), [
    { category: "Exterior", count: 1 },
    { category: "Rooms", count: 3 },
    { category: "Surroundings", count: 1 },
  ]);
  for (const s of stayPages) {
    const list = galleryFor(s.slug);
    const f = galleryFilters(list);
    assert.ok(f.every((x) => x.count > 0));
    assert.equal(f.reduce((n, x) => n + x.count, 0), list.length);
  }
});
