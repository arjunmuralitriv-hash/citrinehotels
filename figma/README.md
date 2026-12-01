# Citrine in Figma

**File:** [Citrine Hotels: Design System and UI](https://www.figma.com/design/GtcaGjjfQGSk7i5rRIku84)
**Account:** Arjun Murali's team. This is the only team on the account, on the Starter plan. The file is in Drafts and is not shared or published as a library.
**Built:** 30 November 2026, from `design-system/tokens.json`, `design-system/DESIGN.md`, `components/icons.tsx` and the photos in `public/images/`.

## Status: partly built, stopped by a Figma plan limit

The Figma MCP allows a **Starter plan about 20 read and edit tool calls per month**. Exempt calls include file creation, `whoami` and page capture (`generate_figma_design`). The build reached that limit part-way through the component library. Since then no tool can edit the file, screenshot it, rename or delete layers, or bind anything. Page captures still work, because they are exempt.

To finish, either upgrade to a Professional plan with a Full seat (200 calls a day), or wait for the monthly reset. Then follow "What remains" below.

## Pages

The Starter plan allows only three pages per file, so the work is grouped onto three.

| Page | Contents |
|---|---|
| **Foundations** | Cover; How to use; Colour / Primitives; Colour / Semantic roles; Typography; Space, radius, elevation, gradients; Logo usage (DESIGN.md §2); Contrast (DESIGN.md §6, all 50 rows); Logo components; Assets / Citrine photographs. |
| **Components** | Icons (12 components); **Button** component set. The other components are not built yet (see below). |
| **Proposed UI** | Raw page captures only (see below). |

## What is a true library asset

**Variables (182, all with WEB code syntax `var(--…)` matching `tokens.css`):**
- `Primitives` (83, mode "Value", hidden from pickers):
  - `color/{pink,coral,orange,amber,indigo,ink,green}/*`;
  - `space/0–32`, scoped to gap, padding and size;
  - `radius/none–pill`.
- `Semantic` (53, mode "Light"):
  - `text/*`, `surface/*`, `border/*`, `action/*`, `focus/*` (including ring width 3 and offset 2), `feedback/*` and `accent/badge-*`;
  - every colour except `surface/scrim` is an alias of a primitive;
  - scopes are set by role: text fill, frame and shape fill, or stroke.
- `Component` (46, mode "Value"):
  - `nav/*`, `button/*`, `input/*`, `card/*`, `enquiry/*`, `place-index/*`, `hero/frame-radius`, `badge/*`, `gallery/*` and `footer/*`;
  - each one aliases semantic or primitive variables where `tokens.json` does.
  - The rgba place-index values and `surface/scrim` are raw colours with alpha, because `tokens.json` gives them as rgba values.

**Text styles (21), in Outfit and Source Serif 4:**
- Display, H1, H2 and H3, each as `/Desktop` and `/Mobile`;
- H4 and H5;
- Body/Large, Body/Default and Body/Small;
- UI/Default and UI/Nav link (500);
- Label, Caption (italic), Eyebrow (uppercase, 14%), Price (700);
- Place index/Inactive and Place index/Active.

**Effect styles:** `Shadow/sm`, `md`, `lg` and `xl`, tinted pink-950 with the token's layers.

**Paint styles:**
- `Gradient/logo`, `Gradient/deep` (100°) and `Gradient/sunrise`;
- `Scrim/hero` and `Scrim/nav overlay`.

**Components:**
- **Logo / Full lockup** (168 px) and **Logo / Wordmark (photo nav only)** (131 px). Both are the unmodified `header-logo.png` as an image fill, cropped by a clipping frame with the same numbers as the CSS crop in §2. Nothing is traced or recoloured.
- **Icon/** Chat, Phone, Mail, Menu, Close, Alert, Info, Arrow, Pin, Leaf, Pause and Play. These are imported from the SVG paths in `components/icons.tsx`, with strokes bound to `text/primary`.
- **Button**: 23 variants.
  - Primary md and sm, and Secondary: Rest, Hover, Pressed, Focus and Disabled.
  - Ghost: Rest, Hover, Focus and Disabled.
  - On photo: Rest, Hover, Pressed and Focus.
  - Height, padding and radius are bound to `button/*`, and fills, strokes and text to semantic variables.
  - Focus is a 3 px ring 2 px outside the button (indigo-700, or indigo-300 on photo), so it never touches the pink.
  - There is a `Label` text property.

## What is a captured frame (not editable components)

All of these are on **Proposed UI**. Each is a raw `generate_figma_design` capture: flat frames with no component instances. Figma may have named the frames after the page titles; I could not rename them.

| Node | What it is |
|---|---|
| `9-2` | Next.js homepage at 1440, captured 30 Nov 2026 14:22 IST from `localhost:3100`. **Build in progress**: that session is still styling. This capture has no on-page label, because the label banner was added only to later captures. |
| `12-2` | Next.js homepage at 390, captured 30 Nov 2026 14:25 IST. It carries an amber "Build in progress, captured …" banner at the top. |
| `11-2` | `design-system/preview.html` at 1440, the approved reference for the hero, place index, nav, enquiry bar and every core component. |
| `13-2` | `design-system/preview.html` at 390. |
| `10-2` | **Delete this one.** It is a capture of a **404 page**: the server on port 3100 (`npm run start`, a production build) has no `/our-team` route yet. The Our Team page could not be captured. |

## Not done (blocked by the limit)

- **Components still to build** on the Components page, to the specs in DESIGN.md §9:
  - Form field (7 states);
  - Icon button (WhatsApp and Call);
  - Badge (Offer, Tag, Chip);
  - Navigation (transparent over the hero, and solid; 1440 and 390);
  - Place index with Pause/Play;
  - Enquiry bar (inline, docked desktop, docked mobile);
  - Property card (public rate, "Rates on enquiry", loading);
  - Room card;
  - Footer.
  - The Form field, Icon button and Badge script was written and failed only at the limit. It is in this session's transcript.
- **Rebuilt UI frames.** Nothing on Proposed UI is rebuilt from components yet. The hero (settled and scrolled), nav, place index and enquiry bar need rebuilding from the library at 1440 and 390, so that the file is editable.
- **The Our Team capture.** It needs a server that serves `/our-team`. A `next dev` server, or a fresh `next build` once that page exists, would do.
- **Clean-up.** Delete capture `10-2`. Add a "Build in progress, captured 30 Nov 2026 14:22 IST" label to `9-2`.

## What Figma cannot express (limits of the file, not of the tool budget)

- **Fluid type.** Figma cannot express `clamp()`, so Display (44–84), H1 (40–64), H2 (34–48) and H3 (28–36) have separate Desktop (1440) and Mobile (390) styles. Text styles are not bound to the `font.size` tokens.
- **Modes.** The Starter plan allows only one mode per collection. Semantic has one "Light" mode, which matches `tokens.json`: it has no dark theme.
- **Not carried into Figma as variables:** motion (durations, easings, staggers), z-index, breakpoints, and the Lenis settings. They have no visual property to bind in Figma. They stay in `tokens.json` and DESIGN.md §5.1.
- **Gradients and shadows** cannot be variables. They are paint and effect styles that copy the token values. If `tokens.json` changes, they need updating by hand.
- **Gradient/deep** is set at 100° by matrix. That is a close but not pixel-exact match for CSS `linear-gradient(100deg, …)`.
- **Pressed buttons** move down 1 px (`translateY(1px)`) on the site. Figma does not show that offset; the button's description states it.
- **On photo button variants** sit on the blush component-set background. Hover (ink-50) is hard to see there, but correct on a photo.
- **Retina softness of the logo** (DESIGN.md §2) applies in Figma too, because the PNG has only 254 real pixels across the lockup.

## What was verified, and what was not

**Verified**, with Figma screenshots taken during the build:
- the Cover, both colour frames, Typography, Space/radius/elevation/gradients, Logo usage and the Button set;
- the colour hexes against `tokens.json` (the Primitives frame prints them from the variables);
- the logo crops match DESIGN.md: the full lockup with tagline, and the wordmark-only crop over the photo under the nav scrim;
- type renders in Outfit and Source Serif 4 at the specified sizes, weights, leading and tracking.

**Fixed during the build:**
- semantic grids that had collapsed;
- the clipped shadow specimens on the elevation row;
- Ghost button underlines.

**Not verified:**
- **The final state of the Elevation row.** The shadow fix was applied, but the frame was not screenshotted after it.
- **The Contrast frame.** It was built from the same rows as §6, but not screenshotted.
- **The captures.** None was screenshotted inside Figma, so their fidelity (fonts, images, the hero state they caught) is unchecked.
- **The comparison against `design-system/screenshots/`** was not done for the UI page, because no UI was rebuilt.
- **A file-wide audit for detached hex fills.** It needs a read call and could not run. The only intentional raw fills are:
  - the photo image fills;
  - the scrim specimens on Foundations;
  - the captures, which are raw by nature.
  Every swatch, frame, text and component built with `use_figma` binds its colour to a variable.
