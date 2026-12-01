# Citrine hero prototypes

Throwaway, working prototypes of the four buildable hero concepts in `research/hero-concepts.md` (Concept 5 "First Light" was dropped). Each page is the hero plus one short section, so the scroll hand-off can be felt. This is not the production site: no Next.js and no build step. It is static HTML, CSS and ES modules, using anime.js 4.5.0 and Lenis 1.3.29 from `node_modules` through an import map.

## Run it

```
npm start
```

This serves this folder at http://localhost:4173 (`npx http-server`, fetched on first run). `node_modules` is already installed; on a fresh copy run `npm install` first. Any static server works, for example `python -m http.server 4173` run in this folder. Opening the files with `file://` does **not** work, because ES modules need a server.

Start at `index.html`, the chooser.

| Page | Concept |
|---|---|
| `concept-1-seven-landscapes.html` + `concept-1.js` | 1 · Seven Landscapes (recommended) |
| `concept-2-aerial-descent.html` + `concept-2.js` | 2 · Aerial Descent |
| `concept-3-kerala-line.html` + `concept-3.js` | 3 · The Kerala Line |
| `concept-4-plan-your-stay.html` + `concept-4.js` | 4 · Plan-your-stay sentence |
| `revised-direction.html` + `.data.js` + `.render.js` + `.js` | Revised direction from `research/reference-direction.md`: first three homepage screens for the nine-property, three-country portfolio, rendered from data (`.data.js` → `.render.js`), motion per its §3.9 (`.js`). `?selftest` runs `revised-direction.selftest.js` (result in `body[data-selftest]`; run it in a visible or headless tab, because anime pauses in hidden ones); `?stress=N` pads to N marked placeholders; `?only=N` keeps the first N properties |
| `type-specimens.html` | Six type pairings set with the same Citrine content (§3.2 of the direction) |
| `revised-direction.ground.js` | The fluid citrine ground: one shared WebGL canvas, pointer-eased, paused off-screen, 30 fps cap, still under reduced motion; `?palette=ramp` for the alternative palette, `?groundbench` to time the draw |
| `palette.html` | The no-pink palette: reading A (citrine) and B (the logo's full ramp in the ground only), contrast table, the logo against each |
| `compare.html` | Current build beside the revised direction, 1440 and 390 |
| `shared/common.js` | Token readers, Lenis, nav switch, enquiry sheet, desktop dock, mobile bar, reveal R, property data |
| `shared/base.css` | Type roles, buttons, the transparent/solid nav with the CSS wordmark crop (DESIGN.md §9.1), sheet, dock |
| `shared/tokens.css` | **Copy** of `design-system/tokens.css` as of 2026-11-30. Copy it again if the tokens change. |

## Ground rules followed everywhere

- **Tokens.** Every duration, easing, stagger and distance is read from `tokens.css` at runtime (`t('--duration-reveal')`, and `ease('emphasized')` parses the `cubic-bezier()` token into anime's `cubicBezier`). The reduced-motion overrides in `tokens.css` therefore reach the JS. Where a concept's written timing differs from a token, the token was used: C2 line 700 → `reveal` 900, cue 1600 → `hero` 1400, name stagger 70 → `stagger-base` 80, hover swap 300 → `slow` 400; C3 line draw 2200 → `settle` 2400, dot 300 → `slow` 400; C4 word rise 800 → `reveal` 900, token swap 450 → `base` out / `slow` in, underline 500 → `slow` 400; C1 manual switch → `crossfade-manual` 700, mobile dwell → `dwell-mobile` 6000.
- **First paint is the final state.** A `<head>` script adds `data-motion` only when JS runs and reduced motion is off, and only `[data-motion]` hides entrance elements. The LCP image is never hidden; only its `transform` moves.
- **Nav labels.** Stays · Weddings & Events · Our Story · Contact, plus Plan your stay (DESIGN.md §9.1).
- **Logo.** The raster `header-logo.png`, cropped with CSS only: the wordmark crop over photos, the full lockup in the solid bar. Never redrawn or animated.
- **No booking engine.** The calls to action are Plan your stay / Enquire, WhatsApp, and Call 1800 2020 166. There are no availability fields and no rates. "Send enquiry" opens a native `<dialog>` and, on submit, says "Prototype only: nothing was sent".
- **Copy.** Real property and place names from `content/properties.md`, with facts quoted or paraphrased from the site. Headlines are short placeholders. "Luxury" and "Responsible Hospitality" are not used.
- **Photos.** Citrine's own (see `assets/SOURCES.md`, which also lists where softness shows).

## What each prototype implements, and what it doesn't

### 1 · Seven Landscapes
**Implemented.**
- 180 vh section with a sticky full-screen frame, under the transparent nav and scrim.
- Load sequence, starting when the photo has decoded **or after 600 ms, whichever comes first**, so the headline is never held back by a slow image (checked with a photo delayed by 4 s: the headline is in at about 1 s). If the fonts are still loading at that point, the headline rises as one block instead of line by line.
  - the image settles from 1.06 to 1;
  - the eyebrow rises at 200 ms;
  - the headline lines rise (`splitText`, by line) from 280 ms, `stagger-base` apart;
  - the "Explore …" link at 520 ms;
  - the index at 600 ms, 80 ms apart;
  - the cycle starts at 1400 ms.
- Auto-advance:
  - 7 s dwell (6 s on mobile), a symmetric crossfade with a slow 1.04 → 1 drift;
  - the active rule fills with the sunrise gradient over the dwell; the fill animation *is* the timer, so anime pauses it in a hidden tab;
  - the eyebrow and link swap: the old text leaves, the new rises 120 ms later; the headline stays.
- The cycle pauses on hover over the index, on focus anywhere in the hero, once scrolled, in a hidden tab, and with the visible **Pause / Play** button (the choice persists in `sessionStorage`).
- Property switcher: `role="tablist"` with roving tabindex. Left/Right/Home/End switch places and move focus, and a tap on the active place does nothing. Auto-advance updates `aria-selected` but never moves focus and announces nothing.
- Scroll:
  - the text leaves once at **12 %** of the pin (about 86 px at 1440 × 900, about 100 px on a 390 × 844 phone) and comes back on scrolling up;
  - the frame (oversized by 24 px, with a permanent 22 px radius) is scrubbed from 1 to 0.92 over 0–60 %, transform only;
  - the enquiry dock enters at 50 %.
- Mobile:
  - no pin;
  - a horizontal chip row with scroll-snap; the active chip is centred with `scrollTo` (not `scrollIntoView`, which would also scroll the page);
  - the Pause button sits at the end of the row;
  - swiping on the photo changes place;
  - the bottom bar appears after 40 px.
- Reduced motion: no Lenis, no cycle, no rules, no pin or scale. The Pause button is hidden because nothing moves, and the index still switches places with a 160 ms fade.

**Not implemented or changed.**
- No separate 4:5 mobile crops: the same files are used with a per-place `object-position`.
- **The nav turns solid at 12 % scroll (with the text exit), not when the hero leaves.** In this 180 vh pin, the shrinking frame reveals the off-white page at the top while the hero is still "in view", and white links would sit on it. Under the white bar, the framed photo reads as a band, as the spec predicted.
- The dock never leaves, because there is no §7 form or footer to hand over to.
- The serif-headline and line-mask proposals were not built; it uses the `display` token as specified.

### 2 · Aerial Descent
**Implemented.**
- The poster paints first.
- After `load` plus idle, the "film" starts: **a drifting still (Citrine's DJI_0014 drone frame), labelled on the page as a stand-in.**
- The line "Kerala, seven ways." rises at 600 ms, and the 1 px scroll cue draws three times.
- A visible Pause / Play film button.
- The drift pauses when the hero is out of view, and is skipped under Save-Data.
- 220 vh pin:
  - the film shrinks to 0.58 over 0–45 %, transform only, with the same permanent-radius trick (the spec's `borderRadius` animation was replaced, because the house rules allow transform and opacity only);
  - at 30 %, the seven place names gather in two columns (Hills · Forest left; Water · Garden · City right);
  - hovering or focusing a name crossfades the window to that property's photo;
  - the dock enters at 50 %.
- Mobile: no pin; the places become an ordinary list section.
- Reduced motion: poster only, an opt-in "Play film" button, and no pin.

**Not implemented.** There is no video, so no poster-to-video crossfade, `canplaythrough` handling or connection gating beyond Save-Data. The whole concept depends on footage that does not exist.

### 3 · The Kerala Line
**Implemented.**
- Off-white page with the solid nav from the start.
- A **schematic, hand-placed outline of Kerala** (state only, no national borders; labelled on the page as schematic). It is two strokes, the coast and the eastern boundary, drawn north to south together (`svg.createDrawable`).
- Each place lights when the coast line reaches its latitude. The time is computed by sampling the path and inverting the ease numerically, so the dots land on the line, not on a guessed schedule.
- Labels slide in 80 ms after each dot.
- The "Plan your stay" button and enquiry hint appear after the draw.
- Desktop:
  - the map is sticky in the right half;
  - seven short panels (photo, place, one site fact, Explore / Enquire) scroll on the left;
  - the active panel grows its dot to 1.6× with a sunrise ring (anime `onScroll`, `enter: 'center start'`, `leave: 'center end'`; verified to follow the centred panel).
- The dots are links to their panels.
- The dock enters after half a screen.
- Reduced motion: drawn at first paint.

**Not implemented or changed.**
- The small photographs sit in the panels, not beside each dot, because beside the dots they crowded the map.
- The outline is not survey-accurate and no licensed source was used. The production version needs a checked source.
- On mobile, the map sits under the headline at full width, not at 40 % width beside it.
- The labels of the three inland places overlap the eastern line slightly on a phone.

### 4 · Plan-your-stay sentence
**Implemented.**
- "Wake up [by a lake] in [Wayanad] on [Mon 30 Nov], for [2 guests]." Each token is a real, labelled `<select>` or `<input type=date>`: a transparent control laid over the visible text, with the focus ring on the token.
- The date is prefilled to today, and clicking the date token opens the native picker.
- Choosing a kind filters the places.
- The words rise through a clip mask, 40 ms apart, then the sunrise underlines draw, then the actions fade in.
- On change, the old token text leaves upward and the new one rises, and the softened background crossfades (blur baked into the files).
- WhatsApp opens with the sentence prefilled, and Send enquiry opens the sheet prefilled.
- On scrolling past 60 % of the hero, a compact dock follows with the summary.
- On mobile, the sentence becomes stacked full-width rows (in effect, a good form).
- Reduced motion: instant swaps.

**Not implemented.**
- The sentence has no check-out date (the sheet defaults it to the next day).
- No localisation.
- "Send enquiry" sends nothing.

### Shared, not implemented

The mobile menu is a minimal sheet. Nav links go nowhere. The WhatsApp number (+91 73567 77860) comes from the live site's `/rooms/` script, whose own comment says to replace it, so confirm it with the client.

## anime.js `onScroll` with Lenis: the finding

**They run together without errors, but anime's `onScroll` reads Lenis's position one frame late.** I measured it in headless Chromium (Playwright, about 150 fps): it logs, every animation frame, `scrollY` against the scrubbed frame scale while Lenis smooths a run of wheel ticks through Concept 1's scale range.

| Driver | Mean error | Worst error | Mean scroll per frame |
|---|---|---|---|
| anime `onScroll({ sync: true })` | 7.6–7.7 px | 48–65 px | 6.7–7.5 px |
| Lenis `on('scroll')` → `timeline.seek(progress)` | 0.1 px | 0.3 px | 7.0–7.1 px |

The error under `onScroll` equals one frame's worth of scroll, every frame. That fits the mechanism: Lenis moves the page inside its own rAF, the browser fires `scroll` on the next frame, and only then does anime's scroll container update.

On Concept 1's pinned frame, the lag is hard to see, because the element doesn't travel with the page; only its scale lags by about 0.001. On anything that moves with the page (parallax, a scrubbed line), it would show as a wobble.

**So all scrubbed timelines are driven from Lenis's scroll event, as the brief allowed.** `concept-1-seven-landscapes.html?driver=anime` switches Concept 1 back to `onScroll` for a side-by-side check. anime's `onScroll` is still used where a frame of lag doesn't matter: the one-shot triggers (Concept 3's active panel, reveal R).

**Not verified:** how it *looks* on a real 60/120 Hz screen. The in-app browser pane was hidden while I worked, which throttles animation frames, so smoothness was measured numerically rather than watched.

## Which concept works best now that they move

**Concept 1 is still the one to build, but it is weaker in practice than on paper, for one reason: the photographs.**
- The index-as-switcher is clear and calm, and the frame hand-off is the nicest single motion in the set.
- The auto-advance, though, exposes how mismatched today's images are: a daylight drone aerial, a night façade (Neelagiri), a dusk pavilion (Mango Lantern), and two 1200 × 500 slider crops upscaled about 1.9×.
- A cycle of seven makes the inconsistency obvious in a way that a single hero would hide. It needs the graded set the spec asks for.
- Two smaller things felt worse than written:
  - the text leaving at 5 % scroll was very early: one wheel tick and the headline was gone. It now leaves at 12 %;
  - on a phone, only about three places are visible in the chip row, so "all seven always visible" holds on desktop only.

**Concept 2 has the strongest moment:** the film shrinking into a window while the seven names gather around it is the most "Apple-like" thing here, even with a still. It is all or nothing, though. Without real footage it is a slideshow, and on mobile it collapses to a plain list. If the drone footage exists, fold its first beat into Concept 1, as the research recommends.

**Concept 4 was better than expected on mobile,** where it becomes a clear four-row form, and is the weakest on desktop as a first impression: the blurred backgrounds read as placeholders. Use it as the enquiry sheet and dock, as recommended.

**Concept 3 is the cleanest and fastest page, and the least emotional.** It reads as an infographic, not a welcome. It belongs as homepage section 3.

## Screenshots

In `screenshots/`, per concept:

| Suffix | What it shows |
|---|---|
| `-1-first-frame` | 250 ms after load, 1440 × 900 |
| `-2-settled` | about 3 s after load |
| `-3-mid-scroll` | partway through the scroll hand-off |
| `-4-mobile-settled` | 390 × 844 |
| `-5-mobile-scrolled` | 390 × 844, after scrolling |
| `-6-reduced-motion` | first frame with reduced motion emulated |

Also `index.png`. All are from headless Chromium at device-pixel-ratio 1.
