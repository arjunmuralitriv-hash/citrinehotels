# Sitemap — citrinehotels.com (captured 2026-11-30)

Sources: `/robots.txt` → `https://citrinehotels.com/wp-sitemap.xml` (WordPress core sitemap index, 9 sub-sitemaps, 79 URLs), plus every internal link found by crawling all pages (header/footer nav included). `www.citrinehotels.com` 301-redirects to `citrinehotels.com`. No other citrinehotels.com subdomain was linked anywhere.

Each page file is at `content/pages/<file>.md`. Status is the HTTP status of the final response. Header nav and footer are documented in `content/global.md`.

**Header navigation tree (as served):** Home · Our Story · Destinations ▾ (Wayanad › Wave Water Front Resort-Wayand · Calicut › Neelagiri Heritage-Calicut · Nelliampathi › Vanya Holiday Resort-Nelliampathi · Munnar › Anubhav Resort-Munnar · Vagamon › Le Crown Hotel-Vagamon · Kollam › Mango Lantern-Kollam · Varkala › Vishram Village-Varkala · Trivandrum › Amritha Heritage-Trivandrum [404] · Spain › TORRES de SELMA-Spain) · Blog · Contact · [Book Now → /rooms/]


## Primary site pages (linked from the live header navigation or homepage)

| URL | Status | `<title>` | Purpose | Notes | File |
|---|---|---|---|---|---|
| https://citrinehotels.com/ | 200 | Citrine Hotels | Homepage: hero, about-us intro, facilities, "Our Resorts" property cards, testimonials, rooms photo strip, blog teasers. | In nav (Home, logo). | `pages/home.md` |
| https://citrinehotels.com/our-story/ | 200 | Our Story – Citrine Hotels | Company story paragraph and "Meet the Team" (4 directors). | In nav. | `pages/our-story.md` |
| https://citrinehotels.com/blog/ | 200 | Blog – Citrine Hotels | Blog index listing the 3 posts, with sidebar (search, recent posts, archives, categories). | In nav. | `pages/blog.md` |
| https://citrinehotels.com/contact/ | 200 | Contact – Citrine Hotels | Contact form ("Start Contact With us") and embedded Google Map. No address/phone in body (those are in header/footer). | In nav. | `pages/contact.md` |
| https://citrinehotels.com/rooms/ | 200 | Rooms – Citrine Hotels | "Plan Your Stay" enquiry form only (no room listings). Target of the header "Book Now" button and homepage hero "Book Now". | Linked from Book Now. | `pages/rooms.md` |
| https://citrinehotels.com/vanya/ | 200 | vanya – Citrine Hotels | Stand-alone landing page "Vanya by Citrine" (rooms with rates, amenities, experiences, dining, nearby attractions, testimonial). Has its own embedded page shell. | In nav (Destinations › Nelliampathi).; identical body to /vanya | `pages/vanya.md` |
| https://citrinehotels.com/vanya | 200 after redirect → https://citrinehotels.com/vanya/ | vanya – Citrine Hotels | Same as /vanya/ — 301 redirect to trailing-slash URL (the nav links to this form). | REDIRECT → /vanya/; identical body to /vanya/ | `pages/vanya__no-trailing-slash.md` |

## Property listing pages (Directorist "directory/business" listings — the per-hotel pages)

