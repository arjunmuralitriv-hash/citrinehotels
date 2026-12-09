# Citrine Hotels and Resorts website

The production site for Citrine Hotels and Resorts: Next.js 16 (App Router, Turbopack), TypeScript (strict), Tailwind CSS v4, Lenis and anime.js. Two routes exist so far: the homepage (`/`) and Our Team (`/our-team`). Decisions and rules for working here are in `CLAUDE.md` and `AGENTS.md`.

## Run it

Node 20.9 or later (built and checked with Node 25).

```
npm install
npm run dev          # development server on http://localhost:3000
npm run build        # production build
npm start            # serve the production build (http://localhost:3000; add -- -p 3100 for another port)
```

Checks:

```
npm run lint         # ESLint (next/core-web-vitals + TypeScript)
npm run typecheck    # tsc --noEmit
npm test             # enquiry validation, and a guard that no copy placeholder ([CLIENT: / [VERIFY:) is in data/ or config/
```

`npm run dev` adds a managed "Next.js agent rules" block to `AGENTS.md` (Next.js 16 does this; set `agentRules: false` in `next.config.ts` to stop it). Production commands don't touch it.

## Deploy to Vercel

1. Push the repository to GitHub and import it in Vercel. The framework preset is detected as Next.js; no build settings need changing.
2. Set `NEXT_PUBLIC_SITE_URL` to the live origin (for example `https://citrinehotels.com`). It is the base for canonical and Open Graph URLs. Without it, the build uses Vercel's production domain, then `https://citrinehotels.com`.
3. Images are optimised by Vercel's image service (`next/image`, AVIF/WebP), including the YouTube posters of the video reviews (`i.ytimg.com`, allowed in `next.config.ts`).
4. Optional: set `GOOGLE_PLACES_API_KEY` (see `.env.example`) for the Google reviews in each property's Reviews section. It is read on the server only and must never get a `NEXT_PUBLIC_` prefix. In Google Cloud, enable **Places API (New)** for the key and restrict it to that API. Each property also needs its Google Place ID in `data/reviews.ts` (`googlePlaceId`). Without the key or the Place ID, or if the API fails, the Google part is left out quietly (logged on the server) and the build still succeeds. Results are refreshed once every 15 days; nothing else is stored. Content comes from Sanity (`docs/cms-setup.md`); launch steps and the accounts Citrine must create are in `docs/HANDOVER.md`.

## Where things live

