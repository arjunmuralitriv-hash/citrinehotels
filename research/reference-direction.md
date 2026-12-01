# Reference direction: the best parts of four sites, as one system for Citrine

Written 2026-11-30 for the orchestrator's review, before the direction goes to the user. Status: **proposal**. Nothing in the site, `design-system/` or `copy/` has been changed.

- Prototype of the first three homepage screens: `prototypes/revised-direction.html` (serve `prototypes/` and open it; the `prototypes` entry in `.claude/launch.json` does this).
- Side-by-side with the current build: `prototypes/compare.html`.
- Reference screenshots: `research/reference-screenshots/` (44 files, named `site-page-width-nn-what.jpg`).

The order is: how I studied the sites (§0), what I saw (§1), what to take and leave from each (§2), the revised direction (§3), the verdict on every standing decision (§4), the prototype (§5), then the one-page summary, decisions for the user, the change list and what I could not verify (§6–§9).

---

## 0. Method

- **Browser.** The built-in Chromium browser pane, on 2026-11-30. I emulated 1440 × 900 and 390 × 844 viewports. Screenshots are the pane's own captures: 800 px wide for desktop pages and about 490 px wide for phone pages. They are evidence of what I saw, not print-quality.
- **Measurements.** Fonts, sizes, weights, colours, page heights and sticky elements come from `getComputedStyle` and `document.fonts`, read on the page. Colours that are not in CSS were sampled from my screenshots, and those are marked "sampled". Where I give proportions, they are my visual estimates from the screenshots, and I say so.
- **Pages visited.**

| Site | 1440 | 390 |
|---|---|---|
| marriott.com | home `default.mi`; search results for Kochi (`findHotels.mi`); hotel page Kochi Marriott Hotel `/hotels/cokmc-…/overview/` | home; the hotel page was **blocked (HTTP 403 "Access Denied")** |
| Le Méridien | brand page `brands/le-meridien.mi`; hotel page Le Méridien Kochi `/hotels/cokmd-…/overview/` | brand page (the hero image did not load) |
| lingers.it/en | home; `/en/stay/suites-apartments`; `/en/stay/enquiries` | home |
| cghearthayurveda.com | home; `/ayurveda-kalari-rasayana/`; `/ayurveda-consultation/`; `/contact-us/` (where "Book Now" leads) | home |

- **Walls.** Lingers showed a cookie consent dialog on first scroll. I saved it with only essential cookies, and the dialog is captured in `lingers-home-1440-03-consent-wall.jpg`. Marriott refused the Kochi hotel page at phone width with a 403.

---

## 1. What I observed

### 1.1 marriott.com (home, search, hotel page)

**First screen and hero (home, 1440).** A dark translucent header sits over a landscape photo. The logo is on the left, the links (Book, Offers, Brands, Credit Cards, Marriott Bonvoy, Meetings & Events) next to it, and Help, English, Trips and a "Sign In or Join" pill on the right. One centred headline sits in the photo ("Your Next Trip Starts Here": Swiss 721, 40/44, weight 700, white). Under it is a large white search panel with Destination, Dates and a black pill "Find Hotels", plus a row for an AI search ("Ask Bonvoy, Beta"). Below that, still on the photo, a dark pill-shaped segmented control filters the content (Explore · Member Exclusives · By the Water · Stay Longer · Unique Ways to Stay). `marriott-home-1440-01-hero.jpg`.

**Booking entry.** The search panel is the page. Once you scroll, it **docks to the top as a full-width white strip** (Destination | dates | Find Hotels) and stays there (`-02`, `-03`, `-04`, `-05`). The search results page keeps a summary panel at the top (Destination, Dates, Rooms & Guests, Special Rates, "Update Search"). Below it sit pill filters (All Filters, Amenities, Brands, Free Breakfast (1), Pool (7)), a List / Map switch, "1 – 7 of 7 Results" and Sort. Each result is a wide card: a photo carousel on the left (about 36 % of the width) with the brand mark; on the right, the name, a rating, reviews, the distance, one line of text, "View Details →", and a black pill "View Rates" (`marriott-search-1440-results.jpg`).

**Hotel page (Kochi Marriott Hotel, 1440).** From top to bottom (`marriott-hotel-1440-01…03`):
- a black utility bar;
- a white header with the hotel brand mark on the left and section tabs on the right (Overview · Accommodations · Dining · Experiences · Events · Gallery, with a red underline on the active tab);
- a property bar: name, rating 4.6, review count, "View Map", phone number;
- a booking bar: Dates, Rooms & Guests, Special Rates, and a red pill "View Rates", sampled #971433;
- a full-width photo about 480 px tall with arrows and a "Gallery" button.

