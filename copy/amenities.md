# Amenities: data source for the icon panels

This file feeds two things on each property page:
- the amenities panel, which lists property-wide amenities with icons;
- each room's row, which lists that room's amenities.

The build maps every **key** below to one icon and one label. Use the keys exactly as written; a missing key means "show nothing", never a default.

**Rules** (`CLAUDE.md`, "Content caution"; orchestrator brief 2026-12-01):
- **Confirmed facts only, each with its source.**
- **Source order:** the client's sheets and brochures in `content/external/` come first. The property's own website (Lotus Desaru, Torres de Selma) comes next. `content/properties.md` (the old Citrine site) is used only where nothing from the client contradicts it.
- **Nothing inferred from photographs.** For example, no TV or kettle because one appears in a picture.
- **Vanya has no spa and no conference hall** (client, 2026-12-01). The old site's amenity list was wrong on both, so nothing else from that list is used for Vanya either.
- **Never show a `wifi` icon for Torres de Selma.** The property has no Wi-Fi and no mobile signal by design. It shows `digital-detox` instead.
- **No prices.** Paid extras are shown as "on request" or "charged extra", never with an amount.

Source keys:
- **[V]**: `content/external/vanya-details.md`, the client sheet of 2026-11-30, with the corrections of 2026-12-01.
- **[A]**: `content/external/amritha-heritage.md`, the client brochure of 2026-12-01, plus the client update block.
- **[LD]**: `content/external/lotus-desaru.md`, from the resort's own site.
- **[WF]**: `content/external/wave-factsheet.md`, the client's Wave fact sheet (2026-12-02).
- **[TS]**: `content/external/torres-de-selma.md`, from the property's own site.
- **[HFS]**: `content/external/hondaafushi-factsheet.md`, the Hondaafushi fact sheet (undated, supplied 2026-12-02).
- **[FTS]**: `content/external/filitheyo-factsheet.md`, the Filitheyo fact sheet (undated, supplied 2026-12-02).
- **[MFS]**: `content/external/medhufushi-factsheet.md`, the Medhufushi booklet (January 2023, supplied 2026-12-02).
- **[CRS]**: `content/external/canareef-factsheet.md`, the Canareef fact sheet (2023, supplied 2026-12-02).
- **[LCF]**: `content/external/le-crown-factsheet.md`, the client's Le Crown fact sheet (2026-12-03); **[LCW]** marks a fact from the hotel's own website (lecrownhotel.com) recorded in the same file.
- **[MLF]**: `content/external/mango-lantern-factsheet.md`, the client's Mango Lantern brochure (2026-12-03).
- **[NHF]**: `content/external/neelagiri-factsheet.md`, the client's Neelagiri Heritage brochure (2026-12-03).
- **[P§n]**: `content/properties.md`, section n, from the old Citrine site.

## Key vocabulary

Keep keys short and generic, so one icon serves every property.

