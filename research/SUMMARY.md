# Summary: opening experience for Citrine Hotels and Resorts

## Recommendation
**Concept 1, "Seven Landscapes"** (`hero-concepts.md`), now approved as the direction.
- **First screen:** one real Citrine landscape, full-bleed at `max(560px, 100svh)`, under the **transparent nav**. The nav shows the wordmark crop with the tagline hidden, sits on a 62 % top scrim band, and turns into the solid white bar with the full lockup once the hero has scrolled away (`DESIGN.md` §9.1–9.2). The solid bar throughout is the **fallback**, used with no JavaScript or on pages that must not open dark.
- **Type:** an `eyebrow` (serif caps) naming the place, and one `display` headline (Outfit 500, -0.02em). I propose a serif headline instead, but only as a proposal; the build uses the tokens.
- **Bottom of the screen:** a quiet index of the seven places, north to south (Wayanad · Calicut · Nelliampathi · Munnar · Vagamon · Kollam · Varkala). It is also the property switcher.
- **The slow cycle is ON:** 7 s per place, with a visible Pause. It is off under reduced motion, and paused on hover, focus, scroll and a hidden tab. This is an approved exception, for this hero only, to the design system's no-carousel rule.
- **On scroll:** the hero text leaves once (it is not tied to scroll position), and the photo frame scales into a rounded, framed photograph (transform only) before handing off to a two-sentence introduction.
- **Booking:** the entry point is "Plan your stay" in the nav, then an enquiry bar (property, dates, guests, Enquire, WhatsApp, Call) that docks after scroll. There is no booking engine.
- **Motion values come from `design-system/tokens.json`.** Five values the tokens lack are listed in `hero-concepts.md` (house motion rules): the cycle dwell, a crossfade easing, and three hero scale values.
- **If the client confirms usable drone footage:** it becomes the first place in the cycle, as a poster-first, network-gated video.
- **Logo:** the existing raster logo is final, so nothing draws or animates it. Concept 5 is therefore marked not buildable.

## Why
1. **It fits what Citrine really is.** Citrine is a Kerala operator of seven upper-midscale properties in five kinds of landscape (`citrine-brief.md`). It is not a five-star brand. Its distinctive asset is the *spread* (tea hills, forest, lake, coast, city), and this concept puts that spread on the first screen.
2. **It follows what works at the best groups I visited** (`benchmarks.md`):
   - one real place with almost no words (Belmond, Six Senses, Taj, CGH Earth);
   - an index by kind of place (Leela, Lemon Tree);
   - restraint and a user pause control (Apple, Ace, Aesop);
   - an inset-frame hand-off (Aman, Hoshinoya).
3. **It avoids what failed there:**
   - an empty or grey first paint, which I saw at Belmond, Habitas, Hoshinoya and Aesop;
   - promo carousels (Leela, Lemon Tree);
   - generic stock film (Niraamaya);
   - heavy multi-video pages (Rosewood, 16 videos).
4. **It works with an enquiry-based booking model.** There is no live engine today: the current `/rooms/` page is an enquiry form with no property field.
5. **It can be prototyped now with existing photos**, and it improves as photography improves. Motion is kept to purpose: four homepage sections deliberately have none (`homepage-flow.md`).
6. **The stack is confirmed:**
   - anime.js 4.5.0 (`createScope`, `createTimeline`, `createTimer`, `splitText` with `addEffect`, `onScroll`, `cubicBezier`);
   - Lenis 1.3.29 (`lenis/react` ships `"use client"`; per the design system it is not created at all under reduced motion);
   - Next.js 16.4.6 (`next/image` `preload` replaces `priority`).

   The doc citations are in `hero-concepts.md`.

## Open questions for the client
1. **Photography.** Can you send the original, full-resolution files? The site serves nothing wider than 1600 px, which is too soft for a full-screen desktop hero. If not, can we schedule a short shoot covering all seven properties in one consistent light?
2. **Video.** The drone stills `DJI_0014.jpg` and `DJI_0037.jpg` look like frames grabbed from video. Does the raw drone footage exist, and at what resolution? Who owns the rights to the "Welcome To Vishram Village" YouTube film?
3. **Portfolio.**
   - Is **Amritha Heritage, Trivandrum** (nav link returns 404) still part of the group?
   - Is **Torres de Selma** in Spain (its map pin is in Kerala)?
   - Is **Lotus Desaru** (Malaysia; listing exists but not in the nav) still managed by Citrine?
   - Should the website say "seven"?
4. **Rates.** May we show "from ₹…/night" per property? Only Vanya's rates (₹6,500–8,500 with breakfast) are public today.
5. **Booking.** Will there be a booking engine? If not:
   - Which WhatsApp number should take enquiries?
   - Who answers them, and within what time?
   - Should enquiries go to email (`crs@citrinehotels.com`), a CRM, or both?
6. **Claims.** What backs "Responsible Hospitality" and "luxury"? Until it is substantiated, we have left both out of the hero.
7. **Events and business.** What are the wedding and conference capacities per property, so that the "Ways to stay" tiles can say something concrete?
8. **Audience.** Is our reading right that most guests are domestic, coming from Kerala's own cities and from Bengaluru, Chennai and Mumbai, and that most arrive on a phone?

## What I could not verify
- **Motion timings on benchmark sites.** I captured still frames plus the page structure (DOM), not video, so `benchmarks.md` names no durations. I could detect animation libraries only where they expose globals.
- **Two sites failed.** `thepostcardhotel.com` would not load in the browser pane, so I replaced it with Lemon Tree. `aesop.com/in/` returned 404, so I used aesop.com via `/us/`.
- **Habitas hero.** I could not confirm whether its hero moves, because it is a YouTube embed that I saw as grey and then as a still.
- **anime.js with Lenis.** I did not run anime's `onScroll` together with Lenis smoothing. Prototype that first; a fallback is noted in `hero-concepts.md`.
- **Performance budgets.** The figures in `hero-concepts.md` and `homepage-flow.md` are targets, not measurements.
- **Who the guests are.** Audience, booking volumes and channel mix are inferences from site copy and testimonials, not data.
- **Unopened footage.** I did not download or judge the quality of the YouTube film.
- **Mobile benchmarks.** I captured every site at a 1440×900 desktop viewport only. I did not capture the benchmark sites at mobile sizes.

## Files
- `research/citrine-brief.md`: what Citrine is, with a quote for each claim and inferences marked
- `research/benchmarks.md`: 16 live sites plus the current Citrine site, method, lessons
- `research/screenshots/00–16-*.jpg`: one first-screen capture per site
- `research/hero-concepts.md`: 5 concepts with motion specs, ranking and recommendation
- `research/homepage-flow.md`: the sections after the hero, and where there is deliberately no motion