| URL | Status | `<title>` | Purpose | Notes | File |
|---|---|---|---|---|---|
| https://citrinehotels.com/directory/business/wave-water-front-resort/ | 200 | Wave Water Front Resort-Wayanad | Citrine Hotels | Listing: Wave Water Front Resort-Wayanad (gallery, description, location, related listings). | Nav links here via ?at_biz_dir=wave-water-front-resort (served 200, canonical = this URL). | `pages/directory__business__wave-water-front-resort.md` |
| https://citrinehotels.com/directory/business/neelagiri-heritage/ | 200 | Neelagiri Heritage-Calicut | Citrine Hotels | Listing: Neelagiri Heritage-Calicut. | Nav via ?at_biz_dir=neelagiri-heritage. | `pages/directory__business__neelagiri-heritage.md` |
| https://citrinehotels.com/directory/business/vanya-holiday-resort/ | 200 | Vanya Holiday Resort | Citrine Hotels | Listing: Vanya Holiday Resort (Nelliampathi). | Linked from homepage card (nav goes to /vanya instead). | `pages/directory__business__vanya-holiday-resort.md` |
| https://citrinehotels.com/directory/business/anubhav-resort/ | 200 | Anubhav Resort-Munnar | Citrine Hotels | Listing: Anubhav Resort-Munnar. | Nav via ?at_biz_dir=anubhav-resort. | `pages/directory__business__anubhav-resort.md` |
| https://citrinehotels.com/directory/business/le-crown/ | 200 | Le Crown Hotel Vagamon-Munnar | Citrine Hotels | Listing: Le Crown Hotel Vagamon-Munnar. | In nav. | `pages/directory__business__le-crown.md` |
| https://citrinehotels.com/directory/business/mango-lantern/ | 200 | Mango Lantern | Citrine Hotels | Listing: Mango Lantern (Kollam). | Nav via ?at_biz_dir=mango-lantern. | `pages/directory__business__mango-lantern.md` |
| https://citrinehotels.com/directory/business/vishram-village/ | 200 | Vishram Village-Varkala | Citrine Hotels | Listing: Vishram Village-Varkala. | In nav. | `pages/directory__business__vishram-village.md` |
| https://citrinehotels.com/directory/business/torres-de-selma-eco-wellness-resort/ | 200 | TORRES de SELMA-Spain | Citrine Hotels | Listing: TORRES de SELMA-Spain. | In nav (Destinations › Spain). | `pages/directory__business__torres-de-selma-eco-wellness-resort.md` |
| https://citrinehotels.com/directory/business/lotus-desaru-beach-resort-spa/ | 200 | Lotus Desaru Beach Resort & Spa | Citrine Hotels | Listing: Lotus Desaru Beach Resort & Spa (Malaysia). | Not in nav; in sitemap and listing archives only. | `pages/directory__business__lotus-desaru-beach-resort-spa.md` |
| https://citrinehotels.com/directory/hotels/amritha-heritage-trivandrum/ | 404 | Page not found – Citrine Hotels | Intended listing for Amritha Heritage-Trivandrum. | 404 — linked from nav (Destinations › Trivandrum).; identical body to /2026/04/11/ | `pages/directory__hotels__amritha-heritage-trivandrum.md` |

## Blog posts and blog archives

| URL | Status | `<title>` | Purpose | Notes | File |
|---|---|---|---|---|---|
| https://citrinehotels.com/vanya-holiday-resort-nelliampathy-a-hidden-nature-retreat-in-kerala/ | 200 | Vanya Holiday Resort, Nelliampathy – A Hidden Nature Retreat in Kerala – Citrine Hotels | Blog post (14 Mar 2026, author SYAM). |  | `pages/vanya-holiday-resort-nelliampathy-a-hidden-nature-retreat-in-kerala.md` |
| https://citrinehotels.com/discover-coastal-relaxation-at-vishram-village-varkala/ | 200 | Discover Relaxation at Vishram Village, Varkala – Citrine Hotels | Blog post (14 Mar 2026, author SYAM). Slug says "coastal-relaxation", title says "Discover Relaxation". |  | `pages/discover-coastal-relaxation-at-vishram-village-varkala.md` |
| https://citrinehotels.com/why-citrine-hospitality-is-redefining-luxury-travel-experiences-in-india/ | 200 | Why Citrine Hospitality is Redefining Luxury Travel Experiences in India – Citrine Hotels | Blog post (23 Apr 2026, author vignesh). |  | `pages/why-citrine-hospitality-is-redefining-luxury-travel-experiences-in-india.md` |
| https://citrinehotels.com/category/resort-destinations/ | 200 | Resort Destinations – Citrine Hotels | Category archive — same 3 posts. | Archive/duplicate listing | `pages/category__resort-destinations.md` |
| https://citrinehotels.com/2026/04/ | 200 | April 2026 – Citrine Hotels | Month archive (1 post). | Archive | `pages/2026__04.md` |
| https://citrinehotels.com/2026/03/ | 200 | March 2026 – Citrine Hotels | Month archive (2 posts). | Archive | `pages/2026__03.md` |
| https://citrinehotels.com/2026/04/23/ | 200 | April 23, 2026 – Citrine Hotels | Day archive (1 post). | Archive | `pages/2026__04__23.md` |
| https://citrinehotels.com/2026/03/14/ | 200 | March 14, 2026 – Citrine Hotels | Day archive (2 posts). | Archive | `pages/2026__03__14.md` |
| https://citrinehotels.com/2026/04/11/ | 404 | Page not found – Citrine Hotels | Day archive linked from the listing-type archive (listing post dates). | 404; identical body to /directory/hotels/amritha-heritage-trivandrum/ | `pages/2026__04__11.md` |
| https://citrinehotels.com/author/admin/ | 200 | admin – Citrine Hotels | Author archive — "Nothing Found". | Archive | `pages/author__admin.md` |
| https://citrinehotels.com/author/syam/ | 200 | SYAM – Citrine Hotels | Author archive (2 posts). | Archive | `pages/author__syam.md` |
| https://citrinehotels.com/author/vignesh/ | 200 | vignesh – Citrine Hotels | Author archive (1 post). | Archive | `pages/author__vignesh.md` |

