# Hero / opener concepts for Citrine

Read with `citrine-brief.md` (what Citrine really is) and `benchmarks.md` (what I observed elsewhere). Three facts constrain every concept below:

1. **Seven working Kerala properties** in five kinds of landscape: lake (Wave in Wayanad, Vishram Village near Varkala), forest (Vanya in Nelliampathi), tea hills (Anubhav in Munnar, Le Crown in Vagamon), garden resort (Mango Lantern in Kollam), and city heritage (Neelagiri in Calicut).
2. **Bookings come by enquiry.** The site offers a form, a toll-free number and three mobiles. There is no live booking engine. The hero's call to action is "Plan your stay", not "Search rates".
3. **The image library is small.** The largest originals are 1600 px wide and there is no hosted video. Anything that needs 4K footage or a sharp full-bleed desktop still depends on the client supplying it. The logo is a 254-px raster PNG, and the user has decided it is final: no vector or reversed version will be requested. Nothing may draw or animate the logo.

## Verified technical ground

| Claim | Source |
|---|---|
| anime.js latest is **4.5.0**. v4 is modular: `animate`, `createTimeline`, `stagger`, `onScroll`, `createScope`, `splitText`, `svg.createDrawable` are named imports from `'animejs'` or subpaths such as `'animejs/text'` and `'animejs/events'`. | npm registry `animejs/latest`; https://animejs.com/documentation/getting-started/module-imports |
| React use: build animations inside `useEffect` with `createScope({ root })` and clean up with `scope.current.revert()`. | https://animejs.com/documentation/getting-started/using-with-react |
| `createScope({ mediaQueries: { reduceMotion: '(prefers-reduced-motion)' } })` exposes `self.matches` and refreshes the scope when a query flips. | https://animejs.com/documentation/scope/scope-parameters/mediaqueries |
| `splitText(target, { lines: { wrap: 'clip' } })`, available since 4.1.0. Lines are split after `document.fonts.ready` and re-split on resize. Line animations must be registered with `split.addEffect(...)` to survive a re-split. `accessible` defaults to `true`. | https://animejs.com/documentation/text/splittext, …/textsplitter-settings/lines, …/split-parameters/wrap, …/textsplitter-methods/addeffect, …/textsplitter-settings/accessible |
| `onScroll({ target, enter, leave, sync })` can be passed as `autoplay` to `animate` or `createTimeline`. `sync: true` locks progress to scroll position; `sync: .25` smooths it. Thresholds take the form `'<target pos> <container pos>'`, e.g. `'top top'`. | https://animejs.com/documentation/events/onscroll, …/scrollobserver-synchronisation-modes/playback-progress, …/smooth-scroll, …/scrollobserver-thresholds/positions-shorthands |
| Timeline positions accept `'<'`, `'<<'`, `'<<+=250'`, `'-=100'`, labels, and `stagger(n, { start })`. | https://animejs.com/documentation/timeline/time-position, …/utilities/stagger/stagger-parameters/stagger-start |
| Eases are strings (`'out(3)'`, `'outExpo'`, `'inOut(2)'`) or `cubicBezier(x1, y1, x2, y2)` imported from `'animejs'`. | https://animejs.com/documentation/easings/built-in-eases, …/cubic-bezier-easing |
| `svg.createDrawable(el)` adds a `draw` property (`'0 0'` → `'0 1'`) to path, line and polyline elements. | https://animejs.com/documentation/svg/createdrawable |
| The engine pauses when the tab is hidden by default (`pauseOnDocumentHidden: true`). | https://animejs.com/documentation/engine/engine-parameters/pauseondocumenthidden |
| Lenis latest is **1.3.29**. `import { ReactLenis, useLenis } from 'lenis/react'`. `<ReactLenis root options={…} />` uses the `<html>` scroller. Lenis CSS comes from `'lenis/dist/lenis.css'`. | npm registry `lenis/latest`; https://github.com/darkroomengineering/lenis/blob/main/packages/react/README.md |
| Lenis "runs on native scroll", so `position: sticky` and anchors keep working. Defaults are `lerp 0.1`, `smoothWheel true`, `syncTouch false` (touch scroll stays native). **`respectReducedMotion` defaults to `true`**: it forces `lerp = 1` and makes `scrollTo` instant. Methods: `stop()`, `start()`, `scrollTo()`, `on('scroll')`, `lenis.prefersReducedMotion`. | https://github.com/darkroomengineering/lenis#settings, #reduced-motion |
| **Next.js App Router:** the published `lenis/dist/lenis-react.mjs` begins with `"use client"`, so `<ReactLenis>` can be dropped into a server `layout.tsx`. anime.js touches the DOM and must run in a `'use client'` component inside `useEffect`, which is the pattern the React guide above shows. Neither library needs SSR guards beyond that. | I read the unpkg file head myself; anime React guide |
| Next.js latest is **16.4.6**. In 16, `next/image` `priority` is **deprecated in favour of `preload`**, and the default `qualities` is `[75]`. | npm registry `next/latest`; https://nextjs.org/docs/app/api-reference/components/image |

**Not verified, to test in the first prototype:** that anime's `onScroll` (window container) reads Lenis-smoothed positions without jitter. It should, because Lenis moves the real scroll position, but I have not run the pair together. If there is jitter, drive the timeline from `useLenis(({ progress }) => tl.seek(...))` instead.

### House motion rules (all concepts)

All durations, easings, staggers and distances come from `design-system/tokens.json` / `tokens.css` (`DESIGN.md` §5.1). anime.js reads them at runtime, so the reduced-motion overrides in `tokens.css` reach JavaScript automatically:

