import { test } from "node:test";
import assert from "node:assert/strict";
import { mapsCid } from "./maps.ts";

test("mapsCid reads a cid, a cid link or a place link", () => {
  assert.equal(mapsCid("10666883399348324872"), "10666883399348324872");
  assert.equal(mapsCid("https://maps.google.com/?cid=5333359989183222031"), "5333359989183222031");
  const place = "https://www.google.com/maps/place/The+Wave+by+Citrine/@11.6,76.1,17z/data=!4m9!3m8!1s0x3ba60f5e4a1ac06f:0x940861efa6ab0a08!5m2";
  assert.equal(mapsCid(place), "10666883399348324872");
  assert.equal(mapsCid("https://maps.app.goo.gl/abc"), undefined);
  assert.equal(mapsCid(""), undefined);
});