## Directory archives (Directorist plugin pages)

| URL | Status | `<title>` | Purpose | Notes | File |
|---|---|---|---|---|---|
| https://citrinehotels.com/all-listings/ | 200 | All Listings | Citrine Hotels | Listings archive; default view shows "0 Items Found / No listings found". | Plugin page | `pages/all-listings.md` |
| https://citrinehotels.com/all-listings/?directory_type=business | 200 | All Listings | Citrine Hotels | Same archive with the "Resort" tab selected: 9 items, page 1 of 2 (6 cards). Captured because the default view is empty. | Query-string variant | `pages/all-listings__directory_type-business.md` |
| https://citrinehotels.com/all-listings/page/2/?directory_type=business | 200 | All Listings | Citrine Hotels | Page 2 of the Resort tab: 3 cards (Lotus Desaru, Torres de Selma, Vishram Village). | Query-string variant | `pages/all-listings__page__2__directory_type-business.md` |
| https://citrinehotels.com/all-listings-2/ | 200 | Destinations | Citrine Hotels | Duplicate listings archive (title "Destinations | Citrine Hotels"); default view 0 items. | Duplicate of /all-listings/ (demo import) | `pages/all-listings-2.md` |
| https://citrinehotels.com/atbdp_listing_types/business/ | 200 | Resort – Citrine Hotels | Listing-type archive "Listing Directory: Resort" (blog-style list of all 9 listings). | Archive | `pages/atbdp_listing_types__business.md` |
| https://citrinehotels.com/single-location/wayanad/ | 200 | Wayanad | Citrine Hotels | Location archive; default view 0 items (1 item on ?directory_type=business). | Archive | `pages/single-location__wayanad.md` |
| https://citrinehotels.com/single-location/nelliampathi/ | 200 | Nelliampathi | Citrine Hotels | Location archive; default view 0 items. | Archive | `pages/single-location__nelliampathi.md` |
| https://citrinehotels.com/single-location/munnar/ | 200 | Munnar | Citrine Hotels | Location archive; default view 0 items. | Archive | `pages/single-location__munnar.md` |
| https://citrinehotels.com/single-location/vagamon/ | 200 | Vagamon | Citrine Hotels | Location archive; default view 0 items. | Archive | `pages/single-location__vagamon.md` |
| https://citrinehotels.com/single-location/kollam/ | 200 | Kollam | Citrine Hotels | Location archive; default view 0 items. | Archive | `pages/single-location__kollam.md` |
| https://citrinehotels.com/single-location/malaysia/ | 200 | Malaysia | Citrine Hotels | Location archive; default view 0 items. | Archive | `pages/single-location__malaysia.md` |
| https://citrinehotels.com/single-tag/hotels/ | 200 | Hotels | Citrine Hotels | Tag archive; default view 0 items. | Archive | `pages/single-tag__hotels.md` |
| https://citrinehotels.com/search-home/ | 200 | Search Home | Citrine Hotels | Directorist search form page. | Plugin page; identical body to /search-home-2/ | `pages/search-home.md` |
| https://citrinehotels.com/search-home-2/ | 200 | Search Home | Citrine Hotels | Duplicate of /search-home/. | DUPLICATE; identical body to /search-home/ | `pages/search-home-2.md` |
| https://citrinehotels.com/search-result/ | 200 | Search Result | Citrine Hotels | Directorist search results (empty). | Plugin page | `pages/search-result.md` |
| https://citrinehotels.com/search-result-2/ | 200 | Search Result | Citrine Hotels | Duplicate search results page. | Duplicate (demo import) | `pages/search-result-2.md` |
| https://citrinehotels.com/single-category/ | 200 | Single Category | Citrine Hotels | Directorist category page (empty). | Plugin page | `pages/single-category.md` |
| https://citrinehotels.com/single-category-2/ | 200 | Single Category | Citrine Hotels | Duplicate. | Duplicate (demo import) | `pages/single-category-2.md` |
| https://citrinehotels.com/single-location/ | 200 | Single Location | Citrine Hotels | Directorist location page (empty). | Plugin page | `pages/single-location.md` |
| https://citrinehotels.com/single-location-2/ | 200 | Single Location | Citrine Hotels | Duplicate. | Duplicate (demo import) | `pages/single-location-2.md` |
| https://citrinehotels.com/single-tag/ | 200 | | Citrine Hotels | Directorist tag page (empty; blank title). | Plugin page | `pages/single-tag.md` |
| https://citrinehotels.com/single-tag-2/ | 200 | | Citrine Hotels | Duplicate (blank title). | Duplicate (demo import) | `pages/single-tag-2.md` |
| https://citrinehotels.com/single-listing/ | 200 | Single Listing – Citrine Hotels | Empty "Single Listing" page. | Plugin page, empty | `pages/single-listing.md` |
| https://citrinehotels.com/add-listing/ | 200 | Add Listing | Citrine Hotels | Add listing (login required). | Plugin page; identical body to /add-listing-2/ | `pages/add-listing.md` |
| https://citrinehotels.com/add-listing-2/ | 200 | Add Listing | Citrine Hotels | Duplicate of /add-listing/. | DUPLICATE; identical body to /add-listing/ | `pages/add-listing-2.md` |
| https://citrinehotels.com/author-profile/ | 200 | Author Profile | Citrine Hotels | Author profile — "Nothing to show!". | Plugin page; identical body to /author-profile-2/ | `pages/author-profile.md` |
| https://citrinehotels.com/author-profile-2/ | 200 | Author Profile | Citrine Hotels | Duplicate of /author-profile/. | DUPLICATE; identical body to /author-profile/ | `pages/author-profile-2.md` |
| https://citrinehotels.com/sign-in/ | 200 | Sign In | Citrine Hotels | Directorist sign-in / register form. | Account page; identical body to /dashboard/, /sign-in-2/ | `pages/sign-in.md` |
| https://citrinehotels.com/sign-in-2/ | 200 | Sign In | Citrine Hotels | Duplicate of /sign-in/. | DUPLICATE; identical body to /dashboard/, /sign-in/ | `pages/sign-in-2.md` |
| https://citrinehotels.com/dashboard/ | 200 after redirect → https://citrinehotels.com/sign-in/ | Sign In | Citrine Hotels | Directorist dashboard; redirects to /sign-in/ when logged out. | REDIRECT → /sign-in/; identical body to /sign-in/, /sign-in-2/ | `pages/dashboard.md` |
| https://citrinehotels.com/dashboard-2/ | 200 | Dashboard | Citrine Hotels | Second dashboard page — "You need to be logged in…". | Duplicate (demo import) | `pages/dashboard-2.md` |

