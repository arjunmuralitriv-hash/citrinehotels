/**
 * The old WordPress site's real addresses (content/REPORT.md, content/sitemap.md) and the page that replaces each one,
 * so their rankings and links carry over when citrinehotels.com moves here. Theme-demo, shop and plugin pages are left
 * out on purpose: they 404. Every target must be a page that exists (lib/redirects.test.ts).
 */
export const oldSiteRedirects: Record<string, string> = {
  // property listings
  "/directory/business/anubhav-resort": "/stays/anubhav-resort-munnar",
  "/directory/business/le-crown": "/stays/le-crown-hotel-vagamon",
  "/directory/business/lotus-desaru-beach-resort-spa": "/stays/lotus-desaru-beach-resort",
  "/directory/business/mango-lantern": "/stays/mango-lantern-kollam",
  "/directory/business/neelagiri-heritage": "/stays/neelagiri-heritage-calicut",
  "/directory/business/torres-de-selma-eco-wellness-resort": "/stays/torres-de-selma-catalonia",
  "/directory/business/vanya-holiday-resort": "/stays/vanya-nelliampathi",
  "/directory/business/vishram-village": "/stays/vishram-village-varkala",
  "/directory/business/wave-water-front-resort": "/stays/wave-water-front-resort-wayanad",
  "/directory/hotels/amritha-heritage-trivandrum": "/stays/amritha-heritage-thiruvananthapuram",
  // a place's own page and drafts of one
  "/vanya": "/stays/vanya-nelliampathi",
  "/vishram-village": "/stays/vishram-village-varkala",
  "/rooms": "/stays/vishram-village-varkala",
  "/new": "/stays/wave-water-front-resort-wayanad",
  "/new1": "/stays/wave-water-front-resort-wayanad",
  // location pages, one place each
  "/single-location/munnar": "/stays/anubhav-resort-munnar",
  "/single-location/kollam": "/stays/mango-lantern-kollam",
  "/single-location/nelliampathi": "/stays/vanya-nelliampathi",
  "/single-location/vagamon": "/stays/le-crown-hotel-vagamon",
  "/single-location/wayanad": "/stays/wave-water-front-resort-wayanad",
  "/single-location/malaysia": "/stays/lotus-desaru-beach-resort",
  // blog posts, to the page on the same subject
  "/discover-coastal-relaxation-at-vishram-village-varkala": "/stays/vishram-village-varkala",
  "/vanya-holiday-resort-nelliampathy-a-hidden-nature-retreat-in-kerala": "/stays/vanya-nelliampathi",
  "/why-citrine-hospitality-is-redefining-luxury-travel-experiences-in-india": "/our-story",
  // company pages
  "/about": "/our-story",
  "/team": "/our-team",
  "/contact": "/",
  "/gallery": "/",
  "/testimonial": "/",
  "/blog": "/",
  // the old Corporate and Offsites page (copy/pages/meetings-and-events.md)
  "/corporate-offsites": "/weddings-and-events/meetings",
};
