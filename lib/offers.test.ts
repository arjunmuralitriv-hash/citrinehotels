import { test } from "node:test";
import assert from "node:assert/strict";
import { TO_FILL, offers, visibleOffers, type Offer } from "../data/offers.ts";
import { sitePages } from "../data/pages.ts";
import { properties } from "../data/properties.ts";

const sample: Offer = { id: "x", kind: "offer", title: "X", summary: "S", includes: [], live: false };

test("drafts stay off the live site; with drafts on they show", () => {
  assert.deepEqual(visibleOffers([sample], false), []);
  assert.deepEqual(visibleOffers([sample], true), [sample]);
  assert.deepEqual(visibleOffers([{ ...sample, live: true }], false).length, 1);
});

test("/offers is linked only while something is on it", () => {
  assert.equal(sitePages.includes("/offers"), visibleOffers().length > 0);
});

test("a live offer has no client placeholder and no price, and names a real place", () => {
  for (const o of offers.filter((x) => x.live)) {
    const text = JSON.stringify(o);
    assert.ok(!text.includes(TO_FILL), `${o.id}: still has a slot to fill`);
    assert.doesNotMatch(text, /(₹|Rs\.?\s?\d|INR|RM\s?\d|€|\$\s?\d|\d+\s?%\s?off)/i, `${o.id}: no prices (CLAUDE.md)`);
    if (o.property) assert.ok(properties.some((p) => p.slug === o.property), `${o.id}: ${o.property}`);
  }
  assert.equal(new Set(offers.map((o) => o.id)).size, offers.length, "ids are unique");
});
