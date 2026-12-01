# Capture report — citrinehotels.com (captured 2026-11-30)

## What was captured

| Deliverable | Contents |
|---|---|
| `sitemap.md` | All 122 captured URLs grouped by role, with HTTP status, `<title>`, purpose, and flags for 404 / redirect / duplicate / theme-demo pages, plus the URLs discovered but not captured separately. |
| `pages/*.md` | 122 files, one per captured URL: URL, status, redirect chain, `<title>`, meta description, og tags, canonical, H1s, the full body copy in page order with headings at their original levels, forms, images and links inline, then a CTA list and pattern-matched structured facts. Header and footer are left out of each page file and recorded once in `global.md`. |
| `properties.md` | Fact sheets for the 10 properties named on the site (9 listings plus Amritha Heritage, which is 404). Each fact cites its source page. |
| `images.csv` | 556 rows: page URL, image URL, alt text, placement. Covers `<img>` tags (lazy-load `data-src` resolved), inline `background-image` styles and `data-background` attributes. Deduplicated within each page. URLs only; no image files were downloaded. |
| `global.md` | Header, navigation tree, footer, logos, colours, fonts, social links, booking path, contact/map, legal-text locations, site-wide meta, and outbound links. |

Page counts:
- 79 URLs in the WordPress sitemap, plus 7 found only by crawling links (`/vanya` without trailing slash, the Amritha 404, `/my-account/lost-password/`, and four date archives).
- 2 query-string views added on purpose: `/all-listings/?directory_type=business`, pages 1 and 2. These are the only views that list the properties, because the default archive views show "0 Items Found".
- 34 Directorist "Hotels" and "Restaurant" tab views (`?directory_type=hotels|restaurant` on all 17 archive pages), added on request. All return 200 with "0 Items Found".
- Total: 122 captured URLs. 120 returned 200 and 2 returned 404.
- Of the 86 that returned 200, 3 arrived by redirect: `/vanya` (301 to `/vanya/`), `/dashboard/` (302 to `/sign-in/`) and `/checkout/` (302 to `/cart/`).

Roughly 20 of the 122 pages carry real Citrine content: home, our-story, blog plus 3 posts, contact, rooms, vanya, 9 listings, gallery, vishram-village, new, new1, testimonial. The rest are plugin utility pages (Directorist, WooCommerce), theme-demo pages, duplicates or archives. They were all captured anyway, because they are publicly reachable.

## Method
- Discovery:
  - `robots.txt` led to `wp-sitemap.xml` (9 sub-sitemaps).
  - A breadth-first crawl of every internal link on citrinehotels.com. `www.` and `http://` both 301 to `https://citrinehotels.com/`.
  - No other citrinehotels.com subdomain is linked anywhere.
  - URLs with query strings were recorded but not crawled. They are Directorist filter, sort and view variants (about 115), and the crawler had started to explode on them.
- Extraction: from the server-rendered HTML (plain HTTP GET), with a custom HTML-to-text walker that keeps document order.
- JavaScript check: the site is WordPress + Elementor and renders on the server. These pages were loaded in a real browser and the rendered text compared with the static capture: `/`, `/about/`, `/gallery/`, `/rooms/`, `/vanya/`, `/vishram-village/`, `/all-listings-2/`, `/directory/business/vishram-village/`. The text matched in every case. One JS-only detail was found and handled: counter numbers ("24+", "1.2k+" and similar) are stored in `data-count` attributes and animated by JS. The extractor writes those target values in.
- Nothing was submitted, booked or signed into, and no cookie banner appeared. Forms are recorded as field lists only.

