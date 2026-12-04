# Citrine Hotels and Resorts website

Tech stack (decided by the user): Next.js, TypeScript, Tailwind CSS, deployed on Vercel. Sanity CMS is planned for later but is not needed right now: do not install or configure it; keep content in typed local files so it can move to a CMS later.

Motion: Lenis for smooth scrolling, anime.js for animation.

Quality bar (user, latest): the site must be on par with Marriott, Hilton, The Ritz-Carlton and similar luxury hotel brands, built to Apple UI standards.

Design direction (from the user): "Apple UI level" quality. Clean, premium, minimalist yet elegant. The homepage opens on a full-screen hero with the best possible animations.

Brand scope (decided by the user): Citrine is not "a Kerala brand". The properties are in Kerala today, but the group may expand, so nothing at brand level may lock it to Kerala or to the number seven. Brand-level headlines, the site title, navigation, section names, URLs and the data model must work unchanged if a property opens in another state or country. Kerala and place names belong to the individual properties and to region-level pages and search terms, where they are facts. Counts ("seven") must come from data, never be hard-coded in copy or layout, and layouts must hold for more or fewer properties.

No overlap (user, 2026-12-02, strict, no exceptions): no text, label, button or card may ever overlap another, be squeezed (a heading or name crushed until its words break letter by letter) or run past the screen edge (a table or value too wide for a phone, silently cut off), at any screen width, for any number of places or length of name, including places added later through a CMS. Lists built from data must grow by wrapping, scrolling or stacking, never by squeezing: no fixed equal-width columns that a long name can spill out of (size columns to at least their content, e.g. `minmax(max-content, 1fr)`). Every list built from data, and the block that lays it out beside other content (e.g. a heading next to filters), carries `data-no-overlap`. A column beside a growing list must have a readable minimum width (`minmax(min(100%, 22rem), 1fr)`, never `minmax(0, 1fr)`). `docs/browser-checks-overlap.mjs` (with `docs/no-overlap.js`) checks every such list at eight widths from 320 px to 1920 px, both as the data stands and with each list doubled and given a long name; it must pass before any change to places, navigation or layout ships.