## WooCommerce / account pages (no shop is live)

| URL | Status | `<title>` | Purpose | Notes | File |
|---|---|---|---|---|---|
| https://citrinehotels.com/shop/ | 200 | Shop – Citrine Hotels | "Great things are on the horizon" coming-soon notice. | Plugin page | `pages/shop.md` |
| https://citrinehotels.com/shop-2/ | 200 | Shop – Citrine Hotels | Empty Shop page. | Duplicate (demo import) | `pages/shop-2.md` |
| https://citrinehotels.com/cart/ | 200 | Cart – Citrine Hotels | WooCommerce coming-soon notice. | Plugin page; identical body to /checkout/ | `pages/cart.md` |
| https://citrinehotels.com/checkout/ | 200 after redirect → https://citrinehotels.com/cart/ | Cart – Citrine Hotels | Redirects to /cart/. | REDIRECT → /cart/; identical body to /cart/ | `pages/checkout.md` |
| https://citrinehotels.com/cart-2/ | 200 | Cart – Citrine Hotels | "Your cart is currently empty!". | Duplicate (demo import) | `pages/cart-2.md` |
| https://citrinehotels.com/checkout-2/ | 200 | Checkout – Citrine Hotels | Empty checkout. | Duplicate (demo import) | `pages/checkout-2.md` |
| https://citrinehotels.com/my-account/ | 200 | My account – Citrine Hotels | WooCommerce login form. | Account page; identical body to /my-account-2/ | `pages/my-account.md` |
| https://citrinehotels.com/my-account-2/ | 200 | My account – Citrine Hotels | Duplicate of /my-account/. | DUPLICATE; identical body to /my-account/ | `pages/my-account-2.md` |
| https://citrinehotels.com/my-account/lost-password/ | 200 | Lost password – Citrine Hotels | Lost-password form. | Account page | `pages/my-account__lost-password.md` |