```ts
const t = (name: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name))
const ease = (k: 'standard' | 'flutter' | 'emphasized' | 'exit') => cubicBezier(...TOKENS.easing[k]) // [x1,y1,x2,y2] from tokens.json
```

| Token | Value | Used here for |
|---|---|---|
| `--duration-fast` | 160 ms | Index rule reset, hover colour |
| `--duration-base` | 240 ms | Text exits (≈ 60 % of `slow`), header solid-bar switch |
| `--duration-slow` | 400 ms | Eyebrow swaps, the enquiry dock entering |
| `--duration-reveal` | 900 ms | Headline and section reveals |
| `--duration-hero` | 1400 ms | Hero image settle, crossfades between places |
| `--stagger-tight` / `base` / `loose` | 40 / 80 / 120 ms | Words / headline lines and index items / cards |
| `easing.emphasized` | [0.16, 1, 0.3, 1] | Hero entrance, reveals, image settle |
| `easing.exit` | [0.3, 0, 0.8, 0.15] | Anything leaving |
| `easing.flutter` | [0.05, 0.7, 0.1, 1] | Enquiry dock and sheets entering |
| `easing.standard` | [0.2, 0, 0, 1] | State changes |
| `--motion-reveal-distance` | 24 px | The furthest any text travels |

Concepts 2–5 keep their original raw values (`easeReveal`, `'out(3)'`, ms) as a record. If any of them is revived, map those values to these tokens first.

**Values the tokens lack.** These need to be added, or I need to be told to drop them:

| Proposed token | Value | Why |
|---|---|---|
| `--hero-cycle-dwell` | 7000 ms | How long each place stays in the auto-advance cycle |
| `--easing-crossfade` | [0.45, 0, 0.55, 1] | A symmetric in-out ease for image crossfades. Every existing easing is out-weighted, so an image crossfade "pops" at the start. If it is not added, use `standard`. |
| `--hero-drift-scale` | 1.04 | The slow drift on the incoming image, over dwell + hero (8400 ms) with linear easing |
| `--hero-settle-scale` | 1.06 | The first-load settle. This number is already written into `DESIGN.md` §5.1 choreography, but it is not a token. |
| `--hero-outro-scale` | 0.92 | The hero frame's scale at the end of the scroll hand-off |

Other rules:
- **No bounce, elastic or spring** anywhere on the homepage.
- **The LCP image is never hidden.** It paints at full opacity in server HTML, and motion may change only its `transform`. This deliberately differs from the "photo fades in" wording in `DESIGN.md` §5.1: fading the LCP image delays LCP.
- **First paint shows the final state.** The `[data-motion]` attribute on `<html>`, per `DESIGN.md` §5.1, is the only thing that hides entrance elements. Readers with no JavaScript or with reduced motion see the final state at first paint.
- **Transform and opacity only** (`DESIGN.md` §5.1). That is why the hero's rounded "framed photo" hand-off uses a transform-only trick instead of animating `border-radius` (see Concept 1).
- **Pause control.** Anything that auto-advances or plays for more than 5 s gets a visible, labelled Pause button (WCAG 2.2.2).
- **Lenis setup** in `app/layout.tsx`: `<ReactLenis root options={{ autoRaf: true, lerp: 0.1, wheelMultiplier: 1, syncTouch: false, anchors: true }} />`, the values from `--scroll-*`. Do not create it at all under reduced motion (`DESIGN.md` §5.1). Call `lenis.stop()` only while the enquiry sheet is open, never during the intro. There is no scroll-scrubbed text.

### Navigation treatment and design-system alignment

The logo is the existing 254-px raster PNG and nothing else. The user decided on 2026-11-30 that no vector or reversed version will be requested (`DESIGN.md` §2). The design system's **default** is a **transparent nav over a full `max(560px, 100svh)` hero**:
- the wordmark-and-butterfly crop at 131 px (117 px on mobile), with the tagline hidden;
- white links;
- `--nav-overlay-scrim`, 62 % behind the 88-px band and fading out by 220 px;
- a switch to the **solid white bar** with the full lockup once the hero has scrolled under it (IntersectionObserver, `base` duration).

The **fallback** is the solid bar throughout, with the hero `max(560px, calc(100svh − nav − 48px))`. It is used with no JavaScript or on pages that must never open dark (`DESIGN.md` §9.1–9.2).

| Concept | Assumes | If only the solid-bar fallback applies |
|---|---|---|
| 1 Seven Landscapes | **Transparent nav (default)** over a full `100svh` hero. | The hero becomes `--hero-min-height-solid-nav`. Nothing else changes: the place index and text sit at the hero's bottom, and the enquiry bar still docks after scroll. Under the bar, the outro's frame reads as a band, not a full-bleed photo. |
| 2 Aerial Descent | Transparent nav. | The film starts below the bar at `--hero-min-height-solid-nav`. The type line stays centred and the scroll-to-frame still works. Slightly less immersive. |
| 3 Kerala Line | Either. The page is off-white, so it uses the solid bar from the start, like any page without a photo hero. | Identical. |
| 4 Plan-your-stay sentence | Transparent nav over the softened background. | Identical, with the shorter hero height. |
| 5 First Light | Transparent nav. | **Not buildable in either case** (see Concept 5). |

**Brand colours.** All gradient references mean the logo's **pink → coral → orange → amber** ramp (`gradient.logo` / `gradient.sunrise`), **not gold**.

**Hero bottom.** The place index sits at the bottom of the hero, and the enquiry bar (Enquire, WhatsApp, Call) docks after scroll. The design-system session is updating §9.2 and §9.3 to match. There is no booking engine, so there are no "Check availability" fields.

