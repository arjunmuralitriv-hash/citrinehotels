import { cacheLife } from "next/cache";
import { fetchPlaceReviews } from "./google-places";

/**
 * Server only: the key (GOOGLE_PLACES_API_KEY, see .env.example and README) never reaches the browser. Refreshed once every 15 days (user, 2026-12-08),
 * the only copy kept: nothing is stored beyond this cache.
 */
export async function googleReviews(placeId: string | undefined) {
  "use cache";
  const data = await fetchPlaceReviews(placeId, process.env.GOOGLE_PLACES_API_KEY);
  // a failed call (quota, outage) is kept an hour only, so reviews come back soon after Google answers again
  // 15 days fresh; a visit after that shows the kept copy while a new one is fetched in the background
  if (data) cacheLife({ stale: 3600, revalidate: 15 * 86400, expire: 30 * 86400 });
  else cacheLife("hours");
  return data;
}
