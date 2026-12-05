# Amritha Heritage, Thiruvananthapuram: web research (2026-12-05)

Adds to `amritha-heritage.md`, the client's brochure and update. It covers only facts that are new or that conflict with the brochure. The brochure and the client update still win unless the client confirms otherwise. Prices and review text are left out on purpose: the official site shows rates, and the project never shows them.

## Sources

| Tag | Source | Trust | Notes |
|---|---|---|---|
| [W-home] | https://amrithaheritage.com/ | Official | Fetched 2026-12-05. Next.js site, "Website by TAKE OVER". `www.` redirects to the bare domain. |
| [W-rooms] | https://amrithaheritage.com/rooms | Official | |
| [W-room:x] | https://amrithaheritage.com/rooms/{royals-chamber, magistrates-chamber, collectors-chamber, the-residency, the-plantation} | Official | One page per room |
| [W-events] | https://amrithaheritage.com/events | Official | |
| [W-story] | https://amrithaheritage.com/our-story | Official | |
| [W-contact] | https://amrithaheritage.com/contact | Official | |
| [W-around] | https://amrithaheritage.com/around-us | Official | Sightseeing guide. Its photos are Wikimedia Commons (credited), not of the property. |
| [W-station] / [W-temple] | https://amrithaheritage.com/hotels-near-trivandrum-railway-station, https://amrithaheritage.com/hotels-near-padmanabhaswamy-temple | Official | SEO landing pages |
| [W-gallery] | https://amrithaheritage.com/gallery/rooms | Official | `/gallery/restaurant` is in the sitemap but returned a 308 redirect and was not read. |
| [W-ld] | JSON-LD `Hotel` schema embedded in every official page | Official | |
| [K-contact] / [K-about] | https://kohinoorrestaurantamritha.in/contact, https://kohinoorrestaurantamritha.in/about | Official (restaurant) | `/menu` was not fetched; it has prices. |
| [HBI] | https://hospitalitybizindia.com/?p=27041 | Press | "Historic 120-Year-Old Mansion Transformed into Amritha Heritage Hotel", 2024-11-11, credits The Hindu |
| [MBH] | https://www.myboutiquehotel.com/en/boutique-hotels-trivandrum/amritha-heritage.html | Lower trust (aggregator) | |
| [BKG-s] | Booking.com listing https://www.booking.com/hotel/in/amritha-heritage.html | Lower trust; seen only as a search-result summary | The page returned no content to automated fetching. |