| Key | Label | Key | Label |
|---|---|---|---|
| `pool` | Swimming pool | `kids-pool` | Children's pool |
| `infinity-pool` | Infinity pool | `adults-pool` | Adults' pool |
| `natural-pond` | Natural swimming pond | `water-park` | Water park |
| `beach` | Beach access | `garden` | Garden |
| `lawn` | Lawn | `courtyard` | Courtyard |
| `restaurant` | Restaurant | `catering` | In-house catering |
| `breakfast` | Breakfast included | `in-room-dining` | In-room dining |
| `shared-kitchen` | Shared kitchen | `wifi` | Free Wi-Fi |
| `digital-detox` | No Wi-Fi or signal | `parking` | Parking |
| `air-conditioning` | Air-conditioned | `spa` | Spa |
| `gym` | Gym | `sauna` | Sauna |
| `ayurveda` | Ayurveda centre | `yoga` | Yoga |
| `treatment-rooms` | Treatment rooms | `practice-room` | Practice room |
| `kids-play-area` | Children's play area | `games` | Indoor and outdoor games |
| `campfire` | Campfire | `picnic` | Picnic spots |
| `boat-rides` | Boat rides | `jeep-transfer` | Jeep transfer |
| `travel-desk` | Travel desk | `security-24h` | 24-hour security |
| `event-hall` | Event hall | `boardroom` | Boardroom |
| `meeting-halls` | Meeting halls | `team-building` | Team building |
| `mini-golf` | Mini golf | `pickleball` | Pickleball |
| `sea-sports` | Sea sports | `shop` | Shop |
| `lounge` | Lounge | `library` | Library |
| `terrace` | Terraces | `smoke-free` | Smoke-free |
| `adults-only` | Adults only | `no-pets` | No pets |
| **Room keys** | | | |
| `balcony` | Private balcony | `veranda` | Veranda |
| `lake-view` | Lake view | `garden-view` | Garden view |
| `valley-view` | Valley view | `tv` | TV |
| `desk` | Work desk | `seating` | Sitting area |
| `toiletries` | Toiletries | `hot-water` | Hot water, 24 hours |
| `fans` | Ceiling fans | `twin-option` | Double or twin on request |
| `twin-beds` | Twin beds | `four-poster` | Four-poster bed |
| `living-area` | Living and dining area | `kitchenette` | Kitchenette |
| `two-bathrooms` | Two bathrooms | `bathtub` | Bath and shower |
| `rain-shower` | Rain shower | `safe` | In-room safe |
| `housekeeping` | Daily housekeeping | `buggy` | Buggy service |
| `organic-linen` | Organic cotton linen | `private-entrance` | Private entrance |
| `family-room` | Family room | `kettle` | Kettle |
| `bed-king` | King-size bed | | |
| **Added for the Maldives** (2026-12-03; each needs an icon in `lib/amenity-icons.ts` and a key in `data/amenities.ts` when the pages are built) | | | |
| `bar` | Bar | `diving` | Dive centre |
| `house-reef` | House reef | `excursions` | Excursions |
| `kids-club` | Kids club | `tennis` | Tennis court |
| `bicycles` | Bicycles | `laundry` | Laundry |
| `weddings` | Weddings | `vow-renewals` | Vow renewals |
| `minibar` | Minibar | `hair-dryer` | Hair dryer |
| `telephone` | Telephone | `extra-bed` | Extra bed possible |
| `jacuzzi` | Jacuzzi | `open-air-bathroom` | Open-air bathroom |
| `deck` | Private deck or patio | | |
| **Added for Le Crown, Mango Lantern and Neelagiri** (2026-12-03; same build note as above) | | | |
| `ev-charging` | Electric vehicle charging | `steam-room` | Steam room |
| `interconnecting` | Interconnecting rooms | | |

Room rows also carry these fields, where stated: `size` (sq ft for India, m² for Malaysia and the Maldives), `sleeps`, `beds`, `category`.

---

## India · Kerala (north to south)