**Auto-advance.** The main session has approved an exception to `DESIGN.md`'s "no autoplaying carousels" rule, for **this hero only**. The slow cycle ships ON, with a visible Pause, off under reduced motion, and paused on hover, focus, scroll and hidden tab. The design-system session is recording the exception.

**Portfolio count.** `content/properties.md` lists **ten** properties:
- seven in Kerala with working pages;
- Amritha Heritage, Trivandrum, whose page is a 404;
- two outside India: Torres de Selma (filed under Spain, map pin in Kerala) and Lotus Desaru (Malaysia).

The concepts show the seven working Kerala properties. The count is driven from data.

---

## Concept 1: "Seven Landscapes" (approved direction)

**Idea.** The first screen is one real Citrine landscape, full-bleed to the top edge under the transparent nav, with a single calm line of type. Along the bottom runs a quiet index of the seven places, north to south: *Wayanad · Calicut · Nelliampathi · Munnar · Vagamon · Kollam · Varkala*. The image moves slowly through them, and the index doubles as the property switcher, so the group's real asset (one state, many landscapes) is the opener itself.

**Benchmark insights it draws on.**
- From Belmond and Six Senses: one real place, few words, and a transparent nav over full-bleed media.
- From Lemon Tree and Leela's tabs: index the portfolio by kind of place, not by brand.
- From Evolve Back: the property list *is* the opener. The difference here is that all seven are always visible instead of hidden in a carousel.
- From Apple, Ace and Aesop: one message, one action, a visible pause control.
- From Aman and Hoshinoya: the framed hand-off.

**Assets.** Seven landscape stills, one per property, each with a 16:9 desktop crop of at least 2880×1620 and a 4:5 mobile crop of at least 1080×1350 (`DESIGN.md` §9.2), graded as one set (morning light, consistent white balance). Keep the top 220 px calm (sky, canopy), because the nav scrim sits there, and keep the lower third darker for the type.
- **Can Citrine's current imagery carry it?** For **mobile and a prototype, yes**: the 1600-px originals (`DJI_0014`, `DSC_5684`, `20211230_065022`…) are sharp enough at 1080 px wide.
- For a **desktop launch, no.** The 1600-px images will look soft on a 1440-wide retina screen. Several are 1200×500 slider crops, and `DJI_0037` has a signboard in frame.
- The hero needs the original files, or a two-day shoot covering the seven properties.
- Calicut (Neelagiri, a city hotel) needs a courtyard or façade image that holds up next to the nature set.

**Layout (desktop 1440×900).**
- **Hero:** `height: var(--hero-min-height)`, i.e. `max(560px, 100svh)`. The image is `object-fit: cover`. `--hero-scrim` goes over the media, and `--nav-overlay-scrim` sits behind the nav band.
- **Nav:** the transparent default from `DESIGN.md` §9.1. It holds the 131-px wordmark crop, white links (Destinations, Stays, Offers, Experiences, About), and the primary action, labelled **"Plan your stay"** because there is no booking engine. It opens the enquiry sheet with the active property prefilled. After the hero, the nav switches to the solid bar with the full 168-px lockup.
- **Eyebrow**, token `eyebrow` (Source Serif 4 600, 14 px, uppercase, 0.14em), white. It sits at the container's left edge (`--layout-gutter-desktop`), above the headline: `WAYANAD · WAVE WATER FRONT RESORT · LAKE`. It changes with each place.
- **Headline**, token `display` (Outfit 500, 44 → 84 px, line-height 1.04, -0.02em), white, at most 8 words (`DESIGN.md` §9.2), bottom-left, about 176 px above the hero's bottom edge. Placeholder for the client: "Seven places in Kerala. Each one, cared for." (7 words). The count comes from data.
- **Sub-line**, token `body-lg`, white, one line under the headline. It is the "Explore Wave Water Front →" link, which follows the active place.
- **Place index** (property switcher): a row of seven `<button>`s, 40 px above the hero's bottom edge across the container width, token `ui` (Outfit 500, 16 px). Above each sits a 1 px white rule at 30 % opacity. The active item's rule is a 2 px `gradient.sunrise` fill (pink → orange → amber) that grows over the dwell time. The row ends with a labelled **Pause / Play** icon button.

**Proposal: a serif headline.** I would set this one headline in Source Serif 4 400 at the `display` size, rather than Outfit 500. The page's only other heavy round letterforms are the wordmark sitting 600 px above it in the nav, and a geometric sans headline in white puts two similar voices on one screen. A light serif over a landscape is how the strongest nature-led benchmarks speak (Aman's and Hoshinoya's serif headlines, Belmond's "Welcome to Belmond"). It reads as calm and editorial, not promotional, and it repeats the tagline's serif that the transparent nav hides. **This is a proposal only.** The build below uses the `display` token as specified.

**Frame-by-frame load sequence.** `T` is the moment `HeroMotion` mounts and `heroImg.decode()` resolves. It follows `DESIGN.md` §5.1 choreography: entrance starts at 200 ms, a 24 px rise, `base` stagger, `emphasized` easing.