International properties (confirmed by the user): the group includes locations outside India, for example TORRES de SELMA (Spain) and Lotus Desaru Beach Resort & Spa (Malaysia), both of which already have listings on the current site (`content/properties.md` §9 and §10). Treat them as part of the portfolio: nine properties across three countries, organised country, then region, then property. Their captured facts are thin and partly inconsistent (the Torres de Selma map pin is in Kerala; Citrine's role at Lotus Desaru is not stated), so use only what `content/` states and list the gaps for the client.

Role lines (user, 2026-12-02, latest; overrides the two paragraphs below where they differ): show no role tag on any property, anywhere: no "Managed by Citrine Hotels and Resorts" and no "An associated property of Citrine Hotels and Resorts", in eyebrows, cards, captions or copy. The rest still holds: never "managed by", "operated by" or "run by" for Torres de Selma, Lotus Desaru or Amritha Heritage.

Associated properties (user, 2026-12-01, latest; overrides the paragraph below where they differ): Torres de Selma and Lotus Desaru Beach Resort & Spa are associated with Citrine, like Amritha Heritage. For all three the role line is "An associated property of Citrine Hotels and Resorts"; never "managed by", "operated by" or "run by". Lotus Desaru's earlier "Managed by Citrine" is withdrawn.

Citrine's role (user, earlier): Torres de Selma is in the portfolio under an arrangement between Torres de Selma and Citrine. Never state "Managed by Citrine", "Citrine manages", "operated by", "run by" or "a Citrine hotel" for Torres de Selma, in visible copy, metadata, alt text or structured data. Do not describe or name the arrangement either: the property simply appears among Citrine's places, with no role line. Lotus Desaru Beach Resort & Spa: the user earlier confirmed Citrine manages it, so "Managed by Citrine" may stay there until the user says otherwise. Brand-level sentences that cover all properties must not say Citrine "manages" or "runs" every one of them.

Colour and glass (user, latest; replaces every earlier colour instruction): "get rid of the yellow, orangish, amber kind of thing … make it more in line with current premium hotel websites. I did like what you had done earlier. I just wanted to get rid of the pink for the button. Keep the glass UI kind of effect." So: keep the earlier look the user liked (the revised-direction layout, type and white surfaces as they were before the yellow/citrine pass). Remove pink from buttons and actions. Remove every yellow, orange and amber tint the citrine pass added: section grounds, fluid gradient colours, glass tints, the navbar tint, cream/ivory surfaces. Keep the glass effect: buttons, navbar and dock are clear, colourless glass (blur, light edge, highlight). Actions are neutral: ink glass with white text, or clear glass with ink text, in the manner of current luxury hotel sites. No accent hue of its own; the logo and the photographs are the colour. Gradients (user: "get a suitable gradient for the buttons and the planning to stay card"; hues chosen by the orchestrator within the no-pink/no-yellow rule): neutral graphite only. Primary button: ink glass over a graphite gradient, top #3A3A3C to bottom #1D1D1F, white label, specular top line. "Plan your stay" / "Not sure yet?" card: deep graphite gradient, #2C2C2E at top-left to #111113 at bottom-right, white text, with its button as clear white glass with ink label. No coloured stops. The logo stays as it is. Any cursor-following background stays colourless or is removed if it adds nothing.

DESIGN DIRECTION CONFIRMED (user, 2026-11-30: "apply the same to the main website"): the site follows `prototypes/revised-direction.html` (with its `.data.js`, `.render.js`, `.js`, `.ground.js`) and `research/reference-direction.md`, re-based on marriott.com, le-meridien, lingers.it and cghearthayurveda.com. Where the prototype and older notes below disagree, the prototype and the "Colour and glass" rule win.

Hero (decided by the user): Concept 1 "Seven Landscapes" from `research/hero-concepts.md`, as prototyped in `prototypes/concept-1-seven-landscapes.html`. Scroll-linked animation is driven from Lenis's scroll event, not anime.js `onScroll`, which runs one frame late with Lenis (see `prototypes/README.md`).

Amritha Heritage (user, 2026-12-01): an associated property; say "An associated property of Citrine Hotels and Resorts", never "managed by". Event facts in `content/external/amritha-heritage.md` (client update block wins over the brochure).

Weddings, Events and MICE (user, 2026-12-01, go-ahead given; MICE is a major vertical): Citrine can arrange events at venues beyond its own portfolio. Present Citrine as able to plan and arrange a wedding, conference, offsite or incentive trip wherever the client needs it, with its own properties as featured venues. Never say or imply that venues are outsourced, sourced from third parties or not Citrine's; just say Citrine finds and arranges the right venue for the brief. Never invent capacities, AV or services for a venue: only confirmed facts appear on a venue card.

Reviews (user, 2026-12-01): each property gets a Reviews section with its own YouTube video reviews (played in a popover, loaded only on click from youtube-nocookie) and Google reviews pulled live via the Places API (key from the environment, never committed). Never write, invent or edit reviews.

Prices (user, 2026-11-30): no prices anywhere on the site, even where the client has supplied rates (e.g. `content/external/vanya-details.md`). Rates stay in `content/` as source only.

Booking: there is no booking engine. Calls to action are enquiries (Plan your stay, Enquire, WhatsApp, Call); never "Check availability" or "Book now".

Colour balance (decided by the user): the 60-30-10 rule, now neutral: about 60 % white, about 30 % neutral greys and ink (bands, footer, text, lines), about 10 % emphasis from ink and glass actions. The earlier pink/amber mapping is superseded. Photographs are content and sit outside the count.

Pages (requested by the user so far): the homepage and an Our Team page at `/our-team`. The current site names four people under "Meet the Team" on `/our-story/` (see `content/pages/our-story.md`); use only those names, titles and photos, and do not invent biographies.

Logo (user, 2026-12-04, latest; replaces the earlier raster rules): the master is the client's vector logo, `design-system/logo/citrine-logo.pdf`. The site shows `public/logo.png`, the full lockup rendered from that PDF (1121 × 451, transparent, 4× its widest use), so the tagline is part of the artwork again (no live Tinos text). The favicon is the butterfly lifted from the same PDF (`design-system/logo/butterfly.svg`, `app/icon.svg`, `app/apple-icon.png`), which may also be used as a quiet design element on white pages. Never redraw, trace or recolour the wordmark or butterfly; render or cut them from the PDF.

Content caution: only about 20 of the 88 captured pages are real Citrine content; the rest are WordPress theme demo, plugin and duplicate pages (see `content/REPORT.md`). Never carry demo copy, placeholder contacts or USD demo prices into the new site, and do not invent facts the live site does not state (rates, room counts, check-in times).

Source material: `research/` holds the hotel-website benchmark and hero concepts; `content/` holds the copy captured from the current site (www.citrinehotels.com); `design-system/` holds the design system derived from the Citrine logo.

Coding rules for every session in this project (Ponytail, MIT, from github.com/DietrichGebert/ponytail):

@AGENTS.md
