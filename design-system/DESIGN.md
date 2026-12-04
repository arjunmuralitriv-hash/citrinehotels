# Citrine Hotels and Resorts: Design System

Version 0.2, 2026-11-30. Build stack: Next.js, TypeScript, Tailwind CSS v4, Vercel. Motion: Lenis and anime.js.

Every value here lives in `tokens.json`, the source of truth. `python build_tokens.py` generates two files from it:
- `tokens.css`: the CSS variables;
- `tailwind-theme.css`: the Tailwind v4 `@theme` mapping.

The same script re-runs the contrast check in §6 and exits non-zero if a required pairing fails. How the app consumes these files is in §10. To see the system rendered, open `preview.html`. Screenshots are in `screenshots/`: the default (transparent nav) full page, first viewport and scrolled at 1440 and 390 px, and the solid-nav fallback's first viewport at both widths. The mobile ones are captured with reduced motion forced, so the hero shows its final, settled state.

---

## 1. Starting point: the logo

Source: `logo/header-logo.png`. It is the only logo on citrinehotels.com, and it is raster only. Provenance and what was searched for are in `logo/SOURCES.md`. The logo itself is not changed by this system.

### 1.1 What the logo is made of

| Element | Observation (measured from the file) |
|---|---|
| **Wordmark** | "citrine", all lowercase, in one heavy geometric sans. Bowls are round, terminals are cut flat, and the stroke is about a quarter of the x-height. The "r" is drawn as a tall curved stroke, and the "i" dot is a small shaded sphere. |
| **Colour** | A left-to-right ramp. The flat **pink #FF0C62** covers "c-i-t" (the dominant colour: 1,861 of 4,962 saturated pixels). It passes through **coral #FF374C** at "r-i" and ends in **orange #FF573D / #FF6537** at "n-e". A band of **amber #FF9A1F** runs across the top of "n-e" and the butterfly wings. |
| **Symbol** | A small butterfly in pink, orange, amber and **blue (≈ #214CAB)** perched above the "r-i". It is the only figurative element and the only cool colour. |
| **Tagline** | "HOTELS AND RESORTS PVT. LTD." in uppercase transitional serif (Times-like), **#1B1B1B**, set the full width of the wordmark. |
| **Proportions** | The visible lockup is 254 × 89 px inside a 531 × 212 canvas. Wordmark x-height ("c") is 43 px. The butterfly is 37 × 18 px. Tagline cap height is 10 px. The lockup ratio is 2.85 : 1. |
| **File quirks** | Opaque-looking pixels have alpha 232–251 rather than 255, so the logo is about 5–9 % translucent. The canvas carries 137 px of transparent padding left and right, and 56–67 px above and below. |

### 1.2 What it says about the brand

The logo is **not** quiet, gold-and-serif luxury. It is warm, saturated and lowercase: a sunset/tropical-fruit ramp from hot pink to orange, with a butterfly that suggests lightness, nature and arrival. The serif tagline is the formal, dependable part. That tension sets the tone of this system:

- **Warm.** Sunset colours. They suit the portfolio's settings: mostly Kerala (hill stations, forest, backwaters and coast), plus a resort listed under Spain and a beach resort in Malaysia.
- **Light-hearted, not loud.** The colour does the talking, so layouts stay calm and mostly white so the logo colour isn't diluted.
- **Grounded.** Serif text and near-black ink carry the trust that the tagline carries.

Brand attributes: **warm · vivid · welcoming · grounded · unfussy.**

### 1.3 Style direction: restraint

The brief is "Apple UI level": clean, premium, minimal but elegant. The logo is loud, so the interface around it has to be quiet. These rules turn that into something checkable:

- **60-30-10** (the user's rule, 2026-11-30; replaces the old limit of one blush band per page). Of each page's UI surface, photographs not counted:
  - about **60 % white** (`surface-page`);
  - about **30 % the warm neutral family**: blush (`surface-subtle`) section bands and the footer, ink text and borders, and the ink-900 inverse surface (`surface-inverse`) where one is used;
  - about **10 % the brand ramp**: pink primary actions and links, the shiny CTA, the nav indicator, orange and amber badges and gradient rules.
  White and blush sections alternate down a page. One ink-900 band per page at most, kept for a closing call to action (the homepage's "Plan your stay"); a short page (Our Team) needs none, since the footer and one blush band already bring it near 30 %. Where two white sections meet, a 1 px `border-subtle` rule separates them. Pink is an accent only, never a section background; amber-50 (`surface-warm`) stays for offers. No patterns, no glass effects, no decorative illustration.
  - *Measured* (`docs/measure-60-30-10.mjs`, a full-page screenshot with photographs masked): the brand share lands at 1 to 3 %, not 10 %. Reaching 10 % would need pink areas beyond the accent role, which this rule forbids, so the accent share is a ceiling, not a target.
- **One accent.** Pink is the only accent: primary actions, links, the 3 px nav indicator. Amber appears only as badges. Gradients appear in three places only: the nav indicator, the footer rule, and at most one offers banner per page.
- **The logo is the only heavy element.** UI type stays at 600 or below.
- **Hierarchy by size and weight, not colour.** Headings are ink, not pink. Display text (84 px) is 4.7× body text (18 px). No more than three type sizes in any one viewport.
- **Whitespace is the luxury.** Sections are padded 96–128 px on desktop and 64 px on mobile. One idea per section. Running text stays within 760 px.
- **Photography carries the emotion. The UI stays neutral.** Elevation is rare: cards rest on shadow `sm`, and only the docked enquiry bar floats.
- **One choreographed moment per page:** the hero entrance (§5.1). Everything else moves quietly or not at all.
- **No autoplaying carousels, with one exception: the hero's place cycle** (§9.2). It advances slowly (7 s per place) with a crossfade, has a visible Pause button, and stops for hover, focus, scroll, a hidden tab and reduced motion. Nothing else on the site auto-advances.

### 1.4 What the current site uses (context only, not carried forward)

Read from computed styles on https://citrinehotels.com, 2026-11-30. The site runs the "Bookora" WordPress theme with its default styling:

- Colours: gold `#C29D68` (buttons, accents), forest green `#22493A`, teal `#004040`, beige `rgba(239,229,220,.7)`, text `#272727`.
- Fonts: Cormorant (headings), Lora (body), Roboto, STIX Two Text. Inter and Public Sans are also requested from Google Fonts.
- Favicon: the butterfly from the client's vector logo (`logo/butterfly.svg`, from `logo/citrine-logo.pdf`). No footer logo.

None of those colours or fonts appear in the logo. They belong to the theme, which explains why the logo looks foreign on the current site. This system **replaces** them with values taken from the logo.

> Note for the orchestrator: the brief expected citrine yellows and golds. The actual logo is pink → orange, with amber only as a highlight. The amber is handled explicitly in §3.3.

---

## 2. Logo usage

> **Update (user, 2026-12-04):** the client's vector logo now exists, `logo/citrine-logo.pdf`. The site shows the lockup rendered from it (`public/logo.png`, 1121 × 451, transparent) with the tagline as part of the artwork, and the favicon is the butterfly cut from it (`logo/butterfly.svg`). Where this section says the logo is raster only (no sizes above 254 px, the CSS crop, the live Tinos tagline, no favicon), the PDF supersedes it.

| Rule | Spec |
|---|---|
| **File** | `logo/header-logo.png` is the final and only logo file. Decision of 2026-11-30: no vector, reversed or other version will be requested. Show only the visible lockup: crop it with CSS rather than editing the file (see the snippet below). |
| **Clear space** | **x = the height of the wordmark's "c"** (≈ 48 % of lockup height, ≈ 17 % of lockup width). Keep x clear of other text, graphics and image edges on all four sides. At the 168 px header size, x ≈ 28 px. **Header exception:** the header bar's own top and bottom edges may come to ½x. That is why the nav is 88 px tall on desktop and 80 px on mobile. |
| **Minimum size** | **150 px wide** for the full lockup on screen. Below that the tagline's cap height drops under 6 px and becomes illegible. There is no smaller size. The wordmark-only CSS crop (nav B, §9.1) is used at exactly the wordmark's size inside the full lockup, never smaller. |
| **Maximum crisp size** | Only 254 real pixels exist. At device-pixel-ratio 2 the logo is upscaled above 127 CSS px, so the 150–168 px sizes used here look slightly soft on retina screens. That is accepted. **Never show the lockup wider than 254 CSS px**, and never use it for print or large formats: the file cannot support them. |
| **Allowed backgrounds** | Full lockup: white `ink-0`, blush `ink-25`/`ink-50`, `ink-100`, `amber-50`, and a white plate placed over photography. Wordmark-only crop: additionally a photo under the 62 % nav scrim (§9.1 B), and nowhere else. |
| **Not allowed** | The full lockup on any dark surface (the tagline is #1B1B1B and would disappear). Pink, orange or gradient fills (the wordmark melts into them). Busy photos without a plate. |
| **Misuse** | Do not recolour, outline or put the wordmark in a single colour. Do not separate or move the butterfly. Do not retypeset the tagline. Do not stretch it, add shadows or glows, rotate it, or animate the letterforms. Do not upscale the PNG past 2× its pixel size. Do not use the wordmark's gradient as live text to imitate the logo. |
| **Limits of this file (final)** | **No vector:** sizes above 254 CSS px, print and large formats are out. **No reversed version:** the full lockup never sits on dark; only the wordmark crop goes on a photo, and only under the nav scrim. **Favicon and app icon:** the raster crop (39 × 20 px) blurred at 32 px (`screenshots/favicon-test-butterfly-crop.png`), so on 2026-12-04 the butterfly was taken from the client's vector logo (`logo/citrine-logo.pdf`) as `logo/butterfly.svg`, shipped as `app/icon.svg` and `app/apple-icon.png`. |

CSS crop for the padded PNG (stack-neutral; the numbers come from the alpha bounding box 137,56 → 391,145):

```css
.logo { display:block; width:var(--nav-logo-width); aspect-ratio:254/89; overflow:hidden; }
.logo img { display:block; width:209.06%; height:auto; max-width:none; margin:-22.05% 0 0 -53.94%; }
```

---

## 3. Colour

Every hex in the brand ramps is either **sampled from the logo** or an **OKLCH tint or shade of a sampled colour** at the same hue. In each ramp the sampled anchor is the step marked ●. Ramps were produced by stepping OKLCH lightness at the anchor's hue, reducing chroma toward the extremes.

| Ramp | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **pink** (Citrine Pink) | FFF4F5 | FEE6E8 | FFCCD0 | FEA9B3 | FE7B90 | **FF0C62 ●** | D60250 | AF0040 | 880230 | 630121 | 410013 |
| **orange** (Citrine Orange) | FEF4F2 | FEE7E2 | FECEC4 | FFAC9C | FF806A | **FF573D ●** | CB3721 | AA220D | 871101 | 630B01 | 410400 |
| **amber** (Sunlit Amber) | FEF5ED | FEE9D6 | FFD1A8 | FFB166 | **FF9A1F ●** | CC7800 | A76101 | 874E04 | 693B02 | 4C2901 | 311800 |
| **indigo** (Butterfly Indigo) | F3F7FE | E4EDFE | C9DBFE | A6C4FE | 85AAF3 | 658DDD | 4771C7 | **214CAB ●** | 173F98 | 072978 | 001558 |
| **ink** (warm neutral) | FBF5F6 | F3EDEE | E5E0E0 | D3CCCC | A9A3A3 | 857E7F | 686162 | 514B4C | 393434 | **1B1B1B ●** | 100C0C |

Also: `ink-0` #FFFFFF, `ink-25` #FEFAFA, and `coral-500` #FF374C (gradient mid stop, sampled). **Green** (`50` E6FFEA, `600` 217C3F, `700` 0D672F) is the only colour not taken from the logo. It is used only for success messages, because brand pink is too close to an error red and success has to be clearly different from both.

### 3.1 Roles

| Role | Token | Value | Why |
|---|---|---|---|
| Page | `--surface-page` | ink-0 | Mostly white, so the wordmark's colour stays the loudest thing on the page. |
| Band / footer | `--surface-subtle` | ink-50 (blush) | A white with a trace of the logo pink, instead of a cold grey. The "30" of 60-30-10: alternate with white sections down every page. |
| Closing band | `--surface-inverse` | ink-900 | At most one per page, for the closing call to action. Text `text-inverse`, links `text-inverse-brand`, focus `focus-ring-inverse`; a white form panel inside it keeps the light ring. |
| Warm band | `--surface-warm` | amber-50 | For offers. A pale wash of the logo's amber. |
| Text | `--text-primary` / `secondary` / `muted` | ink-900 / 700 / 600 | ink-900 is the tagline colour. |
| Brand text and links | `--text-brand` | **pink-700** | The logo pink itself fails as text (3.83:1). pink-700 is the darkest step that still reads as the same pink. |
| Primary action | `--action-primary-bg` | **pink-600** (hover 700, pressed 800) | The logo pink is one step too light for white button text (3.83:1). pink-600 gets 5.27:1. |
| Focus | `--focus-ring` | indigo-700 | Taken from the butterfly. It is a different hue from the pink actions, so focus is never mistaken for a brand accent. |
| Highlight | `--accent-badge-bg` | amber-400 with ink-900 text | Puts the logo's amber into the UI legibly (8.12:1). |
| Error / warning / info / success | `--feedback-*` | orange-700 / amber-700 / indigo-700 / green-700 on their 50s | Each is paired with an icon and a text label: colour never carries meaning on its own (WCAG 1.4.1). |

### 3.2 Gradients

- `--gradient-logo`: the wordmark's own ramp. **Decorative only.** Uses: the 3 px active-nav indicator, hairline rules, image overlays without text. White text on its lightest stop is 2.93:1, which fails.
- `--gradient-deep`: pink-600 → orange-600. The **only** gradient that may carry text: white passes at both ends and at the midpoint (5.27 / 5.38 / 5.11). Used for the offers banner and promotional strips.
- `--gradient-sunrise`: pink → orange → amber. Used only for the 3–4 px accent rules.

### 3.3 The yellow/gold problem, handled

Amber `#FF9A1F` is the closest thing to a "citrine" yellow in the logo. It gets **2.12:1 on white**, so on light surfaces it is never used for text, icons, borders or focus. It is used:
1. as a **fill** behind ink-900 text (offer badges, 8.12:1),
2. as **text on ink-900** only (8.12:1),
3. as **amber-50**, a background wash,
4. inside decorative gradients.

The same rule applies to the raw logo pink and orange. They may be **display text ≥ 24 px** (3.83 and 3.14, so large-text AA only). They are never body text, never small labels, and never the fill under body-size white text. Logo pink on ink-900 is **4.496:1**: it rounds to 4.50 but does not reach it, so it counts as large text only.

---

## 4. Typography

| Family | Role | Why this one | Source / licence |
|---|---|---|---|
| **Outfit** (variable 100–900) | Display, headings, UI: nav, buttons, labels, prices | A geometric sans with round bowls and single-storey forms, like the wordmark. Its round geometry matches the wordmark, but at 500–600 it stays lighter than the logo, so the logo remains the one heavy mark on the page. | Google Fonts, loaded with `next/font/google` (`Outfit`). **SIL Open Font License 1.1**. |
| **Source Serif 4** (variable, optical sizes) | Body copy, captions, eyebrows (uppercase, tracked) | Picks up the transitional serif of the logo's tagline. The uppercase-tracked eyebrow style quotes the tagline directly. Its optical sizing keeps 14–20 px body text sturdy. | Google Fonts, loaded with `next/font/google` (`Source_Serif_4`). **SIL Open Font License 1.1**. |

The pairing repeats the logo's own structure: a heavy round sans as the voice, a quiet serif as the support.

**Loading.** Both families are on Google Fonts, so `next/font/google` downloads them at build time and serves them from the site itself: no request to Google at runtime, and no layout shift. `next/font` gives each family a hashed name, so the tokens never name the family directly. `--font-family-sans` is `var(--font-outfit, 'Outfit'), …` and `--font-family-serif` is `var(--font-source-serif, 'Source Serif 4'), …`. The two `next/font` variables below plug straight into those (the fallback names keep `preview.html` working without Next):

```ts
// app/fonts.ts
import { Outfit, Source_Serif_4 } from "next/font/google";
export const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
export const sourceSerif = Source_Serif_4({
  subsets: ["latin"], variable: "--font-source-serif", display: "swap",
  style: ["normal", "italic"], axes: ["opsz"],
});
// app/layout.tsx: <html lang="en" className={`${outfit.variable} ${sourceSerif.variable}`}>
```

The logo's own typeface **could not be identified** (it resembles Poppins/Outfit-style geometric sans with custom letters). That doesn't matter here: the system never retypesets the logo.

### 4.1 Scale

Base 16 px = 1 rem. Body copy is 18 px, because serif body text needs the extra size on screen. Display sizes are fluid with `clamp()` between 360 px and 1440 px viewports.

| Token | Size | Family / weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| `display` | 44 → 84 px | Outfit 500 | 1.04 | -0.02em | Hero headline |
| `h1` | 40 → 64 px | Outfit 500 | 1.04 | -0.02em | Page title |
| `h2` | 34 → 48 px | Outfit 600 | 1.2 | -0.015em | Section title |
| `h3` | 28 → 36 px | Outfit 600 | 1.2 | -0.015em | Sub-section |
| `h4` | 24 px | Outfit 600 | 1.2 | 0 | Card title (large) |
| `h5` | 20 px | Outfit 600 | 1.2 | 0 | Card title |
| `body-lg` | 20 px | Source Serif 4 400 | 1.65 | 0 | Intro paragraph |
| `body` | 18 px | Source Serif 4 400 | 1.65 | 0 | Body text |
| `body-sm` | 16 px | Source Serif 4 400 | 1.45 | 0 | Card text |
| `ui` | 16 px | Outfit 500–600 | 1.2 | 0.02em | Buttons, nav, inputs |
| `label` | 14 px | Outfit 600 | 1.2 | 0.02em | Form labels, meta |
| `caption` | 14 px | Source Serif 4 400 italic | 1.45 | 0 | Photo captions |
| `eyebrow` | 14 px | Source Serif 4 600, UPPERCASE | 1.2 | 0.14em | Section kickers (tagline style) |

**Weights.** The logo is the only heavy element on a page. Display and h1 use Outfit **500** with -0.02em tracking. Side by side on the hero photo, 800 at -0.03em crowded the letters, and 600 still read sturdy. h2 and h3 use **600**, because smaller headings need a little more weight to hold their presence (the usual optical-size practice). Nothing in the UI goes above 600; prices are the one exception, at 700 and 20 px.

Line length: 60–75 characters (`--layout-container-narrow` 760 px) for running text.

---

## 5. Space, layout, shape, depth, motion

**Spacing.** 4 px base: `--space-1` 4 · 2 8 · 3 12 · 4 16 · 5 20 · 6 24 · 8 32 · 10 40 · 12 48 · 16 64 · 20 80 · 24 96 · 32 128. Section padding is 64 px on mobile and 96–128 px on desktop.

**Grid and breakpoints** (min-width):

| Name | From | Columns | Gutter | Side margin |
|---|---|---|---|---|
| base | 0 | 4 | 16 | 16 |
| sm | 480 | 4 | 16 | 20 |
| md | 768 | 8 | 24 | 24 |
| lg | 1024 | 12 | 24 | 32 |
| xl | 1280 | 12 | 32 | auto (container 1280) |
| 2xl | 1536 | 12 | 32 | auto |

Breakpoints cannot be CSS custom properties inside `@media`, so `build_tokens.py` writes them literally into `tailwind-theme.css`. Note that Tailwind's `sm` is **480 px** here, not Tailwind's default 640.

**Radii.** `sm` 4 (tags) · `md` 8 (inputs, gallery tiles) · `lg` 14 (cards) · `xl` 22 (inline enquiry bar, modals, the scrolled hero frame) · `pill` (buttons, chips, badges). The pill shape comes from the logo's round bowls and spherical "i" dot. The wordmark's flat-cut terminals are why cards keep moderate corners instead of fully round ones.

**Shadows.** Tinted with pink-950 (`rgba(65,0,19,…)`) instead of black, so depth stays warm: `sm` (resting card), `md` (hover, dropdown), `lg` (raised card on hover), `xl` (the docked enquiry bar).

**Motion.** See §5.1.

**Z-index.** sticky 100 · dropdown 200 · overlay 300 · modal 400 · toast 500.

### 5.1 Motion (Lenis + anime.js)

Motion is like a butterfly landing: a quick start, then a long, soft settle. Motion is there to orient people, not to decorate. Restraint means **one** choreographed moment per page (the hero entrance), and calm, identical reveals everywhere else.

**Tokens**

| Token | Value | Use |
|---|---|---|
| `--duration-instant` / `fast` | 80 / 160 ms | Colour, opacity, hover. Kept under reduced motion. |
| `--duration-base` | 240 ms | Menus, sheets, accordions, popovers |
| `--duration-slow` / `slower` | 400 / 640 ms | Card image scale on hover, lightbox |
| `--duration-reveal` | 900 ms | Scroll reveals (anime.js) |
| `--duration-hero` | 1400 ms | Hero text entrance, once per page load |
| `--duration-settle` | 2400 ms | Hero photo settling from scale 1.06 (`--hero-settle-scale`) to 1 on load |
| `--duration-dwell` / `dwell-mobile` | 7000 / 6000 ms | Hero place cycle: time on each place. The only auto-advance in the system. |
| `--duration-crossfade` / `crossfade-manual` | 1400 / 700 ms | Hero place cycle: automatic / chosen-by-visitor crossfade. Under reduced motion both become a 160 ms opacity change. |
| `--stagger-tight` / `base` / `loose` | 40 / 80 / 120 ms | anime.js `stagger()`: words of a headline / lines and list items / cards. At most 8 staggered items, then the rest arrive together. |
| `--easing-standard` | [0.2, 0, 0, 1] | State changes |
| `--easing-flutter` | [0.05, 0.7, 0.1, 1] | Menus and sheets entering |
| `--easing-emphasized` | [0.16, 1, 0.3, 1] | Hero entrance and reveals (expo-out) |
| `--easing-exit` | [0.3, 0, 0.8, 0.15] | Leaving. Exits run at about 60 % of the entrance duration. |
| `--easing-crossfade` | [0.45, 0, 0.55, 1] | Symmetric in-out for the place crossfades |
| `--hero-drift-scale` | 1.04 | Each place drifts from 1.04 to 1 while shown (linear, 1.2 × dwell) |
| `--hero-frame-scale` / `frame-radius` | 0.92 / `xl` | Desktop: the photo frame shrinks into a framed picture as the hero scrolls away (scrubbed, image only) |
| `--motion-reveal-distance` | 24 px | The furthest anything travels |
| `--scroll-lerp` / `wheel-multiplier` / `sync-touch` | 0.1 / 1 / false | Lenis options |

Easings are stored in `tokens.json` as `[x1, y1, x2, y2]`. `tokens.css` and Tailwind (`ease-emphasized`) get `cubic-bezier()`, and anime.js gets the same four numbers through its cubic-Bézier easing.

**Who animates what**
- **CSS / Tailwind:** hover, focus, colour, menus and sheets. Use `ease-standard` and `duration-(--duration-fast)`. Tailwind v4's `duration-*` utilities take numbers, so pass the token as a variable.
- **anime.js:** the hero entrance, scroll reveals and staggered groups. Read durations at runtime with `parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--duration-reveal"))`. That way the reduced-motion overrides in `tokens.css` reach JavaScript automatically.
- **Lenis:** one instance, created in the root layout on the client, with `lerp: 0.1, wheelMultiplier: 1, syncTouch: false`. Touch keeps native momentum. In-page links go through `lenis.scrollTo(target, { offset: -navHeight })` and then move focus to the target. No scroll snapping, no scroll-jacking, and no scroll-scrubbed text.

**Choreography**
1. **Hero entrance** (once per load; the screen is composed by about 1.9 s):
   - the photo is painted at full opacity in the server HTML (it is the LCP image and is never hidden), and settles from `--hero-settle-scale` to 1 over `settle`;
   - from 200 ms, the eyebrow, then each headline line (masked line reveal) and the "Explore" link rise and fade in, staggered by `base`, over `reveal`;
   - from 900 ms, the place index items rise one by one, 60 ms apart;
   - at about 1.3 s the first place's progress rule starts.
   - Text uses `emphasized`; the photo uses `emphasized` for the settle and linear for the drift.
2. **Hero place cycle** (the single exception to "no autoplaying carousels"):
   - each place shows for `dwell` (7 s desktop, 6 s mobile), drifting from 1.04 to 1; the next place crossfades in over `crossfade` with `easing-crossfade`; the eyebrow and "Explore" link update, but the headline does not;
   - it **pauses** while the pointer is over the index, while focus is inside the hero, once the hero has scrolled more than 5 %, while the tab is hidden, and when the visitor presses Pause (remembered in `sessionStorage` for the visit);
   - choosing a place in the index crossfades over `crossfade-manual` and stops the cycle (the button then shows Play);
   - under reduced motion it never starts: no Pause button is shown, and the index switches places with a 160 ms opacity change.
3. **Hero exit on scroll.** Once scrolling passes 5 % of the hero, the copy and index fade out and move up 24 px over `base`, as a one-shot that reverses on the way back up (never scrubbed). On desktop, the photo frame alone may be scrubbed to `--hero-frame-scale` with `--hero-frame-radius` corners as the hero leaves.
4. **Section reveals.** Triggered once at 15 % visibility (IntersectionObserver or Lenis scroll events). Opacity 0 → 1 and translateY 24 → 0 over `reveal`, with `emphasized`. Card rows stagger by `loose`.
5. **Docked enquiry bar.** Slides up from below the viewport over `slow` with `emphasized`, once half the hero has scrolled past (40 px on mobile), and slides away when the footer is on screen. Once hidden it is also `visibility: hidden`, so its shadow does not bleed above the screen edge.
6. **Hover.** Colour changes at `fast`. A card lifts 2 px and its image scales to 1.04 at `slow`.
7. **Parallax.** Only the hero photo (the drift and the frame scrub above). Never on text, the index or the enquiry bar.

**Stated exception, by the user's request (2026-11-30): the shiny primary CTA.** The primary call to action (`components/ui/shiny-button.tsx`) has a "live gradient" edge that travels round the pill once every `--button-shine-duration` (3 s), forever. It is decorative looping motion, which this section otherwise forbids, and the kind WCAG 2.2.2 covers, so it is limited: the primary CTA only; at most one sweeping per view (the nav's "Plan your stay" stops while the dock or mobile bar is showing, and sections keep the plain primary button); paused while off-screen and in a hidden tab; and off entirely under `prefers-reduced-motion`, where it is a still pink pill with a static edge. On hover and focus the edge widens and a dark ember glow and sheen sit behind the label (white stays at 5.11:1 or better, §6). Without `@property` support it is the plain primary button.

**Never:** autoplaying carousels (the hero place cycle in 2 is the one, specified exception); looping decorative motion (the shiny primary CTA above is the one, stated exception); anything that moves for more than 5 s without a pause control (WCAG 2.2.2); cursor followers; text scrambles or typewriter effects; animating layout properties. Animate only `transform` and `opacity`, and set `will-change` only while an animation runs.

**No-JS and first paint.** The server renders the **final** state. A tiny inline script in `<head>` adds `data-motion` to `<html>`, but only if JavaScript runs and reduced motion is off. Only `[data-motion]` hides elements before their entrance. Content is never invisible because a script failed.

**`prefers-reduced-motion: reduce`**
- **CSS.** `tokens.css` sets the base/slow/slower/reveal/hero durations, every stagger and the reveal distance to 0 (`instant` and `fast` stay, for colour and opacity only). Utility-level animation goes behind Tailwind's `motion-safe:` variant.
- **JS.** Check `matchMedia("(prefers-reduced-motion: reduce)")` and listen for changes. When it matches, Lenis is not created (native scroll), anime.js entrances and reveals are skipped (elements render in their final state), there is no parallax, and a hero video shows its poster only.

---

## 6. Contrast results (WCAG 2.2 AA)

Computed with the WCAG 2.x relative-luminance formula by `build_tokens.py`; these are the script's exact output, not estimates. "Required" means: `AA` = 4.5:1 normal text; `large` = 3:1, allowed only for text ≥ 24 px, or ≥ 18.66 px bold; `ui` = 3:1 non-text contrast (WCAG 1.4.11); `none` = recorded to show the combination is **not allowed** for that use.

| Use | Foreground | Background | Ratio | AA text 4.5 | AA large/UI 3.0 | Required | Result |
|---|---|---|---|---|---|---|---|
| Body and heading text on white | `text.primary` #1B1B1B | `surface.page` #FFFFFF | 17.22:1 | Yes | Yes | AA | Pass |
| Body text on blush band or footer | `text.primary` #1B1B1B | `surface.subtle` #FBF5F6 | 15.99:1 | Yes | Yes | AA | Pass |
| Text on the amber-50 offers band | `text.primary` #1B1B1B | `surface.warm` #FEF5ED | 15.99:1 | Yes | Yes | AA | Pass |
| Secondary text on white | `text.secondary` #514B4C | `surface.page` #FFFFFF | 8.53:1 | Yes | Yes | AA | Pass |
| Footer text on blush | `text.secondary` #514B4C | `surface.subtle` #FBF5F6 | 7.92:1 | Yes | Yes | AA | Pass |
| Captions and meta on white | `text.muted` #686162 | `surface.page` #FFFFFF | 6.04:1 | Yes | Yes | AA | Pass |
| Captions and meta on blush | `text.muted` #686162 | `surface.subtle` #FBF5F6 | 5.61:1 | Yes | Yes | AA | Pass |
| Links and eyebrows on white | `text.brand` #AF0040 | `surface.page` #FFFFFF | 7.25:1 | Yes | Yes | AA | Pass |
| Links on blush | `text.brand` #AF0040 | `surface.subtle` #FBF5F6 | 6.73:1 | Yes | Yes | AA | Pass |
| Chip text on pink-50 | `text.brand` #AF0040 | `surface.brand-tint` #FFF4F5 | 6.74:1 | Yes | Yes | AA | Pass |
| Link hover | `text.brand-hover` #880230 | `surface.page` #FFFFFF | 10.01:1 | Yes | Yes | AA | Pass |
| Primary button | `action.primary-text` #FFFFFF | `action.primary-bg` #D60250 | 5.27:1 | Yes | Yes | AA | Pass |
| Primary button: hover | `action.primary-text` #FFFFFF | `action.primary-bg-hover` #AF0040 | 7.25:1 | Yes | Yes | AA | Pass |
| Primary button: pressed | `action.primary-text` #FFFFFF | `action.primary-bg-active` #880230 | 10.01:1 | Yes | Yes | AA | Pass |
| Secondary button | `action.secondary-text` #1B1B1B | `surface.page` #FFFFFF | 17.22:1 | Yes | Yes | AA | Pass |
| Secondary button: hover | `action.secondary-text` #1B1B1B | `action.secondary-bg-hover` #FBF5F6 | 15.99:1 | Yes | Yes | AA | Pass |
| Secondary button border | `action.secondary-border` #1B1B1B | `surface.page` #FFFFFF | 17.22:1 | Yes | Yes | ui | Pass |
| White text at the orange end of the deep gradient | `text.on-brand` #FFFFFF | `orange.600` #CB3721 | 5.11:1 | Yes | Yes | AA | Pass |
| White text at the midpoint of the deep gradient | `text.on-brand` #FFFFFF | `#D01C38` #D01C38 | 5.38:1 | Yes | Yes | AA | Pass |
| White text on ink-900 | `text.inverse` #FFFFFF | `surface.inverse` #1B1B1B | 17.22:1 | Yes | Yes | AA | Pass |
| Muted text on ink-900 | `text.inverse-muted` #D3CCCC | `surface.inverse` #1B1B1B | 10.89:1 | Yes | Yes | AA | Pass |
| Links on ink-900 | `text.inverse-brand` #FEA9B3 | `surface.inverse` #1B1B1B | 9.47:1 | Yes | Yes | AA | Pass |
| Amber accent text on ink-900 | `text.inverse-highlight` #FF9A1F | `surface.inverse` #1B1B1B | 8.12:1 | Yes | Yes | AA | Pass |
| Hero text over the scrim, worst case (pure-white photo area) | `text.inverse` #FFFFFF | `scrim-on-white` #727272 | 4.81:1 | Yes | Yes | AA | Pass |
| Place index, inactive place over the hero's bottom scrim (>= 70% ink), worst case | `component.place-index.text-inactive` #E5E0E0 | `index-scrim-on-white` #5F5F5F | 4.89:1 | Yes | Yes | AA | Pass |
| Transparent nav: white links over the 62% nav band, worst case (white sky) | `component.nav.overlay-link` #FFFFFF | `scrim-on-white` #727272 | 4.81:1 | Yes | Yes | AA | Pass |
| Offer badge: ink on amber | `accent.badge-text` #1B1B1B | `accent.badge-bg` #FF9A1F | 8.12:1 | Yes | Yes | AA | Pass |
| Error message on white | `feedback.error-text` #AA220D | `surface.page` #FFFFFF | 7.13:1 | Yes | Yes | AA | Pass |
| Error alert | `feedback.error-text` #AA220D | `feedback.error-bg` #FEF4F2 | 6.60:1 | Yes | Yes | AA | Pass |
| Error input border | `feedback.error-border` #CB3721 | `surface.page` #FFFFFF | 5.11:1 | Yes | Yes | ui | Pass |
| Success message on white | `feedback.success-text` #0D672F | `surface.page` #FFFFFF | 7.00:1 | Yes | Yes | AA | Pass |
| Success alert | `feedback.success-text` #0D672F | `feedback.success-bg` #E6FFEA | 6.62:1 | Yes | Yes | AA | Pass |
| Warning alert | `feedback.warning-text` #874E04 | `feedback.warning-bg` #FEF5ED | 6.25:1 | Yes | Yes | AA | Pass |
| Info alert | `feedback.info-text` #214CAB | `feedback.info-bg` #F3F7FE | 7.28:1 | Yes | Yes | AA | Pass |
| Input border on white | `border.strong` #857E7F | `surface.page` #FFFFFF | 3.97:1 | No | Yes | ui | Pass |
| Input border on blush | `border.strong` #857E7F | `surface.subtle` #FBF5F6 | 3.69:1 | No | Yes | ui | Pass |
| Focus ring on white | `focus.ring` #214CAB | `surface.page` #FFFFFF | 7.82:1 | Yes | Yes | ui | Pass |
| Focus ring on blush | `focus.ring` #214CAB | `surface.subtle` #FBF5F6 | 7.26:1 | Yes | Yes | ui | Pass |
| Focus ring touching the pink fill: NOT ALLOWED, so rings always sit 2px off with a page-coloured gap | `focus.ring` #214CAB | `action.primary-bg` #D60250 | 1.48:1 | No | No | none | Not used for this |
| Focus ring on ink-900 | `focus.ring-inverse` #A6C4FE | `surface.inverse` #1B1B1B | 9.80:1 | Yes | Yes | ui | Pass |
| Logo pink as display text, >=24px only | `pink.500` #FF0C62 | `surface.page` #FFFFFF | 3.83:1 | No | Yes | large | Pass |
| Logo orange as display text, >=24px only | `orange.500` #FF573D | `surface.page` #FFFFFF | 3.14:1 | No | Yes | large | Pass |
| Logo pink as body text: NOT ALLOWED | `pink.500` #FF0C62 | `surface.page` #FFFFFF | 3.83:1 | No | Yes | none | Not used for this |
| Logo orange as body text: NOT ALLOWED | `orange.500` #FF573D | `surface.page` #FFFFFF | 3.14:1 | No | Yes | none | Not used for this |
| Logo pink on ink-900 (4.496): large text only | `pink.500` #FF0C62 | `surface.inverse` #1B1B1B | 4.50:1 | No | Yes | large | Pass |
| Logo amber as text or icon on white: NOT ALLOWED | `amber.400` #FF9A1F | `surface.page` #FFFFFF | 2.12:1 | No | No | none | Not used for this |
| White on raw logo pink: large text only | `text.on-brand` #FFFFFF | `pink.500` #FF0C62 | 3.83:1 | No | Yes | large | Pass |
| White on raw logo orange: large text only | `text.on-brand` #FFFFFF | `orange.500` #FF573D | 3.14:1 | No | Yes | large | Pass |
| White on the lightest stop of the logo gradient: NOT ALLOWED | `text.on-brand` #FFFFFF | `#FF6537` #FF6537 | 2.93:1 | No | No | none | Not used for this |
| Disabled button text (exempt, recorded only) | `text.disabled` #A9A3A3 | `action.disabled-bg` #F3EDEE | 2.15:1 | No | No | none | Not used for this |

Fixes this check forced:
- **Place index labels.** The muted ink-300 first chosen for inactive places reached only 4.04:1 over the worst-case bottom scrim. They use ink-200 (4.89:1), and the active place is also marked by weight, the filled rule and `aria-selected`, never by colour alone.
- **Focus ring vs the pink fill** is 1.48:1. Rings are therefore always `outline: 3px solid var(--focus-ring); outline-offset: 2px`, so the ring touches the page colour and never the button fill.
- **Hero text over photos.** The scrim was raised to 62 % ink at the text line, because the worst case (white text over a white sky) is 4.81:1 with it, and anything under about 60 % fails.
- **Logo pink, orange and amber** were moved out of every small-text and button-fill role (see §3.3).

---

## 7. Imagery and photography

The portfolio (`content/properties.md`) lists ten properties:
- eight in Kerala: Varkala, Munnar, Vagamon, Wayanad, Nelliampathi, Calicut, Kollam and Trivandrum;
- one listed under Spain;
- one beach resort in Malaysia.

So the direction describes light and treatment, not one region. Each property is shot in its own landscape, whether forest, tea hills, backwater, sea or heritage town. The landscape carries the greens and blues. **The UI does not add green or teal.** The logo's warm ramp shows up in the photos' own light.

- **Light.** Golden hour, dusk and lamp-lit evenings: warm practical lights against blue-hour sky, like the "Untitled design" Vishram pavilion shot already in the media library. Avoid flat noon light and HDR.
- **Subjects.** Places first, then the people in them. Laterite, tiled roofs, carved wood, tea rows, water. People shown relaxed and from the side, not posed at the camera.
- **Colour grade.** Warm highlights, natural greens, nothing pushed toward magenta to "match" the brand.
- **Crops.** Hero 16:9 desktop / 4:5 mobile (with a different crop, not a squeeze). Cards 4:3. Gallery a mix of 3:2 and 4:5. Keep the horizon off the centre line.
- **Text on photos.** Only over the hero scrim (`--hero-scrim`), bottom-aligned.
- **Do not** use stock photos of other places, put brand colour overlays across whole photos, or use the existing 1024 × 427 banner crops at hero size (they are too low-resolution for 1440 px+ screens).

## 8. Iconography

- **Lucide** (ISC licence), 24 px grid, **1.75 px stroke, round caps and joins**: the round stroke ends match the wordmark's round bowls. The default 2 px is too heavy next to Source Serif body text.
- Sizes: 16 (inline with labels), 20 (inputs, buttons), 24 (nav, amenities).
- Colour: `currentColor`, so icons take their text colour. Never amber or raw logo pink on white.
- Amenity icons are always labelled with text. Icon-only buttons get an `aria-label` and a 44 × 44 px target.
- The butterfly comes unchanged from the client's vector logo (`logo/butterfly.svg`, 2026-12-04), for the favicon and as a quiet design element on white pages. It is never redrawn; the header logo is still the raster.

---

## 9. Components

All interactive elements: minimum target 44 × 44 px (button height 48), visible `:focus-visible` ring (3 px indigo-700, 2 px offset; indigo-300 on dark), and states as listed. Values reference component tokens in `tokens.css`.

### 9.1 Navigation (header)
**Default: a transparent nav over a full-screen hero. It turns into the solid white bar once the hero has scrolled away.** Pages without a hero use the solid bar from the start.

**The logo in the nav.** Over the hero, the nav shows the wordmark and butterfly **without the "Hotels and Resorts Pvt. Ltd." tagline**. The full lockup, tagline included, appears in the scrolled solid bar and in the footer, so it is on every page.

**Fallback: the solid bar throughout,** with the hero below it (§9.2). It applies when JavaScript is off, because the switch to the solid bar needs a script; the page then simply keeps the solid bar. It also applies to any page that should never open dark.

Two variants were compared before this was settled: B (now the default) and A (now the fallback). Evidence: `screenshots/nav-variants-compared.png`.

Why the transparent nav won:
- **It delivers what the user asked for.** The photo runs full-bleed to the top edge. A frames the photo as a band under a white strip, about 85 % of the screen height at 1440 × 900.
- **It costs no extra quality.** Retina softness is the same in both: A's 168 px lockup is upscaled about 1.3× too.
- **The full logo still appears on every page,** in the solid bar from the first scroll and in the footer.

What it costs:
- The "Hotels and Resorts Pvt. Ltd." line is hidden while the page sits on the hero.
- A darkened band behind the nav (62 % at the bar, fading out by 220 px). It is barely visible on dusk photos and noticeable on bright daylight ones.


- **Solid bar (scrolled state and fallback).** Logo left (168 px, cropped). Primary links centre/right in Outfit 500 16 px: Stays, Weddings & Events, Our Story, Contact. Then a "Plan your stay" primary button (sm, 40 px) that opens the enquiry sheet with the active hero place prefilled. Citrine takes enquiries, not online bookings, so nothing in the UI says "Book". Height 88 px desktop, 80 px mobile, set by the logo's ½x edge clearance (§2). White background with a `border-subtle` bottom border.
- **Sticky.** It becomes sticky after scrolling past the hero and gains shadow `sm`. It does not shrink, because the logo cannot go below 150 px.
- **Link states.** Default ink-900. Hover: text-brand plus the gradient underline grows from 0 to 100 % width (160 ms). Current page: text-brand, a 3 px `--gradient-logo` indicator below, and `aria-current="page"`. Focus: ring.
- **Transparent state, over the hero (default):**
  - **Over the hero.** The header is `position: fixed` and transparent. The logo is the same PNG with a tighter CSS crop: alpha box 168,55 → 366,123, so only the wordmark and butterfly show and the black tagline (which starts at y = 134) is hidden. The crop is 131 px wide on desktop and 117 px on mobile, the exact size the wordmark has inside the full lockup, so nothing jumps when the bar switches. Links and the menu icon are white, and focus rings use `focus-ring-inverse`.
  - **Behind the nav.** `--nav-overlay-scrim` holds the 62 % scrim behind the 88 px nav band, then fades out by 220 px. White links therefore pass 4.5:1 even over a white sky (4.81:1, §6).
  - **After the hero.** Once the hero has scrolled under the header (a scroll-position check that also runs on load, so links straight to an anchor arrive with the solid bar; an IntersectionObserver missed that case in testing), the bar turns solid white with the full lockup, dark links and shadow `sm`, at `base` duration.
  - **On the photo.** The semi-transparent edge pixels carry the wordmark's own pink, not white, so there is **no white halo** on dark photos. Because the "solid" pixels are only 91–98 % opaque, the wordmark reads a touch duller on dark than on white. The real limit is resolution: the wordmark has only 195 real pixels across, so at 131 CSS px on a 2× screen it is upscaled about 1.3× and looks visibly soft, and the faint internal striping of the gradient becomes noticeable (`screenshots/wordmark-on-photo-2x-zoom.png`). At 1× it looks clean, and at normal viewing size the softness is acceptable. These are fixed limits of the file.
  - Screenshots: `preview-{desktop-1440,mobile-390}-{first-viewport,scrolled}.png`, and the fallback in `fallback-solid-nav-{desktop-1440,mobile-390}-first-viewport.png`. Preview: `preview.html` (default) and `preview.html?nav=solid` (fallback).
- **Mobile (< 1024).** Logo plus a 44 px menu button (`aria-expanded`, `aria-controls`). The menu opens as a full-height sheet from the right (240 ms, flutter), with links at 24 px Outfit 600, the book button full width at the bottom, focus trapped inside, and Esc to close.

### 9.2 Hero
Concept 1, "Seven Landscapes" (`research/hero-concepts.md`), approved. One real landscape fills the screen, with one calm line of type. Along the bottom runs the index of the places, north to south, which is also the property switcher.

- **Size.** Full screen, `max(560px, 100svh)` (`--hero-min-height`), under the transparent nav (§9.1). Fallback with the solid nav: `max(560px, calc(100svh − nav))` (`--hero-min-height-solid-nav`).
- **Media.** One still per place, stacked and crossfaded, `object-fit: cover`, with art-directed crops: desktop at least 2880 × 1800, portrait mobile at least 1080 × 1920, graded as one set. The first place is the LCP image (`next/image` with `preload` and `fetchPriority="high"`); each later place loads one step ahead. `--hero-scrim` darkens the lower part for the type, and `--nav-overlay-scrim` the top band for the nav.
- **Content,** bottom-left in the container, above the index:
  - eyebrow (`eyebrow` role, white): *Place · Property · Kind of place*, e.g. "Wayanad · Wave Water Front Resort · Lake"; it changes with the place and is announced politely (`aria-live="polite"`);
  - headline (`display` role, white, Outfit 500), the same for every place. The count in it ("Seven places…") must come from the property data, not be hard-coded;
  - "Explore {property} →" link (`ui` role, white, underlined), following the active place.
- **Place index** (`--place-index-*`): a row of buttons, one per place, `--place-index-bottom` (40 px) above the hero's bottom edge, Outfit 14 px, `wide` tracking, with a Pause/Play button at the far right.
  - Above each place runs a 1 px rule in `--place-index-rule` (white at 30 %). The active place's rule is filled with `--place-index-rule-active` (`gradient.sunrise`, 2 px), growing left to right over the dwell time.
  - **States.** Inactive: `--place-index-text-inactive` (ink-200, 4.89:1 over the worst-case scrim, §6), weight 400. Hover: white. Active: white, weight 600, filled rule, `aria-selected="true"`. Focus: `focus-ring-inverse`. Paused: the rule's fill stops where it is. Reduced motion: the active rule is shown full and static.
  - **Semantics.** `role="tablist"`, each place `role="tab"` with `aria-controls` pointing at its image (`role="tabpanel"`, labelled by the place). Arrow keys move between places (roving `tabindex`). Choosing the active place again does nothing, so a tap never sends anyone off the page by surprise.
  - **Pause button.** 44 × 44 px, a 1 px `--place-index-rule` circle, a white icon, labelled "Pause the slideshow" / "Play the slideshow". It is hidden under reduced motion, where nothing auto-advances.
  - **Mobile (< 768 px).** The index becomes a horizontal row that scrolls by touch (`scroll-snap-type: x mandatory`), with the active place scrolled to the centre. Swiping the image also changes place. The Pause button stays at the right.
- **Auto-advance.** The single exception to "no autoplaying carousels" (§1.3, §5.1): 7 s per place (6 s on mobile), crossfade, visible Pause, paused on hover, focus, scroll and a hidden tab, and off under reduced motion.
- **The enquiry bar is not in the hero.** It docks at the bottom of the viewport once half the hero has scrolled past (§9.3). On the first screen, the nav's "Plan your stay" button is the way to enquire.
- **Exit:** see §5.1, step 3.

### 9.3 Enquiry bar
Citrine has no booking engine: stays are booked by enquiry, through a form, WhatsApp or phone. Only one property (Vanya) shows rates publicly. The bar collects what the current `/rooms/` form collects, plus the property, which that form lacks.

- **Fields:**
  - **Property** (select, grouped Hills / Forest / Water / Garden / City, prefilled from the active hero place or the current property page);
  - **Dates** (range picker, prefilled tonight → tomorrow, shown compactly as "18 – 19 Dec");
  - **Guests** (popover stepper, default "2 guests");
  - **Enquire** (primary, md).
- **Direct actions:** a **WhatsApp** and a **Call** icon button (48 px circles, `border-strong` outline, labelled "WhatsApp us" and "Call 1800 2020 166 (toll free)"; the call button is a `tel:` link). WhatsApp uses a neutral chat icon, not the green WhatsApp mark, so the palette stays the logo's. Which of the three mobile numbers takes WhatsApp is not confirmed on the current site.
- **Inline** (contact section, property pages): a white panel, radius `--enquiry-radius` (`xl`), shadow `--enquiry-shadow`, 8 px padding, with 1 px `--enquiry-divider` lines between fields. Below 1024 px the fields wrap: Property takes a full row, Dates and Guests share a row, and the actions fill the last row.
- **Docked:**
  - **Desktop:** fixed, centred, `--enquiry-dock-width` (760 px) wide, `--enquiry-dock-offset` (24 px) above the bottom edge, radius `--enquiry-dock-radius` (`lg`). It appears once `--enquiry-dock-after` (half) of the hero has scrolled past.
  - **Mobile:** a full-width bar flush with the bottom edge (plus `env(safe-area-inset-bottom)`), holding "Plan your stay" (which opens the enquiry sheet) with WhatsApp and Call. It appears after `--enquiry-dock-after-mobile` (40 px) of scroll.
  - On both, it slides away while the footer (which repeats the contact details) is on screen. While hidden it is `inert` and `visibility: hidden`.
- **States:**
  - **Field:** hover (ink-50 fill), focus (ring on the field cell), filled (value in ink-900, Outfit 600), invalid (a 2 px `feedback-error-border` inset on the field, with the message under the bar via `aria-describedby`, e.g. "Check-out must be after check-in").
  - **Submitting:** the Enquire button keeps its width, shows a spinner and gets `aria-busy`.
  - **Sent:** a success alert, "Enquiry sent. We reply within a working day.", which also names the property and dates.
  - **Failed:** an error alert that offers WhatsApp and Call as alternatives.
  - Nothing promises availability or a price.

### 9.4 Property card (destination / hotel)
- Image 4:3, radius `lg` on top, then a body padded 20 px: eyebrow (location, `text-brand`), title `h5`, one line of serif `body-sm` muted, and a meta row with 16 px Lucide icons plus labels. A footer row shows a text link "View stay →". **Rate, optional:** "from ₹X per night" (Outfit 700 for the figure) appears only when a public rate exists (today only Vanya). Otherwise the row says "Rates on enquiry" in muted text. Never show "Check availability" or an invented price.
- **States.** Rest: shadow `sm`, `border-subtle`. Hover: shadow `lg`, image scales to 1.04 (400 ms), translateY(-2px). Focus-within: ring around the card. The whole card is one link (a stretched pseudo-element), with the inner link kept for screen readers. Loading: a skeleton in ink-100.
- Optional offer badge on the image (amber pill with ink text), only for a real, current offer.

### 9.5 Room card
- A horizontal layout from 768 px (image 40 %), stacked below that. Shows the room name, capacity, bed and view as icon-plus-text chips, and up to 4 amenities. Primary "Enquire" (opens the enquiry sheet with property and room prefilled) and ghost "Details".
- **Rate, optional:** "₹X per night", with its conditions as published (e.g. "special rate"), only where a public rate exists. Otherwise "Rates on enquiry" in muted text.
- **States:** hover and focus-within as for the property card. There are no "selected" or "sold out" states, because there is no live inventory.

### 9.6 Gallery
- A grid with gap 8 and tile radius `md`. Desktop: 1 large (2×2) plus 4 small. Mobile: horizontal scroll-snap with peeking tiles and a "1 / 12" counter.
- The lightbox has an ink-950 backdrop at 94 % and white controls with `focus-ring-inverse`. Arrow keys, Esc to close, and swipe on touch. Captions are in serif italic under the image.
- **States.** Tile hover: a 6 % ink overlay plus an expand icon. Focus: ring. Every image needs `alt` text.

### 9.7 Offers
- An `--surface-warm` (amber-50) section band, or a `--gradient-deep` banner with white text (both pass AA).
- Offer card: an amber badge ("Save 20%"), a title, a validity line in muted serif, and a "View offer" secondary button. Expired offers are removed rather than greyed out.

### 9.8 Forms
- Label above the field (Outfit 600 14 px, ink-900). The input is 52 px tall, radius `md`, 1 px `border-strong` (3.97:1), with 16 px text (no iOS zoom). Helper text in muted serif 14 px below.
- **States.** Hover: border ink-700. Focus: ring (offset). Filled: unchanged. Invalid: 2 px `feedback-error-border`, an error icon plus message in `feedback-error-text`, and `aria-invalid` plus `aria-describedby`. Disabled: ink-100 background, ink-400 text, `not-allowed` cursor. Read-only: ink-50 background, no border.
- Checkbox and radio: 22 px boxes with border-strong. When checked, they fill pink-600 with a white tick.
- Validate on blur and on submit, never on every keystroke. The error summary at the top of the form is focusable.

### 9.9 Buttons

| Variant | Rest | Hover | Pressed | Focus | Disabled |
|---|---|---|---|---|---|
| **Primary** | pink-600 fill, white Outfit 600 | pink-700 | pink-800, translateY(1px) | ring 3 px indigo-700, offset 2 | ink-100 fill, ink-400 text |
| **Secondary** | 1.5 px ink-900 outline, ink-900 text | ink-50 fill | ink-100 fill | ring | ink-300 outline, ink-400 text |
| **Ghost / text link** | text-brand, underline offset 3 px | brand-hover, underline thickens | — | ring | ink-400 |
| **On dark / photo** | white fill, ink-900 text | ink-50 | ink-100 | ring-inverse | — |

| **Primary, shiny** (the site's main CTA) | pink-600 fill, white Outfit 600, a 1.5 px edge with an orange-500 arc and white glint travelling round it (§5.1 exception) | pink-700 fill; the arc widens and turns amber-400; an orange-700 glow and orange-600 sheen behind the label | pink-800, translateY(1px) | ring 3 px indigo-700, offset 2, drawn over the effect | the plain disabled button, no edge |

The shiny variant is used for the nav's "Plan your stay", the docked bar's "Enquire" and the mobile bar's "Plan your stay", at most one sweeping per view. Everything else that is primary stays the plain primary button.

Heights: 48 (md), 40 (sm, header only). Pill radius. Icon spacing 8 px. Loading: a spinner replaces the leading icon, the width is kept, and `aria-busy` is set. There is one primary button per view region.

### 9.10 Footer
- `--surface-subtle` (blush), **not dark**: the only logo has a black tagline, and the footer is where it appears a second time. The top border is a 4 px `--gradient-sunrise` rule.
- Columns: logo plus a one-line address; Destinations; Company; Contact (phone and email as links); Newsletter (email field plus a primary button). The bottom row has © and the legal links in muted 14 px.
- Links in ink-700, hover text-brand. Social icons are 44 px targets with labels.

---

## 10. Using it in the build (Next.js + Tailwind v4)

**Files.** `tokens.json` is the source. `tokens.css` and `tailwind-theme.css` are generated: commit them, and never edit them by hand. After changing `tokens.json`, run `python design-system/build_tokens.py` (standard library only). `python design-system/build_tokens.py --check` re-checks contrast and the Tailwind mapping without writing anything, and can run in CI.

**Global stylesheet** (paths relative to wherever `globals.css` lives):

```css
@import "tailwindcss";
@import "../design-system/tokens.css";          /* the variables */
@import "../design-system/tailwind-theme.css";  /* exposes them to Tailwind; must come after "tailwindcss" */
```

Put `font-body text-body text-fg-primary bg-surface-page` on `<body>`, and the `next/font` variables on `<html>` (§4).

**How it maps.** The theme is `@theme inline` and points at the `tokens.css` variables, so utilities compile to `var(--…)`, not copied values. Breakpoints are the one exception, written literally (§5).

| Tailwind | Comes from | Examples |
|---|---|---|
| colours | semantic tokens; `text` → `fg`, `border` → `line` | `text-fg-primary`, `text-fg-brand`, `bg-surface-subtle`, `border-line-strong`, `bg-action-primary-bg hover:bg-action-primary-bg-hover`, `outline-focus-ring`, `bg-feedback-error-bg` |
| type roles | `semantic.type` (size, leading, tracking and weight in one class) | `text-display`, `text-h1` … `text-h5`, `text-body-lg`, `text-body`, `text-body-sm`, `text-ui`, `text-label`, `text-caption`, `text-eyebrow` |
| plain sizes | `font.size` | `text-xs` … `text-6xl` |
| families | `semantic.font` | `font-display`, `font-heading`, `font-body`, `font-ui`, `font-eyebrow` (also `font-sans`, `font-serif`) |
| spacing | `--spacing: var(--space-1)` | `p-4` = `space-4`, `gap-6` = `space-6`: the numbers match the token scale |
| radius | component radii | `rounded-tag`, `rounded-input`, `rounded-tile`, `rounded-card`, `rounded-enquiry`, `rounded-dock`, `rounded-button`, `rounded-badge` |
| shadow | component shadows | `shadow-card`, `shadow-card-hover`, `shadow-dropdown`, `shadow-enquiry` |
| leading / tracking | `font.line-height`, `font.tracking` | `leading-relaxed`, `tracking-caps` |
| easing | `easing` | `ease-standard`, `ease-flutter`, `ease-emphasized`, `ease-exit` |
| containers | `layout` | `max-w-page` (1280), `max-w-narrow` (760) |
| breakpoints | `breakpoint` | `sm` 480 · `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1536 |
| gradients, durations | no Tailwind namespace | `bg-(image:--gradient-deep)`, `duration-(--duration-base)` |

**Removed on purpose.** The theme resets Tailwind's default colours, text sizes, leading, tracking, radii, shadows, easings and breakpoints. Classes like `bg-pink-500`, `text-red-600`, `rounded-lg` and `shadow-md` therefore produce **no CSS**. That keeps the build on the system, and it stops Tailwind's defaults from overwriting `tokens.css` variables with the same names (`--radius-lg`, `--shadow-md`, `--breakpoint-sm`). Primitive ramps (`pink-600` etc.) are not exposed as utilities: if a design needs one, add a semantic token first.

**JavaScript side.** anime.js and Lenis read durations and staggers from CSS variables at runtime (so reduced motion applies), and can `import tokens from "../design-system/tokens.json"` for static numbers: easing arrays and Lenis options.

**Verified.** The mapping was compiled with the Tailwind CLI **v4.3.5** against a test page. The `text-*` role classes produce size, line-height, letter-spacing and weight from the tokens. Breakpoints come out at 768/1024/1280. The default palette classes produce nothing. The only variables Tailwind writes itself (`--font-weight-semibold/bold/extrabold`) equal the token values.

## 11. Stated limits, and what is uncertain

- **Raster-only logo (final, by decision).** It is 254 px of real lockup with uneven alpha. Every displayed size above 127 CSS px is upscaled on retina screens and looks slightly soft. There is no reversed version and no print use (§2).
- **Logo typeface not identified.** Colours were sampled from anti-aliased pixels: the large flat areas (#FF0C62, #FF573D, #FF9A1F, #1B1B1B) are reliable, but the butterfly blue comes from fewer than 10 pixels, so #214CAB is approximate.
- **No favicon can be made from this file.** The butterfly crop fails at 32 px (§2, `screenshots/favicon-test-butterfly-crop.png`); the favicon comes from the vector logo instead (`logo/butterfly.svg`).
- The hotel photography direction is based on a handful of the existing media-library images, not on a full photo audit.
- **Hero images.** The preview uses the site's 1024 px card crops, which are visibly soft at full screen. Concept 1 needs the original files (2880 × 1800 desktop, 1080 × 1920 mobile) or a shoot (`research/hero-concepts.md`).
- **The preview's hero motion is a CSS stand-in** for the anime.js choreography in §5.1 (the masked line reveal, the frame scrub and swipe are not built there). Its cycle, pause rules, tab keyboard handling and dock trigger are real and were tested at 1440 and 390 px.
- **Not run in a Next.js app** (no scaffolding, by brief). The `next/font` options (`Source_Serif_4` with `axes: ["opsz"]`), Lenis options and the anime.js cubic-Bézier helper are written from the libraries' documented APIs, not tested against installed versions.
- **The hero shows the wordmark without its tagline;** the full lockup appears in the scrolled bar and the footer. The wordmark is slightly soft on retina screens (§9.1).
