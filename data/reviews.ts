/**
 * Reviews per property (client, 2026-12-01): YouTube videos shown as cards that open a player, and the Google Place ID
 * the Google reviews are fetched with (lib/google-reviews.ts). A property with neither shows no Reviews section. Never
 * add a made-up or sample review here: videos and Place IDs come from the client only.
 */

export type Video = {
  youtubeId: string;
  title: string;
  /** "Film" for a property film, "Review" for a guest's video review. */
  kind: "Film" | "Review";
  guest?: string;
  durationLabel?: string;
};

export type PropertyReviews = { videos?: Video[]; googlePlaceId?: string };

export const reviews: Record<string, PropertyReviews> = {
  // The property's own film, not a guest review.
  "vishram-village-varkala": { videos: [{ youtubeId: "aVQPpfvgCV8", title: "Welcome To Vishram Village", kind: "Film" }] },
};

export const reviewsFor = (slug: string): PropertyReviews => reviews[slug] ?? {};
