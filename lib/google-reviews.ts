import { cacheLife } from "next/cache";
import { fetchPlaceReviews } from "./google-places";

/**
 * Server only: the key (GOOGLE_PLACES_API_KEY, see .env.example and README) never reaches the browser. Cached for a day,
 * the only copy kept: nothing is stored beyond this cache.
 */
export async function googleReviews(placeId: string | undefined) {
  "use cache";
  const data = await fetchPlaceReviews(placeId, process.env.GOOGLE_PLACES_API_KEY);
  // a failed call (quota, outage) is kept an hour only, so reviews come back soon after Google answers again
  if (data) cacheLife("days");
  else cacheLife("hours");
  return data;
}
