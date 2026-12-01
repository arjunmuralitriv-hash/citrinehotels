# Homepage flow after the hero

Assumes the recommended opener, Concept 1 "Seven Landscapes" (`hero-concepts.md`). Motion follows the house rules in that file, and every duration, easing, stagger and distance comes from the `design-system/tokens.json` motion tokens (`DESIGN.md` §5.1); the LCP image is never hidden; everything is static under `prefers-reduced-motion`; and pause controls are given for anything that moves on its own.

**The guiding rule:** every section gets **at most one** motion idea, and four sections get **none**. A premium site earns its restraint. Motion is reserved for moments that explain something: where the places are, how a property feels, and that an enquiry was received.

**One reusable reveal (R):** this is `DESIGN.md` §5.1's section reveal. A block's heading lines and body rise with `opacity [0, 1]` and `y [24, 0]` over `--duration-reveal` (900 ms) with `easing.emphasized`, staggered by `--stagger-base` (80 ms). Card rows use `--stagger-loose` (120 ms). It triggers once with `onScroll({ target, enter: 'bottom-=15% top', repeat: false })`. "Uses R" below means exactly this and nothing more.

| # | Section | Purpose | Motion |
|---|---|---|---|
| 0 | **Hero: Seven Landscapes** | First impression, the portfolio at a glance, the way in to an enquiry | See `hero-concepts.md` |
| 1 | **Intro statement** | Say who Citrine is, honestly, in two sentences | Uses R |
| 2 | **The seven places** | The full property index, grouped by landscape | Hover image change only |
| 3 | **Where we are: the Kerala Line** | Geography and travel times from the cities guests come from | SVG line draw, scroll-linked |
| 4 | **Ways to stay** | Leisure, weddings and events, business, wellness | **None** |
| 5 | **One place, up close** | A rotating editorial feature on one property | One slow image crossfade on scroll |
| 6 | **Proof** | Vanya's awards and guest words | **None** |
| 7 | **Plan your stay** | The full enquiry with WhatsApp and phone | Confirmation state only |
| 8 | **Journal** | Two or three recent stories | **None** |
| 9 | **Footer** | Contacts, properties, legal | **None** |

## 1. Intro statement
- **Purpose.** Two sentences, set in token `h2` (Outfit 600), centred in a 760 px measure on `ink-25`. For example, "Citrine looks after seven hotels and resorts across Kerala, from the tea hills of Munnar to a lakeside village near Varkala. Each keeps its own character; we keep the welcome consistent." This is placeholder copy built from site facts, and the client must approve it. Below it, one small text link: "Our story →".
- **Why here.** It is the first thing the hero's inset frame hands off to. The visitor has seen a place and now learns who stands behind it.
- **Motion.** Uses R. Nothing else.
- **What it avoids.** "Luxury", "world-class", "Responsible Hospitality". None of these claims is substantiated on the current site (see `citrine-brief.md`).