The property bar and booking bar **stick together** on scroll. The H1 is a 12 px uppercase eyebrow, "WELCOME TO KOCHI MARRIOTT HOTEL" (Swiss 721, 700, letter-spacing 1.3 px, #707070). The display line is an H2 in Effra Medium at 40/44. Rooms sit in a carousel with a "01 —— 09 Prev / Next" progress rule. Offers are three photo cards with a date eyebrow.

**Grid and spacing.** The home container is **1140 px** (`max-width` read). Cards are about 16 px radius, with gaps of about 16–24 px. The page body is #F4F4F4 grey, and the cards are white or photo. The home page is 4,458 px tall at 1440.

**Type.** Swiss 721 (a Helvetica-family grotesque, licensed) is used for nearly everything, mostly at weight 700. A serif, **"AldineMarriottRoman"**, appears only on a promotional card at 30 px. Hotel pages swap in a brand display face (Effra Medium for Marriott; see 1.2 for Le Méridien).

**Colour (visual estimate, home).** Roughly 45 % photos and photo cards, 45 % #F4F4F4 and white, about 10 % near-black (#1C1C1C text and footer, black buttons). Brand colour is limited to a coral icon tint. On hotel pages the action colour changes with the brand: Marriott red, Le Méridien navy.

**Photography.** Many unrelated stock and brand images. Their crops vary: square, portrait and landscape tiles sit side by side in a masonry.

**Motion.** None stood out apart from the docking search bar and carousels. I did not see scroll-linked effects.

**Multiple properties.** Shown through search (a list plus a map) and through brand tiers: four bordered columns (Luxury, Full Service, Select Service, Longer Stays) full of brand logos (`-04`).

**Footer.** Three columns of chevron links on grey, then a #1C1C1C footer with four labelled columns (Our Company, Work With Us, Find Help, Privacy & Terms), a "Top Destinations" accordion, a "Follow" row and a copyright line (`-05`).

**Phone (390).** An app download banner sits on top. Below it: a dark header with the menu, logo, Trips and account icons; the headline over the photo; the search panel (Destination | Dates side by side, then "Ask Bonvoy"); and the segmented control scrolling sideways (`marriott-home-390-first-screen.jpg`). The hotel page returned **403 Access Denied** (`marriott-hotel-390-access-denied.jpg`).

**What makes it feel premium.** Not much on the home page, which is a promotions feed. The hotel page is the part worth studying. Its strength is **order**: the same bars in the same place on every property, and one action colour.

### 1.2 Le Méridien (brand page and Le Méridien Kochi)

**First screen and hero (brand page, 1440).** A white header (logo left; Help, English, Marriott Bonvoy, Sign In pill right) with a small sub-nav below it (DESTINATIONS · EXPERIENCES · BOUTIQUE). The hero is a **1440 × 575 lifestyle photo (a 5:2 crop, class `hero_5x2`)**, not full-screen. On its left is an uppercase headline, "TRAVEL INSPIRED BY CULTURE & STYLE", in **GriffithGothic at 40/44 and weight 300 (light)**, with one sentence under it. Directly below the photo, a **teal band (sampled #54B2B1)** holds the white search panel with a dark navy pill "FIND HOTELS" (`lemeridien-brand-1440-01-hero.jpg`). The search panel sticks under the header on scroll (`-02`).

**Sequence (1440).** The brand page is 3,898 px tall at 1440.
1. A **centred statement**: H2 "SAVOUR THE GOOD LIFE" (GriffithGothic 40/44, weight 300, uppercase), one line of text and one link, "DISCOVER EXPERIENCES →".
2. A **peeking carousel**: a centre image about 750 px wide, with its neighbours cut off at both screen edges, and "‹ Previous ● ○ ○ ○ ○ Next ›" below (`-03`).
3. Three pillar cards: image on top, a caps title in Swiss 721 at 16/700, grey 14 px text, soft shadow.
4. A **split section**: on the left, a caps eyebrow, an H2 in GriffithGothic 29 px light and a paragraph; on the right, an image of about 58 % width with rounded corners (`-04`).
5. "TOP DESIGN DESTINATIONS" with "VIEW ALL →", and **three tall portrait hotel cards**: a small country eyebrow, the hotel name in caps on the photo, a chevron, and a round "next" button at the right edge (`-05`).

**Hotel page (Le Méridien Kochi).** It uses **the same Marriott hotel template** as Kochi Marriott, with the same bars, tabs and carousel. Only three things differ: the display font (GriffithGothic 300 instead of Effra), the rating dots (teal) and the action pill (navy). Its H1 is again a 12 px caps "WELCOME TO LE MÉRIDIEN KOCHI" (`lemeridien-hotel-kochi-1440-first-screen.jpg`). The page is 9,298 px tall.

**Photography.** Warm, sunlit lifestyle shots with people, and interiors with strong colour (mid-century furniture). Crops are consistent within each row: all landscape in the carousel, all portrait in the destination cards.

**Type and colour (visual estimate).** About 65 % white, 30 % photography, and 5 % teal and navy. Headings are uppercase light grotesque, with body in Swiss 721 at 14–16 px.

**Phone (390).** Header: menu, logo, Marriott Bonvoy, account. **The hero photo did not load**; a black strip sat where it should be. Under it come the teal band with the search (Destination | Dates) and the centred statement (`lemeridien-brand-390-first-screen.jpg`).

**What makes it feel premium.** Light-weight caps headings with plenty of air, one centred statement per section, and crops that are consistent within a row.

### 1.3 Lingers (lingers.it/en)

**First screen (1440).** A full-bleed photo (vineyard in the foreground, the hotel and mountains behind; the image is 1431 × 900), slightly darkened. A thin menu icon sits on the left, the **centred LINGERS logo (SVG) in white** in the middle, and phone, camera, star icons and an "EN" box on the right. In the 4 s I waited at 1440, **no headline appeared** (`lingers-home-1440-01-hero.jpg`). The DOM does contain white hero text ("YOUR PLACE TO LINGER", Cormorant Garamond at 41–100 px). On the phone that text was visible as a caps serif headline near the bottom of the photo (see Phone below).

**Enquiry entry.** A **fixed booking widget in the bottom-left corner on every scroll position**: two date tiles ("01 December", "08 December", each with a calendar icon), a dark taupe **ENQUIRE** (#777162, read) and a light **BOOK** (#C4BFB6, read). Enquire goes to `/en/stay/enquiries`; Book goes to `/en/book`. Social icons are fixed on the left edge and a "W. Honors" badge on the right edge.

**Sequence.**
- Scrolled, the header turns white with a taupe logo.
- A split intro (`-02`):
  - on the left, a centred text column: a caps heading in **Cinzel** ("LINGER A LITTLE LONGER. IN OUR CHARMING HOTEL IN GIRLAN.") and body in **Cormorant Garamond at 21.6/30.3** (#777162). The text fades out into "Continue reading", followed by an outlined button with an arrow box, "WE ARE THE LINGERS! →";
  - on the right, a tall photo.
- A **giant watermark "LINGERS"** (light serif letters about 300 px tall) behind a two-column photo gallery (`-04`).
- Section headings in Cinzel caps at about 40 px, taupe.
- A **four-up row of portrait cards**, each with a caps label below and a rule (`-05`).
- A grey text band: a centred paragraph with underlined inline links (`-06`).
- "Suites and apartments", with tab rules.

**Footer (`-07`).** Centred and stacked: the name, "The Linger Family", the address, then **"You can reach us by telephone everyday from 8 a.m. to 7 p.m."**, the phone number, email, social icons, Tripadvisor and a row of legal links. A bottom bar carries SEO links and "powered by brandnamic". Body background is #F7F7F7. The page is 13,463 px tall.

**Inner pages.**
- **Suites page.** **Blank for over 5 s after load** (`lingers-suites-1440-01-blank-on-load.jpg`). Then:
  - a sticky sub-tab bar (ROOM · JUNIOR SUITES · APARTMENTS);
  - one centred card per room type: a wide photo with "Approx. 29–32 m² – 1–2 people ⊕" on it, the name in serif, "from €115.00 per person incl. breakfast", and **three buttons in a row: ENQUIRE (dark), BOOK (light), FIND OUT MORE (outlined, arrow)** (`-02`).
- **Enquiry page.**
  - A spinner, "Just a moment – the content is loading…", for a few seconds.
  - Then a breadcrumb, a caps heading and a friendly paragraph with **"no-obligation enquiry"** in bold.
  - The form, "Details of your stay": Arrival and departure, Guests and board, then **two radio tiles, "No particular room / Please advise me" and "Specific room request / I wish to choose a particular room"**, and "+ Add stay" (`lingers-enquiry-1440-02-form.jpg`).

**Motion.** Images below the fold appeared washed out or whitened before they came into view (left image in `-04`), so they fade in on entry. The fixed widget never moves. I found no Lenis class on `<html>`.

**Phone (390).** The logo is centred, the menu on the left, a "+" on the right. An olive circle on the photo reads "Best price guarantee for direct bookings / BOOK NOW AND ENJOY". The **headline "YOUR PLACE TO LINGER" is in caps serif**. A **fixed bottom bar holds ENQUIRE | BOOK | phone icon** (`lingers-home-390-01`, `-02`).

**Colour (visual estimate).** About 70 % off-white #F7F7F7 and white, 25 % photos, 5 % taupe (text, actions, rules). There is no saturated colour outside the photos.

**What makes it feel premium.** It looks like one hand made it: one serif family pair, one muted colour, slow and centred text, and the enquiry always within reach.

### 1.4 CGH Earth Ayurveda (cghearthayurveda.com)

**First screen (1440).** A **full-viewport photo** (a therapy scene). A thin menu icon sits on the left, the **centred thin-line wordmark** in white in the middle, and a small outlined **"BOOK NOW"** on the right. One **centred H1 in caps, "TRUE HEALING BEGINS AT THE ROOT."**, set in **Adobe Garamond Pro** (Typekit, licensed; 32/40 on the phone), white (`cgh-home-1440-01-hero.jpg`).

**Enquiry entry.** Once you scroll, **a warm brown bar (sampled #917C69) is fixed at the top**: "Contact us" on the left, and the phone number and email with icons on the right (`-02`). "Book Now" links to `/contact-us/`. That page is an older template: a full-bleed photo, a centred logo, a nav row (Ayurveda, Treatments, Treatment Centers, Enquiry, Gallery, E-Consult, Blog) and two tabs ("KALARI RASAYANA, 14 days onwards" / "KALARI KOVILAKOM, 14 days onwards"). **The page did not scroll further, and there were no form fields in the DOM in my session** (`cgh-contact-1440-enquiry-page.jpg`). The E-Consult page has a gold pill "BOOK ONLINE CONSULTATION NOW" (`cgh-consult-1440-hero.jpg`).

**Sequence (1440).**
1. A centred caps H2 in two lines ("CGH EARTH AYURVEDA / A LIFE OF HEALTH", 36/48, #717171), then a centred paragraph.
2. A slide of photo left and grey panel right, holding the NABH badge and one sentence, with numbered pagination "1 2 3 4 5".
3. "TWO AYURVEDIC HOSPITALS / One Scientific Truth", then **each hospital as a full-viewport photo panel (900 px, `position: sticky`), where the second slides up over the first**. Each panel carries the name in caps serif, a circled arrow and a one-line subtitle at the middle left (`-03`, `-04`).
4. Programmes: **tall photo tiles with the name and a circled arrow on the image**, running off the right edge as a horizontal row.
5. Healers: a portrait on the left, a grey quote panel on the right (an italic quote, the name, a title, "VIEW MORE INFO"), with dash pagination (`-05`).
6. An Instagram grid.
7. A grey band, **"Contact Us. Choose Health."**, with phone and email pills.
8. NABH certificates.
9. A charcoal footer (sampled #3E3E3E) with © and social icons (`-06`).

**Inner page (Kalari Rasayana).**
- The hero was grey while loading. On it: the caps name, the subtitle "Ayurvedic Healing By A Serene Lake" and a location pin, "PARAVOOR, KERALA".
- Then a centred paragraph and **one inset photo inside the content column** (about 1,000 px wide, not full bleed) (`cgh-hospital-1440-*`).

**Phone (390).** A grey placeholder showed until the image loaded (`cgh-home-390-00`). The hero then takes about 75 % of the screen: the headline and an outlined "BOOK NOW". Under it, **a brown "Contact us" band with the phone and email is visible on the first screen** (`cgh-home-390-01`).

**Colour (visual estimate).** About 55 % photos, 35 % white and light grey, 10 % warm brown and charcoal. Text is mid-grey #717171, which is low contrast for 16 px body (4.9:1 on white, just above AA).

**What makes it feel premium.** Big, calm, well-lit Kerala photography; very little UI; contact details shown openly instead of a booking engine. Its photography is far better than Citrine's, and much of the effect depends on it.

### 1.5 Motion across the four, as observed

| Site | What moves | How it feels | Worth taking |
|---|---|---|---|
| Marriott | The search panel docks to a full-width strip once scrolled; on hotel pages the property and booking bars stick together; carousels with a "01 —— 09" progress rule | Functional, no decoration | **Docking** of the enquiry entry; a progress rule as a timer |
| Le Méridien | The search panel sticks under the header; a peeking carousel steps one slide at a time | Still, editorial | The **stillness**: one motion idea per section at most |
| Lingers | Images below the fold sit washed out and fade in as they enter; the corner widget and phone bar never move; content waits for a loader | Slow, soft, sometimes too slow (blank pages for 5 s) | **Images that arrive** rather than pop; a fixed phone action bar |
| CGH Earth Ayurveda | Full-viewport hospital panels are `position: sticky`, so each slides up over the one before; a contact bar appears at the top once scrolled; programme tiles scroll sideways | Cinematic, driven by the photography | **Layering on scroll** as a principle (the header and enquiry bar move together), not the full-screen panels |

None of the four showed a scroll-scrubbed transform on the first screen, a split-letter headline or an animated gradient. Their motion either serves navigation (docking, sticking) or lets photos arrive.

---

## 2. The best parts: what to take, what to leave

Fit is judged against Citrine's situation: a group of hotels and resorts (seven in Kerala when this section was written; nine across three countries now, §3.11), enquiry only, a raster logo, and photos of 1024–1600 px with no originals (`prototypes/assets/SOURCES.md`).

### Marriott
**Take**
1. **A search bar that turns into a docked strip.** For Citrine: an **enquiry bar** (Where · When · Guests · **Plan your stay**) that overlaps the hero's lower edge on the first screen, then docks under the header as a full-width white strip with a hairline when it reaches the top. *Fits: enquiry is Citrine's conversion, and this keeps it one click away without a floating widget.*
2. **One property template with fixed bars** (for property pages): a sticky property bar (name · place · phone · Enquire) and section tabs (Overview · Rooms · Dining · Things to do · Events · Gallery), the same on all seven. *Fits: seven properties of uneven content still look like one company.*
3. **A small caps eyebrow as the H1 and a larger display line as the visual headline.** Citrine's copy already does this (`copy/pages/home.md`, H1 note).
4. **A dark footer with four labelled columns.**

**Leave**
- The promotions masonry, loyalty and credit-card upsells, AI search, and a different card shape in each row: noise, and nothing Citrine has to sell.
- Swiss 721 at 700 everywhere: licensed, and loud.
- The grey #F4F4F4 page background: it makes the site feel like an app.

### Le Méridien
**Take**
1. **A centred statement block**: an eyebrow, one light-weight heading, one or two sentences, and one text link with an arrow. *Fits: Citrine has little copy, and this makes little look intentional.*
2. **Light-weight display type** (weight 300) at large sizes, so headings feel quiet rather than shouted. Citrine gets this from Source Serif 4 Light, not from a grotesque.
3. **The text and image split** (text in about 5 columns, image in about 7) for one-property features ("One place, up close: Vanya").
4. **A small place eyebrow over a serif name** on each property tile (used in the bento, §3.8).
5. **Brand expressed through the display font and one action colour inside a shared template**: the Marriott/Le Méridien hotel pages prove one template can carry two identities.

**Leave**
- The teal band under the hero (no counterpart in Citrine's palette).
- All-caps headings everywhere: harder to read, and it fights Citrine's lowercase logo.
- Lifestyle photography with models: Citrine has none and should not fake it.
- The peeking carousel for properties: it hides most of the portfolio at any moment.

### Lingers
**Take**
1. **Enquiry always within reach on the phone**: a fixed bottom bar. For Citrine: **Plan your stay | WhatsApp | Call**, the channels Citrine actually uses.
2. **The enquiry form's "No particular room / please advise me" choice.** For Citrine: "**Not sure yet, suggest a place**" as an option in the place selector and the enquiry sheet. *Fits exactly: an operator of several places that sells by conversation.*
3. **A serif-led voice.** The serif carries headings and reading text, and a small sans does labels. Plus a warm off-white band colour instead of pure grey.
4. **Opening hours beside the phone number in the footer** ("everyday from 8 a.m. to 7 p.m."), once the client gives the hours (already a `[CLIENT]` item in `copy/pages/home.md`).

**Leave**
- The watermark wordmark (it would mean redrawing or enlarging the raster logo, which is not allowed).
- Taupe body text (#777162 on #F7F7F7 is 4.5:1, exactly at the AA floor for body, with no margin).
- Cormorant Garamond at body size (thin strokes, poor on Windows).
- "Continue reading" truncation, the blank-on-load inner pages, the consent wall, and the separate BOOK button: Citrine has no engine.
- The fixed desktop corner widget: it covers content. The docked bar does the same job more cleanly.

### CGH Earth Ayurveda
**Take**
1. **A first screen with one centred serif headline and one action** on a calm photo.
2. **Contact shown openly** (phone and email in a band near the top on the phone, and a "Contact Us" band before the footer). For Citrine: the enquiry bar's line "A person at Citrine replies with options and a price. Or WhatsApp us · Call 1800 2020 166" under the hero, and a contact band in "Plan your stay".
3. **Tall image tiles with a label and a circled arrow** for "Ways to stay" (four tiles), with the whole tile as the link.
4. **A quote set on a neutral panel beside a photo** for "Why guests come back".
5. **Inset photos inside the text column** on inner pages, rather than full-bleed. *Fits: it keeps low-resolution photos at a size they can carry.*

**Leave**
- **Full-viewport stacked property panels.** They are striking with CGH's photos, but Citrine's 1200 × 500 and 1560 × 660 images would be upscaled about 2× and soft (see `SOURCES.md`).
- Adobe Garamond Pro (licensed).
- Grey #717171 headings and body.
- "BOOK NOW" as the label (Citrine never says Book).
- An enquiry page with no form.

---

## 3. The revised direction: "one welcome, many places"

One sentence: **warm white pages and a serif voice, a slow citrine field that answers the pointer in a few chosen places, liquid-glass controls, every photo shown no larger than it can carry, and the enquiry always one click away.**
- Lingers and CGH set the mood, Le Méridien sets the composition, and Marriott sets the order.
- **The user's own visual vision sets the surface:** no pink in the interface, liquid-glass buttons, and fluid gradients in the Citrine colour scheme that move with the cursor (recorded in `CLAUDE.md`).
- That language is louder than any of the four references. §3.12 sets out the restraint that keeps it premium.

The direction is for a **group in three countries**: India (seven properties in Kerala), Spain (Torres de Selma) and Malaysia (Lotus Desaru Beach Resort & Spa), organised country → region → property (`CLAUDE.md`, "Brand scope" and "International properties"). Nothing at brand level names a state or a count; Kerala and place names appear only as facts about a property or a region. §3.11 ("Built to expand") sets out how every part holds with more or fewer properties, regions and countries.

### 3.1 Layout grid
- 12 columns, gutter 24 px, content max 1280 px.
- Side margins: 80 px from 1101 px up, 40 px from 861 to 1100, 20 px at 860 and below.
- Vertical rhythm: sections 120 px top and bottom on desktop, 72 px on phones. The intro is 112/104 px.
- Text measure: centred statement blocks at **max 760 px**; body copy at most about 68 characters.
- Cards: 4 columns at 1440 (about 298 px each); 2 columns from 861 to 1100; 1 column at 860 and below.

### 3.2 Type: the main carrier of quality (user's instruction)

The pairing was chosen on a specimen page, not assumed: **`prototypes/type-specimens.html`**, screenshots in `prototypes/screenshots/type/` (`spec-1440-1…6.png` rendered at 1×, the stand-in for a non-retina Windows screen; `spec-390-1…6.png` at 2× on a phone). Each specimen sets the same Citrine material:
- the nav and the Plan your stay button;
- the hero headline over a photo, with eyebrow and italic place line;
- an H2, a lede and body copy;
- a property tile;
- a facts list with phone, price, unit count and season;
- a guest quote;
- a feature strip: lining vs old-style figures, small caps, ₹ € RM, the true italic and the UI face.

Defaults on templated sites were left out on purpose: Playfair Display, Cormorant, Fraunces, DM Serif, Inter, DM Sans, Poppins, Montserrat.

| | Pairing | Result |
|---|---|---|
| A | Source Serif 4 Light + Outfit (the current direction) | Solid body text with a large x-height. At display size the Light weight looks thin and generic; the headline has little presence |
| B | Newsreader + Outfit | **The best display face of the set**: tighter, more contrast, more character at 64–72 px, and a beautiful true italic. As body text at 17 px on a 1× render it is visibly lighter and smaller than Source Serif 4 |
| C | Bodoni Moda + Source Serif 4 + Outfit | **Fails on a 1× screen**: Didone hairlines break up at heading sizes (the crossbar of the "H" in "Hotels" disappears at 40 px), and they shimmer over photos. Also reads as fashion rather than hospitality |
| D | Literata + Hanken Grotesk | The most legible text face, but the display reads bookish and heavy. Hanken is a sound grotesque but loses the kinship with the rounded wordmark that Outfit has |
| E | Newsreader with text at 19 px | Better than B, but the reading text is still lighter than Source Serif 4 at 18 px. The larger size shortens the measure and makes long pages feel large-print |
| **F** | **Newsreader (display, headings, names, italic voice) + Source Serif 4 (reading text) + Outfit (UI)** | **Recommended**: each face does only what it does best (below) |

**Why F wins.**
- Newsreader carries every line that should feel crafted: display, H2, property names, quotes and the italic place line.
- Source Serif 4 carries every line that has to be read comfortably on a cheap screen: lede, body, tile lines and form values.
- Outfit carries the interface, and its rounded geometry is the one face that sits naturally beside the lowercase pink wordmark.
- Newsreader and Source Serif 4 are both transitional serifs with optical sizes, so the pair reads as display and text cuts of one voice, not as two competing serifs.
- **Cost:** one more family than today (Newsreader roman and italic). Source Serif 4 drops to roman only.

**What the served fonts actually have (checked, not assumed).**
- The Google-served Newsreader and Source Serif 4 render **no old-style figures and no true small caps**: the specimen's `oldstyle-nums` and `small-caps` lines are identical to the lining and lowercase lines.
- All three text faces render ₹ and €.
- True italics load for Newsreader and Source Serif 4.

So the rules are:
- **lining figures everywhere** (tabular where figures align or must not jump: phone numbers, prices in lists, dates in tables, guest counts);
- **tracked caps, not small caps,** for eyebrows;
- **no faux styles anywhere:** `font-synthesis: none`, and only weights and italics that are actually loaded.
- If old-style figures or small caps are wanted later, self-host the full OFL releases with `next/font/local`; check each release's features first.

**Families and loading (`next/font/google`).**
- `Newsreader`: `axes: ['opsz']`, weights 300–500, italic 400.
- `Source_Serif_4`: `axes: ['opsz']`, weights 400–600, roman only.
- `Outfit`: weights 400–600.
- Preload Newsreader roman and Outfit; Source Serif 4 is below the fold on first paint except in the enquiry bar.

**The scale.** One modular scale, ratio 1.25 on an 18 px body, with eight sizes. Line heights sit on a 4 px grid, so headline, lede and body keep one baseline rhythm.

| Role | Face, weight, optical size | Desktop size / line | Phone | Tracking | Measure | Notes |
|---|---|---|---|---|---|---|
| Display (hero line) | Newsreader 300, `opsz` 72 | `clamp(42px, 4.7vw, 68px)` / 1.06 | 40 px | −0.022 em | max 12 em | Sentence case; `text-wrap: balance` |
| H2 | Newsreader 350, `opsz` auto | `clamp(32px, 3.05vw, 44px)` / 48 px | 32 px | −0.015 em | max 14–16 em | `balance` |
| Name, large tile | Newsreader 350 | 35 / 40 | 24 / 28 | −0.015 em | | Over photo with scrim |
| Name, wide tile | Newsreader 400 | 28 / 32 | 24 / 28 | −0.01 em | | |
| Name, single tile; H3 | Newsreader 400 | 22 / 28 | 24 / 28 | −0.005 em | | Under 32 px nothing over a photo is lighter than 400 |
| Place line, quotes | **Newsreader italic** 400 | 22 / 28 | 18 / 24 | 0 | | The one italic voice: the place under a property, a guest's words |
| Lede | Source Serif 4 400 | 22 / 32 | 20 / 30 | 0 | max 36 em | `text-wrap: pretty` |
| Body | Source Serif 4 400 | 18 / 28 | 18 / 28 | 0 | about 66 characters | `pretty` |
| Small (tile lines, captions) | Source Serif 4 400 | 15 / 24 | 16 / 24 | 0 | | |
| Eyebrow | Outfit 500, caps | 12 / 16 | 12 / 16 | +0.14 em | | Tracked caps (no small caps in the served fonts) |
| UI: nav, buttons, links, tabs | Outfit 500 | 15 / 20 | 15 / 20 | +0.01 to +0.02 em | | Filter counts 11 px tabular |

**Typographic details** (all in the prototype):
- Curly quotes and apostrophes (’ “ ”).
- En dashes in ranges ("2022–2023", "October–February").
- Non-breaking spaces inside "1800 2020 166" and between "₹" and the amount ("₹6,500").
- "&" kept only where it is part of a name ("Lotus Desaru Beach Resort & Spa", "Weddings & Events").
- `text-wrap: balance` on headings and `pretty` on paragraphs.
- The H1 eyebrow is the page's H1, as `copy/pages/home.md` specifies.

**Legibility, measured honestly.**
- **On white:** text roles run from 6.0:1 (ink-600 eyebrows, counts and labels) to 17.2:1 (ink-900).

| Role | Contrast |
|---|---|
| ink-900 text on white | 17.2:1 |
| ink-700 lede and tile lines on white | 8.5:1 |
| ink-600 eyebrows, counts and labels on white | 6.0:1 |
| ink-600 on sand | 5.4:1 |
| Ink labels on citrine glass, worst case over any backdrop | 6.4:1 |
| Ink labels on light glass, worst case | 7.0:1 |
| White labels on dark glass (over photos), worst case | 5.2:1 |
| Umber accent (links, markers) on white | 9.8:1 |

- **Over the bento tiles:** all tile text sits inside the bottom 60 % of the tile, where the scrim is at least 60 % black. The self-test checks this at every width. White text there holds **5.7:1 even over a pure-white pixel**, so the tile eyebrows are set full white.
- **Over the hero:** the scrim alone was **not** enough.
  - I measured the brightest 5 % of pixels behind each text zone on every hero photo. Anubhav's headline fell to 2.8:1 (cloud) and Vanya's place line to 3.9:1.
  - A soft radial shade behind the centred copy (32 % black at its centre, fading to clear) brings every photo to at least 3.5:1 for the headline (large text needs 3:1) and at least 4.6:1 for the place line and link.
  - The 12 px H1 eyebrow still fell to 2.4:1 on four photos, so it sits on a dark-glass pill. That holds at least 5.2:1 even over white.
  - The two user-supplied photos were measured the same way:
    - Lotus Desaru (with its grade): headline 4.9:1, place line 5.2:1;
  - Le Crown at dusk: the lit façade sits behind the text, giving headline 4.2:1 and place line 4.3:1. A per-photo extra centre shade (`heroShade: .09` in the data) brings it to 4.5:1 and 4.6:1 without darkening the other photos;
    - Torres de Selma: the place line measured 4.3:1 at its first focal point (a pale courtyard behind the text). Moving the focal point to 45 % 35 % brings it to 4.8:1, with the headline at 4.0:1.
- **Light weights on a 1× Windows-like render:**
  - Newsreader 300 holds at 42 px and above over the scrim; below 32 px nothing over a photo is lighter than 400.
  - Bodoni Moda (C) was rejected for exactly this reason.

### 3.3 Colour: no pink in the interface (user's vision)

**Rule.** The logo keeps its pink and is never altered. No control, text, rule, focus ring or background in the interface uses pink. The self-test scans every element's computed colours for pink hues (the logo image is exempt).

**Working interpretation of "the Citrine colour scheme"** (to be confirmed by the user): the warm end of the logo and the citrine stone, from golden yellow through amber to orange. The two readings are shown side by side in `prototypes/palette.html`.

| Token | Value | Use | Contrast |
|---|---|---|---|
| `paper` | #FFFDF8 | Page white, a touch warm; the bento and reading sections | ink 17.0:1 |
| `ground-0` cream | #FFF8EC | Light end of the field | ink 16.3:1 |
| `ground-1` pale citrine | #FCE7B8 | | ink 14.2:1 |
| `ground-2` citrine | #F9D06B | Field; **primary glass tint** | ink 11.7:1 |
| `ground-3` amber | #F5B04A | Field | ink 9.2:1 |
| `ground-4` tangerine | #EF8E3A | Deep end of the field | ink 7.1:1 |
| `ink` | #1B1B1B | All text on the ground and on glass | 17.2:1 on white |
| `ink-2` warm ink | #4E453C | Secondary text on paper and on the veiled intro | 9.4:1 on white; 6.4:1 under the intro veil; **3.8:1 on unveiled tangerine, so never there** |
| `ink-3` | #6B6056 | Smallest text, paper only | 6.1:1 on white |
| `accent` umber | #6B3600 | Links, active markers, focus underlines, placeholder outlines | 9.8:1 on white; 6.6:1 under the intro veil |
| Yellow, amber or orange as text | | Never | 1.5–2.4:1 on white |

**What is gone:**
- pink-700 as the action colour;
- the solid pink button;
- the animated gradient button;
- the blush neutrals.

The ink ramp is warmed (it was derived from the logo and leaned pink).

**How the pink logo sits against it, honestly.**
- On the header's cream glass plate it reads cleanly.
- Bare on citrine or tangerine, the wordmark loses separation: pink against those stops is 2.6:1 and 1.6:1, and its pink-to-orange gradient runs into the field.
- **So the logo always sits on the cream plate**: the header glass is denser (72 %) for exactly this reason, and the logo is never placed bare on the ground.
- Even then there is a mild clash in temperature. The interface is gold and amber, the logo is magenta-led, and the logo becomes the one cool-pink note on the page. Its orange end belongs to the field; its pink start stands apart.
- I think that is acceptable, because a logo is allowed to be the only note of its colour, but the user should see it (palette sheet and screenshots) before deciding.

**Alternative reading (B), for the user's choice.** The ground uses the logo's full ramp: cream, blush, coral, orange-red and pink. Controls and text stay ink and citrine glass.
- It matches the logo better.
- But it makes pink the dominant colour of every ground band, which works against "remove pink" in spirit, and the citrine button sits less happily on coral.
- Built as `revised-direction.html?palette=ramp`. **I recommend A.**

**The old 60-30-10 mapping is superseded.** In its place, a proportion rule:
- **about 65–70 % paper** (the bento, reading sections, the hero's photo excluded from the count);
- **20–25 % ground** (header band, the intro, the closing band and footer);
- **under 10 % glass and accent.**

### 3.4 Imagery
- **Show each photo no larger than it can carry.** On a 1× screen, no image is shown at more than about 1.25× its source pixels, except the hero, which gets a darker scrim and a slow drift to hide softness.
  - Property tiles in the bento are sized by photo quality, so no tile is shown above 1.0× on a 1× screen (§3.8 has the per-tile factors).
  - Inner pages use inset photos at the column width (CGH), not full bleed.
- **Consistent crops within a row** (Le Méridien): all portrait in the property grid, all tall in Ways to stay.
- **No people-led lifestyle shots invented or bought** to imitate the references.
- Hero scrim: a vertical gradient from 30 % black at the top, through 22 % and 36 %, to 64 % at the bottom.
- Image radius is 6 px on tiles (quieter than the current 16–22 px). Full-bleed images have none.
- Ask the client for original-resolution photos. This is the single biggest quality lever. See Decisions.
- **The set of nine, now including the two user-supplied photos.** Measured at a common 1000 px width:
  - Torres de Selma (2000 × 1334) and Lotus Desaru (1536 × 1024) are the best files in the set: sharpness 24.2 and 55.0.
  - They do not hold together equally:

| | Torres de Selma | Lotus Desaru |
|---|---|---|
| Look | A calm aerial of stone buildings among pine hills | Saturated blue, pink and lilac blocks around pools |
| Saturation | 0.47, the Kerala median | 0.63, like Wave and Vishram |
| Hue spread (entropy) | 1.87 bits | **2.65 bits, the widest of the nine** |
| Sits with the set | Naturally | Fights the quiet type and the citrine field |

  - **Common treatment, recommended:**
    1. **Crop discipline:** a focal point per photo in the data, so tiles and hero crop to the subject.
    2. **A per-photo grade only for outliers** (`img.grade` in the data). Today only Lotus Desaru has one: `saturate(.8) contrast(.98)`.
    3. **No global grade:** the Kerala photos are already muted (median saturation 0.39–0.47) and would only get duller.
  - Lotus Desaru is also flagged `busy` (it would keep it out of a large tile; with whole-photo tiles there is no large tile now, §3.8).

### 3.5 Navigation and enquiry entry
- **Header: colourless clear glass (client).** 88 px (72 px on phones), sticky. It has no tint of its own: no cream, yellow or amber in its fill.
  - **What it is made of.** A neutral white veil, blur 22 px with saturation 1.6 (plus the SVG refraction on Chromium), a light hairline bottom edge and a specular top line.
  - **The hero runs up under it**, so the photo shows through.
  - **The veil follows what is behind it**, transitioning over 640 ms:
    - over each hero photo it takes that photo's measured `navVeil` (30–67 %), so ink links hold at least 4.5:1;
    - over a photo tile further down it is 62 %;
    - over the white page and the light ground it is 18 %.
  - **The logo stays untouched.** Over photos it sits in its own clear-glass capsule (neutral white, `logoVeil` 63–86 % per photo), which mirrors the citrine "Plan your stay" capsule on the right. Over the page the capsule fades to nothing. The phone menu button gets the same capsule.
  - **Fallbacks:** no `backdrop-filter` gives 94 % white; `prefers-reduced-transparency` and `prefers-contrast: more` give solid white (with an ink edge for contrast).
  - **Measured nav contrast**, on the rendered screenshots (conservative: antialiased strokes never reach full ink):

| Behind the header | Stays | Weddings & Events | Our Story | Contact | 1800 2020 166 | Phone menu icon |
|---|---|---|---|---|---|---|
| Neelagiri (darkest, night) | 6.1 | 7.1 | 5.9 | 5.3 | 9.0 | 7.0 |
| Anubhav (brightest) | 6.2 | 7.3 | 5.9 | 5.3 | 9.1 | 5.6 |
| Le Crown (night) | 5.1 | 5.9 | 5.0 | 4.6 | 7.2 | 7.1 |
| Mango (night) | 6.2 | 6.8 | 5.1 | 4.6 | 7.4 | 7.1 |
| Photo tiles below the hero | 5.7 | 6.3 | 5.2 | 5.3 | 8.1 | 6.6 |
| Light section | 8.1 | 11.0 | 8.3 | 7.7 | 14.3 | 4.4 (icon; 3:1 needed) |

  - **Where clear glass and legibility could not both be met:** over the night photos and the busy tops of Wave, Vanya, Vishram and Lotus, a truly clear bar (14–24 % veil) measured 1.2–4.0:1 for nav text, and the pink wordmark vanished against the dark. So over photos the bar is frosted rather than clear (up to 67 % on Neelagiri), and the logo has its capsule. It stays colourless throughout.
  - Links: Stays ▾ · Weddings & Events · Our Story · Contact, the toll-free number, and **Plan your stay** in citrine glass (the one accent).
  - **Stays opens a panel built from the data, country → region → property:** India / Kerala (seven properties, each with its town), Spain / Catalonia (Torres de Selma, Aiguamúrcia), Malaysia / Johor (Lotus Desaru), and "All nine stays →".
- **Enquiry bar (desktop and tablet).** Where · When · Guests · **Plan your stay**. "Where" is a native select with one `optgroup` per region and country ("Kerala, India", "Catalonia, Spain", "Johor, Malaysia"), generated from the data, and ends with **"Not sure yet, suggest a place"**.
  - It overlaps the hero's lower edge by 56 px, so it is on the first screen at 1440 × 900.
  - It is a **light-glass panel** (78 % tint, 22 px blur) with a citrine-glass **Plan your stay**. It sticks under the header; when docked it loses its top radius and reads as one glass layer with the header.
  - Under it, before docking: "A person at Citrine replies with options and a price. Or WhatsApp us · Call 1800 2020 166".
  - "Plan your stay" opens the existing enquiry sheet, prefilled.
- **Phones.** No inline bar. A **fixed light-glass bottom bar: Plan your stay (citrine glass, fills the width) | WhatsApp (light-glass icon) | Call (light-glass icon)**, all 52 px tall.
- **Enquiry sheet and form.** Keep the existing sheet and add the "Not sure yet, suggest a place" choice (Lingers). Fields as in `copy/pages/home.md` §7.

**Liquid glass (user's vision): what it is and where it is used.**

*The recipe:*
- A translucent tint over the backdrop, `backdrop-filter: blur(14px) saturate(1.6)`; 22 px for the bars that float over content.
- A specular top edge (an inset 1 px white line) and a lighter top half: the tint is 12 % denser at the top.
- A 1 px white rim, an inner glow, and a two-layer depth shadow.
- **A pointer-reactive highlight**, on light and citrine glass only: a soft white bloom that follows the pointer inside the control (rAF-throttled, mouse only). It earns its place because it shows the control is live without moving it. On dark glass it is left out, because a white bloom would lower the white label's contrast.
- **Refraction:** a subtle lensing of what is behind, via an SVG `feTurbulence` + `feDisplacementMap` filter referenced from `backdrop-filter: url(#lg-refract)`.

*Where it is used:*
- **Citrine glass** for every primary "Plan your stay": nav, enquiry bar, enquiry tile, closing band, phone bar.
- **Light glass** for the header, the enquiry bar, the phone action bar and secondary buttons (WhatsApp, Call).
- **Dark glass** only over photos: the hero's H1 pill and the Pause button.
- **Not glass:** the bento tiles (photo tiles with a scrim; glass on top of photos in a grid would turn the grid into a tech demo), the Stays panel (paper), and the filter tabs (text).

*States:*

| State | Treatment |
|---|---|
| Hover | Lifts 1 px; the highlight appears |
| Pressed | Settles, scale 0.985, with a deeper inner shadow |
| Focus | 2 px ink ring with a 6 px white halo, visible on photo, glass and ground alike |
| Disabled | 55 % opacity; no highlight or lift |
| Reduced motion | No lift and no transition |

**Label contrast is guaranteed by the tint's minimum opacity, not by the backdrop.** Each opacity was solved so the label holds 4.5:1 even if the backdrop is pure black (ink labels) or pure white (white labels). That covers every photo and every state of the moving field. The self-test recomputes it from each element's live tint:

| Glass | Tint, minimum opacity | Label | Worst case |
|---|---|---|---|
| Citrine (primary) | #F9D06B at 74 % | ink | 6.4:1 |
| Light (header 72 %, enquiry bar 78 %, buttons 66 %) | #FFFAF0 | ink | 7.0–9.8:1 |
| Dark (over photos) | #1A1208 at 62 % | white | 5.2:1 |

*Browser levels:*

| Browser | What it gets |
|---|---|
| Chromium (Chrome, Edge, Opera, Samsung Internet) | Blur, saturation **and refraction**. Opted in by class only when Chromium is detected, because elsewhere `url()` inside `backdrop-filter` would drop the whole declaration |
| Safari (`-webkit-backdrop-filter`) and Firefox 103+ | Blur and saturation, no refraction |
| No `backdrop-filter` | Same look with the tint raised to 90–94 % (`@supports not`) |
| All | The same label contrast, which never depends on the blur |

Only Chromium was tested (see §9).

### 3.6 Hero
The landscapes cycle (Concept 1), kept as the concept and restyled. Its old name "Seven Landscapes" is retired, because the count must not be fixed.
- The photo sits **below the white header**. Its height is the viewport minus the header minus 56 px, with a minimum of 560 px and a maximum of 900 px.
- **Centred**, in this order (copy from `copy/pages/home.md`):
  - the H1 eyebrow on its dark pill: "Citrine Hotels and Resorts: places to stay, chosen by landscape";
  - the display line in Newsreader Light: **"Different places. One warm welcome."**;
  - the place line in Newsreader italic, changing with each place: "{property} · {place} · {one fact}", for example "Lotus Desaru Beach Resort & Spa · Desaru, Johor, Malaysia · A beach resort laid out for families";
  - one text link, "Explore {property} →".
- **Brand-level headline options.** Each is true today and stays true if a property opens elsewhere; none promises that one will.
  - **A. "Different places. One warm welcome."** (recommended, and copy's option A) It is built on the welcome, the one thing every property shares.
  - B. "Wake up somewhere different." Built on choosing by landscape.
  - C. "Choose the view. We'll plan the stay." Built on the enquiry.
- **Section titles:**
  - "Choose your landscape" (copy's, used). Alternatives: "Where would you like to wake up?" and "Our hotels and resorts".
  - "Where we are" stays as it is: it names no place.
- **The place index**, generated from the data:
  - Grouped by region and country: a small caps label ("Kerala, India", "Johor, Malaysia") sits over each group's names, and the groups share one grid (CSS subgrid).
  - On phones the groups flow into the chip row, with the label as a non-interactive chip.
  - The active rule fills white over the dwell (it is the timer). Pause / Play on the left.
- **Which properties cycle.**
  - Every property whose photo can fill the hero: cover scale at most 1.55× at 1440 × 756 on a 1× screen.
  - Today that is nine: the seven in Kerala, Torres de Selma and Lotus Desaru (with its grade).
  - Since the user supplied new photos, all **nine** qualify, so the hero cycles every property, as copy (`home.md`) says. The size rule stays in place for future properties.
  - With more than nine qualifying properties, the index keeps nine, chosen round-robin across regions so every region is represented, in data order.
- Auto-advance: 7 s (6 s on phones), a 1.2 s crossfade, and a scale drift from 1.045 to 1. It pauses on hover over the index, on focus inside the hero, in a hidden tab and with the button. **Under reduced motion it starts paused.**
- **Entrance and scroll behaviour:** see §3.9.
- **Dropped:** the scroll-scrubbed frame shrink with rounded corners, and the sunrise-gradient timer fill.

### 3.7 Homepage sequence (sections keep `copy/pages/home.md` numbering)

| # | Section | Pattern (source) | Surface |
|---|---|---|---|
| 0 | Hero and enquiry bar | §3.6 and §3.5 (CGH first screen, Marriott docking) | Photo, then white |
| 1 | About Citrine | Centred statement: eyebrow, H2, lede (copy's paragraph: no count, places as facts), "Our story →" (Le Méridien) | White |
| 2 | Choose your landscape | H2 left; two rows of text filters right: **Where** (All places · Kerala, India · Spain · Johor, Malaysia, each with a count) and **Landscape** (Any · Water · City · Forest · Hills · Garden · Beach). Every property and a "Not sure yet? Tell us where and when" tile on sand form **one bento block**; sizes follow photo quality and stated scale (§3.8) | White |
| 3 | Where we are | **A list by country with a small locator per region**, not an outline of Kerala (§3.11) | **Sand** |
| 4 | Ways to stay | **Four tall tiles**, label and circled arrow on the photo, whole tile a link (CGH programmes). Only with real photos; otherwise a 4-column text list on white | White |
| 5 | One place, up close: Vanya | **Split**: text in 5 columns, photo in 7 (Le Méridien) | White |
| 6 | Why guests come back | **Quote on a sand panel beside one photo** (CGH healers); the award as an eyebrow | White with a sand panel |
| 7 | Plan your stay | The full form (with "Not sure yet") on the left; a **contact column** on the right: WhatsApp, Call 1800 2020 166, email, hours [CLIENT] (Lingers and CGH) | Sand |
| 8 | From the journal | Three text-led cards (serif titles), small inset images | White |
| 9 | Footer | ink-900; **four labelled columns** (Stays · Plan · Company · Reservations) (Marriott); one centred line, "Reservations 1800 2020 166 · {hours}" (Lingers); legal | Ink |

### 3.8 Property presentation

#### Homepage: the bento, every photo whole (client's correction)

The client's words: **"Get the image to fit completely. That was the purpose of the bento grid."** So the tile shapes follow the photos, not the other way round. The earlier fixed 4-column grid, which cropped photos into 294 × 340 portrait cells (Neelagiri showed only its middle third), is replaced.

**How it works: justified rows.**
- **Each tile takes its photo's own aspect ratio**, read from the file's real pixel size in the data (`img.w / img.h`).
- **A row's tiles share one height**, and each tile's width is its share of the row in proportion to its ratio: (row width − gaps) × ratio ÷ Σ ratios. So a row fills the width exactly and every photo is shown whole.
  - In CSS each tile is `flex: <ratio> 1 calc(… − 0.5px)` with `aspect-ratio: <ratio>`. The 0.5 px trim keeps rounding from wrapping a row, and flex-grow in proportion to the ratio gives it back.
  - `object-fit: cover` stays only as a safety net, and it now crops by rounding alone.
- **Which photos share a row is decided by a small optimal partition** (dynamic programming over the data order, so reading order and region grouping are kept). Each row's height should land near a target, never below a legibility minimum, and no photo should be shown wider than about 0.85× its own pixels on a 1× screen.

| Mode | Target row height | Minimum | Photos per row |
|---|---|---|---|
| Desktop (from 1101 px) | 320 px | 210 px | up to 3 |
| Tablet (861–1100 px) | 250 px | 200 px | up to 2 |
| Phone | — | — | one per row, at the photo's own ratio, with text below on white |

- **The "Not sure yet?" tile closes the grid.** It has no photo, so its ratio is free: it takes whatever width is left in the last row at that row's height (at least 300 px, at most half the row on desktop). There is never a hole.
- **Nothing is hand-placed.** Counts, rows and widths all come from the data, so the grid holds with more or fewer properties (`?stress=12`, `?only=6 / 3 / 1` all pass). Filtered views use the same method on the subset, so filtered photos are whole too.
- The layout is recomputed only when the mode changes (desktop ↔ tablet ↔ phone); within a mode the shares are percentages and simply scale.

**Text over the photos.**
- Eyebrow, name, line and Explore / Enquire stay on the photo over the bottom scrim.
- The scrim is now measured in pixels, not percent, because rows vary in height: at least 60 % black over the bottom 190 px, fading to clear by 260 px. White text there holds 5.7:1 even over a pure-white pixel.
- The self-test checks that every tile's text starts within 190 px of its bottom. Measured: 141–179 px at 1440 and 1246, and 147–187 px at 900.
- On rows shorter than 270 px (`tile--short`), the line is clamped to one line so the text stays in the protected zone; the full line is on the property page.
- On phones the text sits below each photo, so nothing covers it.

**Today's rows at 1440** (content width 1280 px):

| Row | Tiles (width × height, px) |
|---|---|
| 1 | Wave 441 × 248, Neelagiri 386 × 248, Vanya 372 × 248 |
| 2 | Anubhav 611 × 258, Le Crown 612 × 258 |
| 3 | Mango 616 × 257, Vishram 607 × 257 |
| 4 | Torres de Selma 449 × 300, Lotus Desaru 450 × 300, Not sure yet? 300 × 300 |

At 1246 the partition changes (Wave and Neelagiri together; Vanya and Anubhav; Le Crown and Mango; Vishram and Torres de Selma; Lotus Desaru with the enquiry tile), and every row is still full.

**Measured crop per tile.** This is the share of the photo cut away, from the rendered box against the file's pixel size, as recorded by the self-test:

| Photo | Ratio | 1440 | 1246 | 900 | 375 |
|---|---|---|---|---|---|
| Wave | 1.78 | 0.01 % | 0 % | 0 % | 0.01 % |
| Neelagiri | 1.55 | 0.01 % | 0.01 % | 0.02 % | 0.01 % |
| Vanya | 1.50 | 0.02 % | 0.05 % | 0.06 % | 0 % |
| Anubhav | 2.36 | 0 % | 0 % | 0.01 % | 0.01 % |
| Le Crown (dusk) | 2.37 | 0 % | 0 % | 0 % | 0.01 % |
| Mango | 2.40 | 0 % | 0 % | 0 % | 0 % |
| Vishram | 2.36 | 0 % | 0 % | 0.01 % | 0.01 % |
| Torres de Selma | 1.50 | 0 % | 0.05 % | 0.06 % | 0 % |
| Lotus Desaru | 1.50 | 0 % | 0.02 % | 0 % | 0 % |

The 1246 column is from the run before the short-row change; that change affects text only, not photo boxes. **The worst crop anywhere is 0.06 %**, which is sub-pixel rounding. No letterbox bars and no blurred fill.

**Enlargement now.**
- No photo is shown larger than its file on a 1× screen.
- On a 2× screen, the largest tiles at 1440 (about 615 px wide) need about 1230 px: Mango (1200 px) is enlarged 1.03×; every other file is wider than that.

**What this costs compared with the cropped bento.**
- **No large feature tile.** The bento's 2 × 2 tile depended on cropping. Rows now differ only in height, so the grid reads as a calm photo wall rather than a composition.
- **Size follows photo shape, not quality or scale.** Lotus Desaru's wide tile "for scale" and Torres de Selma's large tile are gone. The four very wide photos (Anubhav, Le Crown, Mango, Vishram) now get the widest tiles because of their shape.
- **Rows are shorter than the old 340 px cells** (248–300 px at 1440), so the photos read smaller vertically and the scrim covers a larger share of short rows.
- **The order is the data order.** Changing the order changes the rows. That is a lever if the client wants a particular property more prominent: put it next to photos that make a taller row.

**Still true from before:**
- **Tile content:** the whole tile is the Explore link; Enquire is a separate link with the property in its accessible name; Tab goes name, Enquire, next tile; a keyboard-focused tile gets a ring around the whole tile.
- **No role line on any tile.** Torres de Selma in particular is never labelled "Managed by", "operated by", "run by" or "a Citrine hotel", and the arrangement is not described anywhere (client decision, `CLAUDE.md` "Citrine's role").
- **Filters:** Where leads, Landscape refines; unavailable landscapes are disabled.
- **Filter transition:** the tiles fade, the block's height eases to the new layout, and the new set unveils in reading order.
- **At larger counts:** up to eleven properties all show; from twelve, ten show plus "See all {n} stays".

#### Property pages (next phase)
The Marriott/Le Méridien template, made Citrine's own:
- the white header;
- a **sticky property bar**: name · place · "Call" · **Enquire about {property}**;
- section tabs: Overview · Rooms · Things to do · Events · Getting there · Gallery;
- a **5:2 hero** (Le Méridien), not full screen, so a 1560 × 660 source is barely upscaled;
- the H1 eyebrow "Welcome to {property}" and a serif H2;
- inset photos in the column (CGH).

The order is the same on every property, so a thin property page still looks complete.

### 3.9 Motion: Lenis and anime.js (fixed by the user)

**Rules.**
- One motion idea per section (Le Méridien's stillness).
- Motion either helps navigation (Marriott's docking, CGH's layering) or lets a photo arrive (Lingers).
- Nothing scroll-scrubbed is decorative: the only scrubbed values are a 12 % photo parallax and the hero copy's exit.
- **Scroll-linked values are driven from Lenis's `scroll` event, never anime's `onScroll`**, which runs one frame behind Lenis (`prototypes/README.md`). One-shot reveals may use anime's `onScroll` as a trigger only, as `prototypes/shared/common.js` does.
- **First paint is the final state.** A `<head>` script sets `data-motion` only when JS runs and reduced motion is off. Only `html[data-motion]` hides entrance elements, and the hero photo is never hidden (LCP). A 3 s safety timer removes `data-motion` if the motion module has not marked the page ready.
- Every duration, easing and distance is a token (below), read at runtime with `t()` and `ease()` from `shared/common.js`, so the reduced-motion overrides reach the JS.

**Motion tokens (revised values; names as in `design-system/tokens.css`).**

| Token | Value | Was |
|---|---|---|
| `--duration-fast` / `base` / `slow` / `slower` | 160 / 240 / 400 / 640 ms | same, `slower` unchanged |
| `--duration-reveal` | **800 ms** | 900 ms |
| `--duration-unveil` (new) | 1100 ms | n/a |
| `--duration-hero` | 1400 ms | same |
| `--duration-dwell` / `-mobile` | 7000 / 6000 ms | same |
| `--duration-crossfade` / `-manual` | **1200** / 700 ms | 1400 / 700 ms |
| `--stagger-base` / `--stagger-card` (new) | 80 / 90 ms | 80 / n/a |
| `--motion-reveal-distance` | **16 px** | 24 px |
| `--hero-settle-scale` / `--hero-drift-scale` | 1.06 / 1.045 | same |
| `--hero-parallax` (new) | 0.12 | n/a |
| `--scroll-lerp` | 0.1 | same |
| Easings | `standard` (0.2,0,0,1), `emphasized` (0.16,1,0.3,1), `crossfade` (0.45,0,0.55,1), `exit` (0.3,0,0.8,0.15) | same |

Under `prefers-reduced-motion` every duration except fast and crossfade is 0, the crossfades are 160 ms, the staggers are 0 and the distance is 0. Lenis is not created.

**1. Scroll feel (Lenis).**
- One Lenis instance (`initLenis()`), `lerp` 0.1, wheel multiplier 1, `syncTouch: false` (native touch scrolling on phones), anchors on.
- Not created under reduced motion; the same scroll handler then runs from the native `scroll` event.
- "Plan your stay" and each tile's "Enquire" call `lenis.scrollTo()` to the enquiry bar (1.1 s), then focus the Where field, prefilled with that property. On a phone they open the enquiry sheet instead.

**2. Hero entrance (anime timeline).** It starts when the first photo has decoded **or after 600 ms, whichever is first**, so text is never held back by a slow image.

| At | Element | Motion |
|---|---|---|
| 0 ms | Photo | Scale 1.06 → 1 over 1400 ms, emphasized (never hidden) |
| 200 ms | H1 eyebrow | Fade and rise 16 px, 800 ms |
| 300 ms, +80 ms per line | Display line | **Each line rises out of a clipping mask** (`splitText` lines, `wrap: 'clip'`), 1100 ms. If the font is not ready yet, the line fades in as one block instead |
| 560 ms | Place line | Fade and rise |
| 640 ms | "Explore …" link | Fade and rise |
| 700 ms, +80 ms each | Place index | Fade and rise 12 px, 640 ms; Pause button with the first |
| 820 ms | Enquiry bar | Fade and rise 24 px |
| 1400 ms | | Timer starts; the other six photos start loading |

**3. Hero cycle (anime).**
- The active rule's fill is an anime animation of `scaleX` 0 → 1 over the dwell. **It is the timer**: its `onComplete` advances to the next place, and anime pauses it in a hidden tab.
- Holds: hover over the index, focus inside the hero, the hero more than 60 % scrolled away, and the Pause button (remembered for the session).
- Change of place:
  - the new photo fades in on top over 1200 ms (700 ms when chosen by hand);
  - it drifts from 1.045 to 1 over the dwell plus the crossfade, linear;
  - the place line swaps: the old text leaves upward over 240 ms, and the new one rises in 120 ms later over 640 ms;
  - the link text changes.
- On a phone the active chip is centred with `scrollTo` on the chip row, not `scrollIntoView`.

**4. Hero on scroll (Lenis-driven scrub).** A paused anime timeline is seeked from Lenis's `scroll` event with progress = scroll ÷ hero height:
- the photo layer moves down by up to 12 % of the hero height (it scrolls away slower than the page: a quiet parallax);
- the centred copy fades and lifts 40 px over the first half;
- once the copy has faded it becomes `inert`, so hidden links cannot take focus.

The place index stays put and leaves with the photo.

**5. Header and enquiry bar (Lenis-driven state).**
- The enquiry bar is CSS-sticky under the header. It switches to its **docked** look (full-width white strip, no radius, hairline instead of shadow, the reply line hidden) when its top meets the header's bottom. That is measured from geometry, not from Lenis's eased scroll value.
- **Past the hero, the header slides up out of view on the way down and back on any scroll up** (400 ms, emphasized). The docked bar moves with it in the same animation, so the bar always sits directly under the header or at the very top, never with a gap. This is the layering idea from CGH and the "keep only the search" idea from Marriott.
- On phones the header does the same; the bottom action bar never moves (Lingers).

**6. Section reveals (anime; triggered once).**
- **Statement blocks and section heads.** The eyebrow, lede, link and tabs fade and rise 16 px over 800 ms, 80 ms apart. **H2s rise line by line out of a mask**, the same treatment as the hero line. Trigger: 10 % before the group enters.
- **Property tiles (the bento):** each tile is **unveiled from below** while its photo settles. This is the "photo arrives" idea from Lingers, without its washed-out waiting state. Details in §3.8.

**7. Image and text transitions.**
- Filter tabs: the tiles fade out, the block's height eases to the new layout, and the matching set unveils (§3.8).
- The place-line swap is in §3.
- No carousel slides and no text scramble.

**8. Hover and nav behaviour.**
- **Tile hover** (mouse only): the photo eases to 1.03 over 640 ms and back on leave. It uses anime, so it composes with the unveil's transform.
- **Nav links:** a 1 px underline draws in from the left on hover or focus and out to the right on leave (CSS, 400 ms, emphasized). This is cheaper than JS and uses the same token values.
- Buttons change colour over 200 ms; there are no animated gradients.
- Focus rings never animate.

**9. Reduced motion.**
- No Lenis, and no `data-motion`, so nothing is hidden at any time.
- The cycle **starts paused** with the button reading "Play"; pressing Play advances with 160 ms crossfades and no drift.
- No parallax, no copy exit, no header hiding, no reveals and no hover zoom. The enquiry bar still docks, because that is layout, not motion.

**10. The fluid citrine ground (user's vision).** One shared WebGL canvas (`prototypes/revised-direction.ground.js`), fixed behind the page.

*How it looks and moves:*
- A fragment shader draws a domain-warped noise field mapped across the five citrine stops.
- A soft warm bloom leans toward the pointer.
- **Pointer response:** an eased, lagging follow with a time constant of about 0.9 s; it never snaps. `screenshots/ground/ground-pointer.gif` and `-sheet.jpg` show 32 frames, 150 ms apart.
- **Touch (no hover):** a slow Lissajous drift, plus a shift with scroll read from Lenis.
- **Reduced motion:** a single still frame. **No WebGL:** a CSS gradient on `<html>`, already under the canvas.

*Cost controls:*
- Rendered at a quarter of the viewport (at least 160 px, at most 480 px wide) and scaled up by the compositor; the field has no detail to lose.
- Capped at 30 fps.
- **Runs only while an element marked `[data-ground]` is on screen** (IntersectionObserver) and the tab is visible.
- No layout cost: a fixed canvas, transform-free.

*Measured* (headless Chrome with SwiftShader, which is software GL and so an upper bound on GPU cost):

| Case | Canvas | Draw per frame | Rate | Long tasks |
|---|---|---|---|---|
| 1440 × 900 | 360 × 225 | 0.01–0.02 ms | 30 fps | none |
| 390 × 844 phone at 2×, CPU throttled 4× (a mid-range phone stand-in) | 98 × 212 at that time (now 160 wide) | 0.13 ms | 30 fps | none in 3 s |

- It paused over the bento and resumed at the closing band.
- **For a mid-range phone:** the shader is one full-screen triangle and four noise octaves over about 30,000 pixels, a negligible GPU load. The real cost is the compositor scaling the canvas and the `backdrop-filter` blur on the glass bars, which is heavier than the shader. Not measured on a real device (§9).

*Where it lives, and where it is absent:*
- **Shows:**
  - behind the glass header at the top of the page;
  - the strip around the enquiry bar under the hero;
  - the intro, under a 58 % cream veil so warm-ink text keeps at least 6.4:1;
  - the closing "Plan your stay" band and the footer, at full strength with full-ink text (at least 7.1:1).
- **Absent:**
  - the hero (a photograph);
  - the bento and every reading section (paper);
  - behind any secondary-ink text at full strength.
- **The enquiry tile in the bento shows the field as a still CSS gradient:** inside a grid of photos a moving field would compete with them.

**Removed from the current build:** the scroll-scrubbed hero frame (scale and rounded corners), the gradient timer fill, the animated gradient button, and anime `onScroll` used for anything scroll-linked.

### 3.10 Footer
- On the full citrine ground (the closing band continues into it), ink text. The prototype shows the minimal line: brand, reservations number and email, legal name.
- Top row: the brand line from `copy/pages/home.md` (no state, no count). The full lockup is **not** placed here, because it cannot go on dark. This is unchanged from the current rule.
- Four labelled columns:
  - Stays: grouped by country and region from the data, as in the Stays menu;
  - Plan (Weddings and events · Corporate and offsites · Travel trade · Contact);
  - Company (Our story · Our team · Journal · For hotel owners);
  - Reservations (numbers, email, hours [CLIENT]).
- A rule, then © and legal on the left and social links on the right.

### 3.11 Built to expand

**Data model.** Country → region → property; every list, count and grouping is generated from it (`prototypes/revised-direction.data.js`).
- Country: id and name.
- Region: id and name; the name may be empty where the client has not stated one, as for Spain today.
- Property:
  - short town, place line, landscape kind, one-line fact and italic place line;
  - photo: source, real pixel size, measured sharpness and focal point;
  - optional `scale: 'large'`.

**Brand level** never names a state or a count: the site title, H1, hero headline, section names, the footer line and the Organization data. The self-test checks this (`brandNotKerala`, `h1NoCount`).

**Counts** appear only where they are generated: the filter counts, "All nine stays" and the "See all {n} stays" link.

How each part behaves with one region (yesterday's assumption), three countries (today) and more later:

| Part | Today (3 countries, 3 regions, 9 properties) | When a region or country is added |
|---|---|---|
| Nav "Stays" | Panel: one column per country, regions as italic sub-heads, properties with their town; "All nine stays →" | A column per country (auto-fit); with more than four countries the panel switches to regions only, linking to region pages (`/stays/<country>/<region>/`, per `copy/seo-strategy.md`) |
| Hero index | Groups labelled by region and country over their names; photos that fail the size rule do not cycle | Groups grow; above nine qualifying properties the index keeps nine, round-robin across regions |
| Filters | Where (region and country, with counts) leads; Landscape refines, unavailable kinds disabled | A new region or country adds a tab; a new kind adds a tab; nothing else changes |
| Bento | Computed layout (§3.8); four full rows | Grows by rows up to eleven; from twelve, ten shown plus "See all {n} stays" |
| Enquiry "Where" | One `optgroup` per region and country, then "Not sure yet" | New groups appear |
| "Where we are" (section 3) | **No longer an outline of Kerala** | See the map proposal below |
| URLs | `/stays/<country>/<region>/<property>/` (copy's SEO strategy); a geography level with one child redirects to it | Unchanged |

**"Where we are" without a Kerala outline.** The built site draws Kerala's points on a bare equirectangular frame (`components/sections/KeralaLine.tsx`). Replace it with:
1. **A list by country, then region.** Each region is a short block: the region name, a small locator, and its properties with the access facts the client supplies (airport, drive times).
2. **The locator** is a small static SVG per country with the region marked. On desktop the active region's block can show its properties as dots on a larger region map (Kerala today), projected from each property's coordinates.
3. **Outlines come from a public-domain source** (Natural Earth admin-0 and admin-1, generalised), converted to SVG at build time. Pins are projected from the data's latitude and longitude.

No live map tiles: no API key, no cookie consent, no layout shift.

**Realistic to build:** the list and per-country locators are about a day. Region detail maps are about a day each, once the outline source is added.

**Blocked by data:** Torres de Selma's location is now known (Aiguamúrcia, Catalonia) but its coordinates are not, so it cannot be pinned yet.

**Kerala-locked in the built site** (fix in the rebuild):
- `data/home.ts`:
  - title "{Count} Stays Across Kerala" and description "{Count} Kerala hotels and resorts";
  - headline "{Count} places in Kerala. One warm welcome.";
  - intro "across Kerala";
  - `places.heading` "Choose your Kerala";
  - `where.lede` "from the north to the south of Kerala";
  - FAQ "All {count} are in Kerala";
  - footer tagline "{Count} places to stay in Kerala".
- `components/sections/KeralaLine.tsx`, `components/sections/Sections.tsx` (imports `KeralaLine`, "Choose your Kerala" comment) and `app/globals.css` ("Kerala line" styles; the comment "Seven cards … three over four" fixes the grid to seven).
- `components/hero/Hero.tsx`: the "Seven Landscapes" name, and a place index built for seven columns.
- `data/properties.ts`: "The seven working Kerala properties"; no country or region fields.
- `data/team.ts`: the Our Team description and lede, "behind our seven Kerala stays" and "seven hotels and resorts across Kerala".
- `config/contact.ts`: `office: "Trivandrum, Kerala"`. This one is correct as a fact about the office; keep it.

**Kerala-locked in `copy/`** (the copy session has already revised the brand-level files):
- **Already revised:**
  - `copy/naming.md` ("Brand scope"), `copy/seo-strategy.md` and `copy/pages/home.md`: new H1, headline options and "Choose your landscape";
  - `copy/pages/region-kerala.md` is new and is where Kerala-wide terms belong.
- **Still to check** (Kerala appears in these files):
  - `copy/pages/stays.md` (6 mentions), `weddings-and-events.md` (10), `corporate-offsites.md` (8), `travel-trade.md` (5), `hotel-management.md` (3), `contact.md` (2), `our-story.md` (1), `our-team.md` (1);
  - `copy/README.md` (7) and `copy/client-questions.md` (3).
- **What to check for:** brand-level lines that say "in Kerala" or count to seven. Mentions as facts about a property or a region are fine.
- I did not edit `copy/`.

### 3.12 The Apple bar pass (client: "We are aiming apple ui here")

Run under the `design-taste-frontend` skill, with apple.com as the bar; project rules overrode the skill wherever they conflicted.

**Grounds: white first, citrine as light.** The client rejected the custard-yellow ground. Every `[data-ground]` section is now near-white with three large, soft, low-opacity glows that drift; the third follows the pointer.
- **Glows:** golden #F9D35E, honey #F6BC46 and amber #F2AA3C, at 32 / 26 / 24 % on a white base.
- **No peach:** nothing warmer than 36° hue, because on white a faint orange reads as peach.
- **Narrow screens:** glow radii are measured against the screen's shorter side, so on a phone they do not fill the width.
- **Contrast at the worst point** (all glows peaking under the text, #F8D183): ink heading and paragraph 11.9:1, secondary ink 6.5:1, umber 6.7:1. The intro's cream veil and the eyebrow are gone; text is full ink.
- `prototypes/palette.html` shows three treatments with the real About copy:
  - **A, white with citrine light** (applied);
  - **B, paler and cooler**, one faint glow;
  - **C, deeper amber honey.**
  B and C can also be seen live with `?palette=b` or `?palette=c`.

**Type and labels.**
- **The H1 is now the display line**, "Different places. One warm welcome.". `copy/pages/home.md` allows this, with the brand moving into the About paragraph, which already opens with it. The dark-glass eyebrow pill is gone.
- **Section eyebrows that repeated their heading are removed.**
- **Labels** (place lines on tiles, field labels, index group labels, Stays towns, filter counts): sentence case, 13 px, no tracking, instead of 11–12 px tracked capitals.
- **Tile order:** name first, then "{place} · {landscape}" below it.
- **The serif question.** A sans specimen (G, Outfit throughout) was added to `type-specimens.html`. It is closer to Apple's single-sans approach, but at display weight Outfit reads geometric and loud, and it has no true italic for the place lines. **The recommendation stays F** (Newsreader, Source Serif 4, Outfit); G is there for the client to see.

**Glass, true to Liquid Glass.**
- **Flat tints:** no gradient fill, no drop shadows; depth comes from blur plus a specular top edge and a half-pixel inner rim.
- **The light glass is neutral white** (it was cream).
- **The header is colourless** (above).

**Hero index alignment.**
- Group labels, progress rules and place names share one grid with two rows (CSS subgrid on both axes). Labels are bottom-aligned in row 1, so a wrapped one-place label grows the shared row instead of pushing its own group down.
- **Measured with getBoundingClientRect:** at 1540 and 1246 every rule's top is 619.2 px and every name baseline 648.2 px; at 375 (chip row) every name baseline is 716.6 px. No label overlaps a neighbour.
- A regression check (`indexAligned`) is in the self-test.

**The split headings bug.**
- **Cause:** `splitText` was called inside a reveal callback with no guard. If anything fired that callback again, it split an already-split heading, and anime then treated the split markup as the heading's text, nesting a hidden copy inside a hidden copy on its next re-split. The trigger could not be reproduced in headless Chrome or the browser pane; the client's capture shows it happened.
- **Fix:** each element is split exactly once (`splitOnce`, one instance per element kept in a WeakMap), and a reveal group runs once (`data-revealed`).
- **Self-test `splitOnce`:** after scrolling the whole page and two resize cycles, each heading's text appears at most twice, and its descendant count is stable.

**Motion.** Tile unveils travel less: the clip moves 8 % (was 16 %) and the image scale is 1.04 (was 1.1). Everything else was already transform and opacity only, and Lenis-driven.

### 3.13 Restraint: keeping a louder language premium

Liquid glass and a moving gradient are louder than anything in the four references: Lingers and CGH move almost nothing, and Le Méridien is still. Here is where the line sits.

**What keeps it premium:**
- **How much moves.** At most about a quarter of any page is ground, and only one ground area is usually on screen. The field moves slowly (a 0.9 s lag, a drift period of about a minute), never behind photos or reading text, and pauses when out of view.
- **How much is glass.** Never more than three glass surfaces in a view: the header, the enquiry bar or phone bar, and one button group. Glass is for controls and the bars that carry them, not for content. Photo tiles, panels and text stay solid.
- **One accent temperature.** Citrine, amber and umber, with ink for all text. No second accent, no gradient text, no glow.
- **Typography carries the quality** (§3.2), so the effects can stay quiet.
- **Contrast never depends on the effect.** Glass labels are guaranteed by the tint; text on the ground is full ink or veiled.

**Where it risks looking like a tech demo:**
- A field that tracks the cursor tightly, or covers the whole page.
- Glass cards over photos.
- Refraction strong enough to notice as distortion. Mine is a 9 px displacement on a soft noise; if it reads as wobble on the client's screens, drop it, because blur alone is already convincing.
- Highlights that chase the pointer across every control.
- Running the field behind the hero photo.

**My honest recommendation.** Build it as specified here, but treat the ground as a **finishing layer, not a theme**:
- the header band, the closing band and footer;
- the intro only if the client likes it after seeing it live.

I would cut, in this order, before anything else:
1. the refraction;
2. the pointer highlight on secondary buttons;
3. the intro ground.

The glass controls themselves sit well with the serif type and are worth keeping.

---

## 4. Reconciliation with what exists

| Standing decision | Verdict | Reasoning | What it costs |
|---|---|---|---|
| **Raster logo, used as is** | **Keep** | Untouched in every option. The revised header puts the full lockup on white at all times, which follows the logo rules more strictly than the current transparent nav over the hero | The wordmark-only crop and the overlay nav state are removed (`components/` header code becomes simpler) |
| **Logo-derived pink and orange palette** | **Change: no pink in the UI** (user's vision; supersedes my earlier "pink-700 as the one action colour") | The logo keeps its pink. The UI uses the citrine range (§3.3): ink text, umber accent, citrine and light glass, the citrine ground. Alternative B (the full ramp in the ground only) is offered | Every pink token use goes: buttons, links, focus rings, active states, badges, filter underlines; the ink ramp is warmed; a citrine ground ramp is added |
| **Outfit and Source Serif 4** | **Keep both; add Newsreader; change roles** (from the type specimens, §3.2) | Newsreader takes display, headings, names and the italic voice; Source Serif 4 keeps the reading text; Outfit keeps the UI. Chosen against four alternatives on a specimen page | One more font family (Newsreader roman and italic, `opsz`); Source Serif 4 drops its italic; every heading class changes family; the type tokens are rewritten |
| **The landscapes hero ("Seven Landscapes") with place index and slow auto-advance** (user's choice) | **Keep the concept; change the styling and drop the fixed count** — a **decision for the user** | Still the strongest idea for a multi-property group. Changes: white header above the photo; centred serif headline from the brand-scope copy; index generated and grouped by region and country; only photos that can fill the hero cycle; enquiry bar on the first screen; scroll-scrubbed frame shrink dropped | About a day and a half of rework in the hero component; the scroll-scrub code is deleted |
| **Animated gradient primary button** (user's earlier choice) | **Drop; replaced by citrine liquid glass** (user's vision; supersedes my earlier solid pink-700 recommendation) | The user now asks for liquid-glass buttons. The movement the gradient button carried moves to the ground behind the glass, which reads calmer than a moving fill | Glass component and tokens; SVG refraction filter; the gradient-button code and tokens are deleted |
| **60-30-10 colour balance** (user's earlier choice) | **Superseded** by a paper / ground / glass proportion (§3.3: about 65–70 / 20–25 / under 10) — a **decision for the user** to confirm | The old mapping put pink in the 10; with no pink in the UI and a moving ground, a proportion of surface types is what can be held and checked | The 60-30-10 screenshots and the `CLAUDE.md` rule need replacing |
| **Lenis and anime.js** | **Keep (fixed by the user, not a question)** | Lenis now also feeds the ground's scroll drift on touch devices. They carry all motion in §3.9: Lenis for the scroll feel and as the single source of scroll-linked values, anime.js for the hero entrance, cycle, scrubbed hero exit, header and bar layering, reveals, filter and hover | The hero frame scrub is replaced by a smaller parallax and copy exit; the header-hide and card-unveil behaviours are new (about a day) |
| **Enquiry bar ("dock") and sheet** | **Change the bar; keep the sheet** | The floating bottom dock becomes the bar that overlaps the hero and docks under the header (Marriott). The phone bar becomes Plan your stay \| WhatsApp \| Call (Lingers). The sheet stays and gains "Not sure yet, suggest a place" (Lingers) | Medium: dock component rework; one new select option and the copy for it |
| No booking engine; enquiry CTAs only | **Keep** | Every reference that says "Book" is not copied. Labels stay "Plan your stay", "Enquire", "WhatsApp us", "Call" | None |
| Copy in `copy/` | **Keep** | The prototype uses `copy/pages/home.md` and `copy/naming.md` as revised for brand scope. New: "Not sure yet, suggest a place" (an option, not a fact); a shorter Lotus Desaru place line, "A beach resort laid out for families", from the listing | Add both to `copy/` when approved |
| **Kerala-only structure** (the built site's data and sections) | **Change** (user's correction, `CLAUDE.md`) | Country → region → property in the data; counts generated; brand-level copy without a state; "Where we are" without a Kerala outline (§3.11) | The data file gains country and region; `KeralaLine` is replaced; about two days across data, nav, filters and the map section |

---

## 5. The prototype

- **`prototypes/revised-direction.html`**, with four scripts:
  - **`revised-direction.data.js`**: the portfolio, country → region → property, with the real pixel size and measured sharpness of each photo;
  - **`revised-direction.render.js`**: renders the hero index and slides, the bento layout, filters, Stays menu and enquiry "Where" from that data, synchronously before first paint;
  - **`revised-direction.js`**: motion on Lenis and anime.js, the glass pointer highlight and the Chromium refraction switch;
  - **`revised-direction.ground.js`**: the fluid citrine ground (WebGL, one shared canvas);
  - **`revised-direction.selftest.js`**.
  - It uses the same static setup as the hero prototypes. Test parameters: `?stress=N` pads the portfolio to N with marked placeholders; `?only=N` keeps the first N properties.
  - Torres de Selma and Lotus Desaru use the **user-supplied photos** (`assets/torres-de-selma.jpg`, `assets/lotus-desaru.webp`); the earlier hot-links are gone.
  - `?palette=ramp` shows alternative B; `?groundbench` makes the ground wait for the GPU each frame so its draw time is measurable.
- **`prototypes/palette.html`**: palettes A and B, the contrast table and the logo on each, with screenshots in `prototypes/screenshots/palette/`.
  - **Real Lenis 1.3.29 and anime.js 4.5.0** come from `prototypes/node_modules` through an import map, and the shared runtime from `prototypes/shared/common.js` (`initLenis`, `t`, `ease`, `reduce`). Serve `prototypes/` (the `prototypes` entry in `.claude/launch.json`).
  - Fonts from Google (Newsreader, Source Serif 4, Outfit); Citrine's own photos from `prototypes/assets/`, including the user-supplied Neelagiri façade (`neelagiri-facade.webp`, now also used by `shared/common.js`); copy from `copy/pages/home.md` and `copy/naming.md`.
  - Screens: the header with the Stays menu, the hero and enquiry bar; About; Choose your landscape (nine properties, filters and the enquiry tile).
  - It implements everything in §3.9, items 1 to 9. The motion tokens are in the page's `:root`, named as in `design-system/tokens.css`, with the reduced-motion overrides.
  - Submitting the form shows "Prototype only: nothing was sent." On a phone, Plan your stay and Enquire show a note saying they open the existing enquiry sheet.
- **`prototypes/revised-direction.selftest.js`**: an assert-based self-check, loaded only with `?selftest`. It writes pass or fail and the measured values to `<body data-selftest>`. It checks:
  - entrance complete; Lenis present (or absent under reduced motion);
  - timer running; parallax and copy exit;
  - docking; header hides on the way down and returns on the way up; the bar follows the header;
  - tiles revealed; the filter (Hills shows 3, all three fully shown, even widths); a manual switch;
  - bento: reading order matches the DOM; every row fills the width (no holes); tiles in a row share one height; equal gaps; **every photo's crop at most 3 %, measured from the rendered box against the file's pixel size**; every tile's text within the 190 px scrim zone; Enquire is the topmost element at its own position; the focus ring (from a real keyboard).
- **`prototypes/type-specimens.html`**: the six pairings in §3.2, with screenshots in `prototypes/screenshots/type/`.
- **`prototypes/compare.html`**: the current build (copies of `docs/screenshots/02`, `05`, `06`, `20`, `22`, `24` in `prototypes/screenshots/current/`) beside the revised page (`prototypes/screenshots/revised/`): the 1440 stops, the whole bento, a filtered view, the twelve-property stress view, tablet, phone and reduced motion.
- **Checked.**
  - **Self-test passes in nine runs**: 1440 with motion, 1440 with reduced motion, 900 (tablet), 390 (phone, 2× emulation), `?stress=12` at 1440 and 390, `?only=6`, `?only=3` and `?only=1`. All run in real-time headless Chrome driven over the DevTools protocol.
  - The data-driven checks add:
    - brand-level text has no "Kerala" and no count;
    - the index and "Where" lists match the data;
    - no holes, no overlaps and equal gaps in the bento;
    - all tile text inside the scrim zone at every width;
    - the large-scale property gets a wide tile;
    - Where and Landscape filters, with the right landscapes disabled per place;
    - Enquire preselects its property;
    - the cap and "See all" link at twelve or more;
    - **no pink in any computed UI colour**;
    - **every glass label's worst-case contrast at least 4.5:1**, recomputed from its live tint;
    - the ground running at the top (a single still frame under reduced motion) and **paused when no ground area is on screen**.
  - **Keyboard:** in the browser pane, with real Tab presses, the focus moved from the City filter tab to Wave's name link (pink whole-tile ring, `:focus-visible`). It then went through each tile's name link and Enquire in reading order, and on to the enquiry tile's button. Programmatic `focus()` does not count as keyboard focus, so the self-test skips that check when `:focus-visible` is false.
    - Motion on: parallax 46 px at scroll 380; copy opacity 0; header at −88 px on the way down and back at 0 on the way up; bar flush under the header.
    - `--force-prefers-reduced-motion`: no Lenis; button "Play"; all content at full opacity; nothing scroll-linked moves.
  - No console errors.
  - **Screenshots are real-time captures with the motion running**: 1440 × 900 at scroll 0, 900 and 1640 (header hidden, bar docked), then the Water filter; the whole bento as a 1440 × 1480 capture; 900 × 1100 at 1× (the headless screenshot call hung with phone emulation at that width, while the page itself stayed responsive); 390 × 844 at 2× with device emulation at 0, 780, 1560 and 2400.
  - The comparison page loads all 13 images at 1440 and at 390, with no horizontal overflow at 390.
  - Headless `--virtual-time-budget` captures freeze anime mid-animation, and the browser pane reports its tab as hidden (so anime pauses itself). Neither was used for the final checks.

---

## 6. One-page summary

**The direction.**
- **One welcome, many places.** A hotel group in three countries (India, Spain, Malaysia), shown with:
  - warm white pages and a serif voice;
  - **no pink in the interface** (the logo keeps its own);
  - **liquid-glass controls**;
  - **a slow citrine field that follows the pointer** in a few chosen places;
  - photos never shown larger than they can carry. The enquiry is always one click away. Nothing at brand level names a state or a count; places are facts about properties and regions.
- **What comes from where.**
  - **Lingers and CGH Earth Ayurveda:** the mood (serif-led, calm, contact shown openly).
  - **Le Méridien:** the composition (centred statement blocks, light display type, text and image splits, portrait property cards).
  - **Marriott:** the order (an enquiry bar that docks under the header; one fixed template for all property pages).
- **What stays from today:** the logo as it is, the landscapes hero concept (without its fixed count), enquiry-only calls to action, Outfit and Source Serif 4 (now joined by Newsreader), and Lenis with anime.js (fixed by the user).
- **What changes:**
  - **Header:** solid white, so the raster logo always sits on white.
  - **Type**, the main carrier of quality: Newsreader for display, headings, names and the italic place line; Source Serif 4 for reading; Outfit for UI. It follows one 1.25 modular scale with a 4 px baseline rhythm, tuned tracking, lining and tabular figures, and no faux styles. It was chosen on a specimen page against four alternatives.
  - **Colour:** no pink in the UI; citrine ground, ink text and an umber accent (alternative B, the logo's full ramp in the ground only, is offered).
  - **Buttons:** liquid glass (citrine for the primary action), with label contrast guaranteed by tint, not by the backdrop.
  - **Ground:** a WebGL field in the header band, the intro (veiled), the closing band and the footer; absent from the hero and the bento.
  - **Hero headline:** centred, in serif.
  - **Enquiry:** the bar sits on the first screen and docks under the header.
  - **Properties:** a bento block computed from the data. Sizes follow photo quality and stated scale: Wave large; Vanya and Vishram wide for their photos; Lotus Desaru wide for its scale. A "Not sure yet? Tell us where and when" tile closes the block. Filters lead with Where (region and country), then Landscape.
  - **Structure:** country → region → property everywhere: the Stays menu, the hero index, the filters, the enquiry list and the map section (now a list by country with locators).
  - **Motion:** all on Lenis and anime.js, all serving navigation or letting photos arrive:
    - headlines rise out of a mask;
    - photos are unveiled from below;
    - the hero photo parallaxes and its text lifts away;
    - the header slides away on the way down and the enquiry bar moves up with it;
    - no frame-shrink scrub, no animated gradient.
- **Why:** every one of the four references gets its premium feel from restraint and consistency, not from effects. Citrine's modest photography gains the most from that restraint.

---

## 7. Decisions for the user

1. **"The Citrine colour scheme".**
   - **Recommended:** reading A: citrine to tangerine, with no pink in the UI.
   - Alternative: B: the logo's full ramp in the ground only.
   - Both are in `palette.html` and the prototype (`?palette=ramp`). Confirm too that the mild temperature clash between the pink logo and the gold interface is acceptable.
2. **How far the glass and the ground go** (§3.12).
   - **Recommended:** glass for controls and their bars only; ground in the header band, the closing band and the footer, with the intro as optional; refraction kept only if it doesn't read as wobble.
   - Alternative: more ground (section bands throughout) or glass cards. I advise against both.
   - The old solid pink button and the 60-30-10 mapping are superseded by the user's vision; confirm the paper / ground / glass proportion that replaces 60-30-10.
3. **Hero.** Keep the landscapes cycle (no longer "Seven") and restyle it.
   - **Recommended:** white header above the photo, centred serif headline, enquiry bar on the first screen, scroll-scrubbed frame shrink dropped.
   - Alternative: keep the built hero as it is and apply the new direction from section 1 down.
4. **Typography.**
   - **Recommended:** pairing F: Newsreader + Source Serif 4 + Outfit (§3.2, `prototypes/type-specimens.html`).
   - Alternatives:
     - A, the current Source Serif 4 Light + Outfit, with one less font file but a weaker headline;
     - E, Newsreader alone, with one serif but lighter reading text.
5. **Header over the hero.**
   - **Recommended:** a solid white header always, with no transparent nav over photos.
   - This gives up the full-bleed-to-the-top look of the current build (and of Lingers and CGH) in exchange for a logo that always sits correctly.
6. **Photography (a client request).** Ask Citrine for original-resolution files of every property photo used on the homepage. The direction is built to work without them, but every full-width use is soft today, and photo quality now decides tile sizes.
   - **Done for Neelagiri:** the user supplied a better photo; the hero and bento now use it.
   - **Most needed:**
     - Torres de Selma: a landscape photo at least 1600 px wide, without overlays or collage;
     - Le Crown and Mango Lantern: their 1200 × 500 slider crops are the softest in the grid.
7. **Headline and section names (brand scope).**
   - **Recommended:** "Different places. One warm welcome." and "Choose your landscape" (copy's choices, used in the prototype).
   - Alternatives: "Wake up somewhere different."; "Choose the view. We'll plan the stay."; and the section names "Where would you like to wake up?" and "Our hotels and resorts".
8. **Hero cycle versus copy.** `copy/pages/home.md` says the hero cycles every property.
   - **Recommended:** cycle only properties whose photo can fill the hero, which leaves out Torres de Selma until a larger photo exists.
   - Alternative: include it, enlarged 1.77× (3.5× on retina).
9. **Bento emphasis.** With every photo shown whole (client's correction), tile size follows photo shape and row-mates, not quality or scale: there is no feature tile. If the client wants a property more prominent, the lever is its position in the data order (which changes its row) or a photo with a different ratio.
10. **Earlier bento emphasis note.**
   - The rule makes Wave large and Lotus Desaru wide; Vanya, the award winner, is wide; Neelagiri is single, though its new photo could carry a wide tile.
   - The client may want a different emphasis. Do they accept the photo-and-scale rule, or want a `featured` field? A `featured` field is not built.
11. **Filters.** Where leads and Landscape refines.
    - **Recommended:** keep both rows.
    - Alternative: copy's single row of landscapes plus a country filter. Mine shows the country as the first row; the result is the same set of choices.

**Gaps and inconsistencies for the two international properties** (for the client; all from `content/properties.md` §9–10, `content/REPORT.md` and `copy/client-questions.md`):

| # | Property | Gap or inconsistency | What the site does meanwhile |
|---|---|---|---|
| 1 | Torres de Selma | ~~Location unconfirmed; the old pin is in Kerala~~ **Resolved: El Pla de Manlleu, Aiguamúrcia, Catalonia, Spain** (`content/external/torres-de-selma.md`). **Still open: coordinates** (the property's own site gives none; the old Kerala pin must not be reused) | Shown under "Catalonia, Spain", with no map pin until coordinates are confirmed (or geocoded from the address with the client's approval) |
| 2 | Torres de Selma | Address and access now known from its own site. Note from the copy session: that site does not mention Citrine and takes its own enquiries | The tile uses copy's line ("An Ayurveda retreat in a stone estate begun around 945."); who answers enquiries is a question for `client-questions.md` |
| 3 | Torres de Selma | **Client decision: never label it "Managed by Citrine" (or "operated by", "run by", "a Citrine hotel") and do not describe the arrangement** (`CLAUDE.md`, "Citrine's role") | It appears in the bento, the Stays menu, the hero and the enquiry list like every other property, with no role line. The prototype shows no role line for any property |
| 4 | Torres de Selma | "Low-radiation surroundings" is a health claim | Not used until the client explains and stands behind it |
| 5 | Torres de Selma | ~~Photos: four 1024 × 427 slider strips~~ **Resolved: the user supplied a 2000 × 1334 aerial** | Large tile and a hero slide; no map position until the location is confirmed |
| 6 | Torres de Selma | Not on the current homepage cards; the footer has a 170 × 68 `Torres.png` logo | Included as a full portfolio member per `CLAUDE.md` |
| 7 | Lotus Desaru | ~~Citrine's role is not stated~~ **Resolved: the user confirmed Citrine manages it**; "Managed by Citrine" may be stated. Still open: whether enquiries for it go through Citrine's team or the resort's own reservations | Enquire through Citrine, as for every property |
| 8 | Lotus Desaru | Its phone "+607 – 884 2800" appears only on the listing card and in map data. Citrine's numbers are +91 | Which number guests should call is unconfirmed; the prototype shows Citrine's toll-free number site-wide |
| 9 | Lotus Desaru | Not in the current site's nav or homepage | Included per `CLAUDE.md` |
| 10 | Lotus Desaru | Scale: "793 apartments, suites & penthouses" in 18 blocks on 25 acres, far larger than any Kerala property. Restaurants and facilities are unstated, and online listings disagree | Shown as a scale fact in a wide tile, with its own landscape kind (Beach); no facilities claimed |
| 11 | Lotus Desaru | ~~Photos~~ **Resolved: the user supplied a 1536 × 1024 aerial** | Used, with a light grade; its saturated blue, pink and lilac blocks are the one photo that needs it |
| 12 | Both | No region for Spain; no landscape kind is stated by either listing (I inferred Forest for Torres from "forests and mountains", and copy chose Beach for Lotus) | Kinds marked as inferred; the client should confirm |
| 13 | Amritha Heritage (Trivandrum) | In the old nav, but its page is a 404 and nothing else is known | Left out, as in `copy/naming.md` |

---

## 8. Change list (in order; S = under half a day, M = 1–2 days, L = 3+ days)

### Design system (`design-system/`)
1. **Tokens** (S–M):
   - **remove every pink token use from the UI**; add `paper`, the five citrine ground stops, the warm ink ramp and the umber accent;
   - add glass tokens (three tints with their minimum opacities, blur, specular and shadow) and the SVG refraction filter;
   - retire the gradient-button and gradient-timer tokens;
   - motion tokens per §3.9: reveal 800 ms, distance 16 px, crossfade 1200 ms; add `duration-unveil`, `stagger-card`, `hero-parallax`; remove the frame-scrub tokens. Regenerate `tokens.json`, `tokens.css` and `tailwind-theme.css` with `build_tokens.py`.
2. **Type** (M): add Newsreader (`next/font/google`, `opsz`, 300–500 roman and 400 italic); Source Serif 4 roman only; the 1.25 scale, line heights on 4 px, tracking per role, `font-synthesis: none`, numeral rules and `text-wrap` (§3.2).
3. **`DESIGN.md`** (M): update the header (§9.1: solid white bar only; the wordmark crop retired), buttons, colour balance, hero, imagery rule ("show at the size it can carry"), the enquiry bar and the phone action bar; refresh `preview.html` and its screenshots.

### Built site (after the user decides §7)
4. **Header** (S): solid white sticky bar, full lockup, phone number, solid Plan your stay; delete the overlay state.
5. **Liquid glass** (M): a glass component with citrine, light and dark variants; states; the pointer highlight; the Chromium-only refraction with fallbacks; applied to the nav, the enquiry bar, the enquiry tile, the closing band and the phone bar; the header as glass.
5b. **The ground** (M): port `revised-direction.ground.js` as one client component mounted once in the layout; `[data-ground]` on the header band, the intro, the closing band and the footer; the CSS fallback; reduced-motion still frame; a real-device check on a mid-range Android phone.
6. **Hero** (M): re-layout per §3.6; replace the frame scrub with the Lenis-driven parallax and copy exit; masked line entrance; white timer fill; height rule. Port the logic from `prototypes/revised-direction.js`.
7. **Enquiry bar and header** (M): overlap, dock under the header, the reply line, the "Not sure yet" option; header hide on the way down with the bar moving with it; scroll-to-bar with prefill from cards. **Phone bar** (S): Plan your stay | WhatsApp | Call.
8. **Data model** (M): add country and region to `data/properties.ts`, plus photo pixel size and measured sharpness. Generate counts; remove every "{Count} … Kerala" string from `data/home.ts` and `data/team.ts` (§3.11 lists them).
9. **Choose your landscape** (L): Where and Landscape filters; the justified-row bento (§3.8): every tile at its photo's own ratio, the row partition, the px-based scrim, the short-row clamp, phone stacking and the closing enquiry tile. Also the stretched-link tiles, unveil, hover and filter transition. Port `CITRINE_LAYOUT` from `prototypes/revised-direction.render.js`; the data needs each photo's real pixel size.
10. **Stays menu** (M): country → region → property panel from the data.
11. **"Where we are"** (M–L): replace `KeralaLine` with the list by country and per-country locators (§3.11); region maps later.
12. **Sections 4–8** (M–L): surfaces and patterns per §3.7 (sand bands, the Ways to stay tiles or a text fallback, the Vanya split, the quote panel, the Plan your stay contact column, the journal).
13. **Footer** (S): four labelled columns, Stays grouped by country, the hours line.
14. **Our Team page** (S): inherits the type and colour; remove "seven Kerala stays" from its data.
15. **Checks** (M): contrast (including the hero measurement per photo), keyboard path, reduced motion, no-JS first paint (server-rendered from the data), the stress and fewer-properties cases, a fresh `docs/screenshots/` set, and a Lighthouse pass.
16. **Copy** (S): add "Not sure yet, suggest a place" and the Lotus Desaru place line to `copy/`; finish the brand-scope pass on the files listed in §3.11.

`CLAUDE.md` still describes the 60-30-10 rule and the "Seven Landscapes" name. The orchestrator should update them after the user confirms decisions 1–2.

---

## 9. What I could not verify

- **Marriott hotel page on a phone:** blocked with HTTP 403. The phone description covers the Marriott home only.
- **Le Méridien brand page on a phone:** the hero image did not load (a black strip). I describe the layout around it only.
- **Lingers desktop hero headline:** not visible within 4 s at 1440. I saw it only on the phone, so I cannot say how or when it enters on desktop.
- **CGH enquiry form:** `/contact-us/` rendered no form fields in my session. I do not know whether a form loads later or elsewhere.
- **Motion timing on the references:** described from what I watched, not measured. I did not test their reduced-motion behaviour, and I checked for Lenis only on Lingers (no Lenis class found).
- **Colours:** CGH brown (#917C69), the CGH footer (#3E3E3E), Le Méridien teal (#54B2B1) and Marriott's View Rates red (#971433) are **sampled from JPEG screenshots** and may be a few values off. Lingers' taupe and light taupe are read from CSS.
- **Proportions** (the 60/30/10-style splits per site) are my visual estimates.
- **The prototype:**
  - Not tested in Safari or Firefox.
  - Touch scrolling on a real phone not tried (Lenis runs with `syncTouch: false`, so phones scroll natively).
  - The parallax distance is measured once at load. The code marks this as a shortcut to rebuild on resize in production.
  - Not measured for performance.
  - Hero contrast was measured on the seven local photos (95th-percentile pixel behind each text zone). Lotus Desaru's hero photo was not measured, because it is hot-linked; its text zones are over dark rooftops and trees by eye.
  - The type specimens were judged on headless Chrome renders at 1×, as the stand-in for a non-retina Windows screen. I did not view them on real Windows hardware with ClearType, or on a real phone.
  - The prototype renders its data with a synchronous script; a no-JS visitor sees no properties there (the build server-renders the same data).
- **Liquid glass and the ground across browsers and devices:**
  - Only Chromium was run, headless with SwiftShader (software WebGL). Safari, Firefox and real GPUs were not tested.
  - The glass fallbacks and the refraction opt-out are built but unverified outside Chromium.
  - The ground's GPU cost on a real mid-range phone is inferred from the software-GL measurement and the shader's size, not measured on a device.
  - The refraction strength was judged on screenshots only, not on a live high-DPI screen.
- **Palette A as "the Citrine colour scheme":** a working interpretation, unconfirmed by the user.
- **International properties:** everything about Torres de Selma and Lotus Desaru comes from the current site's listings. Neither location, role, contact route nor facility is confirmed (see the gaps table in §7).
- **Fonts on the references:** Swiss 721, Effra, GriffithGothic, Aldine, Cinzel/Cormorant and Adobe Garamond Pro are named from `document.fonts` and computed styles. I did not check the licence of each.
