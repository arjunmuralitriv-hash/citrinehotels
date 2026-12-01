# Benchmarks: hotel-group opening experiences

## Method and honesty notes

- I loaded every site myself on 2026-11-30 in the desktop app's built-in browser, with the viewport emulated at **1440×900**. The screenshots are downscaled to 800 px wide and saved in `research/screenshots/`.
- For each site I took one capture after 3–6 s, scrolled about 600 px for a second look, and read the DOM: `<video>` and `<iframe>` sources, autoplay, muted and loop flags, headings, the controls above the fold, and whether `gsap`, `Swiper`, `THREE` or a Lenis class were present on the page.
- "Motion observed" means what two or three captures plus the DOM can prove. I did **not** record frame timings, so I name no durations. Where a site uses an animation library that does not expose a global variable, I could not detect it.
- Cookie and consent layers were **hidden through the DOM for the screenshot, never accepted**. Where a modal blocked the page, I say so.
- **Replaced sites:** `thepostcardhotel.com` was denied or failed to load in the browser pane, so I replaced it with Lemon Tree. `aesop.com/in/` returned 404, so I used `aesop.com/us/`, which redirected to `aesop.com`.

## Why these sites

| Group | Sites | Why |
|---|---|---|
| Luxury groups | Aman, Six Senses, Rosewood, Belmond | They define the visual ceiling. Six Senses and Belmond are nature-led, like Citrine. Aman and Rosewood show the restraint end and the campaign-heavy end. |
| Strong Indian groups | Taj, Oberoi, The Leela | These are the Indian guest's reference for "premium hotel website". They also show how Indian groups handle booking bars and many properties. |
| Kerala / South India peers | CGH Earth, Evolve Back, Niraamaya | They compete for the same guest and the same landscapes. They show how Kerala is already photographed and told. |
| Design-led boutique | Hoshinoya, Ace Hotel, Our Habitas | Type-led openers, booking-as-header, and a single-mood brand. These are small-group patterns that fit Citrine's scale. |
| Price-tier peer | Lemon Tree | Honest midscale India. It shows how a midscale chain sells landscapes and price, and what to avoid. |
| Apple-level non-hotel | Apple (AirPods Pro page), Aesop | Apple for restraint, one-message heroes, lazy video and user motion controls. Aesop for an editorial tone and accessible pause controls on a commerce site. |
| Baseline | citrinehotels.com (current) | What we are replacing. |

16 benchmark sites plus the baseline. One screenshot each.

---

## 0. Citrine (current): https://citrinehotels.com
Screenshot: `screenshots/00-citrine-current.jpg`
- **First screen.** A dark-teal utility strip (social icons, "1800 2020 166", "Trivandrum Kerala", email). Below it a white header: the logo, Home / Our Story / Destinations / Blog / Contact, and a tan "Book Now". Then a beige field with thin vertical grid lines and falling gold dashes. "Welcome To Citrine Hotels" with arrow rules, the serif headline "Experience Responsible Hospitality", and a "Book Now" button. A garden photo of Vishram Village begins at about 70 % of the viewport height.
- **Hero behaviour.** Type-led. The headline letters drop in one by one: my captures caught "Respon**sibl**" and then "Hospital**ity**" mid-fall. The page loads GSAP, ScrollTrigger, SplitText, split-type and Lenis.
- **Booking.** "Book Now" leads to the `/rooms/` enquiry form.
- **Multiple properties.** Shown as a list of names in a "Destinations" dropdown and in the "Our Resorts" cards.
- **Verdict.** A theme demo effect. The first screen shows neither a landscape nor the logo colour.