## Not captured, or uncertain
1. **Iframe content**: Google Maps embeds on `/contact/` and in footer-2 were not captured beyond their URLs.
2. **Images were not downloaded.** Full-size gallery images on `/gallery/` and one blog image are hosted on another domain, `new.sellbuylands.com`. Only their URLs are recorded.
3. **Query-string variants**: all 34 `?directory_type=hotels|restaurant` views were captured, and every one is empty ("0 Items Found"). The "Hotels" view is identical to the default archive view apart from link URLs. The "Restaurant" view shows a different filter panel: Distance, Meals (Breakfast, Dinner, Lunch, Snacks), Special Diets (Vegetarian Friendly, Gluten Free Options, Vegan Options, Halal), "$" pricing, and a category select (Cafe, Casual Dining, Fast Food, Fine Dining). Not captured: `?view=grid|list|map` layout toggles (about 40 URLs), and `?directory_type=business` on archives other than `/all-listings/`. `?at_biz_dir=<slug>` nav URLs serve the same listing as the canonical `/directory/business/<slug>/` URL and were not saved twice.
4. **Login-gated pages**: `/dashboard/`, `/add-listing/`, the "Login to Write Your Review" target and the WooCommerce account pages show login forms only. Nothing behind login was viewed.
5. **Slider and marquee duplicates**: testimonial and room-image sliders repeat items in the markup. The page files keep the copy as served, repeats included. `images.csv` drops exact repeats within a page.
6. **Placement column in `images.csv`** comes from a heuristic: it is inferred from the CSS class names around each image ("slider", "gallery", "room card", and so on). Treat it as indicative, not authoritative.
7. **Pattern-matched "structured facts"** at the bottom of each page file are a regex pass over the copy. The body text above them is authoritative.
8. **Dynamic values** such as listing view counters (for example "450", "903") and post dates will change over time.
9. **Fonts and colours** come from the CSS, not from a visual audit of rendered elements.
10. **No PDFs** are linked anywhere on the site.

## Observations about the live site (recorded, not corrected)

### Broken links and placeholders
- Nav item **"Amritha Heritage-Trivandrum"** links to `/directory/hotels/amritha-heritage-trivandrum/`, which returns **404**. No Amritha listing exists anywhere on the site.
- `/2026/04/11/` returns 404 but is linked from `/atbdp_listing_types/business/` (the listing post dates).
- Linked to `#`:
  - All footer "Quick Links" (About Us, Hotel Classic, Contact Us, Pricing plan, Our Services) and all "Guest Services" links.
  - Homepage "View More" under "Explore Our Elegant Rooms".
  - `/new/` and `/new1/` booking buttons.
- `/rooms/` "Plan Your Stay" link points to the placeholder `https://yourdomain.com/property-enquiry/?property=Vishram%20Village`.
- The `/rooms/` enquiry "Send Enquiry" button opens WhatsApp to 917356777860. The script comment says "// Replace with Client WhatsApp Number". 917356777860 is the same number as the footer's +91 73567 77860.
- `/sample-page/` links to `https://new.sellbuylands.com/wp-admin/`. Gallery full-size images and a blog image are served from `new.sellbuylands.com`. This suggests the site was built on, or copied from, that domain.
- Theme-demo links to `https://themexriver.com/wp/bookora/…` appear on `/about/`, `/home-2/`, `/home-3/`, `/project/` and `/pricing/`. There are 66 image references to themexriver.com.
- On blog posts, the LinkedIn share icon links to a twitter.com share URL.

### Theme-demo and duplicate pages are live and indexable (all listed in the sitemap)
- **Bookora theme demo content:**
  - `/home-2/` and `/home-3/`: "Welcome To Our Bookora", "Morvaya Sunset Villa", "// Bali 1830 Reviews", "Improving homes with expert craftsmanship for years".
  - `/service/`, `/project/`.
  - `/team/`: placeholder people "Darlene Robertson – Librarian", "Marvin McKinney – Dog Trainer" and others.
  - `/pricing/`: USD prices such as "$169.99", "$249.99".