| Time | What happens | anime.js |
|---|---|---|
| First paint (server HTML) | Image painted at full opacity, `scale(var(--hero-settle-scale))`, set in CSS. Transparent nav and scrims visible. Eyebrow, headline, sub-line and index hidden only under `[data-motion]`. | – |
| T + 0 | The image settles, like a camera coming to rest. | `.add('.hero-media', { scale: [1.06, 1], duration: t('--duration-hero'), ease: ease('emphasized') }, 0)` |
| T + 200 | Eyebrow rises and fades in. | `.add('.hero-eyebrow', { opacity: [0, 1], y: [24, 0], duration: t('--duration-reveal'), ease: ease('emphasized') }, 200)` |
| T + 280 | Headline lines rise, `base` (80 ms) apart. | `split = splitText('.hero-title', { lines: true })`, then `split.addEffect(({ lines }) => animate(lines, { opacity: [0, 1], y: [24, 0], duration: t('--duration-reveal'), ease: ease('emphasized'), delay: stagger(t('--stagger-base'), { start: 280 }) }))` |
| T + 520 | Sub-line link fades up. | `.add('.hero-link', { opacity: [0, 1], y: [24, 0], duration: t('--duration-reveal'), ease: ease('emphasized') }, 520)` |
| T + 600 | Index items appear left to right, 80 ms apart (7 items, within the system's limit of 8). | `.add('.hero-index li', { opacity: [0, 1], y: [16, 0], duration: t('--duration-slow'), ease: ease('emphasized') }, stagger(t('--stagger-base'), { start: 600 }))` |
| T + 1400 | The cycle starts. The first rule begins filling. | `.call(startCycle, 1400)` |

Text is readable from about T + 500. The screen is fully composed by about T + 1.5 s.

**Proposal: a line mask (more striking, but outside the tokens).** The best-looking version of the headline entrance reveals each line from a clipped mask: `splitText(..., { lines: { wrap: 'clip' } })` and `y: ['100%', '0%']`. That travels a full line height, about 84 px, which exceeds `--motion-reveal-distance`. If the design-system owner wants it, add `--motion-reveal-mask: 100%` as a sanctioned exception for the hero headline only. Until then, build the 24 px rise above.

**The auto-advance cycle (ON).** `cycle` is an anime `createTimer`, so the engine pauses it when the tab is hidden.

| Step | What happens | anime.js / values |
|---|---|---|
| Slide *n* begins | Start loading slide *n + 1*'s image (`new Image()` plus `decode()`). | – |
| t = 0 | The incoming image sits above the current one. It crossfades in and drifts slowly. | `animate(next, { opacity: [0, 1], duration: t('--duration-hero'), ease: ease('crossfade') })` and `animate(next, { scale: [1.04, 1], duration: dwell + t('--duration-hero'), ease: 'linear' })` |
| t = 0 | The eyebrow swaps: old text leaves, new text arrives. The headline does **not** change; only the place label does. | Old: `opacity [1, 0]`, `y [0, -24]`, `t('--duration-base')`, `ease('exit')`. New, at `'<<+=120'`: `opacity [0, 1]`, `y [24, 0]`, `t('--duration-slow')`, `ease('emphasized')`. The "Explore …" link swaps the same way. |
| t = 0 | The index updates. | Previous rule: `scaleX → 0`, `t('--duration-fast')`. New rule: `scaleX: [0, 1]`, `duration: dwell`, `'linear'`, `transform-origin: left`. |
| t = dwell | Advance to *n + 1*. Wrap after Varkala. | `dwell = t('--hero-cycle-dwell')`, i.e. 7000 ms |

The cycle **pauses** when:
- the pointer is over the index;
- focus is inside the hero;
- the hero is scrolled (progress above 0.05);
- the tab is hidden;
- the Pause button is pressed. That choice persists in `sessionStorage`, and the button's label and icon flip to "Play".

It **resumes** when the condition clears (except a user Pause). The running rule **holds** its fill while paused.

**Property switcher.**
- Clicking or tapping a place jumps to it with the same crossfade, using `--duration-slow` instead of `hero`. It restarts that place's dwell and updates the eyebrow and the "Explore {property} →" link.
- The link opens the property page. A tap on the active place does nothing, so a touch user is never sent off the page by surprise.
- Keyboard: `role="tablist"` with `aria-selected`; Left and Right arrows move between places. The image area is the `tabpanel`, labelled by the place name. Auto-advance never moves focus. When it changes the place, it updates `aria-selected` but announces nothing (no live region), so it doesn't chatter.

**What scroll drives** (Lenis smooth wheel; anime `onScroll` reads native scroll).
- The structure is `<section class="hero" style="height:180vh">` with an inner `.hero-sticky { position: sticky; top: 0; height: var(--hero-min-height); overflow: clip }`.
- **The frame is scrubbed; the text is not.**
- `.hero-frame` is oversized by 24 px on every side (`inset: -24px`) and has `border-radius: var(--radius-xl)` (22 px) permanently. At scale 1, its rounded corners sit outside the clipped viewport.

| Scroll | Change | anime.js |
|---|---|---|
| Leaving the top (+5 %) | Eyebrow, headline, link and index leave **once**, not scrubbed. They return on scrolling back. The cycle pauses. | `textOut = animate('.hero-copy, .hero-index', { opacity: [1, 0], y: [0, -24], duration: t('--duration-base'), ease: ease('exit'), autoplay: false })`, then `onScroll({ target: '.hero', enter: 'top top-=5%', onEnterForward: () => textOut.play(), onLeaveBackward: () => textOut.reverse() })`. Confirm the threshold with `debug: true` in the prototype. |
| Progress 0 → 0.6 | The frame scales down to 0.92. The always-present 22-px corners come into view and `ink-25` shows around it, so the photo becomes a framed photograph. This is a transform only, so no layout property animates (`DESIGN.md` §5.1). | `createTimeline({ autoplay: onScroll({ target: '.hero', enter: 'top top', leave: 'bottom bottom', sync: true }) }).add('.hero-frame', { scale: [1, 0.92], duration: 600, ease: 'linear' }, 0)` |
| Progress 0.6 → 1 | Hold. The intro statement (`homepage-flow.md` §1) is in normal flow below and rises as the sticky releases. | – |
| Hero passes under the nav | The nav switches to the solid bar with the full lockup. | IntersectionObserver, per `DESIGN.md` §9.1 |
| Progress ≥ 0.5 | The **enquiry dock** enters: fixed at the bottom, centred, 760 px wide, white, `--radius-xl`, shadow `xl`. It holds `Property ▾` (the seven, grouped Hills / Forest / Water / Garden / City) · `Check-in – Check-out` (prefilled tonight → tomorrow) · `Guests` · **Enquire** · a WhatsApp icon · Call (`tel:18002020166`). It leaves when the homepage's §7 enquiry form or the footer enters. | `animate('.enquiry-dock', { y: ['100%', '0%'], opacity: [0, 1], duration: t('--duration-slow'), ease: ease('flutter') })`. Exit: `t('--duration-base')`, `ease('exit')`. |

- `sync: true`, not a fraction, because Lenis already smooths and smoothing twice feels laggy.
- **The 600 above is an internal timeline length, not a token.** With `sync: true`, scroll position sets progress, so the real duration has no visual meaning.

**Booking entry and property switcher placement.**
- **First screen:** "Plan your stay" in the transparent nav, plus the place index at the hero's bottom.
- **After scrolling:** the docked enquiry bar.
- The enquiry collects the fields today's `/rooms/` form has (name, mobile, dates, guests, special requirements) **plus the property**, which that form lacks.

**Mobile (< 1024 px; 390 px reference).**
- **Image:** the 4:5 crop via `getImageProps` and `<picture>`, under the transparent nav with the 117-px wordmark crop and the 44-px menu button.
- **Headline:** `display` at its 44 px floor, bottom-left, about 148 px above the bottom.
- **Index:** a single horizontal chip row (native touch scroll, `scroll-snap-type: x mandatory`). The active chip is centred with `scrollIntoView({ inline: 'center', behavior: 'smooth' })`. The Pause button is fixed at the row's end.
- **Cycle:** ON, same 7000 ms dwell. Swiping on the image changes place (pointer events; no library) and restarts the dwell.
- **No 180vh pin:** the hero is `var(--hero-min-height)`, and the text exit is the same one-shot transition.
- **Bottom bar:** after the first 40 px of scroll, a full-width bar appears with Plan your stay, WhatsApp and Call. It respects `env(safe-area-inset-bottom)`.

**Reduced motion.**
- Lenis is not created. Everything renders in its final state at first paint.
- **The cycle is off** and the progress rules are hidden.
- The index still switches places, with an opacity crossfade at `--duration-fast`. That duration is kept under reduced motion for colour and opacity only.
- No pin, no frame scale. The nav switch keeps its `fast` colour change.
- In code: `createScope({ root, mediaQueries: { reduce: '(prefers-reduced-motion: reduce)', mobile: '(max-width: 1023px)' } })` and, inside `.add(self => …)`, `if (self.matches.reduce) { initStatic(); return }`. The scope refreshes live if the setting changes.

**Performance cost.**
- **LCP element:** the first place's `<Image preload fetchPriority="high" sizes="100vw">`, at the default quality of 75. `DESIGN.md` §9.2 says `priority`, which is deprecated in Next 16; use `preload`. Served as AVIF or WebP. Budget: at most about 250 KB at 2560 w on desktop, at most about 120 KB at 1080 w on mobile.
- **Other places:** not in the initial HTML. Each loads one place ahead, so about 1.5 MB total if all seven are viewed.
- **JS:** subpath imports only (`animejs/timeline`, `/animation`, `/timer`, `/text`, `/events`, `/scope`, `/utils`, `/easings/cubic-bezier`). Target: under 30 KB gzip for the hero chunk. **This is a target; measure it.**
- **CLS 0:** everything is absolutely positioned inside a fixed-height box.
- **Fonts:** `next/font` (`DESIGN.md` §4). `splitText` waits for `document.fonts.ready`.
- **Deferred:** the cycle starts at T + 1.4 s, and places 2–7 load one ahead. The dock code loads on idle.

**Risks.**
1. The concept is only as good as the seven photographs. With today's files, the desktop hero will look soft. In addition, the wordmark crop is itself slightly soft at 2× (`DESIGN.md` §9.1).
2. Bright daylight photos make the 62 % nav scrim noticeable (`DESIGN.md` §9.1). Grade the set toward morning or soft light, and check the sky in each crop.
3. An auto-advancing hero gets less attention on later slides. The always-visible index and the full property grid in `homepage-flow.md` §2 mitigate this.
4. The "Seven" headline breaks if the portfolio changes. Drive the count from data.
5. A 180vh pin can feel like scroll-jacking if lengthened. Keep it to 80vh of extra scroll and never call `lenis.stop()`.

**Developer sketch** (APIs as documented above; values from tokens):

```tsx
'use client'
import { useEffect, useRef } from 'react'
import { createScope, createTimeline, animate, stagger, onScroll, cubicBezier } from 'animejs'
import { splitText } from 'animejs/text'
import tokens from '@/design-system/tokens.json' // easing arrays; path as wired in the build

const t = (n: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n))
const ease = (k: string) => cubicBezier(...(tokens.primitive.easing[k].$value as [number, number, number, number]))

export function HeroMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const scope = createScope({ root, mediaQueries: { reduce: '(prefers-reduced-motion: reduce)', mobile: '(max-width: 1023px)' } })
      .add(self => {
        if (self.matches.reduce) return // static hero; index handlers attach elsewhere
        const reveal = { duration: t('--duration-reveal'), ease: ease('emphasized') }
        const split = splitText('.hero-title', { lines: true })
        split.addEffect(({ lines }) => animate(lines, { opacity: [0, 1], y: [24, 0], ...reveal, delay: stagger(t('--stagger-base'), { start: 280 }) }))
        createTimeline()
          .add('.hero-media', { scale: [1.06, 1], duration: t('--duration-hero'), ease: ease('emphasized') }, 0)
          .add('.hero-eyebrow', { opacity: [0, 1], y: [24, 0], ...reveal }, 200)
          .add('.hero-link', { opacity: [0, 1], y: [24, 0], ...reveal }, 520)
          .add('.hero-index li', { opacity: [0, 1], y: [16, 0], duration: t('--duration-slow'), ease: ease('emphasized') }, stagger(t('--stagger-base'), { start: 600 }))
          .call(() => startCycle(), 1400) // createTimer-based cycle, defined elsewhere
        // text leaves once (not scrubbed, DESIGN.md §5.1); the frame is scrubbed (transform only)
        const textOut = animate('.hero-copy, .hero-index', { opacity: [1, 0], y: [0, -24], duration: t('--duration-base'), ease: ease('exit'), autoplay: false })
        onScroll({ target: '.hero', enter: 'top top-=5%', onEnterForward: () => textOut.play(), onLeaveBackward: () => textOut.reverse() })
        if (!self.matches.mobile) {
          createTimeline({ autoplay: onScroll({ target: '.hero', enter: 'top top', leave: 'bottom bottom', sync: true }) })
            .add('.hero-frame', { scale: [1, 0.92], duration: 600, ease: 'linear' }, 0)
        }
      })
    return () => scope.revert()
  }, [])
  return <div ref={root}>{children}</div>
}
```

---

## Concept 2: "Aerial Descent" (film-led; the upgrade path if drone footage exists)

**Idea.** A wordless 12–16 s aerial film descends over three or four Citrine places: Vishram Village's hill and lake, the Karapuzha lake at Wave, the Nelliampathi canopy, Munnar's tea rows. Only one small line of type sits over it. On scroll, the film shrinks into a framed window and the seven place names gather around it like a contents page.

**Draws on.**
- From Six Senses: aerial film plus a docked bar.
- From Belmond: almost no words on the film, and a poster pipeline so the first paint isn't empty (I saw a grey first paint there, and also on Habitas).
- From Aman: the inset frame.
- From Apple: lazy video with a user-facing pause.

**Assets.** One edited film, graded as a set, no audio track:
- Desktop 1920×1080 H.264 MP4, at most about 4 MB.
- Mobile cut 1080×1920, at most about 2.5 MB.
- WebM (AV1 or VP9) variants.
- A first-frame poster as AVIF.

**Can existing imagery carry it?** **Not as it stands.** No video is hosted on the site. However, `DJI_0014.jpg` and `DJI_0037.jpg` are letterboxed 1600×900 frames, which suggests they were grabbed from drone video. The "Welcome To Vishram Village" film is on YouTube (I did not download or assess its source quality). **Ask the client for the raw drone files.** If they exist at 4K, this concept costs an edit and a grade, not a shoot.

**Load sequence.**

| Time | What happens | anime.js |
|---|---|---|
| First paint | Poster AVIF full-bleed (this is the LCP). Header. A centred line in Source Serif 4, 28 px: "Kerala, seven ways." (placeholder). | – |
| T (`window` load + `requestIdleCallback`) | Network check: skip video if `navigator.connection?.saveData` or `effectiveType` is `2g`/`3g`. Otherwise set `video.src` (`preload="none"` until now). | – |
| T + `canplaythrough` | Crossfade poster → video. They show the same frame, so the change is invisible except that motion begins. | `animate('.hero-video', { opacity: [0, 1], duration: 800, ease: 'inOut(2)' })` |
| T + 600 | The line fades up. A scroll cue (1 px line, 40 px tall) draws downward on a loop that stops after three cycles. | `animate('.hero-line', { opacity: [0, 1], y: [10, 0], duration: 700, ease: 'out(3)' })`; `animate(svg.createDrawable('.cue path'), { draw: ['0 0', '0 1', '1 1'], duration: 1600, loop: 3, ease: 'inOut(2)' })` |

**Scroll** (desktop: a 220vh section with a sticky inner box; `onScroll({ target: '.hero', enter: 'top top', leave: 'bottom bottom', sync: true })`).

| Scroll progress | Change |
|---|---|
| 0 → 0.45 | `.hero-frame` `scale: [1, 0.58]`, `borderRadius: ['0px', '24px']`. The line fades out. |
| 0.3 → 0.7 | The seven place names, in two columns either side of the frame (Hills and Forest left; Water, Garden and City right), appear with `opacity [0, 1]`, `y [16, 0]`, `stagger(70)`. Each is a link. Hovering one swaps the frame's video for that property's still (300 ms crossfade). |
| 0.7 → 1 | Hold, then release into the intro statement. |

The video pauses when the hero leaves view (an `onLeave` callback, `video.pause()`).

**Booking and switcher.** "Plan your stay" in the header, and the fixed dock after p = 0.5, both as in Concept 1. The switcher is the contents list that appears on scroll. Before scrolling, the header "Stays" menu covers it.

**Mobile.** The portrait cut plays at about 720 p bitrate. No scale-on-scroll: the place list is an ordinary section below. A bottom bar with Plan your stay, WhatsApp and Call. Video only on Wi-Fi or 4G with `saveData` off; otherwise the poster stays.

**Reduced motion.** Poster only, no autoplay. A labelled "Play film" button lets the visitor opt in. No pin. The list renders statically.

**Performance.** The LCP is the poster image (the same budget as Concept 1). The video is never on the critical path. The worst case transfers about 4 MB on desktop. iOS Low Power Mode blocks autoplay, so the poster simply remains.

**Risks.**
1. The footage may not exist, or may be too poor.
2. Drone reels are what every resort site uses (Six Senses, Niraamaya), so the grade and the edit must be distinctive.
3. Data cost for Indian mobile users is why the gating above is mandatory.
4. The only logo on the film is the nav's wordmark crop under the 62 % scrim (`DESIGN.md` §9.1). The full lockup cannot sit on footage, hence the type line.

*Alignment note:* the `borderRadius` row above predates the design system's transform-and-opacity-only rule. Build the frame the same way as Concept 1, with a permanently rounded, oversized frame that scales down.

---

## Concept 3: "The Kerala Line"

**Idea.** On a warm off-white page, a single fine line draws Kerala's coast from north to south. As it passes each of the seven places, a point lights up and the place name and a small photograph appear beside it. It answers the first question a guest from Bengaluru or Mumbai asks ("where are these?") and makes the narrow, tall shape of the state the brand image.

**Draws on.**
- From Six Senses: "VIEW PROPERTIES ON MAP", raised from a link to the opener.
- From Evolve Back: a property-first opener.
- From Hoshinoya: type-led restraint on a plain field, with an inset image.
- No benchmark used a map as a hero. That is an opportunity and a risk.

**Assets.** Type, plus one simplified vector outline of Kerala's coast and state boundary (derived from OpenStreetMap or another licensed source; licence and attribution to be checked; draw only the state outline, never national borders), plus seven thumbnails at 480×600. **Existing imagery is enough** at thumbnail size, so this concept is buildable today.

**Load sequence.**

| Time | What happens | anime.js |
|---|---|---|
| First paint | Headline left column (LCP is text): "Seven places, one coast." Path present with `stroke-dasharray` set in CSS so it starts undrawn. | – |
| T + 0 | The coastline draws over 2200 ms, `inOut(2)`. | `createTimeline().add(svg.createDrawable('.kerala-path'), { draw: ['0 0', '0 1'], duration: 2200, ease: 'inOut(2)' }, 0)` |
| Per point | Each point's position on the timeline = its fraction of path length × 2200 ms, precomputed with `getPointAtLength`/binary search and stored in data. At that moment the dot scales in (`scale [0, 1]`, 300 ms `out(3)`), and 80 ms later its label slides in (`x [-8, 0]`, `opacity [0, 1]`, 400 ms). | `.add('.pt-wayanad', { scale: [0, 1], duration: 300 }, 260)` and so on |
| T + 2400 | "Plan your stay" button and enquiry hint appear. | – |

**Scroll.** The map stays sticky in the right half (desktop). Scrolling the left column moves through seven short property panels. The active point grows to `scale(1.6)` with a sunrise-gradient ring (`onScroll` per panel, `enter: 'center center'`, callbacks `onEnter`/`onLeaveBackward`). The hand-off is the end of the list, into the property grid.

**Booking and switcher.** The points are the switcher. A "Plan your stay" pill sits beside the headline. The same fixed dock as Concept 1.

**Mobile.** Kerala is tall and thin, so the outline fits a portrait screen naturally. The map sits at 40 % width on the right with labels on the left, and the panels become a vertical list.

**Reduced motion.** The line is fully drawn at paint. Points show immediately.

**Performance.** Excellent: SVG under 15 KB plus text. LCP is text, well under a second.

**Risks.** It reads as an infographic rather than a feeling, and a first impression with no full-bleed place is weak for "Apple-level". Map accuracy and its political sensitivity need care. **Better used as a homepage section than as the opener** (see `homepage-flow.md` §3).

---

## Concept 4: "Plan-your-stay sentence"

**Idea.** The hero is a sentence the guest completes: *"Wake up **by a lake** in **Wayanad** on **Fri 5 Dec**, for **2 guests**."* Each bold token is a real form control. Behind it, a softened landscape image changes to match the chosen kind of place. The enquiry *is* the opener, which is honest for a business that books by conversation.

**Draws on.**
- From Ace: booking is the first thing you see, with dates prefilled to tonight.
- From Apple: one action.
- From Hoshinoya: type-led.
- From CGH Earth: "Enquire" as a first-class action.

**Assets.** Type, plus five background images, one per kind of place (lake, forest, hills, garden, city), shown dimmed (ink at 45 %) and slightly blurred (`filter: blur(2px)` baked into the export, not done live). **Existing imagery is enough**, because the softening hides the low resolution.

**Load sequence.**

| Time | What happens | anime.js |
|---|---|---|
| First paint | Sentence visible (it is the LCP). Background image 1. | – |
| T + 0 | Words rise (split by words, `wrap: 'clip'`). | `split.addEffect(({ words }) => animate(words, { y: ['100%', '0%'], duration: 800, ease: easeReveal, delay: stagger(40) }))` |
| T + 700 | The editable tokens get a 1 px underline that draws left to right. | `animate('.token-rule', { scaleX: [0, 1], duration: 500, ease: 'out(3)', delay: stagger(80) })` |
| T + 1100 | "Send enquiry" and "WhatsApp us" buttons fade in. | – |
| On change | The changed token's old text goes `y: [0, '-100%']` and the new text comes in `y: ['100%', 0]` (450 ms). The background crossfades in 900 ms `inOut(2)`. Choosing a kind of place filters the place token. | – |

**Scroll.** No pin. The hero is a normal `100svh` section. On leaving, the sentence collapses into the fixed dock (`opacity` and `y`, 400 ms) so the same enquiry follows the guest.

**Mobile.** The sentence breaks into stacked rows, one token per row, each a full-width tap target with a native `<select>` or date input. In effect it becomes a well-written form.

**Reduced motion.** No reveals. Swaps are instant.

**Performance.** The best of all five: LCP is text, with one background image at about 80 KB.

**Risks.** It can feel gimmicky. Accessibility depends on the tokens being real labelled controls, not contenteditable. It sells before it seduces. Localising the sentence is hard. **Better as the design of the enquiry sheet and dock** than as the opener.

---

## Concept 5: "First Light" (NOT BUILDABLE)

> **Status: not buildable.** Its key moment is the wordmark drawing itself with `svg.createDrawable`, which needs a vector logo. The user has decided the existing 254-px raster PNG is final, and `DESIGN.md` §2 also forbids animating the letterforms. Without the draw, what remains is a two-photo crossfade with a gradient band, which is weaker than Concept 1 and still needs a dedicated dawn shoot. It is kept below only as a record.

**Idea.** The page opens at blue hour over misty tea hills (Munnar or Vagamon). Over about 2.4 s, the scene warms to sunrise, and a soft band of Citrine's own pink-to-amber gradient rises from the horizon. Then the wordmark and one line appear. It ties the brand colour (and the citrine stone's warmth) to the Kerala hill morning.

