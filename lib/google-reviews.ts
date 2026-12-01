import { cacheLife } from "next/cache";
import { fetchPlaceReviews } from "./google-places";

/**
 * Server only: the key (GOOGLE_PLACES_API_KEY, see .env.example and README) never reaches the browser. Cached for a day,
 * the only copy kept: nothing is stored beyond this cache.
 */
export async function googleReviews(placeId: string | undefined) {
  "use cache";
  cacheLife("days");
  return fetchPlaceReviews(placeId, process.env.GOOGLE_PLACES_API_KEY);
}