## Unlinked drafts / theme-demo pages still published

| URL | Status | `<title>` | Purpose | Notes | File |
|---|---|---|---|---|---|
| https://citrinehotels.com/about/ | 200 | About – Citrine Hotels | Page titled "About" mixing Citrine intro copy with Bookora theme demo content ($ offers, "Morvaya Sunset Villa", links to themexriver.com). No site header/footer. Not linked from nav. | Unlinked, demo content | `pages/about.md` |
| https://citrinehotels.com/vishram-village/ | 200 | Vishram Village – Citrine Hotels | Elementor page with heading "VISHRAM VILLAGE" and a small image gallery only. Not linked (nav goes to the directory listing). | Unlinked draft | `pages/vishram-village.md` |
| https://citrinehotels.com/gallery/ | 200 | Gallery – Citrine Hotels | Gallery page: heading "Vanya Holiday Resort" and 17 images whose files are hosted on new.sellbuylands.com. Not linked from nav. | Unlinked | `pages/gallery.md` |
| https://citrinehotels.com/new/ | 200 | new – Citrine Hotels | Draft landing page for Wave Water Front Resort (version 1). Not linked. | Unlinked draft | `pages/new.md` |
| https://citrinehotels.com/new1/ | 200 | new1 – Citrine Hotels | Draft landing page for Wave Water Front Resort (version 2). Not linked. | Unlinked draft | `pages/new1.md` |
| https://citrinehotels.com/home-2/ | 200 | Home 2 – Citrine Hotels | Bookora theme demo homepage 2 (demo copy). | Theme demo | `pages/home-2.md` |
| https://citrinehotels.com/home-3/ | 200 | Home 3 – Citrine Hotels | Bookora theme demo homepage 3 (demo copy). | Theme demo | `pages/home-3.md` |
| https://citrinehotels.com/service/ | 200 | Service – Citrine Hotels | Theme demo "Service" page. | Theme demo | `pages/service.md` |
| https://citrinehotels.com/project/ | 200 | Project – Citrine Hotels | Theme demo "Project" page (Morvaya Sunset Villa cards). | Theme demo | `pages/project.md` |
| https://citrinehotels.com/team/ | 200 | Team – Citrine Hotels | Theme demo "Team" page (placeholder names). | Theme demo | `pages/team.md` |
| https://citrinehotels.com/testimonial/ | 200 | Testimonial – Citrine Hotels | Testimonials page (Citrine guest quotes, incl. one not on homepage). | Unlinked | `pages/testimonial.md` |
| https://citrinehotels.com/pricing/ | 200 | Pricing – Citrine Hotels | Theme demo pricing plans in USD. | Theme demo | `pages/pricing.md` |
| https://citrinehotels.com/sample-page/ | 200 | Sample Page – Citrine Hotels | WordPress default "Sample Page". | WP default | `pages/sample-page.md` |
| https://citrinehotels.com/sample-page-2/ | 200 | Sample Page – Citrine Hotels | Second copy of WordPress "Sample Page". | WP default (duplicate) | `pages/sample-page-2.md` |

## Elementor header/footer templates exposed as public URLs