## 1. Aman: https://www.aman.com
Screenshot: `screenshots/01-aman.jpg`
- **First screen.** Warm off-white page. "Menu" with a hamburger and a search icon on the left, the ĀMAN wordmark centred, a dark "Reserve" button on the right. Below the header sits an **inset** film, about 14 px from each edge with a 16:9 frame: a Noh-style dancer in pink robes against a lake at dusk (Amanemu, Ise-Shima).
- **Hero behaviour.** Video in a Vimeo embed (1376×775) with its player control bar visible. No headline sits on the film. Below it: the eyebrow "AMANEMU, JAPAN", the headline "Finding Balance in Ise-Shima", and "Discover more".
- **Navigation and booking.** Hamburger menu plus one "Reserve" button. **No booking bar.**
- **Multiple properties.** Through the menu ("Destinations") and editorial stories. The homepage leads with one place.
- **Motion observed.** Only the film. No GSAP or Lenis globals. Native scroll.
- **Works.** Extreme restraint. One story, one action. The inset frame says "curated" rather than "advert".
- **Doesn't.** A cookie modal blocked the first view. The visible player chrome looks like a YouTube-style video, not a brand moment.
- **Relevance.** The inset frame and leading with one story fit a group with no famous single brand. The no-booking-bar approach does **not** fit Citrine, which needs enquiries.

## 2. Six Senses: https://www.sixsenses.com/en
Screenshot: `screenshots/02-six-senses.jpg`
- **First screen.** A full-bleed slow aerial drone shot over a turquoise lagoon and a sandbar with boats. A transparent header: hamburger and "EN" on the left, the logo mark centred, "LOGIN" (outline) and "BOOK NOW" (white pill) on the right.
- **Hero behaviour.** `<video autoplay muted loop>` from a 1920×1080 MP4 named `Homepage_Video_web-optimized.mp4`. No headline over the video.
- **Navigation and booking.** A white **booking bar docked to the bottom edge of the hero**: "Select a destination or hotel", "Check-in → Check-out", "2 Adults, 0 Children", "Special codes", and a purple "SEARCH". After scrolling, the header turns solid white and the bar sticks under it.
- **Multiple properties.** The bar's destination-or-hotel field, "VIEW PROPERTIES ON MAP", and an "In the spotlight: featured properties" carousel.
- **Motion observed.** The video, plus the header and bar changing state on scroll.
- **Works.** The drone footage sells place instantly. The booking bar is present but does not compete with the image.
- **Doesn't.** A generic manifesto line follows ("Some places you visit. Others, you feel…").
- **Relevance.** **High.** Citrine probably owns drone footage (see brief). The docked-bar-to-sticky pattern maps directly onto an enquiry bar.

## 3. Rosewood: https://www.rosewoodhotels.com/en/default
Screenshot: `screenshots/03-rosewood.jpg`
- **First screen.** A dark-green advisory strip, "IMPORTANT ADVISORY: CENDYN DATA SECURITY INCIDENT". A cream header with the centred ROSEWOOD wordmark, then a second row: "GLOBAL" region picker, a serif text nav, and a green "RESERVE". The hero starts about 175 px down and shows an abstract coloured-light film with the centred caps headline "THROUGH AN ARTIST'S LENS: THE DANCE OF LIGHT".
- **Hero behaviour.** An autoplay, muted, looping video carousel with three dots. The page carries **16 `<video>` elements**, with sources up to 2160×3840.
- **Navigation and booking.** A text nav and "Reserve". No booking bar on the first screen.
- **Multiple properties.** A "Your Next Vacation" carousel of portrait cards.
- **Works.** Typographic confidence. An artist collaboration is a brand idea, not a stock reel.
- **Doesn't.** The chrome takes about 20 % of the first screen, so the hero is not full-screen. Sixteen autoplaying videos are a heavy load.
- **Relevance.** A warning: weight and chrome. Rosewood's art direction depends on a commissioned artist film that Citrine does not have.

