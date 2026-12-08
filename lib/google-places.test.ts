// Google reviews (lib/google-places.ts). Run with `npm test`. The place below is a TEST FIXTURE, not a real review: it
// exists only to check that text passes through unchanged and never appears on the site.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fetchPlaceReviews, MAX_REVIEWS, parsePlace } from "./google-places.ts";

const TEXT = "Test fixture text.\n  Kept exactly: spacing, line breaks, emoji 🌿, \"quotes\", and a typo teh.";
const FIXTURE = {
  rating: 4.6,
  userRatingCount: 128,
  googleMapsUri: "https://maps.google.com/?cid=0",
  reviews: Array.from({ length: 7 }, (_, i) => ({
    rating: i % 2 ? 2 : 5,
    relativePublishTimeDescription: `${i + 1} weeks ago`,
    text: { text: `translated ${i}` },
    originalText: { text: i === 0 ? TEXT : `original ${i}` },
    authorAttribution: { displayName: `Test author ${i}`, uri: "https://example.test/a", photoUri: "https://example.test/p.jpg" },
    flagContentUri: "https://example.test/flag",
  })),
};
const ok = (body: unknown) => (async () => new Response(JSON.stringify(body), { status: 200 })) as typeof fetch;

test("with no key or no Place ID nothing is fetched and the Google part is hidden", async () => {
  let called = false;
  const spy = (async () => ((called = true), new Response("{}"))) as typeof fetch;
  assert.equal(await fetchPlaceReviews("place", undefined, spy), null);
  assert.equal(await fetchPlaceReviews("place", "", spy), null);
  assert.equal(await fetchPlaceReviews(undefined, "key", spy), null);
  assert.equal(called, false);
});

test("an API error or a network failure hides the Google part quietly", async () => {
  const quiet = console.error;
  console.error = () => {};
  try {
    assert.equal(await fetchPlaceReviews("place", "key", (async () => new Response("no", { status: 403 })) as typeof fetch), null);
    assert.equal(await fetchPlaceReviews("place", "key", (async () => { throw new Error("offline"); }) as typeof fetch), null);
  } finally {
    console.error = quiet;
  }
});

test("the key goes in a header, the field mask asks only for what is shown", async () => {
  let seen: { url: string; headers: Record<string, string> } | undefined;
  const spy = (async (url: string, init: RequestInit) => ((seen = { url, headers: init.headers as Record<string, string> }), new Response(JSON.stringify(FIXTURE)))) as unknown as typeof fetch;
  await fetchPlaceReviews("ChIJ test/id", "secret", spy);
  assert.equal(seen!.url, "https://places.googleapis.com/v1/places/ChIJ%20test%2Fid");
  assert.ok(!seen!.url.includes("secret"));
  assert.equal(seen!.headers["X-Goog-Api-Key"], "secret");
  assert.equal(seen!.headers["X-Goog-FieldMask"], "rating,userRatingCount,reviews,googleMapsUri");
});

test("review text is kept exactly as returned, in Google's order, five-star reviews only, at most three", async () => {
  const r = (await fetchPlaceReviews("place", "key", ok(FIXTURE)))!;
  assert.equal(r.rating, 4.6);
  assert.equal(r.count, 128);
  assert.ok(r.reviews.length <= MAX_REVIEWS);
  assert.equal(r.reviews[0].text, TEXT);
  assert.deepEqual(r.reviews.map((x) => x.author), [0, 2, 4].map((i) => `Test author ${i}`));
  assert.deepEqual(r.reviews.map((x) => x.rating), [5, 5, 5]);
  assert.equal(r.reviews[1].when, "3 weeks ago");
  assert.equal(r.reviews[0].flagUri, "https://example.test/flag");
  assert.equal(parsePlace({ reviews: Array.from({ length: 9 }, () => ({ rating: 5, text: { text: "t" }, authorAttribution: { displayName: "A" } })) }).reviews.length, MAX_REVIEWS);
});

test("the reviewer's own words win over a translation; a review with no text or author is left out", () => {
  const r = parsePlace({ reviews: [{ rating: 5, text: { text: "translated" } , authorAttribution: { displayName: "A" } }, { rating: 5, originalText: { text: "x" } }] });
  assert.deepEqual(r.reviews.map((x) => x.text), ["translated"]);
  assert.equal(parsePlace(FIXTURE).reviews[1].text, "original 2");
});
