/**
 * The Reviews section (client, 2026-12-01): video reviews and films, and Google reviews, for one property (stay pages) or
 * mixed across properties (homepage). Server component; the Google part is fetched on the server and refreshed once every 15 days.
 * With no video and no Google data the section is not rendered at all. Nothing here is invented: no sample reviews.
 *
 * No aggregateRating in JSON-LD from these: Google does not show review rich results for reviews a business publishes
 * about itself (self-serving reviews), and third-party Google ratings may not be marked up as the site's own.
 */
import { getSite } from "@/lib/cms";
import { googleReviews } from "@/lib/google-reviews";
import { MAX_REVIEWS, type PlaceReviews } from "@/lib/google-places";
import { VideoReviews, type VideoCard } from "./VideoReviews";
import { ReviewText } from "./ReviewText";

const stars = (n?: number) => (n ? `${n.toFixed(1).replace(/\.0$/, "")} out of 5` : "");

function GoogleBlock({ data, property }: { data: PlaceReviews; property?: string }) {
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {data.rating !== undefined && <span className="font-heading text-h3 text-fg-primary tabular-nums">{data.rating.toFixed(1)}</span>}
          <span className="font-ui text-ui text-fg-secondary">
            {data.rating !== undefined && <span className="sr-only">{stars(data.rating)}, </span>}
            {data.count !== undefined && `${data.count.toLocaleString("en-IN")} ${data.count === 1 ? "review" : "reviews"}`}
            {property && `, ${property}`}
          </span>
        </p>
        {/* Attribution (Google Maps Platform policies): third-party data is credited to Google beside it */}
        <p className="google-credit">
          Reviews from <span translate="no">Google</span>
        </p>
      </div>
      {data.reviews.length > 0 && (
        <ul className="review-list">
          {data.reviews.map((r, i) => (
            <li key={`${r.author}-${i}`} className="review-card">
              <div className="flex items-center gap-3">
                {r.photoUri && (
                  // eslint-disable-next-line @next/next/no-img-element -- Google's own author photo URL, shown as returned
                  <img src={r.photoUri} alt="" width={36} height={36} className="size-9 rounded-full" referrerPolicy="no-referrer" loading="lazy" />
                )}
                <div className="grid">
                  {r.authorUri ? (
                    <a className="font-ui text-ui font-medium text-fg-primary underline-offset-4 hover:underline" href={r.authorUri} target="_blank" rel="noopener noreferrer">
                      {r.author}
                    </a>
                  ) : (
                    <span className="font-ui text-ui font-medium text-fg-primary">{r.author}</span>
                  )}
                  <span className="font-ui text-label text-fg-muted">
                    {r.rating !== undefined && <span>{stars(r.rating)}</span>}
                    {r.rating !== undefined && r.when && ", "}
                    {r.when}
                  </span>
                </div>
              </div>
              <ReviewText text={r.text} />
              {r.flagUri && (
                <a className="font-ui text-label text-fg-muted underline-offset-4 hover:underline justify-self-start" href={r.flagUri} target="_blank" rel="noopener noreferrer">
                  Report this review<span className="sr-only"> by {r.author} (opens Google)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
      {data.mapsUri && (
        <a className="text-link justify-self-start" href={data.mapsUri} target="_blank" rel="noopener noreferrer">
          Read all reviews on Google<span className="sr-only">{property ? ` for ${property}` : ""} (opens Google Maps)</span>
        </a>
      )}
    </div>
  );
}

/** `slugs`: one property on a stay page; several on the homepage, where each card and block names its property. */
export async function Reviews({ slugs }: { slugs: string[] }) {
  const { findProperty, reviews } = await getSite();
  const reviewsFor = (slug: string) => reviews[slug] ?? {};
  const mixed = slugs.length > 1;
  // Homepage: one video per property and no Google blocks, so the section stays short however many places there are
  const videos: VideoCard[] = slugs.flatMap((slug) => (reviewsFor(slug).videos ?? []).slice(0, mixed ? 1 : undefined).map((v) => ({ ...v, property: mixed ? findProperty(slug)?.name : undefined })));
  const google = (await Promise.all((mixed ? [] : slugs).map(async (slug) => ({ slug, data: await googleReviews(reviewsFor(slug).googlePlaceId) })))).filter(
    (g): g is { slug: string; data: PlaceReviews } => !!g.data && (g.data.rating !== undefined || g.data.reviews.length > 0),
  );
  // while the live reviews are unavailable (no key, quota, outage), a stay page shows the reviews copied from its Google listing,
  // or with none copied, just the link to its Google listing, so the header's Testimonials link always lands on a section
  for (const slug of mixed ? [] : slugs) {
    const { googleQuotes: quotes, googlePlaceId } = reviewsFor(slug);
    if (google.some((g) => g.slug === slug) || (!quotes?.length && !googlePlaceId)) continue;
    const mapsUri = googlePlaceId ? `https://www.google.com/maps/place/?q=place_id:${googlePlaceId}` : undefined;
    google.push({ slug, data: { mapsUri, reviews: (quotes ?? []).slice(0, MAX_REVIEWS).map((q) => ({ author: q.author, rating: q.rating, when: q.when, text: q.text })) } });
  }
  if (!videos.length && !google.length) return null;
  const heading = videos.length ? "Reviews and videos" : "Reviews";

  return (
    <section id="reviews" className="section scroll-mt-24" aria-labelledby="reviews-title">
      <div className="wrap grid gap-12">
        <h2 id="reviews-title" className="font-heading text-h2 text-fg-primary">
          {heading}
        </h2>
        {videos.length > 0 && <VideoReviews videos={videos} />}
        {google.map((g) => (
          <GoogleBlock key={g.slug} data={g.data} property={mixed ? findProperty(g.slug)?.name : undefined} />
        ))}
      </div>
    </section>
  );
}