- `/about/` (title "About") mixes Citrine copy with demo "Special Offers" at "$79.00 $49.00", "Morvaya Sunset Villa" and themexriver links. It has no site header or footer and no link points to it. The nav uses "Our Story" instead.
- WordPress default "Sample Page" is published twice (`/sample-page/`, `/sample-page-2/`).
- Directorist and WooCommerce pages are duplicated with a `-2` suffix: search-home, search-result, single-category, single-location, single-tag, add-listing, author-profile, dashboard, sign-in, all-listings, shop, cart, checkout, my-account.
- Elementor header/footer templates are publicly reachable at `/bookora_template/…`. Footer-2 carries theme placeholder contacts: "(303) 555-0105", "bwcarty@yahoo.com", "leviathan@yahoo.com", "Copyright @ 2026 Bookora".
- Draft or unlinked Citrine pages are also public:
  - `/new/` and `/new1/`: two different drafts of a Wave Water Front Resort landing page.
  - `/vishram-village/`: heading and images only.
  - `/gallery/`.
  - `/testimonial/`.
- Directorist filters on listing archives show real-estate fields ("Beds", "Bathrooms", "Garages", "Area (sqr ft)", "School") and "$" price ranges. Every archive offers "Hotels" and "Restaurant" tabs that list nothing: all 9 listings are of type "Resort". The Restaurant tab has demo restaurant filters (Meals, Special Diets, Cafe / Fast Food categories).
- **Meta description**: 116 of 122 pages use the theme tagline "Hotel Booking WordPress Theme". The homepage has no specific meta description. The site has no favicon.

### Inconsistent names and labels
- **Wave**:
  - Nav reads "Wave Water Front Resort-**Wayand**" (sic). The listing H1 is "Wave Water Front Resort-Wayanad".
  - The listing description calls it "**The Wave Lakeview Resort & Spa** by Citrine".
  - `/new/`, `/new1/` and the blog use "Wave Water Front Resort".
- **Le Crown**: the listing and homepage title it "Le Crown Hotel **Vagamon-Munnar**", but its location is Vagamon. Nav says "Le Crown Hotel-Vagamon" and the blog says "Le Crown Hotel Vagamon".
- **Vanya**:
  - Names: "Vanya Holiday Resort", "Vanya Holiday Resort-Nelliampathi", "Vanya by Citrine", "Vanya".
  - Place spellings: "Nelliampathi", "Nelliampathy" (blog title) and "Nelliyampathy" (blog body).
  - The nav sends Vanya to the `/vanya/` landing page. The homepage card sends it to the directory listing.
- **Mango Lantern**: "Mango Lantern", "Mango Lantern-Kollam", "Mango Lantern Resort by Citrine". The listing's address field reads only "mango lantern".
- **Anubhav**: the address reads "**Munnars**, Devikulam, Idukki, Kerala, India".
- **TORRES de SELMA** is labelled "Spain" in the nav and H1. Its "Get Directions" coordinates (10.3528744, 76.5120396) are in Kerala, India. The description gives no country.
- **Company name variants**:
  - "Citrine Hospitality Ventures pvt.ltd." (footer)
  - "Citrine Hospitality Ventures Pvt. Ltd." (Our Story, blog)
  - "Citrine Hospitality Pvt Ltd" (testimonial)
  - "Citrine Hotels and Resorts" / "Citrine Hotels & Resorts"
  - "Citrine Hospitality"
  - Page `<title>`s use "Citrine Hotels".
- **Copyright years differ**: the footer says "Copyright @ 2025". `/new/` says "© 2026 Citrine Hospitality. All Rights Reserved." and `/new1/` says "© 2026 Wave Water Front Resort • Managed by Citrine Hospitality".
- **Instagram**: the header links `instagram.com/citrine_hospitality/` and the footer links `instagram.com/citrinehotels/`. These are two different handles.
- Blog post slug `discover-coastal-relaxation-at-vishram-village-varkala` does not match its title, "Discover Relaxation at Vishram Village, Varkala".