## 2. The seven places
- **Purpose.** The complete portfolio on one screen and a half: no carousel, nothing hidden. Filter tabs **All · Hills · Forest · Water · Garden · City**, a pattern from Leela's tabs and Lemon Tree's landscape tiles, both seen in `benchmarks.md`. Below the tabs, a grid of seven cards: 3 columns on desktop, 2 on tablet, 1 on mobile. Each card shows a 4:5 image, the property name, the place and the kind of landscape, a one-line fact taken from the site (such as "Overlooking Karapuzha Lake" or "SATA Award, Best Jungle Resort 2022 & 2023"), "From ₹… / night" **only if the client publishes rates**, and two actions: "Explore" and "Enquire" (which opens the enquiry sheet prefilled).
- **Motion.**
  - **Filtering:** cards that drop out fade to `opacity 0` over `--duration-base` (240 ms) and the grid re-flows. anime.js has a `createLayout` module for exactly this (https://animejs.com/documentation/layout); I have not tested it. A plain CSS opacity change is the fallback.
  - **Hover (pointer devices only):** the card lifts 2 px and its image scales to 1.04 over `--duration-slow` (400 ms), per `DESIGN.md` §5.1. A second image of the same property crossfades in over `--duration-slow`.
  - **No entrance animation on the cards.** They are content, not decoration.
- **Why no stagger-in.** A seven-card grid that pops in piece by piece looks like a template, which is exactly what the current Bookora theme does.

## 3. Where we are: the Kerala Line
- **Purpose.** Answer "where is this, and how far?" This is Concept 3 used where it works best. On the left half sits a sticky SVG outline of Kerala with seven points. On the right, a short list of travel facts, using only distances the site states ("Ashtamudi Lake is just 14 km away… Thiruvananthapuram International Airport is conveniently situated 68 km away" for Mango Lantern). Add drive times from Kochi, Bengaluru and Chennai **only if the client supplies them**.
- **Motion.**
  - **Line draw:** `svg.createDrawable('.kerala-path')`, `draw: ['0 0', '0 1']`, tied to the section's scroll with `onScroll({ target: '.where', enter: 'top center', leave: 'bottom center', sync: true })`. The line is drawn as you read, top to bottom, and points light (`scale [0, 1]`, 300 ms) when the line reaches them.
  - **Hover sync:** hovering a property in the list pulses its point once (`scale [1, 1.4, 1]`, `--duration-slower` 640 ms, `easing.standard`).
  - **Mobile:** the map sits above the list and the line draws on entry (a one-shot timeline of `--duration-hero` × 1.3 ≈ 1800 ms, not scroll-linked; or add a `--duration-draw` token).
  - **Reduced motion:** the map is fully drawn.
- **Why motion here.** The drawing *is* the information: it shows the north-to-south spread.

## 4. Ways to stay
- **Purpose.** Four quiet tiles that reflect what the site actually lists:
  - **Leisure & family:** most properties.
  - **Weddings & events:** the site lists "Weddings Events", "Corporate Events" and Vanya's "Conference Hall". No capacities are stated, so this tile leads to an enquiry, not to specification sheets.
  - **Business:** Le Crown ("business class"; the star rating is unconfirmed) and Neelagiri ("a short walk from the Calicut Railway Station").
  - **Ayurveda & wellness:** Vishram Village's "Ayurveda centre" and "yoga centre", and the spas at Wave and Vanya.
- Each tile has an image, two lines of text and a link.
- **Motion: none.** These are navigation. Static tiles read faster.

## 5. One place, up close
- **Purpose.** Depth after breadth: one property told editorially, rotated monthly from data. Start with **Vanya**, the only property with third-party awards, and the copy the site already has: "Wake up to the melodies of the birds, breathe in the crispy fresh air of a Nelliampathi morning". The block is a full-width image (inset 4vw, 20 px radius, echoing the hero's outro frame), a 3-paragraph story, a "Things to do" list from the site ("Jungle Safari; Trekking; Campfire Nights; Tea Estate Walk; Bird Watching; Jeep Ride"), and "Enquire about Vanya".
- **Motion.** One idea: as the section scrolls through the viewport, the image crossfades from a morning frame to an evening frame of the same place (`opacity`, `sync: true`, over the middle 60 % of the section). It needs two photographs. **If only one exists, use no motion at all.** Do not fake it with filters.
- **Why.** It is the one place where showing time passing at a place is worth the effort.

## 6. Proof
- **Purpose.** Credibility. The SATA Award and Metro Expedition Award ("Best Jungle Resort/Lodge in 2022" and SATA again in 2023), plus two or three short guest quotes taken from the site. The site's quotes need light copy-editing ("SOFTWARE DEVLOPER") with the client's permission. If the client provides real review scores (Google, TripAdvisor), show them with their source and date.
- **Motion: none.** Animated counters ("10K+ Happy Guests") read as marketing and have no verifiable source. The current `/vanya/` stats should **not** be carried over.

## 7. Plan your stay
- **Purpose.** The full enquiry, for visitors who scrolled past the dock. It uses the sentence pattern from Concept 4, built as a real `<form>`: "Wake up [by a lake ▾] in [Wayanad ▾] on [date] for [2 guests]", then Name and Mobile (the fields today's `/rooms/` form already asks for), Special requirements, and **Send enquiry**. Beside it: **WhatsApp** (if the client confirms a number), **Call 1800 2020 166**, and the email `crs@citrinehotels.com`. State the response promise only if the client commits to one (for example "We reply within 2 hours, 8 am – 10 pm IST").
- **Motion.** Only on submit: the button turns into a check (an `svg.createDrawable` tick icon, not the logo: `draw ['0 0', '0 1']`, `--duration-slow`, `easing.emphasized`). The form then cross-fades, inside a fixed-height box, to a one-line confirmation that repeats the property and dates back to the guest (opacity only, `--duration-slow`; no height animation, per `DESIGN.md` §5.1). This is motion as feedback, which is its most useful job.
- **Trust boundary.** Validate the phone number, dates (check-out after check-in) and guest count on the server. Rate-limit submissions. Do not put personal data in URLs.

## 8. Journal
- **Purpose.** SEO and depth. Show two or three of the real posts ("Vanya Holiday Resort, Nelliampathy – A Hidden Nature Retreat in Kerala", "Discover Relaxation at Vishram Village, Varkala") as simple image-and-title rows.
- **Motion: none.**

## 9. Footer
- **Purpose.** Every property with its town; the phones (toll-free and the three mobiles as listed); email; Trivandrum office; social links (Facebook, Instagram, LinkedIn as on the site); legal links. A small closing gradient rule (`gradient.sunrise`, 3 px) is the only brand flourish.
- **Motion: none.**

## Global behaviours
- **Header.** This follows `DESIGN.md` §9.1. By default the nav is transparent over the hero, showing the wordmark crop on the 62 % scrim band. Once the hero has scrolled under it, it switches to the solid white bar with the full lockup and shadow `sm`, at `--duration-base`. The switch is triggered by an IntersectionObserver and needs no anime.js. With no JavaScript, or on pages that open without a photo hero, the solid bar shows throughout. It hides on scroll down and shows on scroll up only on mobile.
- **Enquiry dock.** Visible from 50 % of the hero until section 7 enters, then hidden, because the full form is on screen.
- **Lenis.** One root instance. Sections 2 and 3 contain no nested scrollers. If the enquiry sheet scrolls internally, mark it `data-lenis-prevent` and call `lenis.stop()` while it is open.
- **Page weight targets** (to measure, not claimed): homepage at most about 1.2 MB on first view on mobile, JS at most about 120 KB gzip in total, LCP under 2.5 s on a mid-range Android over 4G.