**Draws on.**
- From Hoshinoya: the dark-to-light sequence.
- From Rosewood: art direction about light.

**Assets.** **A matched pair of photographs** from the same tripod position, one at blue hour and one at sunrise, at least 2880 px wide plus portrait crops. Crossfading two real frames is more honest than recolouring one with a filter. Also a **vector logo** for the draw.

**Can existing imagery carry it?** **No.** I saw no dawn pair on the site, and the logo is raster only (`design-system/logo/SOURCES.md`). It needs a shoot and the vector master.

**Load sequence.**

| Time | What happens | anime.js |
|---|---|---|
| First paint | The blue-hour image (LCP). | – |
| T + 0 | The sunrise image crossfades in over the blue-hour one. | `.add('.img-sunrise', { opacity: [0, 1], duration: 2400, ease: 'inOut(2)' }, 0)` |
| T + 0 | The light band rises. It is a `div` with `gradient.sunrise` and `mix-blend-mode: soft-light`. | `.add('.light-band', { opacity: [0, 0.35], y: ['30%', '0%'], duration: 2400, ease: 'out(2)' }, 0)` |
| T + 1600 | ~~Wordmark strokes draw, then fill.~~ **Removed:** this needs a vector logo, which will not exist. | – |
| T + 2200 | Headline lines reveal, as in Concept 1. | – |
| T + 2800 | "Plan your stay" appears. | – |