| What | Where |
|---|---|
| Routes | `app/` (`layout.tsx` sets fonts, metadata and the pre-paint motion script; `page.tsx` is the homepage; `our-team/page.tsx`) |
| Components | `components/` (hero in `hero/`, enquiry sheet, form and dock in `enquiry/`, homepage sections in `sections/`) |
| Property data | `data/properties.ts`: every property, grouped country, then region, typed and shaped like CMS documents. Lists, filters, the hero index and the FAQ answer are generated from it; `lib/content.test.ts` fails if brand-level copy names a state or a count |
| Homepage copy | `data/home.ts`, loaded from the reviewed `copy/pages/home.md` (names per `copy/naming.md`): title, description, sections, FAQ, journal links, footer, nav. Anything the copy marks as a client placeholder is left out |
| Team | `data/team.ts`, from `copy/pages/our-team.md`: the four people, their titles and role lines. Add a `bio` and it renders |
| Structured data | `lib/schema.ts` and `components/JsonLd.tsx`, built from the same data as the page; only known facts (no street address, Instagram or language until confirmed) |
| Site URL | `config/site.ts` (`NEXT_PUBLIC_SITE_URL`) |
| Look | `prototypes/revised-direction.html` is the spec (CLAUDE.md "DESIGN DIRECTION CONFIRMED"). Colour and type are set at the top of `app/globals.css`: white, neutral greys and ink only (the design system's coloured ramps are replaced by equal-luminance greys there, without editing `design-system/`); Newsreader, Source Serif 4 and Outfit via `next/font` in `app/layout.tsx`. `lib/neutral.test.ts` and `docs/browser-checks-neutral.mjs` fail on any tinted colour |
| Buttons and glass | `.btn-primary` (ink glass, white label), `.btn-secondary` and `.icon-btn` (clear glass, ink label), `.glass` for the header, dock and phone bar, all in `app/globals.css`; `components/Glass.tsx` adds the pointer highlight and, in Chromium, the refraction filter. Solid fallbacks for no backdrop-filter, reduced transparency and more contrast |
| Properties bento | `lib/bento.ts` (+ `.test.ts`): justified rows where each tile keeps its photo's own ratio; `components/sections/PlacesFilter.tsx` re-partitions on a filter or at the tablet width |
| Phone, WhatsApp, email, social | `config/contact.ts`: the one place to change them |
| Enquiry submit | `submitEnquiry` in `lib/enquiry.ts`: **not connected**. The form says so instead of pretending to send. The comment there describes what the real handler must do |
| Enquiry validation | `lib/enquiry-validation.ts` (+ `.test.ts`); reuse it on the server when the handler is built |
| Motion helpers | `lib/motion.ts` (token readers, the Lenis instance, hero scroll progress) |
| Photos | `public/images/`, with sources and where softness shows in `docs/image-sources.md` |
| Screenshots, Lighthouse reports, browser checks | `docs/screenshots/`, `docs/lighthouse/`, `docs/browser-checks*.mjs` (Playwright scripts, run against `npm start -- -p 3100`; Playwright is not a project dependency) |

`content/`, `design-system/`, `research/` and `prototypes/` are source material. They are kept out of the app's lint, type-check and Tailwind class scan.

## Design tokens

`design-system/tokens.json` is the source of truth. After editing it, regenerate the CSS:

```
npm run tokens       # = python design-system/build_tokens.py (standard library only)
```

That rewrites `design-system/tokens.css` and `design-system/tailwind-theme.css` and re-runs the contrast check (it fails if a required pairing drops below AA). `app/globals.css` imports both files, so utilities such as `text-display`, `bg-surface-subtle` or `rounded-card` resolve to the token variables. Tailwind's default palette, radii and shadows are switched off on purpose (`design-system/DESIGN.md` §10).

Motion durations are read from the CSS variables at runtime (`t()` in `lib/motion.ts`), so the reduced-motion overrides in `tokens.css` apply to JavaScript too. The production CSS minifier rewrites `7000ms` as `7s`; `t()` handles both.

## Behaviour worth knowing

- **Without JavaScript** the page is complete: solid nav, the first place in the hero, all sections. "Plan your stay" and Enquire become links to the enquiry section, the menu link jumps to the footer links, and the form explains that it needs JavaScript and gives the phone number and email.
- **Reduced motion:** no Lenis, no slideshow, no Pause button, no entrance or scroll scrubbing; the place index still switches places with a short fade.
- **The hero entrance is CSS keyframes** driven by the motion tokens, not anime.js. Chrome never counts a full-viewport image as the LCP element, so the display line is the LCP element; letting it wait for JavaScript made LCP 4.7–5.1 s in Lighthouse. Now it rises (without a fade, which Chrome would only count when finished) from first paint. The H1 ("Citrine Hotels and Resorts: places to stay, chosen by landscape") is visually hidden. anime.js runs the place cycle, crossfades, text swaps, reveals, the phone bar and the map line; the hero parallax, the copy fade, the header hide and the dock docking run on Lenis's own scroll event.
- **Header and dock:** one colourless frosted-glass header; over the hero its white veil is the active photo's measured `navVeil` (`data/properties.ts`), past it 86 % white. Past the hero it hides on the way down and returns on any scroll up. The enquiry bar overlaps the hero's lower edge and docks under the header, following it.
- **Our Team in the nav:** the four top-level labels stay; a small disclosure beside "Our Story" (a native `<details>`, so it works without JavaScript) holds Our Team, and the mobile menu lists it under Our Story. The footer links it too.
- **Logo:** `public/logo.png`, the lockup rendered at 1121 × 451 from the client's vector PDF (`design-system/logo/citrine-logo.pdf`), transparent, 4× its widest use (`components/Logo.tsx`).
- **Scroll motion:** `components/ScrollMotion.tsx` reveals content below the fold once and gives photos and section headings a slight depth, through `scrollLinked` in `lib/motion.ts` (one rAF on Lenis's scroll event, IntersectionObserver to activate). Classes are added by script only, so the server HTML hides nothing; nothing runs under reduced motion. `docs/browser-checks-motion.mjs` checks it.
- **Focus and the docked bars:** while the desktop bar is docked, `html.has-dock-top` adds top scroll padding; while the phone bar shows, `html.has-dock` adds bottom padding, so a keyboard-focused element is never hidden (WCAG 2.2 Focus Not Obscured; `docs/browser-checks-focus.mjs`).

## Measured performance (Lighthouse 13.6, mobile, simulated throttling, local `npm start`, mains power)

| Page | Performance / Accessibility / Best Practices / SEO | LCP | LCP element | TBT | CLS |
|---|---|---|---|---|---|
| `/` | 82–83 / 100 / 100 / 100 | 4.7–4.8 s | the first hero photo | 30–90 ms | 0 |
| `/our-team` | 100 / 100 / 100 / 100 | 0.9 s | the intro paragraph | 30–50 ms | 0 |

Measured on 2026-11-30 after the revised direction. The homepage dropped from 100: the prototype's hero is shorter than the viewport (it leaves room for the enquiry bar), so Chrome now counts the hero photo as the LCP element, where it used to skip the full-viewport photo and count the headline. The photo is discovered in the HTML, has fetchpriority=high and is 46 KB at phone width; on simulated 4G it still arrives behind the preloaded fonts. Trimming the fonts (no Newsreader optical-size axis, no Source Serif italic) took it from 6.0 s to 4.7 s. Re-run on mains power before quoting numbers:

```
npm run build && npm start -- -p 3100
npx lighthouse http://localhost:3100/ --form-factor=mobile --view
```