| URL | Status | `<title>` | Purpose | Notes | File |
|---|---|---|---|---|---|
| https://citrinehotels.com/bookora_template/header-1/ | 200 | Header 1 – Citrine Hotels | Header template in use site-wide (Elementor 777). | Template | `pages/bookora_template__header-1.md` |
| https://citrinehotels.com/bookora_template/footer-1/ | 200 | Footer 1 – Citrine Hotels | Footer template in use site-wide (Elementor 244). | Template | `pages/bookora_template__footer-1.md` |
| https://citrinehotels.com/bookora_template/header-2/ | 200 | Header 2 – Citrine Hotels | Unused header variant (465), used by /home-2/. | Template; identical body to header-3; identical body to /bookora_template/header-3/ | `pages/bookora_template__header-2.md` |
| https://citrinehotels.com/bookora_template/header-3/ | 200 | Header 3 – Citrine Hotels | Unused header variant (797), used by /home-3/. | Template; identical body to header-2; identical body to /bookora_template/header-2/ | `pages/bookora_template__header-3.md` |
| https://citrinehotels.com/bookora_template/footer-2/ | 200 | Footer 2 – Citrine Hotels | Footer variant (704) with theme placeholder contacts, used by /home-2/. | Template | `pages/bookora_template__footer-2.md` |

## Directorist "Hotels" and "Restaurant" tab variants (`?directory_type=hotels|restaurant`)

Every Directorist archive page offers Hotels / Resort / Restaurant tabs. All Hotels and Restaurant variants linked from the archives were captured (34 URLs). Every one returns 200 with "0 Items Found" and "No listings found": all 9 listings on the site are of type "Resort" (`business`). Their bodies differ from the default archive view only in the selected tab and the filter fields shown.