**Scroll.** The band keeps rising and fades out (`onScroll` `sync: true`, `y: [0, '-20%']`, `opacity: [0.35, 0]`). The image wrapper drifts `y: [0, '-6%']` (transform only). Release into the intro statement.

**Booking and switcher.** "Plan your stay" in the header. The place index appears only after the intro (T + 2.8 s), as a slim row at the bottom.

**Mobile.** Same idea with portrait crops. Drop `mix-blend-mode` on low-end devices (where `navigator.hardwareConcurrency <= 4`) and use plain opacity.

**Reduced motion.** The sunrise frame shows statically with no band, and the wordmark is shown filled.

**Performance.** Two large images (the second loads after LCP). Blend modes cost paint time on mid-range Android, which needs testing.

**Risks.**
1. The message takes about 2.8 s to arrive.
2. It can look like a filter or an Instagram effect.
3. One property (Munnar) dominates the group's first impression.
4. It needs a vector logo, which has been ruled out, and a dedicated shoot.

---

## Ranking

Scores are 1–5, higher is better.

| Criterion | 1 Seven Landscapes | 2 Aerial Descent | 3 Kerala Line | 4 Sentence | 5 First Light |
|---|---|---|---|---|---|
| Fits the real offer (seven Kerala landscapes, midscale, enquiry) | 5 | 4 | 4 | 4 | 3 |
| Works with assets that exist or are cheap to get | 3 (prototype now, shoot for desktop) | 2 (if footage exists) | 5 | 5 | 1 |
| First-impression impact ("Apple level") | 4 | 5 | 2 | 2 | 4 |
| Booking and switcher clarity | 5 | 4 | 4 | 5 | 2 |
| Performance and accessibility | 4 | 3 | 5 | 5 | 3 |
| Risk (5 = lowest) | 4 | 2 | 3 | 3 | 2 |
| **Total** | **25** | **20** | **23** | **24** | **15 (not buildable)** |

**Recommendation: Concept 1, "Seven Landscapes", now approved by the main session as the direction.**
- It is the only concept that puts Citrine's genuine distinctiveness (seven Kerala landscapes under one operator) on the first screen.
- It makes the property switcher the hero instead of a menu.
- It works with an enquiry-based booking model.
- It can be prototyped today with existing images, and it scales up as photography improves.

Concept 4 scores close on paper only because it is cheap. As an opener it is weak on impact, so **take its sentence pattern for the enquiry sheet**. **Take Concept 3 as homepage section 3.** **If the client confirms usable 4K drone footage, slot it into Concept 1 as the first "slide"**: a poster-first, gated video, using the Concept 2 loading rules, before the stills take over. That adopts the best of Concept 2 without depending on it.
