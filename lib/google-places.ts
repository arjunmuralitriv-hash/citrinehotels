/**
 * Google reviews through the Places API (New), Place Details: rating, userRatingCount, reviews, googleMapsUri.
 * Pure apart from the fetch it is handed, so lib/google-places.test.ts can run it; lib/google-reviews.ts caches it for a
 * day. Reviews are kept exactly as Google returns them, not edited, reworded or reordered; only five-star ones are shown
 * (user, 2026-12-08: "the best five star reviews"), while the rating and count stay Google's own for every review.
 */

export type GoogleReview = {
  author: string;
  authorUri?: string;
  photoUri?: string;
  rating?: number;
  /** As Google words it ("2 months ago"). */
  when?: string;
  text: string;
};
export type PlaceReviews = { rating?: number; count?: number; mapsUri?: string; reviews: GoogleReview[]; /** temporary diagnostic: ratings Google sent */ sent?: string };

type ApiReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};
type ApiPlace = { rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: ApiReview[] };

export const MAX_REVIEWS = 5;

/** Up to five five-star reviews in Google's (most relevant) order; the text is the reviewer's own words where Google returns them. */
export function parsePlace(p: ApiPlace): PlaceReviews {
  return {
    rating: p.rating,
    count: p.userRatingCount,
    mapsUri: p.googleMapsUri,
    sent: (p.reviews ?? []).map((r) => `${typeof r.rating}:${r.rating}:${!!(r.originalText?.text ?? r.text?.text)}:${!!r.authorAttribution?.displayName}`).join(",") + `|keys=${Object.keys(p).join(",")}`,
    reviews: (p.reviews ?? []).filter((r) => r.rating === 5).slice(0, MAX_REVIEWS).flatMap((r) => {
      const text = r.originalText?.text ?? r.text?.text;
      const author = r.authorAttribution?.displayName;
      return text && author
        ? [{ author, authorUri: r.authorAttribution?.uri, photoUri: r.authorAttribution?.photoUri, rating: r.rating, when: r.relativePublishTimeDescription, text }]
        : [];
    }),
  };
}

/**
 * Place Details for one place, or null when the key or the Place ID is missing or the call fails (logged on the server;
 * the page then simply leaves the Google part out). The key goes in a header, never in a URL the browser could see.
 */
export async function fetchPlaceReviews(placeId: string | undefined, key: string | undefined, get: typeof fetch = fetch): Promise<PlaceReviews | null> {
  if (!key || !placeId) return null;
  try {
    const r = await get(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri" },
    });
    if (!r.ok) {
      console.error(`Google reviews: Place Details for ${placeId} answered ${r.status}`);
      return null;
    }
    return parsePlace(await r.json());
  } catch (e) {
    console.error(`Google reviews: Place Details for ${placeId} failed`, e);
    return null;
  }
}
