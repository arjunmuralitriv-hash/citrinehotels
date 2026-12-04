// Every stay page is built the same way (user, 2026-12-04: "check if all the property pages are in line and very similar"):
// the same header format and the sections every page needs. Sections a property has no facts for may be absent; these may not.
import { test } from "node:test";
import assert from "node:assert/strict";
import { stayPages } from "../data/stays.ts";
import { findProperty } from "../data/properties.ts";
import { galleryFor } from "../data/gallery.ts";

for (const s of stayPages) {
  test(`${s.slug}: the shared header and the sections every stay page has`, () => {
    const p = findProperty(s.slug);
    assert.ok(p, "has a property entry");
    assert.equal(s.h1, p.name, "H1 is the property's name; any descriptor goes in the lede");
    assert.ok(s.lede, "has a lede");
    // the page adds region and country, so the data holds the local place only
    for (const x of [p.region, p.country]) if (s.eyebrow !== x) assert.doesNotMatch(s.eyebrow, new RegExp(`\\b${x}\\b`), `eyebrow repeats "${x}"`);
    assert.ok(s.hero.src && s.hero.alt, "hero photo with alt text");
    assert.ok(s.intro.length > 0, "intro");
    assert.ok(s.awards || s.glance, "awards or an at-a-glance table beside the intro");
    assert.ok(s.rooms.heading && s.rooms.intro, "rooms");
    assert.ok(galleryFor(s.slug).length >= 6, "a gallery of at least six photos");
    assert.ok(s.gettingThere.rows.length > 0 && s.gettingThere.address, "getting there, with an address");
    assert.ok(s.faqs.length >= 3, "at least three questions");
    assert.ok(s.plan.heading && s.plan.text, "the closing plan-your-stay band");
  });
}