| URL | Status | `<title>` | Items | File |
|---|---|---|---|---|
| https://citrinehotels.com/all-listings-2/?directory_type=hotels | 200 | Destinations | Citrine Hotels | 0 | `pages/all-listings-2__directory_type-hotels.md` |
| https://citrinehotels.com/all-listings-2/?directory_type=restaurant | 200 | Destinations | Citrine Hotels | 0 | `pages/all-listings-2__directory_type-restaurant.md` |
| https://citrinehotels.com/all-listings/?directory_type=hotels | 200 | All Listings | Citrine Hotels | 0 | `pages/all-listings__directory_type-hotels.md` |
| https://citrinehotels.com/all-listings/?directory_type=restaurant | 200 | All Listings | Citrine Hotels | 0 | `pages/all-listings__directory_type-restaurant.md` |
| https://citrinehotels.com/search-result-2/?directory_type=hotels | 200 | Search Result | Citrine Hotels | 0 | `pages/search-result-2__directory_type-hotels.md` |
| https://citrinehotels.com/search-result-2/?directory_type=restaurant | 200 | Search Result | Citrine Hotels | 0 | `pages/search-result-2__directory_type-restaurant.md` |
| https://citrinehotels.com/search-result/?directory_type=hotels | 200 | Search Result | Citrine Hotels | 0 | `pages/search-result__directory_type-hotels.md` |
| https://citrinehotels.com/search-result/?directory_type=restaurant | 200 | Search Result | Citrine Hotels | 0 | `pages/search-result__directory_type-restaurant.md` |
| https://citrinehotels.com/single-category-2/?directory_type=hotels | 200 | Single Category | Citrine Hotels | 0 | `pages/single-category-2__directory_type-hotels.md` |
| https://citrinehotels.com/single-category-2/?directory_type=restaurant | 200 | Single Category | Citrine Hotels | 0 | `pages/single-category-2__directory_type-restaurant.md` |
| https://citrinehotels.com/single-category/?directory_type=hotels | 200 | Single Category | Citrine Hotels | 0 | `pages/single-category__directory_type-hotels.md` |
| https://citrinehotels.com/single-category/?directory_type=restaurant | 200 | Single Category | Citrine Hotels | 0 | `pages/single-category__directory_type-restaurant.md` |
| https://citrinehotels.com/single-location-2/?directory_type=hotels | 200 | Single Location | Citrine Hotels | 0 | `pages/single-location-2__directory_type-hotels.md` |
| https://citrinehotels.com/single-location-2/?directory_type=restaurant | 200 | Single Location | Citrine Hotels | 0 | `pages/single-location-2__directory_type-restaurant.md` |
| https://citrinehotels.com/single-location/?directory_type=hotels | 200 | Single Location | Citrine Hotels | 0 | `pages/single-location__directory_type-hotels.md` |
| https://citrinehotels.com/single-location/?directory_type=restaurant | 200 | Single Location | Citrine Hotels | 0 | `pages/single-location__directory_type-restaurant.md` |
| https://citrinehotels.com/single-location/kollam/?directory_type=hotels | 200 | Kollam | Citrine Hotels | 0 | `pages/single-location__kollam__directory_type-hotels.md` |
| https://citrinehotels.com/single-location/kollam/?directory_type=restaurant | 200 | Kollam | Citrine Hotels | 0 | `pages/single-location__kollam__directory_type-restaurant.md` |
| https://citrinehotels.com/single-location/malaysia/?directory_type=hotels | 200 | Malaysia | Citrine Hotels | 0 | `pages/single-location__malaysia__directory_type-hotels.md` |
| https://citrinehotels.com/single-location/malaysia/?directory_type=restaurant | 200 | Malaysia | Citrine Hotels | 0 | `pages/single-location__malaysia__directory_type-restaurant.md` |
| https://citrinehotels.com/single-location/munnar/?directory_type=hotels | 200 | Munnar | Citrine Hotels | 0 | `pages/single-location__munnar__directory_type-hotels.md` |
| https://citrinehotels.com/single-location/munnar/?directory_type=restaurant | 200 | Munnar | Citrine Hotels | 0 | `pages/single-location__munnar__directory_type-restaurant.md` |
| https://citrinehotels.com/single-location/nelliampathi/?directory_type=hotels | 200 | Nelliampathi | Citrine Hotels | 0 | `pages/single-location__nelliampathi__directory_type-hotels.md` |
| https://citrinehotels.com/single-location/nelliampathi/?directory_type=restaurant | 200 | Nelliampathi | Citrine Hotels | 0 | `pages/single-location__nelliampathi__directory_type-restaurant.md` |
| https://citrinehotels.com/single-location/vagamon/?directory_type=hotels | 200 | Vagamon | Citrine Hotels | 0 | `pages/single-location__vagamon__directory_type-hotels.md` |
| https://citrinehotels.com/single-location/vagamon/?directory_type=restaurant | 200 | Vagamon | Citrine Hotels | 0 | `pages/single-location__vagamon__directory_type-restaurant.md` |
| https://citrinehotels.com/single-location/wayanad/?directory_type=hotels | 200 | Wayanad | Citrine Hotels | 0 | `pages/single-location__wayanad__directory_type-hotels.md` |
| https://citrinehotels.com/single-location/wayanad/?directory_type=restaurant | 200 | Wayanad | Citrine Hotels | 0 | `pages/single-location__wayanad__directory_type-restaurant.md` |
| https://citrinehotels.com/single-tag-2/?directory_type=hotels | 200 | | Citrine Hotels | 0 | `pages/single-tag-2__directory_type-hotels.md` |
| https://citrinehotels.com/single-tag-2/?directory_type=restaurant | 200 | | Citrine Hotels | 0 | `pages/single-tag-2__directory_type-restaurant.md` |
| https://citrinehotels.com/single-tag/?directory_type=hotels | 200 | | Citrine Hotels | 0 | `pages/single-tag__directory_type-hotels.md` |
| https://citrinehotels.com/single-tag/?directory_type=restaurant | 200 | | Citrine Hotels | 0 | `pages/single-tag__directory_type-restaurant.md` |
| https://citrinehotels.com/single-tag/hotels/?directory_type=hotels | 200 | Hotels | Citrine Hotels | 0 | `pages/single-tag__hotels__directory_type-hotels.md` |
| https://citrinehotels.com/single-tag/hotels/?directory_type=restaurant | 200 | Hotels | Citrine Hotels | 0 | `pages/single-tag__hotels__directory_type-restaurant.md` |

## Discovered but not separately captured

- `https://citrinehotels.com/?at_biz_dir=<slug>` (4 nav links: wave-water-front-resort, neelagiri-heritage, anubhav-resort, mango-lantern) — serve the same listing content with HTTP 200 (no redirect); canonical points to `/directory/business/<slug>/`. Content captured under the canonical URL.
- Directorist view variants `?view=grid|list|map` on every archive page (≈40 URLs; layout toggles of the same results) and `?directory_type=business` on archives other than `/all-listings/` (same listings, filtered by location/tag). `/all-listings/?directory_type=business` (pages 1–2) and all `?directory_type=hotels|restaurant` variants were captured (sections above).
- `https://citrinehotels.com/sign-in/?redirect=…&scope=review` — the "Login to Write Your Review" link on each listing (login form; not followed).
- Directorist location taxonomy terms that exist in the nav as labels but have no archive URL in the sitemap: Calicut, Varkala, Trivandrum, Spain (nav items link to `#`).