### Wave Water Front Resort, Wayanad
- **Property-wide** [WF] (client fact sheet, 2026-12-02, `content/external/wave-factsheet.md`):
  - `infinity-pool` (lake view)
  - `spa` (massages)
  - `gym`
  - `restaurant` (multi-cuisine; café, barbecue, kids' menu)
  - `in-room-dining` (room service)
  - `games` (game room, indoor games, badminton court)
  - `kids-play-area`
  - `campfire` (weather permitting)
  - `lawn` (lawns, sun deck and lounge)
  - `wifi` (free)
  - `parking` (free)
  - `housekeeping` (laundry and housekeeping)
  - `boat-rides` (on request)
  - `event-hall` (conference room and banquet; no capacity)
  - `no-pets`
- **Every room:** `air-conditioning`, `balcony`, `twin-option` [WF]. Do not show `lake-view`: the sheet does not say which rooms face the lake (W-07).
- **Room types:** not stated (21 rooms, twin or double).
- **Not iconised:** 24/7 front desk, doctor on call, CCTV, wheelchair access and paid airport transfers go in "Good to know" on the page, not in the icon panel.
- **Open:** [CLIENT: room categories, and each one's in-room amenities (TV, kettle, minibar, view).]

### Neelagiri Heritage, Calicut
- **Property-wide** [NHF] (client brochure, 2026-12-03, amenity icons on p3), in this order:
  - `spa`
  - `steam-room`
  - `in-room-dining`
  - `laundry`
  - `wifi` (the brochure does not say free; show the label "Wi-Fi" until confirmed, N-07)
  - `parking` (free or paid not stated)
  - `interconnecting`
- **Rooms:** nothing stated per room. Smoking rooms exist (brochure); no `smoke-free` key.
- **Not iconised:** concierge, multilingual staff, doctor on call and the "gathering area" go in the page copy, not the icon panel. The meeting room appears only in a photo (p5), so no `boardroom` key until the client confirms it (N-08).
- **Open:** [CLIENT: room categories and their in-room amenities (air conditioning, TV, kettle, desk); restaurant and breakfast; whether Wi-Fi and parking are free.]

### Vanya Holiday Resort, Nelliampathi
- **Property-wide** [V], in this order:
  - `pool` (7 am to 7 pm, swimwear required)
  - `kids-pool`
  - `games` (indoor and outdoor)
  - `kids-play-area`
  - `restaurant`
  - `wifi`
  - `campfire` (weather permitting)
  - `breakfast` (buffet)
  - `jeep-transfer` (from Pulayampara)
- **Never:** `spa`, `event-hall` or `meeting-halls` (client, 2026-12-01).
- **Every room** (Bulbul, Woodpecker and Hornbill alike):
  - `air-conditioning`, `tv`, `kettle` [V, client answer 2026-12-01]
  - `wifi`, `breakfast` (buffet) [V, inclusions]
  - `bed-king` (orchestrator, 2026-12-01; it matches the king-size beds in the sheet's room photos, but no written source states it, so the client should confirm)
- **Room types** [V]: Bulbul (2 rooms), Woodpecker (8), Hornbill (4). No sizes are stated.
- **Open:** [CLIENT: view, balcony and sitting area for each room type.]

### Anubhav Resort, Munnar
- **Property-wide:** nothing stated.
- **Every room:** `valley-view` [P§4].
- **Open:** [CLIENT: property and in-room amenities.]

### Le Crown Hotel, Vagamon
- **Property-wide** [LCF] (client fact sheet, 2026-12-03), in this order:
  - `infinity-pool` (rooftop)
  - `restaurant` (glass-walled; Chinese, Continental, pan-Indian; coffee shop)
  - `bar` (executive bar)
  - `gym`
  - `kids-play-area`
  - `garden` (landscaped)
  - `campfire` (with barbecue; weather permitting)
  - `event-hall` (auditorium and banquet hall; no capacity)
  - `boardroom` (board meeting and conference room; no capacity)
  - `wifi` (free)
  - `parking` (free, on site)
  - `no-pets`
- **Every room** [LCF]: `balcony`.
- **Room types** [LCF]; in-room list from [LCW] (stated on the Pearl Tiara and Diamond Tiara Suite pages only; LC-11):
  - **Pearl Tiara:** `bed-king`, `balcony`, `valley-view` (tea plantations and hills); [LCW] `air-conditioning`, `tv`, `minibar`, `kettle`, `safe`, `telephone`, `housekeeping`
  - **Emerald Tiara:** `balcony` (facing a stream that runs into the lake). Do not show `lake-view`: the sheet says the stream, not the lake.
  - **Sapphire Tiara:** `balcony` (wide views)
  - **Ruby Tiara:** `bed-king`, `balcony`
  - **Diamond Tiara Suite:** `bed-king`, `living-area`, `balcony` (wrap-around, [LCW]), `lake-view` ([LCW]: "a lake beneath mountains"); [LCW] `air-conditioning`, `tv`, `minibar`, `kettle`, `safe`, `telephone`, `housekeeping`
- **Not iconised:** 24-hour front desk, lifts, and the experiences on request (Crown Spa massages, paragliding, treks, rock climbing, lake fishing, picnic hampers) go in the page copy. No `spa` icon until the client says whether Crown Spa is at the hotel (LC-14).
- **Open:** [CLIENT: in-room amenities for Emerald, Sapphire and Ruby; sizes and occupancy (LC-11).]

### Mango Lantern, Kollam
- **Property-wide** [MLF] (client brochure, 2026-12-03), in this order:
  - `pool` (open 7 am to 6 pm)
  - `garden` (landscaped)
  - `restaurant` (multi-cuisine)
  - `breakfast` (daily, included)
  - `in-room-dining` (room service)
  - `wifi` (free, across the property)
  - `parking` (free, on site)
  - `ev-charging`
  - `no-pets`
- **Every room** [MLF]: `air-conditioning`, `desk`, `tv`.
- **Room types** [MLF]:
  - **Cottage:** `air-conditioning`, `desk`, `tv`
  - **Suite:** `air-conditioning`, `desk`, `tv`, `bathtub`, `balcony` (balcony or terrace with a pool view)
- **Removed** (old site [P§6] only, not in the brochure; ML-02): `shared-kitchen`, `kids-play-area`, `picnic`, `family-room`, `toiletries`, and `balcony` for every room.
- **Not iconised:** 24-hour front desk and the welcome drink go in the page copy.
- **Open:** [CLIENT: confirm or drop the shared kitchen, play area and picnic spots (ML-02); bed types and occupancy (ML-05).]

### Vishram Village, near Varkala
- **Property-wide** [P§7]:
  - `restaurant` (multi-cuisine)
  - `ayurveda`
  - `yoga`
  - `boat-rides` (country boat)
  - `travel-desk`
  - `security-24h`
- **Every bungalow** [P§7]:
  - `air-conditioning`
  - `fans` (room and veranda)
  - `twin-option` (king bed made up as double or twin on request)
  - `veranda` (over a private garden)
  - `lake-view`
  - `hot-water`
  - `tv` (LCD, satellite channels)
- **Room types:** not stated (bungalows; no count or size).

### Amritha Heritage, Thiruvananthapuram
- **Property-wide** [A]:
  - `lawn` (the Garden Lawn; outdoor space for 300 covers)
  - `event-hall` (the Central Hall)
  - `courtyard` (the Cobblestone Courtyard)
  - `boardroom` (for 10)
  - `restaurant` (Kohinoor, 50 covers)
  - `catering`
  - `parking` (secure)
  - `wifi`
  - `air-conditioning`
- **Every room** [A]: `air-conditioning`, `wifi`.
- **Room rows** [A]:

  | Room | Category | Size | Sleeps | Room keys |
  |---|---|---|---|---|
  | The Magistrate's Chamber | Deluxe | 287 sq ft | 3 | `four-poster`, `seating`, `desk` |
  | The Residency | Deluxe | 270 sq ft | 3 | `desk`, `seating` |
  | The Collector's Chamber | Deluxe | 270 sq ft | 2 | (none beyond every room's) |
  | Royal's Chamber | Deluxe | 194 sq ft | 2 | `twin-beds` |
  | The Plantation | Executive | 146 sq ft | 2 | `garden-view` |

- **Check-in and check-out:** check-in 12 noon, check-out 11 am. These go in the policy line, not in the icons.

## Malaysia

### Lotus Desaru Beach Resort & Spa, Johor
- **Property-wide** [LD]:
  - `beach`
  - `water-park` (SPLASH)
  - `pool` (main)
  - `adults-pool`
  - `kids-pool`
  - `spa`
  - `gym` (8 am to 8 pm, free for guests)
  - `restaurant` (8 restaurants)
  - `meeting-halls` (13)
  - `team-building`
  - `mini-golf`
  - `pickleball` (charged extra)
  - `sea-sports`
  - `shop`
  - `smoke-free` (suites, balconies and walkways)
  - `no-pets`
- **Every suite** [LD]:
  - `living-area`
  - `kitchenette` (refrigerator, microwave and kettle; the resort does not allow cooking in suites, so the label must not say "cook")
  - `two-bathrooms`
  - `bathtub`
  - `balcony` (a balcony or sun terrace)
  - `air-conditioning`
  - `tv`
  - `safe`
  - `housekeeping`
  - `buggy`
  - `wifi`
- **Room rows** [LD]:

  | Suite | Size | Beds | Sleeps |
  |---|---|---|---|
  | 1 Bedroom Suite (duplex) | 59 m² | king (twin on request) | 2 adults and 1 child |
  | 2 Bedroom Suite | 78 m² | king and two singles | 4 |
  | 3 Bedroom Suite | 117 m² | king, queen and two singles | 6 |
  | Penthouse | 152 m² | king, queen and two singles | 6 |
  | 4 Bedroom Family Suite | 210 m² | king, queen and four singles | 8 |

  Premier versions of the 1, 2 and 3 Bedroom Suites share the same row, with the label "Premier: newly upgraded".

## Spain

### Torres de Selma, Catalonia
- **Property-wide** [TS]:
  - `natural-pond`
  - `sauna`
  - `treatment-rooms` (Ayurveda)
  - `yoga`
  - `practice-room`
  - `restaurant` (plant-based, one table for 22)
  - `lounge` (four)
  - `library`
  - `terrace`
  - `garden` (37 hectares of woodland and gardens)
  - `digital-detox`
  - `smoke-free` (the whole estate)
  - `adults-only` (18 and over)
- **Never:** `wifi`.
- **Every room** [TS]:
  - `rain-shower`
  - `organic-linen` (organic cotton linen and towels)
  - `toiletries` (natural soaps)
  - `housekeeping`
- **Room rows:** the eight rooms are not named or typed. Five have a `private-entrance`; three are on the first floor of the old building.
- **Open:** [CLIENT: how many guests each room sleeps.]

## Maldives

All four from the resorts' own sheets, supplied by the client on 2026-12-02. None mentions Citrine, and none is wired into `data/` yet (copy only, 2026-12-03).

### Hondaafushi Island Resort, Haa Dhaalu Atoll
- **Property-wide** [HFS]:
  - `restaurant` (Main Restaurant, international buffet)
  - `bar` (Thila Bar)
  - `spa` (Veli Spa)
  - `gym` (the sheet says "fitness room")
  - `diving` (dive instructors; the sheet names no dive centre)
  - `sea-sports` (motorised and non-motorised water sports)
  - `excursions` (fishing, island hopping, dolphin watching, sandbank, snorkelling safari)
- **Never, until confirmed:** `house-reef` (not stated). `pool` is shown (user, 2026-12-03; the resort's own photos show the infinity pool).
- **Every bungalow** [HFS]: `air-conditioning`, `minibar`, `kettle` (tea and coffee making), `tv` (satellite), `telephone`, `safe`, `hair-dryer`.
- **Room rows** [HFS]:

  | Bungalow | Size | Beds | Sleeps |
  |---|---|---|---|
  | Superior Beach Bungalow | 56 m² | not stated | not stated |
  | Deluxe Beach Bungalow | 89 m² | not stated | not stated |
  | Family Bungalow | 138 m² | not stated | not stated |

- **Open:** [CLIENT: beds and guests per bungalow (HF-02).]

### Filitheyo Island Resort, Faafu Atoll
- **Property-wide** [FTS]:
  - `house-reef` (the map marks eight reef exits)
  - `diving` (Werner Lau Diving Centre: SSI, CMAS and PADI courses, Nitrox)
  - `restaurant` (Main Restaurant; Sunset Restaurant & Bar)
  - `bar` (Sunset Restaurant & Bar; Filitheyo Bar)
  - `pool` (the map shows it; the sheet offers poolside dinners)
  - `spa` (Filitheyo Spa)
  - `gym`
  - `sea-sports` (windsurfing, catamaran, canoeing, sailing)
  - `games` (volleyball, table tennis, darts, billiards, board games)
  - `library` (small)
  - `excursions` (fishing, snorkelling trips, honeymoon excursions, island hopping)
- **Every villa** [FTS]: `air-conditioning`, `tv` (satellite), `telephone`, `hair-dryer`, `kettle` (tea and coffee making), `minibar`, `deck` (wooden sundeck with seating), `safe`. The CD player has no icon; it goes in the room text if anywhere.
- **Room rows** [FTS]:

  | Villa | Size | Beds | Sleeps |
  |---|---|---|---|
  | Superior Villa | 56 m² | not stated | not stated |
  | Deluxe Villa | 67 m² | not stated | not stated |
  | Water Villa | 90 m² | not stated | not stated |

- **Open:** [CLIENT: beds and guests per villa (FT-02).]

### Medhufushi Island Resort, Meemu Atoll
- **Property-wide** [MFS]:
  - `infinity-pool` (beside the Malaafaiy Restaurant; the services icons say "outdoor pool")
  - `restaurant` (Malaafaiy, buffet; Alfresco, à la carte)
  - `bar` (The Vilu Bar, over the lagoon)
  - `spa` (over the lagoon; twin treatment suite)
  - `diving` (Werner Lau Diving Centre). **Never `house-reef`:** the booklet says there is none.
  - `sea-sports` (jet ski, wakeboarding, tubes, banana ride, kayaks, paddle boards, windsurfing and sailing courses)
  - `gym` (air-conditioned)
  - `games` (beach volleyball, table tennis, billiards, board games)
  - `excursions` (snorkelling, fishing, deep-sea fishing, island hopping, dolphin watching, honeymoon excursions)
  - `shop` (souvenir shop)
  - `laundry`
  - `wifi` (the booklet does not say free; label it "Wi-Fi" only)
  - `weddings`, `vow-renewals` (no capacities, MF-03)
- **Every villa** [MFS]: `air-conditioning` (individually controlled), `fans`, `minibar`, `kettle` (tea and coffee making), `safe`, `hair-dryer`, `tv` (satellite), `telephone`.
- **Room rows** [MFS]:

  | Villa | Size | Beds | Sleeps | Extra keys |
  |---|---|---|---|---|
  | Semi Detached Beach Villa | 65 m² | king or double | 3 adults, or 2 adults and 1 child | `extra-bed` |
  | Beach Villa | 65 m² | king or double | 3 adults, or 2 adults and 1 child | `extra-bed` |
  | Beach Villa Suite | 178 m² | king or double | 4 adults, or 3 adults and 2 children | `extra-bed`, `bathtub` |
  | Water Villa | 60 m² | king or double | 2 adults | `bathtub` |
  | Lagoon Suite | 152 m² | king or double | 2 adults | `jacuzzi` (indoor) |

  The `bathtub` label reads "Bath and shower"; every type has a shower.

### Canareef Resort Maldives, Addu Atoll
- **Property-wide** [CRS]:
  - `pool` (two pools; one is Olympic-size)
  - `restaurant` (Kilhi Restaurant, buffet; Dhoni Seafood & Bar)
  - `bar` (Meera Bar; Beach Bar; Dhoni Seafood & Bar)
  - `spa` (Canareef Spa)
  - `diving` (dive centre; 25 sites in the atoll)
  - `sea-sports` (water sports, snorkelling)
  - `excursions` (island tours, dolphin cruise, fishing)
  - `gym`
  - `tennis` (tennis court)
  - `games` (table tennis, volleyball court, pool tables)
  - `kids-club`
  - `shop` (gift shop)
  - `event-hall` (one conference hall; no capacity, CR-02)
  - `vow-renewals` (no weddings: the sheet lists vow renewals only)
  - `bicycles`
- **Every villa** [CRS]: `bed-king`, `open-air-bathroom`, `toiletries` (body-care products, bathrobes, slippers, towels), `wifi`, `minibar`, `tv` (smart TV), `safe`, `seating` (lounge sofa), `hair-dryer`, `air-conditioning`, `kettle` (coffee and tea), `telephone`, `deck` (patio with sun loungers).
- **Room rows** [CRS]:

  | Villa | Size | Setting | Sleeps |
  |---|---|---|---|
  | Sunrise Villa | 76 m² | Pebble beach | 1 to 4 |
  | Sunset Beach Villa | 76 m² | Sandy beach | 1 to 4 |
  | Jacuzzi Villa | 97 m² | Sandy beach | 1 to 5 |

  Do not give the Jacuzzi Villa a `jacuzzi` key from its name alone until the client says where the Jacuzzi is (CR-07).
- **Check-in and check-out:** check-in 14:00, check-out 12:00. These go in the policy line, not in the icons.

## Self-check for the build

- Fail the build if a property's list contains a key not in the vocabulary.
- Fail it if Vanya has `spa`, `event-hall` or `meeting-halls`.
- Fail it if Torres de Selma has `wifi`.
- Fail it if Medhufushi has `house-reef`.