### Phone numbers and contacts
- The toll-free number is written two ways: "1800 2020 166" in the header and "TOLL FREE 18002020166" in the footer.
- The three mobile numbers +91 73567 77860, 77861 and 77862 appear only in the footer. None of the phone numbers or the email is a clickable `tel:`/`mailto:` link.
- No property-specific phone or email is shown for any Indian property. The only property phone is Lotus Desaru: "+607 – 884 2800". It appears on the listing card and in the map pop-up data, not in the listing's body text.
- The company has no street address anywhere, only "Trivandrum Kerala". The contact-page map searches the company name.

### Content quality issues (copied as-is into the page files)
- Homepage testimonials are cut off mid-word: "…stunning mountain sce" (VINOD PILLAI) and "…and the whole experience" (DR. SHYAM). Some quotes have opening quotation marks without closing ones.
- Job-title typos: "REAL ESTATE **DEVLOPER**" (homepage) and "SOFTWARE **DEVLOPER**" (`/testimonial/`).
- The homepage "Destination Stories" intro is garbled: "Experience world-class hospitality where luxury, comfort, aExperience the perfect blend of modern luxury and warm hospitality. Our hotel offers elegant rooms, elegance come together for an unforgettable hotel stay."
- The homepage feature list reads "Weddings Events" (no separator).
- The homepage has three `<h1>` elements: "Experience Responsible Hospitality", "Explore Our Elegant Rooms", "Destination Stories". Blog posts and most listing archives have no H1.
- `/vanya/`, `/new/` and `/new1/` contain a stray visible word "html" and an embedded document title. Full HTML documents appear to have been pasted into an Elementor HTML widget.
- All 7 homepage property cards say "From / Price on request/Night". The only prices anywhere on the site are on `/vanya/` (₹6,500–₹8,500 "Special Rate") and on theme-demo pages (USD).
- The homepage "Our Resorts" shows 7 properties. It leaves out TORRES de SELMA and Lotus Desaru, which have listings, and Amritha Heritage. The nav lists 9 properties, Lotus excluded. The directory holds 9 listings, Amritha excluded.

### Facts that may conflict
- **`/vanya/` "Explore Around"** lists Athirappilly Falls 35 km, Top Station 28 km, Munnar Town 40 km, Mattupetty Dam 45 km, Eravikulam Park 50 km and Tea Gardens 30 km. The same page places the resort in "Nelliampathi, Palakkad". Top Station, Mattupetty and Eravikulam are Munnar-area sights, so these distances look like they belong to another property (geographic note; not verified against outside sources).
- **`/vanya/` statistics** ("25+ Unique Stays", "10K+ Happy Guests", "50+ Experiences", "4.8/5 Guest Rating") are stated for "Citrine Hotels" on a single-property page. Elsewhere the site lists 9–10 properties.
- **Lotus Desaru** has its own description ("793 apartments, suites & penthouses", "25 acres") but no nav entry and no homepage card. Its relationship to Citrine is not stated.
- **Testimonial authorship**: "Beautiful resort with stunning waterfront views…" (DR. SHYAM) names no property. "One of the best heritage stays in Kozhikode…" (RAHMAN) implies Neelagiri Heritage but does not name it.
- **Vishram Village**: the listing says "about four kilometres from Varkala". The blog says "Located near this beautiful seaside town". These are compatible, but the listing gives no address.

### Missing content a new site will likely need (stated as gaps only)
- Check-in and check-out times: not stated for any property.
- Room categories: only Vanya (3 categories) has them.
- Room sizes, room counts (except Lotus's 793 units), occupancy and bed types: largely absent.
- Event spaces and capacities: none stated. Only "Conference Hall" appears in Vanya's amenity list.
- Dining outlet names: none.
- Policies (privacy, terms, cancellation, cookies): no pages exist.
- No careers, offers, weddings, meetings or press pages exist.
