# Image sources

Every photograph in `public/images/` is Citrine's own, from citrinehotels.com (all URLs are in `content/images.csv`). No stock photos, no images from other hotels. Files marked "prototype" are byte copies of `prototypes/assets/` (see `prototypes/assets/SOURCES.md` for how they were chosen); the others were downloaded on 2026-11-30 and saved unchanged.

| File | Source URL | Size (px) | Used for |
|---|---|---|---|
| `wave.jpg` | https://citrinehotels.com/wp-content/uploads/2026/04/DJI_0014.jpg (prototype) | 1600 × 900 | Hero (Wayanad), Wave card, Open Graph image |
| `neelagiri.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/nel.jpg (prototype) | 1560 × 660 | Hero (Calicut), Neelagiri card |
| `vanya.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/01-1.jpg (prototype) | 1024 × 683 | Hero (Nelliampathi), Vanya card |
| `anubhav/anubhav-munnar-valley.webp` | Unsplash, photo by Anjith Paul (`anjith-paul-biC4hql1lWU-unsplash.jpg`, 6048 × 4024), chosen by the user 2026-12-03; Unsplash licence, free for commercial use, credit not required. It shows the Munnar hills, not the resort itself | 2560 × 1703 | Hero (Munnar), Anubhav card and page, gallery |
| `lecrown.jpg` | https://citrinehotels.com/wp-content/uploads/2026/04/13.jpg (prototype) | 1200 × 500 | No longer used (replaced by `lecrown-dusk.webp`) |
| `mango.jpg` | https://citrinehotels.com/wp-content/uploads/2026/04/2-5.png (prototype; PNG re-saved as JPEG q86) | 1200 × 500 | Hero (Kollam), Mango Lantern card |
| `vishram.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/vishram1.jpg (prototype) | 1560 × 660 | Hero (Varkala), Vishram card, "Ayurveda and wellness" tile, journal |
| `vanya-forest.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/05-1.jpg (prototype; Vanya listing slider) | 1024 × 683 | Journal (Vanya post) |
| `vanya-balcony.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/11-1.jpg (Vanya listing slider) | 1024 × 683 | "One place, up close" |
| `wave-pool.jpg` | https://citrinehotels.com/wp-content/uploads/2026/04/6-3.jpg (`/new/`, the Wave draft page) | 1200 × 500 | "Leisure and family" tile |
| `wave-pavilion.jpg` | https://citrinehotels.com/wp-content/uploads/2026/04/1-2.jpg (`/new/`, the Wave draft page) | 1200 × 500 | "Weddings and events" tile |
| `team/ashwadh-prasad.webp` | Sent by the user, 2026-12-07 (replaces team-2.jpg from the old site); cropped square, saved lossless | 1025 × 1025 (from 1025 × 1535) | Our Team |
| `team/prasad-manjali.webp`, `team/samson-benedict.webp`, `team/smitha-prasad.webp` | Sent by the user, 2026-12-07, kept exactly as sent (replace team-1.jpg, team-3.jpg and team-13.jpg from the old site) | 1254 × 1254 each | Our Team |
| `../logo.png` | copy of `design-system/logo/header-logo.png` | 531 × 212 | Nav and footer, cropped with CSS, served unoptimised |

Next.js serves them through `next/image` (AVIF or WebP; quality 85 in the hero, 75 elsewhere).

## Where softness shows

Nothing wider than 1600 px exists, so every photo is upscaled somewhere:

- **Hero, desktop.** The frame is about 1490 × 950 CSS px at 1440 × 900. `wave.jpg` is close to native on a 1× screen; `vishram`, `neelagiri` and `anubhav` are upscaled about 1.45×; `vanya` about 1.45× and heavily cropped; `lecrown` and `mango` (1200 × 500 slider crops) about 1.9×, and these two are visibly soft. On a 2× retina screen every hero photo is soft.
- **Hero, phones.** Portrait crops of landscape files: a 390 px wide phone shows a 400–700 px wide slice, upscaled about 2× at DPR 2. `lecrown` and `mango` are the worst.
- **"One place, up close".** `vanya-balcony.jpg` (1024 px) fills about 740 CSS px, so it is soft on retina screens.
- **Cards and tiles** (about 400 CSS px wide) hold up at 1×; at 2× the 1200 × 500 crops are slightly soft.

The fix is the one the research already names: the original files or a short shoot (16:9 at 2880 px and 4:5 at 1080 px per property, graded as one set).

## Attribution to confirm with the client

`DJI_0014.jpg` is used by the live homepage for Wave Water Front Resort; `research/citrine-brief.md` reads the same frame as Vishram Village. This build follows the live site.

## Team photos

All four are 1600 × 909 landscape head-and-shoulders shots, enough resolution for the 624 px wide cards. A 4:5 portrait crop turned them into face close-ups, so they are shown in their own 16:9 frame, two by two. They do not match as a set: Smitha Prasad's has a dark purple background and a much tighter, smoothed face crop, while the other three are on light grey; all four cut off the top of the head. A matched set (same background, framing and light) would fix it.
| `neelagiri-facade.webp` | Supplied by the user on 2026-11-30 (replaces `neelagiri.jpg`) | 1564 × 1006 | Hero (Calicut), Neelagiri card. The building sign reads "Kaloor Central"; the user confirmed on 2026-11-30 that the hotel is in Calicut |
| `torres-de-selma.jpg` | Supplied by the user on 2026-11-30 | 2000 × 1334 | Torres de Selma: hero slide, property tile |
| `lotus-desaru.webp` | Supplied by the user on 2026-11-30 | 1536 × 1024 | Lotus Desaru: hero slide, property tile |
| `lecrown-dusk.webp` | Supplied by the user on 2026-11-30 (replaces `lecrown.jpg`) | 1930 × 815 | Le Crown Hotel: hero slide, property tile, "Teams and business" tile |

### Vanya property page (client details sheet, 2026-11-30)

From the Citrine Central Reservation details sheet, extracted to `content/external/vanya-pdf/`. Resort photos copied unchanged; the three room photos had a white frame from the PDF, which was cropped off (no other edit). `p1-1` (the letterhead logo) and `p1-4` (the entrance walkway) are not used.

| File | Source | Size (px) | Used for |
|---|---|---|---|
| `vanya-resort.jpg` | `vanya-pdf/p1-3.jpeg` | 1280 × 852 | Vanya page hero, Open Graph image |
| `vanya-balcony-view.jpg` | `vanya-pdf/p1-2.jpeg` | 1280 × 852 | "At the resort" |
| `vanya-viewpoint.jpg` | `vanya-pdf/p1-5.jpeg` | 1024 × 682 | Jeep safari |
| `vanya-room-bulbul.jpg` | `vanya-pdf/p2-2.jpeg`, frame cropped | 692 × 426 | Bulbul room card |
| `vanya-room-woodpecker.jpg` | `vanya-pdf/p2-3.jpeg`, frame cropped | 764 × 436 | Woodpecker room card |
| `vanya-room-hornbill.jpg` | `vanya-pdf/p3-2.jpeg`, frame cropped | 904 × 548 | Hornbill room card |

The room photos are small and soft (they were screenshots in the PDF); at three across on desktop they show near native size, but on a 2× screen they are visibly soft. Ask the client for the originals.

### Amritha Heritage (client brochure, 2026-12-01)

**Interim:** the client will send proper photographs. To swap, replace the `image` block on the Amritha entry in `data/properties.ts` (src, width, height, alt).

| File | Source | Size (px) | Used for |
|---|---|---|---|
| `amritha-heritage.jpg` | `content/external/amritha-pdf/p1-1.jpeg` (the brochure cover), copied unchanged | 1700 × 1277 | Hero slide (Thiruvananthapuram), Amritha tile |

Chosen over `p2-1` (the bungalow by day): the cover shows the same front, lit at dusk, and holds up as a full-screen hero. The logos (`p1-2`, `p1-3`, `p12-3`) are not used.

- `public/images/amritha/amritha-heritage-dusk.webp` (1535×1024): Amritha Heritage front at dusk. Supplied by the user in chat, 2026-12-01. Replaces the interim brochure image.

### Event pages (2026-12-01)

Homepage "Ways to stay" weddings card: `amritha-lawn-wedding-night.webp` (user, 2026-12-01; was `wave-pavilion.jpg`).

The brochure conversions first used here (`amritha-lawn-table`, `amritha-wedding-lawn`, `amritha-lawn-dinner`) were removed once the client's photographs below arrived. Now: `/weddings-and-events` hero `amritha-garden-bungalow.webp`; `/weddings` hero and the Amritha venue card `amritha-lawn-wedding-night.webp`; `/meetings` hero and the weddings page's "Not only the wedding" block `amritha-lawn-dining.webp` (cropped left, 35% 55%). Vanya: homepage hero and tile `vanya-hornbill-gazebo.jpg`; stay page hero `vanya-exterior.webp`, intro `vanya-balcony-view.webp`, "At the resort" `vanya-hornbill-gazebo.jpg`, Woodpecker and Hornbill cards the new room photos (Bulbul still the brochure image).

- `public/images/amritha/amritha-lawn-wedding-night.webp`: Amritha Heritage garden lawn set for a wedding ceremony at night (stage, gold chairs). Supplied by the user in chat, 2026-12-01.
- `public/images/amritha/amritha-lawn-dining.webp`: Amritha Heritage lawn with dining tables under green umbrellas, dusk. Supplied by the user, 2026-12-01.
- `public/images/amritha/amritha-garden-bungalow.webp`: table for two on the Amritha lawn with the bungalow behind. Supplied by the user, 2026-12-01.
- `public/images/vanya/vanya-hornbill-gazebo.jpg`: Vanya Holiday Resort, garden gazebo with hornbill figures and forest hills behind. Supplied by the user in chat, 2026-12-01.
- `public/images/vanya/vanya-hornbill-room.webp`: Vanya Hornbill room (forest-view glass wall, sitting area). Supplied by the user in chat, 2026-12-01. Replaces the brochure's p3-2 for the Hornbill card.
- `public/images/vanya/vanya-woodpecker-room.webp`: Vanya Woodpecker room. Supplied by the user in chat, 2026-12-01. Replaces the brochure's p2-3 for the Woodpecker card.
- `public/images/vanya/vanya-balcony-view.webp`: view from a Vanya room balcony over the forest grounds, gazebo and paths. Supplied by the user in chat, 2026-12-01.
- `public/images/vanya/vanya-exterior.webp`: Vanya Holiday Resort main building among tall trees, daylight. Supplied by the user in chat, 2026-12-01.
- `public/images/vanya/vanya-viewpoint.webp`: viewpoint on the Vanya grounds over the Nelliampathi hills, sun low on the horizon. Supplied by the user in chat, 2026-12-01; the client confirmed it is on the property.

### Photo swaps, 2026-12-01 (photo session)

- `vanya-viewpoint.webp` (1536 × 1024) replaces the brochure `vanya-viewpoint.jpg` in the Vanya stay page's jeep-safari block. Alt does not name the viewpoint or say it is near Vanya until the client confirms where it was taken. Shown in its own 3:2 frame, so `position` (30% 50%, keeping the sun and valley) only matters if the frame changes.
- `vanya-balcony-view.webp` (1536 × 1024) replaces the old-site `vanya-balcony.jpg` (same scene, smaller) in the homepage's "One place, up close". Shown in a 3:2 frame, no crop.
- Audit: the old-site images still in use (`wave.jpg`, `wave-pool.jpg`, `wave-pavilion.jpg`, `anubhav.jpg`, `mango.jpg`, `vishram.jpg`) have no client photograph of the same subject yet. `vanya-room-bulbul.jpg` (brochure) stays until the client sends a Bulbul photo.

### Unused files (kept, not deleted)

Nothing in the site references these any more: `amritha-heritage.jpg`, `lecrown.jpg`, `neelagiri.jpg`, `vanya.jpg`, `vanya-forest.jpg`, `vanya-resort.jpg`, `vanya-balcony.jpg`, `vanya-balcony-view.jpg`, `vanya-viewpoint.jpg`, `vanya-room-hornbill.jpg`, `vanya-room-woodpecker.jpg`. The table rows above that say "Used for" these files describe earlier builds.

### Gallery: brochure images copied, 2026-12-01 (photo session)

Byte copies (no edit) of brochure images that show a subject no client photograph covers yet. Planned use: property galleries (`copy/gallery-plan.md`).

| File | Source | Size (px) |
|---|---|---|
| `amritha-front-day.jpg` | `content/external/amritha-pdf/p2-1.jpeg` | 1700 × 1132 |
| `amritha-courtyard-lanterns.jpg` | `content/external/amritha-pdf/p6-1.jpeg` | 1700 × 1275 |
| `amritha-restaurant.jpg` | `content/external/amritha-pdf/p8-1.jpeg` | 1700 × 1275 |
| `amritha-room-gabled.jpg` | `content/external/amritha-pdf/p10-1.jpeg` | 1700 × 1486 |
| `amritha-room-carved-bed.jpg` | `content/external/amritha-pdf/p11-1.jpeg` | 1700 × 1231 |
| `amritha-room-arch.jpg` | `content/external/amritha-pdf/p11-2.jpeg` | 1700 × 956 |
| `vanya-entrance-walkway.jpg` | `content/external/vanya-pdf/p1-4.jpeg` | 1280 × 852 |
- `public/images/vanya/vanya-entrance-sign.webp`: Vanya Holiday Resort entrance sign ('Vanya Holiday Resort by Citrine') on a brick wall with a hornbill figure, pool beyond. Supplied by the user in chat, 2026-12-01.
- `public/images/vanya/vanya-grounds-paths.webp`: Vanya grounds from above: paths, lawns, gazebo and hornbill arch among tall trees. Supplied by the user, 2026-12-01.
- `public/images/vanya/vanya-grounds-hill.webp`: Vanya gazebo and hornbill arch with a green hill beyond. Supplied by the user, 2026-12-01.
- `public/images/vanya/vanya-jeep.webp` (converted from the PNG, 2026-12-01, for load time): Vanya Holiday Resort jeep (white Mahindra, 'Vanya Holiday Resort by Citrine' on the windscreen) on a wet forest road. Supplied by the user in the build session, 2026-12-01.
- Vanya jeep-safari block on the stay page: now `vanya-jeep.webp` (1672 × 941, client). `vanya-viewpoint.webp` moved to the Vanya gallery only (Surroundings, after the jeep). Photo session, 2026-12-01.
- `public/images/lotus/lotus-1-bedroom-duplex.webp` (1580 × 995): Lotus Desaru, 1 Bedroom Suite (Duplex), the upstairs king bedroom. Supplied by the user in chat, 2026-12-01; re-saved as WebP.
- `public/images/lotus/lotus-hall-lian-hua.webp` (1535 × 1025): Lotus Desaru, the Lian Hua hall set theatre-style. Supplied by the user in chat, 2026-12-01; re-saved as WebP. Used on the Lotus page (Meetings and events) and in its gallery.
- `public/images/lotus/lotus-parasailing.webp` (1600 × 900): Lotus Desaru, parasailing off the beach. From lotusdesaru.com (content/external/lotus-photos/48-service-sea-sports.jpg; the user picked it in chat, 2026-12-01). Lotus page (Beach, spa and things to do) and gallery.
- `public/images/lotus/lotus-premier-1-bedroom-duplex.webp` (952 × 600): Lotus Desaru, Premier 1 Bedroom Suite (Duplex) bedroom. Supplied by the user in chat, 2026-12-01; re-saved as WebP. Suite card and gallery.
- `public/images/lotus/lotus-banquet-hall.webp` (1672 × 941): a Lotus Desaru hall laid for a banquet (hall not named). Supplied by the user in chat, 2026-12-01, as the /weddings-and-events hero (was `amritha-garden-bungalow.webp`). Also in the Lotus gallery.
- Lotus Desaru, supplied by the user in chat 2026-12-01, re-saved as WebP: `lotus-aerial-sea.webp` (1448 × 1086, the stay page hero; the earlier `lotus-desaru.webp` stays in the gallery, the cards and the tour), `lotus-family-suite-dining.webp` (1671 × 941, 4 Bedroom Family Suite card), `lotus-pool-sunset.webp` (1672 × 941, above SPLASH Water Park and the pools), `lotus-lawn-towers.webp` (1447 × 1087, gallery). A fifth photo (pastel blocks round a pool) is held back: it looks generated or heavily retouched.
- `public/images/lotus/lotus-2-bedroom-suite.webp` (1674 × 940): Lotus Desaru, 2 Bedroom Suite. Supplied by the user in chat, 2026-12-02; re-saved as WebP. Suite card and gallery.
- `public/images/lotus/lotus-premier-2-bedroom-suite.webp` (1672 × 941): Lotus Desaru, Premier 2 Bedroom Suite. Supplied by the user in chat, 2026-12-02; re-saved as WebP. Suite card and gallery.
- `public/images/lotus/lotus-3-bedroom-suite.webp` (1674 × 940): Lotus Desaru, 3 Bedroom Suite. Supplied by the user in chat, 2026-12-02; re-saved as WebP. Suite card and gallery.
- `public/images/lotus/lotus-penthouse.webp` (1535 × 1025): Lotus Desaru, Penthouse. Supplied by the user in chat, 2026-12-02; re-saved as WebP. Suite card and gallery.
- `public/images/brand/hospitality-lobby.webp` (2400 × 1580): the Our Story hero, a sunlit grand hotel lobby (not a Citrine property). "Large, ornate lobby with bright natural light" by Zoshua Colah, https://unsplash.com/photos/Qr66Nq7ccuc, Unsplash License (free to use, no attribution required). The user picked it in chat, 2026-12-08.
- `public/images/brand/partner-handshake-hands.webp` (2400 × 1600): the Partner with us hero, a close-up of two hands shaking, one in a navy suit sleeve. "Man and woman holding hands" by Constantin Wenning, https://unsplash.com/photos/idDvA4jPBO8, Unsplash License (free to use, no attribution required). The user picked it in chat, 2026-12-08.
- Amritha Heritage, from the hotel's own website amrithaheritage.com (its public image store, xkivgeaxtgbktbazzfbr.supabase.co), downloaded with the user's go-ahead on 2026-12-08 and re-saved as WebP at most 2400 px wide, all named `public/images/amritha/amritha-site-*.webp`: `bungalow-dusk` (hero and property card), `bungalow-lawn` (intro), `bungalow-courtyard` (unused for now), `verandah` (At the house), `reception-hall`, `kohinoor-tables` (Kohinoor Restaurant), `kohinoor-dining`, `engagement-lawn`, and one per room: `room-magistrate`, `room-residency`, `room-collector`, `room-royal`, `room-plantation` (each matched to its room by the room page on that site). The user disliked the brochure photos, so `amritha-front-day.jpg`, `amritha-room-gabled.jpg`, `amritha-room-carved-bed.jpg`, `amritha-room-arch.jpg`, `amritha-restaurant.jpg` and `amritha-courtyard-lanterns.jpg` were removed. The site's conference photo was left out: its screens show placeholder text.

### Weddings & Events imagery (review meeting 2026-12-18, Prasad M)

- `public/images/events/events-beach-wedding-arch.webp` (2400 × 2067): the /weddings-and-events hero, a beach wedding arch at sunrise (not a Citrine venue). "Sunrise Wedding by Sunny Beach Weddings", https://commons.wikimedia.org/wiki/File:Sunrise_Wedding_by_Sunny_Beach_Weddings.jpg, CC BY-SA 4.0: attribution required, credited at the foot of the page.
- `public/images/events/events-convention-auditorium.webp` (2400 × 1800): the Meetings, Conferences & Incentives card, the main auditorium of the Cape Town International Convention Centre (not a Citrine venue; not named on the site). "CTICC - main auditorium 1" by Discott, https://commons.wikimedia.org/wiki/File:CTICC_-_main_auditorium_1.JPG, CC BY-SA 3.0: attribution required, credited at the foot of the page.
- `public/images/events/events-travel-trade-fair.webp` (2400 × 1596): the closing band, the flag row outside ITB Berlin. "2013 at ITB Berlin" by Spielvogel, https://commons.wikimedia.org/wiki/File:2013_at_ITB_Berlin.jpg, CC0 (no attribution required). It does not claim Citrine exhibited there.
- Unsplash and Pexels refuse scripted search, so these came from Wikimedia Commons. If the client prefers Unsplash photos without a credit line, swap the files and drop `credits` in `data/event-pages.ts`.
