/**
 * Reviews per property (client, 2026-12-01): YouTube videos shown as cards that open a player, and the Google Place ID
 * the Google reviews are fetched with (lib/google-reviews.ts). A property with neither shows no Reviews section. Never
 * add a made-up or sample review here: only real videos and each property's own Google listing (user, 2026-12-07).
 */

export type Video = {
  youtubeId: string;
  title: string;
  /** "Film" for a property film, "Review" for a guest's video review. */
  kind: "Film" | "Review";
  guest?: string;
  durationLabel?: string;
};

/** A Google review copied word for word from the property's own Google listing (user, 2026-12-10), shown while the live
 * reviews are unavailable. Never write, shorten or reword one. */
export type GoogleQuote = { text: string; author: string; rating?: number; when?: string };

export type PropertyReviews = { videos?: Video[]; googlePlaceId?: string; googleQuotes?: GoogleQuote[] };

// Place IDs: each property's own Google Maps listing, matched by its pin (2026-12-07). Videos: on YouTube, naming the
// property, embeddable; titles shortened from the uploader's own, the channel shown as the guest. No listing yet for Anubhav.
export const reviews: Record<string, PropertyReviews> = {
  "wave-water-front-resort-wayanad": {
    googlePlaceId: "ChIJb8AaSl4PpjsRCAqrpu9hCJQ",
    videos: [
      { youtubeId: "xDeVDxN8j8E", title: "The Wave by Citrine, Wayanad", kind: "Review", guest: "Miles with Sou", durationLabel: "7:04" },
      { youtubeId: "_SItHtoEH9w", title: "The Wave by Citrine Resort, Wayanad", kind: "Review", guest: "Cryssberry Reviews and Tips", durationLabel: "3:56" },
      { youtubeId: "XiDD1dfCXDo", title: "Trip to The Wave by Citrine, Wayanad", kind: "Review", guest: "Hari's Little world", durationLabel: "3:39" },
    ],
  },
  "neelagiri-heritage-calicut": { googlePlaceId: "ChIJX4CoFxVZpjsRCGgu57A3Qpg" },
  "vanya-nelliampathi": {
    googlePlaceId: "ChIJsQC7rwcRqDsR7vj3gtQITKE",
    videos: [
      { youtubeId: "oJ1h56n-_AY", title: "Vanya Resort stay and safari, Nelliyampathi", kind: "Review", guest: "Kizheppadan", durationLabel: "13:03" },
      { youtubeId: "oUs-gvXpjhg", title: "Vanya Holiday Resort by Citrine, Nelliyampathy", kind: "Review", guest: "Epic Family", durationLabel: "22:41" },
      { youtubeId: "XKNtoo9bP-c", title: "Nelliyampathy, a day trip to Vanya", kind: "Review", guest: "One Life Live It", durationLabel: "18:17" },
    ],
  },
  "le-crown-hotel-vagamon": { googlePlaceId: "ChIJ7Snvr3u1BzsRDxGMHqfmA0o" },
  "mango-lantern-kollam": { googlePlaceId: "ChIJOZZ3NwD9BTsRVfygVy1QL1I" },
  "vishram-village-varkala": {
    googlePlaceId: "ChIJrSB7EoblBTsRQpIzri2Dwa8",
    videos: [
      { youtubeId: "aVQPpfvgCV8", title: "Welcome To Vishram Village", kind: "Film", durationLabel: "1:05" },
      { youtubeId: "bwyUYf3BJ0k", title: "Resort tour, Vishram Village, Varkala", kind: "Review", guest: "whyshu", durationLabel: "20:46" },
    ],
  },
  "amritha-heritage-thiruvananthapuram": {
    googlePlaceId: "ChIJr1WAzLO7BTsRBk27dfs2lFI",
    videos: [
      { youtubeId: "fkddufSciTo", title: "Amritha Heritage, Thycaud, Thiruvananthapuram", kind: "Review", guest: "Chef Sunil K Nayar", durationLabel: "2:22" },
    ],
  },
  "hondaafushi-island-resort": {
    googlePlaceId: "ChIJUQSTE_9-PzsRpFOr73S8uMY",
    videos: [
      { youtubeId: "8aWa3Oo8xtU", title: "Hondaafushi Island Resort", kind: "Film", durationLabel: "1:01" },
      { youtubeId: "R0a7tPnNM_I", title: "Hondaafushi Island Resort: villa and island", kind: "Review", guest: "JuliaSlife", durationLabel: "18:14" },
      { youtubeId: "bQS2wC9h0Bw", title: "Hondaafushi Island Resort", kind: "Review", guest: "Balázs Morvay", durationLabel: "3:15" },
    ],
  },
  "filitheyo-island-resort": {
    googlePlaceId: "ChIJ38oQg2AURzsRZ3-hHvyh_OM",
    videos: [
      { youtubeId: "IAJ8X94XN5U", title: "Filitheyo Island Resort, 2026", kind: "Film", durationLabel: "1:51" },
      { youtubeId: "BuFgVY1-w4s", title: "Honeymoon at Filitheyo Island Resort", kind: "Review", guest: "brandi.travelandlifestyle", durationLabel: "7:36" },
      { youtubeId: "f97kMWlYwnU", title: "Filitheyo Island Resort, December 2025", kind: "Review", guest: "Glen Waldron", durationLabel: "25:49" },
    ],
  },
  "medhufushi-island-resort": {
    googlePlaceId: "ChIJqUdh5uR4ODsRMuwg35FlSSc",
    videos: [
      { youtubeId: "_NOPM74Noew", title: "Medhufushi Island Resort: water villa and beach villa", kind: "Review", guest: "Sonalika Mishra", durationLabel: "18:57" },
      { youtubeId: "GFFPC0sOpuY", title: "A villa stay at Medhufushi", kind: "Review", guest: "Reema Roy", durationLabel: "24:42" },
      { youtubeId: "kq9mBvcskMU", title: "Medhufushi: beach villa, water villa and water sports", kind: "Review", guest: "shagufta naz", durationLabel: "21:46" },
    ],
  },
  "canareef-resort-maldives": {
    googlePlaceId: "ChIJhfsBDlmctSQR2lTBGowTLq4",
    videos: [
      { youtubeId: "zD4KOCbyUgU", title: "Canareef Resort, Addu Atoll: a review", kind: "Review", guest: "Flying Vegan", durationLabel: "22:38" },
      { youtubeId: "eOISG1U0DUQ", title: "Inside a Jacuzzi villa at Canareef Resort", kind: "Review", guest: "MariaFromMaldives", durationLabel: "8:17" },
      { youtubeId: "UjaHYjCxuc4", title: "A day at Canareef Resort Maldives: full tour", kind: "Review", guest: "Destination with me", durationLabel: "31:28" },
    ],
  },
  "lotus-desaru-beach-resort": {
    googlePlaceId: "ChIJixCWlnlM2jER8OUqp5YF1fw",
    videos: [
      { youtubeId: "22oUKRTihfE", title: "Welcome to Lotus Desaru Beach Resort & Spa", kind: "Film", durationLabel: "1:24" },
      { youtubeId: "age6wALcWgE", title: "Lotus Desaru Beach Resort & Spa, Johor", kind: "Review", guest: "AditiPriya Vlogs", durationLabel: "15:46" },
      { youtubeId: "Iqy5C1faL_g", title: "Lotus Desaru: two bedrooms, the sea and the water park", kind: "Review", guest: "Jejak Cuti RF", durationLabel: "15:10" },
    ],
  },
  "torres-de-selma-catalonia": {
    googlePlaceId: "ChIJmc9N7XcNpBIRvvONLRSrUoU",
    videos: [
      { youtubeId: "PGWkd0CjFXM", title: "Torres de Selma, a hospitality film", kind: "Film", durationLabel: "3:34" },
      { youtubeId: "PhxKeiLq8KY", title: "Sights and sounds of Torres de Selma", kind: "Film" },
    ],
  },
};

export const reviewsFor = (slug: string): PropertyReviews => reviews[slug] ?? {};
