# Image sources

Every photograph here is Citrine's own, downloaded on 2026-11-30 from citrinehotels.com (all URLs are listed in `content/images.csv`). No stock photos and no images from other hotels. Which property each photo belongs to follows the **live homepage's "Our Resorts" cards** (`content/pages/home.md`) unless noted.

| File | Source URL | Size (px) | Changes | Used for |
|---|---|---|---|---|
| `wave.jpg` | https://citrinehotels.com/wp-content/uploads/2026/04/DJI_0014.jpg | 1600 × 900 | none (byte-identical) | Wayanad · Wave Water Front Resort (C1, C3); the drifting stand-in "film" (C2) |
| `neelagiri.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/nel.jpg | 1560 × 660 | none | Calicut · Neelagiri Heritage. From the Neelagiri listing page; the homepage card uses a daytime 1200 × 500 shot (`2026/04/1-4.png`) instead |
| `neelagiri-facade.webp` | Supplied by the user, 2026-11-30 (not from the live site) | 1564 × 1006 | none | Calicut · Neelagiri Heritage, the whole building front lit at night. **Replaces `neelagiri.jpg`** in `shared/common.js` and `revised-direction.html`. The sign on the building reads "Kaloor Central"; the user confirmed the hotel is in Calicut |
| `lecrown-dusk.webp` | Supplied by the user, 2026-11-30 (not from the live site) | 1930 × 815 | none | Le Crown Hotel, Vagamon: the whole hotel lit at dusk against the hills. Alt: "Le Crown Hotel in Vagamon, lit at dusk". **Replaces `lecrown.jpg`** in `revised-direction.html`. About 2.4:1, so it belongs in a wide tile (a portrait tile would keep only 37 % of the frame) |
| `torres-de-selma.jpg` | Supplied by the user, 2026-11-30 (not from the live site) | 2000 × 1334 | none | Torres de Selma: aerial view of stone buildings with tiled roofs among pine-covered hills. Alt: "Aerial view of Torres de Selma, stone buildings among forested hills". Location confirmed on 2026-11-30: El Pla de Manlleu, Aiguamúrcia, Catalonia, Spain (`content/external/torres-de-selma.md`); coordinates not stated, so no map position. The largest file in the set |
| `lotus-desaru.webp` | Supplied by the user, 2026-11-30 (not from the live site) | 1536 × 1024 | none on disk; the prototype applies `filter: saturate(.8) contrast(.98)` in CSS | Lotus Desaru Beach Resort & Spa: aerial of pool gardens and a lazy river between blue, pink and lilac apartment blocks. Alt: "Aerial view of the pools and gardens at Lotus Desaru Beach Resort & Spa". The sharpest file (55.0 at 1000 px) and the widest spread of hues of the nine |
| `vanya.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/01-1.jpg | 1024 × 683 | none | Nelliampathi · Vanya Holiday Resort |
| `anubhav.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/mun.png | 1560 × 660 | PNG re-saved as JPEG q86 (weight only) | Munnar · Anubhav Resort |
| `lecrown.jpg` | https://citrinehotels.com/wp-content/uploads/2026/04/13.jpg | 1200 × 500 | none | Vagamon · Le Crown Hotel |
| `mango.jpg` | https://citrinehotels.com/wp-content/uploads/2026/04/2-5.png | 1200 × 500 | PNG re-saved as JPEG q86 | Kollam · Mango Lantern |
| `vishram.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/vishram1.jpg | 1560 × 660 | none | Varkala · Vishram Village (the homepage card `2026/04/2-1.jpg` is a 1200 × 500 crop of this) |
| `vanya-forest.jpg` | https://citrinehotels.com/wp-content/uploads/2026/03/05-1.jpg | 1024 × 683 | none | Source of `soft-forest.jpg` (from the Vanya listing) |
| `soft-lake.jpg`, `soft-forest.jpg`, `soft-hills.jpg`, `soft-garden.jpg`, `soft-city.jpg` | derived from `wave`, `vanya-forest`, `anubhav`, `mango`, `neelagiri` above | long edge 1200 | 2 px Gaussian blur baked in (Concept 4 spec) | Concept 4 backgrounds |
| `logo.png` | copy of `design-system/logo/header-logo.png` (see its `SOURCES.md`) | 531 × 212 | none | Nav, cropped with CSS only |

## Attribution doubt to resolve with the client

`DJI_0014.jpg` (an aerial of cottages on a wooded hill beside a lake) is used by the live homepage, as the crop `2026/04/4-4.jpg`, for **Wave Water Front Resort**. `research/citrine-brief.md` reads the same frame as **Vishram Village** ("built on a lush green hill that gently slopes down to the banks of Hariharapuram Lake"). The prototypes follow the live site, but the client should confirm.

## Where softness shows

Nothing wider than 1600 px exists. At 1440 × 900 the hero frame is about 1490 × 950 CSS px, so:
- `lecrown.jpg` and `mango.jpg` (1200 × 500, a 2.4:1 slider crop) are upscaled about **1.9×** on desktop and cropped hard on a phone: the softest, visibly so.
- `vishram`, `neelagiri`, `anubhav` (1560 × 660) are upscaled about 1.45×; `anubhav` and `neelagiri` were already soft at source (lowest edge-sharpness of the set). `neelagiri.jpg` is now superseded by `neelagiri-facade.webp` (1564 × 1006, a usable 3:2 night shot); it stays on disk only because `soft-city.jpg` was derived from it.
- `vanya.jpg` (1024 × 683) is upscaled about 1.45×.
- `wave.jpg` (1600 × 900) is the only near-native image on a 1× desktop; on a 2× retina screen every image is soft.

## Earlier hot-linked photos (superseded on 2026-11-30 by the two files above; kept for the record)

| Property | URL on the live site | Size (px) | Sharpness (mean abs. Laplacian) | Notes |
|---|---|---|---|---|
| Torres de Selma | https://citrinehotels.com/wp-content/uploads/2026/06/2.png | 1024 × 427 | 18.4 | The only clean photo of the listing's four slider strips (`1.png` has a graphic overlay; `3.png` and `4.png` are three-photo collages). Too small for the hero |
| Lotus Desaru Beach Resort & Spa | https://citrinehotels.com/wp-content/uploads/2026/04/1-1.png | 1400 × 933 | 16.5 | The original behind the listing's 1024 × 682 copy (`1-1-1024x682.png` in `content/images.csv`) |

They are hot-linked so the prototype shows real photos without copying files from the live site. The build needs local copies (with the client's agreement) or better originals from the client.