## 4. Belmond: https://www.belmond.com/en
Screenshot: `screenshots/04-belmond.jpg`
- **First screen.** A thin light bar: BELMOND on the left, a hamburger, Destinations / Hotels / Trains / Boats / Lodges, then EN, "Find Booking ↗" and "My Account". Below it a full-bleed film: a man in a rattan armchair on stone steps in dense tropical forest, with dappled light. **Only the white spaced wordmark "BELMOND" is centred. No headline, no button.** A "Destinations ⌃" pill floats bottom-left.
- **Hero behaviour.** A Cloudinary video (`…/w_1920,ar_16:9,c_fill,g_auto/f_auto,q_auto/…homepage-loop`) with a poster taken from its first frame (`so_0`). **Observed:** at about 4 s, my first capture showed only a grey field with the white wordmark. The film appeared on a later capture.
- **Navigation and booking.** No booking bar. "Find Booking" covers existing reservations.
- **Multiple properties.** The floating Destinations picker, then full-width category panels ("Trains," with "Book Now").
- **Works.** A wordmark-only hero over one human-scale forest scene is very close in mood to Nelliampathi or Wayanad. The automatic quality and format pipeline is good practice.
- **Doesn't.** The empty grey first paint. A poster or still has to arrive first.
- **Relevance.** **High for mood.** Tropical green, one person, stillness: Kerala's forest properties can deliver this. The loading gap is the lesson in what to avoid.

## 5. Taj: https://www.tajhotels.com/en-in
Screenshot: `screenshots/05-taj.jpg`
- **First screen.** A full-bleed film of a bellboy wheeling a brass luggage trolley through a wood-panelled heritage corridor with a carved ceiling and lanterns. Black letterbox bars are visible in the frame. A transparent header: the TAJ logo, DESTINATIONS HOTELS EXPERIENCES OFFERS MEMBERSHIPS▾ MORE▾, "LOGIN / JOIN", and a gold "BOOK A STAY".
- **Hero behaviour.** `<video autoplay muted loop>`, 1920×1080 (`wshbtaj.mp4`). No headline. A small gold circular search button sits at the bottom centre.
- **Navigation and booking.** "BOOK A STAY" opens booking. There is no visible bar.
- **Multiple properties.** Through the Destinations and Hotels menus. Below the fold: offers, then "OUR LEGENDARY RESTAURANT BRANDS".
- **Works.** Service shown through a person working, not a pool shot. The film is wordless.
- **Doesn't.** Letterboxing inside a full-bleed frame wastes the edges. Third-party marketing iframes (Triptease, DoubleClick) load on the page.
- **Relevance.** Shows that Indian premium guests expect film. It also shows that **human warmth** (staff, ritual) beats empty rooms, which suits Citrine's lack of architectural "wow".

## 6. Oberoi: https://www.oberoihotels.com
Screenshot: `screenshots/06-oberoi.jpg`
- **First screen.** Two header rows: a navy utility strip, then a white bar with Destinations / Dining / Wellness / Experiences, the centred Oberoi script logo, Offers / Events / Awards, and an orange "BOOK". The hero starts at y = 117: a film of a Rajasthani palace courtyard with a costumed welcome party, musicians, horses and staff. A mute toggle sits bottom-right.
- **Hero behaviour.** `<video autoplay muted>`, 1920×980, **not looped**.
- **Navigation and booking.** The booking widget overlaps the bottom of the hero: "Select a hotel ▾", Check-In, Check-Out, Room 1, Guests 2, "BOOK", "⊕". It sticks under the header on scroll.
- **Multiple properties.** "Select a hotel" in the widget. Below: "Welcome to Oberoi Hotels & Resorts" in two columns.
- **Works.** The property selector is the first field. A non-looping film avoids an endless loop.
- **Doesn't.** The two-row header and the widget shrink the visible image to about 60 % of the screen.
- **Relevance.** The pattern of "property selector first, overlapping the hero edge" is the most practical one for a seven-property enquiry bar.