Not reached: Booking.com (empty to automated fetching), webjosh.com (down for maintenance), Google Business profile (not readable by fetch; the official site's map link is https://maps.app.goo.gl/RPgdGcdreFvVMtwo7). Searches found no Instagram or Facebook page, and none is linked from the official site. MakeMyTrip, Tripadvisor and Agoda listings did not appear in search and were not tried directly.

## Identity, address and contact

| Fact | Value | Source |
|---|---|---|
| Address as the property states it | Amritha Heritage, Thycaud, Thiruvananthapuram – 695014, Kerala, India | [W-contact], [W-ld] |
| Street address (aggregator) | 28, Thycaud, TC 28/736/1, Mettukkada, Trivandrum 695014 | [MBH], [BKG-s] (lower trust) |
| Coordinates | 8.489801, 76.9581736 | [W-ld] `geo` |
| Google Maps link | https://maps.app.goo.gl/RPgdGcdreFvVMtwo7 | [W-home], [W-ld] `hasMap` |
| Property phone and WhatsApp | +91 96335 55199 (wa.me/919633555199). "Reception answers the phone and WhatsApp during the day." | [W-contact] |
| Email | None published on the official site | [W-contact] |
| Alternate spellings used in its schema | Amrita Heritage, Amrutha Heritage, Amirtha Heritage | [W-ld] |
| Room count | 5 (`numberOfRooms: 5`) | [W-ld], [W-story] |
| Booking engine | ResAvenue (`regCode=TTEA0622`). Not needed by us: we take enquiries only. | [W-home] |
| Restaurant website | https://kohinoorrestaurantamritha.in | [W-home], [W-ld] |
| Event enquiries | "send the enquiry through WhatsApp and the team will come back with availability and packages" | [W-contact] |
| Role statement | The official site does not mention Citrine anywhere. | all [W-*] pages |

## Rooms

All rooms list air conditioning, free Wi-Fi, a smart TV and an en-suite bathroom. The rooms page states "Check-in from 12:00 PM onwards. Check-out by 11:00 AM." [W-rooms]

| Room | Class | Room / bathroom size | Sleeps | Bed (amenity list) | Key features (site wording) | Other amenities | Source |
|---|---|---|---|---|---|---|---|
| Royal's Chamber | Deluxe | 194 / 94 sq ft | 2 | "King Size Bed" (the photo alt and the brochure both say twin beds; see conflicts) | Colonial Style, Period Furniture, Natural Lighting, Complimentary Breakfast | Tea/coffee maker | [W-room:royals-chamber] |
| The Magistrate's Chamber | Deluxe | 287 / 55 sq ft | 3 | "King Bed + Sofa Bed" (alt: teak four-poster) | Lounge Space, Work Area, Premium Amenities | Tea/coffee maker, work desk | [W-room:magistrates-chamber] |
| The Collector's Chamber | Deluxe | 270 / 86 sq ft | 2 | "King Size Bed" (alt: teak bed and a carved wooden day bed) | Classic Wooden Decor, Traditional Artwork, Complimentary Breakfast, City View | Minibar | [W-room:collectors-chamber] |
| The Residency | Deluxe | 270 / 50 sq ft | 3 | "King Size Bed" (alt: carved sunburst headboard) | Spacious Layout, Quiet Wing, Premium Bedding, Desk & Seating Area | none listed | [W-room:the-residency] |
| The Plantation | Executive | 146 / 67 sq ft | 2 | "King Size Bed" (alt: carved teak bed) | Heritage Design, Natural Lighting, Complimentary Breakfast, Garden Views | Minibar | [W-room:the-plantation] |

Hotel services listed on every room page: Valet Parking, Multi Cuisine Restaurant, Landscaped Garden & Lawn, Room Service, Complimentary WiFi. [W-rooms]

Layout: "Arranged around a central hall, every bedroom opens onto its own veranda, and the hall itself serves as the dining room, lit by indoor courtyards." [W-story]

## Dining: Kohinoor Restaurant

| Fact | Value | Source |
|---|---|---|
| Opening hours | Mon–Fri 11:00–22:30; Sat–Sun 11:00–23:00 ("call ahead to confirm") | [K-contact], [K-about] |
| Table reservation slots (online request form) | 12:00–14:30 and 19:00–21:30, every 30 minutes; parties of 1–12, larger groups via WhatsApp; "This sends a request, not a confirmed booking" | [K-contact] |
| Cuisine | "a menu that blends European and Indian cuisines" [K-about], [W-story]; "Traditional Kerala cuisine and signature delicacies" [W-home]; aggregator: Chinese, Indian, American, Thai, with halal and vegetarian options [MBH] | as cited |
| Dining on the lawn | "the first-ever experience in the city"; also used for banquets | [W-story], [K-about] |
| Spaces described | Vaulted teak ceilings, star-patterned tile floors, tall windows, a courtyard with white columns and teak screens, an entrance hall with a bell desk and cane seating | [K-about] |
| Covers | Not stated on either site | n/a |

## Events (official site)

Every event type is listed with "Maximum 200 Guests" except pre-wedding photography ("Couples Only"). Duration is "Half / Full Day", except birthdays at "3–4 Hours". [W-events], [W-gallery]

| Event type | Features the site claims (its wording, shortened) | Source |
|---|---|---|
| Weddings & Receptions | Traditional Kerala architecture; indoor and outdoor venues; **Bridal Suite** ("elegant preparation spaces for the bridal party"); decorated mandap set-up | [W-events] |
| Pre-Wedding Photography | Multiple indoor and outdoor backdrops; heritage courtyards; photography support | [W-events] |
| Engagement Ceremonies | Decorated venues; welcome drinks; floral arrangements; music system and lighting; photo and video support | [W-events] |
| Birthday Celebrations | Themed décor and balloons; custom catering and snack counters; party games; music system and lighting | [W-events] |
| Corporate Events & Conferences | "Modern Conference Facilities"; team-building activities; business lunches and dinners; "Private Meeting Rooms: Audio-visual support"; welcome reception areas; accommodation packages | [W-events] |
| Cultural Programs & Performances | Performance stages; "Professional Audio-Visual Support"; flexible seating; **Artist Green Rooms** | [W-events] |

CAUTION: the AV, conference-facility, green-room and bridal-suite claims appear only on the official website. The brochure does not state them (its NOTE says no AV is stated). Under the project rule (only confirmed facts on a venue card), check them with the client before using them.

## Facilities and policies

| Fact | Value | Source |
|---|---|---|
| Parking | "Valet Parking" [W-rooms]; "Spacious, secure parking" [W-home]; free on-site private parking [MBH] | as cited |
| Wi-Fi | Complimentary, in all rooms | [W-rooms] |
| Breakfast | "Complimentary Breakfast" listed for Royal's, Collector's and Plantation | [W-room:*] |
| Room service | Yes | [W-rooms] |
| Front desk | 24-hour | [MBH] (lower trust) |
| Building | Single storey | [HBI] |
| Lift | Not stated by any source; the building is single storey | [HBI] |
| Accessibility | Aggregator: the Deluxe unit is "on the ground floor" and "wheelchair accessible" | [MBH] (lower trust; confirm) |
| Smoking | Non-smoking rooms; smoke-free property | [MBH] (lower trust) |
| Check-in / check-out | 12:00 PM onwards / 11:00 AM | [W-ld], all [W-*] pages |
| Late or early train arrivals | "call reception on +91 96335 55199 before you travel" | [W-station] |
| Parties | Bachelor(ette) and similar parties not accommodated | [MBH] (lower trust) |
| Pets | Not allowed, per a search-result summary of aggregators; unverified | [BKG-s] (lowest trust) |
| Children, ID, cancellation | Not stated by any source reached. Aggregator: "cancellation and prepayment terms vary by room rate". | [MBH] |

## Distances

| To | Value | Source |
|---|---|---|
| Trivandrum Central Railway Station (Thampanoor) | 1 km | [W-contact], [W-station] |
| Central Bus Terminal, Thampanoor | 1 km | [W-contact], [W-station] |
| Sree Padmanabhaswamy Temple, East Fort | **2.2 km by road** | [W-contact], [W-temple], [W-around] |
| Trivandrum International Airport | 10 km | [W-contact], [W-ld] |
| Napier Museum | about 1.9 mi (about 3 km) | search summary of aggregators (lower trust) |

## History

| Fact | Value | Source |
|---|---|---|
| Built | "Built in the early 1900s" | [W-story] |
| Age in 2024 | "120-year-old mansion" | [HBI] |
| First residents | Eunice Gomez, described as a "Portuguese adventurer" [W-story] or "Portuguese citizen" [HBI], and her husband T. Shivaramasethu Pillai | [W-story], [HBI] |
| 1950s | Became part of the Amritha Hotel ("Hotel Amritha") | [W-story], [HBI], [K-about] |
| Film era | Brochure and site: 1970s. Press: "favored spot for film stars" in the 1970s **and 80s**. | [W-story], [HBI] |
| Style | Thiruvithamkoor (Travancore) colonial architecture with Portuguese–Travancore influences; eave-roofed; landscaped gardens added in the restoration | [W-story], [HBI] |
| Reopening | Inauguration by Union Minister of State for Tourism Suresh Gopi, scheduled for 10:30 am on 11 November 2024. The article was written before the event, so the ceremony itself is unconfirmed. | [HBI] |
| Restorer or operator | Not named by any source | n/a |

## Differs from the brochure

| Topic | Brochure / client update | Web | Source | Suggested handling |
|---|---|---|---|---|
| Event capacity | Client update: 300 outdoor covers (brochure: 200) | "Maximum 200 Guests" for every event type | [W-events] | Keep the client's 300. The official site is behind. |
| Boardroom | Client update: boardroom for 10 | "Private Meeting Rooms" with AV support (no size given) | [W-events] | Use the client's figure only. |
| AV, bridal suite, green rooms | Not stated (brochure: "bridal preparation on request") | Claimed on the official site | [W-events] | Confirm with the client before use. |
| Restaurant covers | Client update: 50 (brochure: 46) | Not stated | n/a | Keep 50. |
| Padmanabhaswamy Temple distance | "about 1 km" | 2.2 km by road | [W-contact], [W-temple] | Use 2.2 km, or ask the client. The property's own pages agree on 2.2 km. |
| Royal's Chamber beds | Twin beds | Amenity list says "King Size Bed"; the photo alt says "two wooden beds" | [W-room:royals-chamber], [W-home] | Twin is more likely (two sources plus the photo). Keep twin. |
| Magistrate's Chamber bed | Four-poster | "King Bed + Sofa Bed" (alt: four-poster) | [W-room:magistrates-chamber] | Compatible. The sofa bed explains "sleeps 3". |
| Phone | +91 73567 77862 (Citrine CRS, enquiries) | Property's own line +91 96335 55199 | [W-contact] | Different channels. Our site uses the Citrine number unless the client says otherwise. |
| Cuisine | Kerala favourites plus Indian and European | European and Indian blend [K-about]; aggregator adds Chinese, American and Thai | [K-about], [MBH] | Brochure wording is fine. |
| Film era | 1970s | Press says 1970s and 80s | [HBI] | Keep "1970s" (client source). |
| Room count | 5 | Aggregator says "4 rooms" (two types: Deluxe 30 m², Standard Queen 25 m²) | [MBH] | Aggregator error. Keep 5. |
| Airport distance | 10 km | Aggregator says 2.5 mi | [MBH] | Keep 10 km (brochure and official site agree). |
| Check-in time | 12 pm | Booking.com summary: 1:00–6:00 PM | [BKG-s] | Keep 12 pm (official). |

## Images on the official site

Officially hosted on the site's Supabase bucket. Base URL: `https://nxtdfodrtqyyseogxovb.supabase.co/storage/v1/object/public/` + path. Pixel sizes were read from each file's header, not by downloading the image. Descriptions come from the site's own alt text. Rights belong to the property: get the client's permission before reuse.

| Path | Shows | Pixels | Page |
|---|---|---|---|
| https://amrithaheritage.com/images/hero-poster.webp | Bungalow across the lawn, tiled roof and white verandah framed by old trees | 1920×1080 | [W-home] hero |
| https://amrithaheritage.com/videos/hero-1080.mp4, `/videos/hero-720.mp4` | Hero background video (not inspected) | 1080p / 720p by name | [W-home] |
| https://amrithaheritage.com/opengraph-image.jpg | Social share image (not inspected) | 1200×630 | [W-ld] |
| media/31f520368e9db846527c55ba755cb056.webp | Bungalow lit from within at dusk, across the lawn and cobblestone courtyard | 2560×1708 | [W-home] gallery |
| media/ec760f3e9217a2a889e95ea1bf95711a.webp | Bungalow across the lawn, spiral cobblestone courtyard under a shade tree | 2560×1070 | [W-home] gallery |
| media/93fb626b5f8fc30480b81a4ca8a0ceb3.webp | Tiled roof and verandah behind the circular stone courtyard, framed by branches | 2560×866 | [W-home] gallery |
| media/725593b745f6e5a66dd628056097f0d3.webp | Reception hall: bell and travel desks, world clocks, curio cabinet, star tile floor | 2461×2560 | [W-home] gallery |
| media/100fb8e8824073caa85c89292d246796.webp | Pillared verandah with carved teak bench, open to the garden | 2560×1708 | [W-events] pre-wedding |
| media/12e51f37b022bb574fc5f3ddf5c60817.webp | Room: coffered timber ceiling, carved teak bed, desk, ochre and grey tiles | 1904×2560 | [W-home] rooms card |
| media/8b6bf375309f8c8f2dabd353393d7cbd.webp | Magistrate's Chamber: pitched timber ceiling, four-poster, desk | 840×734 | [W-room] |
| media/e5feab0db1be149e9b7d2c74d76aa92c.webp | Collector's Chamber: teak bed, brass lamps, carved day bed | 1280×720 | [W-room] |
| media/9cefc3b390fa7a1e7fd2f3d34c718d74.webp | The Residency: sunburst headboard, triangle tile floor | 1600×1158 | [W-room] |
| media/993c4237aecb918a635a48fec6beecfe.webp | Royal's Chamber: twin beds with red quilted runners, teak cabinet | 1280×720 | [W-room] |
| media/386919b52301b0b16a3b8ae42cfe909d.webp | The Plantation: carved teak bed, wardrobe, arch to a writing desk | 1280×720 | [W-room] |
| media/378bae6c6ae265413d5a10e02f996f21.webp | Twin room, brass reading lamps, door open to the garden | 2560×1708 | [W-home] gallery |
| media/9f2752e5c709a19769318d3eee9a4691.webp | Carved teak four-poster, blue and white geometric tile floor | 2560×2557 | [W-home] gallery |
| media/286079db461a503269a9205372ed2bc8.webp | Room seen from the doorway: pitched ceiling, teak wardrobe, desk | 1708×2560 | [W-home] gallery |
| media/25fb21c9993ebdca95339a293e9723bd.webp | Carved wooden bed under a timber ceiling, door onto the garden | 2560×1258 | [W-home] gallery |
| kohinoor/0e46145073d6554cc73c73e631feff72.webp | Kohinoor dining room, white linen, tall windows onto the garden | 2560×1708 | [W-home] gallery |
| media/b5c29c06bd8cfa3b9f9baa2d7c6c4649.webp | Kohinoor dining room (wide banner) | 1920×700 | [W-home] |
| media/6bf9569a2b8b48697492ee9ed47d5088.webp | Kohinoor dining room | 1080×1080 | [W-home] card |
| media/929251bf562018a4f8a7f2cfcc531f4e.webp | Wedding reception: couple beneath chandeliers and floral arches | 1537×1023 | [W-events] |
| media/f5c0ef2e4d379a89027c0c0aa18d30a4.webp | Engagement party on the lawn at dusk, floral arch, string lights | 1024×1535 | [W-events] |
| media/baeb12d81967768801680ca154d020f5.webp | Birthday on the lawn, balloon arches, lit canopies | 1024×1536 | [W-events] |
| media/3f90806276c9f6679ff6d2a156fc05b9.webp | Conference set under the timber roof: stage, screen, round tables | 1023×1537 | [W-events] |
| media/47f0704305ea8dcbf5da03925f22d188.webp | Classical dancers on a garden stage before a seated audience | 1023×1537 | [W-events] |

Not of the property, so not listed: 8 sightseeing photos on [W-around] (1088×2080, Wikimedia Commons, CC licences), the logos (`/_next/static/immutable/media/amritha-heritage-logo-{white,olive}…png`) and the reviewer avatars. Some event photos (weddings, birthdays, conference) look staged or stock-like; ask the client whether they are real events at the property before reuse.

## Still unknown

- Per-space capacities (lawn, central hall, courtyard, restaurant) and floor areas. Event spaces in sq ft.
- Whether the AV, "modern conference facilities", bridal suite and artist green rooms on the official site actually exist.
- Children and extra-bed policy, pets, ID requirements, cancellation policy, minimum age.
- Accessibility (step-free access, accessible bathroom). The only claim is from an aggregator.
- Whether a full street number ("28, Thycaud, TC 28/736/1, Mettukkada") is the official postal address. Only aggregators state it.
- Whether the inauguration on 11 November 2024 took place as scheduled, and who restored or operates the property.
- Exact construction year (only "early 1900s" / "120 years" in 2024).
- Instagram or Facebook accounts: none found or linked.
- Contents of `/gallery/restaurant` (redirect not followed) and of the hero video.