## 7. CGH Earth: https://www.cghearth.com
Screenshot: `screenshots/07-cgh-earth.jpg`
- **First screen.** First an "IMPORTANT GUEST ADVISORY!" modal over a dimmed page, which I closed. Then a **full-bleed still photograph**: a woman in a Kerala handloom saree lighting a brass *nilavilakku* lamp in a dark heritage room with carved window grilles. The header is a semi-transparent dark band: the "cgh earth experience hotels" logo, two rows of tiny spaced uppercase serif links, and outline buttons "BOOK NOW" and "ENQUIRE NOW".
- **Hero behaviour.** A still image. No video element and no headline.
- **Navigation and booking.** "Book Now" **and** "Enquire Now" sit side by side. There is no bar.
- **Multiple properties.** Destinations through the nav. Below the hero: "Stirring Experiences. Small Footprints." and a YouTube embed ("Canoe ride in Vembanad lake").
- **Works.** Unmistakably Kerala, ritual, warm low light. A still image can be as strong as video. Enquiry is a first-class action.
- **Doesn't.** Tiny, low-contrast nav type. A blocking modal.
- **Relevance.** **Highest for tone and booking model.** It is the Kerala peer, and it already treats enquiry as a primary path. Citrine should not imitate the lamp image (it is CGH's visual signature), but it should note that one honest Kerala moment beats a reel.

## 8. Evolve Back: https://www.evolveback.com
Screenshot: `screenshots/08-evolve-back.jpg`
- **First screen.** **Not a full-screen hero.** A property carousel sits on textured cream: a landscape photo (a Coorg pool villa, lily pond, lanterns, tiled eaves) overlaps a cream text card reading "EVOLVE BACK / CHIKKANA HALLI ESTATE / COORG, KARNATAKA, INDIA", a short description, and "COORG | STAY | EXPERIENCES | OFFERS". Five dots. A fixed vertical rail on the right edge holds a menu icon, a vertical "RESERVE", phone, WhatsApp and email.
- **Hero behaviour.** A slide carousel. Further down, an inset film "Spirit of the land" (1500×642) loads only when it scrolls into view.
- **Navigation and booking.** The side rail. Phone and **WhatsApp** are one tap away. The booking engine runs on Simplotel (`bookings.evolveback.com`).
- **Multiple properties.** **The opener is the property index.** Each slide is one estate.
- **Works.** The property-first opener suits a group of distinct resorts. WhatsApp is how Indian guests actually enquire.
- **Doesn't.** It reads like a brochure, without a single strong first impression. The carousel hides four of the five properties.
- **Relevance.** **High.** It is the closest structural analogue: a South-Indian group of five distinct nature resorts. The side contact rail with WhatsApp suits an enquiry business.

## 9. The Leela: https://www.theleela.com
Screenshot: `screenshots/09-the-leela.jpg`
- **First screen.** A full-bleed hero carousel with four slides, arrows, numbered dots and "Unmute video". The slide showing was a festive night film at Leela Coorg: a lake, a spiral-lit Christmas tree, a thatched pavilion with fairy lights. The serif caps headline "THE *JOY* WE SHARE", a bullet line "Season's Celebrations • Indulgent Delights • Curated Stays", and a "KNOW MORE" button.
- **Hero behaviour.** Video slides (1920×950 MP4) with promotions rotating.
- **Navigation and booking.** A translucent dark booking bar near the bottom of the hero: "Select a Hotel ▾", "Check-in - Check-out", "1 Room, 2 Adult, 0…", "Promo Code", "BOOK", "Best Rate Guarantee". It sticks after scrolling.
- **Multiple properties.** "Enter The World Of True Indian Luxury" with tabs All Hotels / Palaces / Hotels / Resorts above a photo carousel.
- **Works.** Typing the properties (Palaces / Hotels / Resorts) is a clear filter.
- **Doesn't.** A promo carousel as the opener feels like a sales banner. A long page (12,750 px).
- **Relevance.** Tabs that filter by kind of place map onto Citrine's landscapes (Hills / Forest / Water / City). A rotating promo hero should be avoided.

## 10. HOSHINOYA: https://www.hoshinoya.com/en/ (redirects to hoshinoresorts.com/en/brands/hoshinoya/)
Screenshot: `screenshots/10-hoshinoya.jpg`
- **First screen.** A white header: hamburger and search, the "Hoshino Resorts" wordmark, and on the right **"1 Night 1 Guest USD154–"** next to a teal "Check Availability / Best Rate Guaranteed". The body is black.
- **Hero behaviour.** **A type-led reveal on black.** At about 5 s the area was all black with one tiny dot. A few seconds later the vertical logotype 星のや had appeared, then "DEEPLY IMAGINED. / DEEPLY IMMERSIVE." in light serif caps, then "Total 10 Properties", then an **inset** sunset infinity-pool photo with a wide black margin.
- **Navigation and booking.** The header CTA shows a from-price.
- **Multiple properties.** "Total 10 Properties", then "Explore Our Destinations". A "Brand Movie" plays only when clicked.
- **Motion observed.** A sequenced fade-in of type and image. No canvas, no sticky elements, no library globals.
- **Works.** Quiet, cinematic, cheap to load. A **from-price in the header** sets expectations honestly.
- **Doesn't.** Several seconds of black before anything legible appears. A fast visitor sees nothing.
- **Relevance.** **High.** The type-led, inset-image structure works with modest photography. A visible "from ₹" price would suit Citrine's honest midscale positioning, if the client publishes rates. The black wait must be much shorter.

## 11. Ace Hotel: https://www.acehotel.com
Screenshot: `screenshots/11-ace-hotel.jpg`
- **First screen.** **The booking engine is the header**: ACE HOTEL | "Locations ▾" | EN | Location | Check-in (prefilled "November 30, 2026") | Check-out ("December 1, 2026") | Guests | Code | an orange "BOOK NOW". A second row of small text links. The hero film shows a hotel booth with the neon sign "YOU LOOK GOOD ☺", with giant condensed type "WELCOME TO ACE HOTEL" and a chevron.
- **Hero behaviour.** A VideoPress iframe (autoplay, muted, loop, no controls), with **a visible round PAUSE button** bottom-right.
- **Multiple properties.** A "LOCATIONS" heading over a row of cards.
- **Works.** Zero hunting for booking. Dates prefilled to tonight. A user-facing pause control.
- **Doesn't.** The header is dense. Its voice is very brand-specific.
- **Relevance.** Prefilled dates and the pause button should be copied as patterns. The giant condensed type is Ace's look and should not be copied.

## 12. Our Habitas: https://www.ourhabitas.com
Screenshot: `screenshots/12-habitas.jpg`
- **First screen.** **Observed:** at about 5 s the whole viewport was a flat dark grey with nothing painted. The hero media comes from a YouTube embed (`controls=0`). On a later capture: AlUla, an infinity pool with white loungers and red sandstone. A minimal header: hamburger, "⊛ OUR HABITAS", "BOOK".
- **Hero behaviour.** The hero is about 90 % of the screen height, so the next heading, "Luxury for the Soul", **peeks above the fold** and invites a scroll. A round down-arrow sits at the bottom.
- **Multiple properties.** An "Our Homes" carousel (Swiper).
- **Works.** The peek of the next section is a better scroll cue than an arrow.
- **Doesn't.** A YouTube-backed hero leaves a grey void, which hurts LCP and the first impression.
- **Relevance.** Copy the 90vh-plus-peek layout. Never put the hero on YouTube (the current Vishram film lives there).

## 13. Lemon Tree: https://www.lemontreehotels.com
Screenshot: `screenshots/13-lemon-tree.jpg`
- **First screen.** The hero is about two thirds of the screen: a promo banner carousel (a Goa resort pool at dusk) with the text baked into the image, "THE BIG FESTIVE GETAWAY / 35% Savings on rooms with all meals included at ₹999++ / KNOW MORE". Then a white gap. Then the booking bar: "Day Rooms" toggle, "Where to Next?", dates (11/30/2026 → 12/01/2026), rooms and guests, "Book Now".
- **Multiple properties.** **Landscape tiles**: MOUNTAINS & HILL STATIONS / WILDLIFE & NATURE / HERITAGE & SPIRITUAL / BEACHES & BACKWATERS.
- **Works.** Grouping by landscape is exactly the right model for a mixed portfolio. The price is stated.
- **Doesn't.** Text baked into images (bad for accessibility and SEO). Discount-led tone. Arrows. Not full screen.
- **Relevance.** The landscape taxonomy is directly useful. The art direction is what Citrine must rise above.

## 14. Niraamaya: https://www.niraamaya.com
Screenshot: `screenshots/14-niraamaya.jpg`
- **First screen.** A white header: drop logo, small caps nav, an outline "BOOK NOW" pill. A full-width film below it: a woman meditating cross-legged at golden hour in a forest. A white text card **overlaps the bottom of the hero**: "Embrace the ultimate rhythm that restores balance, within and without."
- **Hero behaviour.** `<video autoplay muted loop>`, 1920×1080 MP4 served from WordPress uploads.
- **Multiple properties.** The nav groups them into "Luxury Retreat Collection", "Lifestyle Retreat Collection", "Private Residences" and "Coming Soon".
- **Works.** The overlapping card hands off well to the next section.
- **Doesn't.** The footage looks like generic stock wellness. Nothing in it says Kovalam or Kumarakom.
- **Relevance.** A Kerala peer shows the trap: a beautiful but placeless film. Citrine's opener must show **its own** places.

## 15. Apple, AirPods Pro: https://www.apple.com/airpods-pro/
Screenshot: `screenshots/15-apple-airpods-pro.jpg`
- **First screen.** A region strip, then a thin global nav. The product sits centred on a very light grey. A large bold headline anchors bottom-left: "AirPods Pro 3 / The world's best in-ear Active Noise Cancellation." A pill bottom-right shows "Buy", and later "$249 Buy".
- **Hero behaviour.** A still or rendered product with one sentence.
- **Navigation.** On scroll, a **sticky product sub-nav** appears (Overview, Why AirPods, Hearing Health, Tech Specs, Compare, Buy).
- **Motion observed.** 16 `<video>` elements, **all with empty `src` at load**, attached by script as they near the viewport. Autoplay is script-controlled. **10 visible play/pause buttons.** 11 sticky elements. The page is 28,979 px tall.
- **Works.** One message, one action, price visible. Video costs nothing until it is needed. Every moving thing can be paused.
- **Relevance.** This is the standard for "Apple level": restraint in the first screen, lazy media, user control of motion, and the price next to the action.

## 16. Aesop: https://www.aesop.com (via /us/; /in/ returned 404)
Screenshot: `screenshots/16-aesop.jpg`
- **First screen.** A dark promo strip, then a header overlaid on the hero with the centred Aēsop wordmark and a full category nav. The hero is a video carousel at about 85vh: a close-up of a hand writing a card for "The Aesop Valise". A centred eyebrow, the serif headline "Filled with anticipation—and gifts", one sentence, and an outline "Discover →".
- **Hero behaviour.** Video slides with progress bars. **Explicit labelled controls**: "Pause video: …" and "Pause slide rotation for Hero Carousel".
- **Observed.** On the first capture the video had not painted yet: a cream void with only the caption.
- **Works.** Editorial calm, a human hand, accessible motion controls.
- **Doesn't.** A carousel. A promo strip. A region modal.
- **Relevance.** The tone of copy and the accessible pause pattern.

---

## What the set teaches, applied to Citrine

1. **Show the place, then the name.** The strongest openers (Six Senses, Belmond, Taj, CGH Earth) put one real place on the screen and add almost nothing on top. The weakest (Lemon Tree, Leela's promo slide, Niraamaya's stock film) put an offer or a generic mood there. Citrine's equivalent is its seven landscapes.
2. **The first paint must not be empty.** I saw a blank or grey first paint at Belmond, Habitas, Hoshinoya and Aesop. A real image must be the LCP element. Video, if used, starts after it.
3. **Restraint over spectacle.** None of the luxury leaders uses WebGL or scroll-hijacking on the homepage. Motion is mostly the film itself plus calm state changes in the chrome.
4. **The booking entry point is either docked to the hero's bottom edge and then sticky (Six Senses, Oberoi, Leela) or lives in the header (Ace, Hoshinoya).** For an enquiry business, a short bar of property, dates and guests, ending in "Enquire" plus WhatsApp and call, fits best.
5. **Multiple properties.** Use an index that is visible at once, not a carousel that hides most of the portfolio (Evolve Back, Rosewood). Group by kind of place (Lemon Tree, Leela tabs).
6. **Let users stop motion.** Ace, Apple and Aesop show pause controls. This is also WCAG 2.2.2 ("Pause, Stop, Hide") for anything that moves for more than 5 seconds.
7. **Copy the patterns, not the signatures.** No lamp-lighting ritual (CGH Earth), no giant condensed type (Ace), no vertical logotype (Hoshinoya).
