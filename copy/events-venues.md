# Event venues: data spec for the venue cards and the venue finder

Shared by `pages/weddings-and-events.md`, `pages/weddings.md` and `pages/meetings-and-events.md`. The build reads one `eventVenues` list. Cards, the finder, the "At a glance" table and the `EventVenue` structured data all come from it. No page hard-codes a venue, a count or a capacity.

**Rules** (`docs/site-rules.md`, "Weddings, Events and MICE"):
- A card shows **only confirmed facts**. An unconfirmed number is never written; the field stays empty and the card says "Ask us".
- No prices.
- No role line on any card. Role lines belong to the property pages. Torres de Selma never carries one.
- Never say or imply that a venue is outsourced, a partner's, a third party's or not Citrine's.
- Amritha Heritage enquiries go to +91 73567 77862 and crs@citrinehotels.com. Every other venue uses the central desk: +91 73567 77860, 1800 2020 166 (toll free in India), crs@citrinehotels.com.

## Type sketch

```ts
type Occasion = "wedding" | "celebration" | "meeting" | "conference" | "offsite" | "incentive" | "retreat";
type EventVenue = {
  property: Property["slug"];          // reuses the property record: name, place, country, region, photos, URL
  occasions: Occasion[];               // only what the source states
  spaces: { name: string; note?: string; size?: string; capacity?: { label: string; value: number } }[];
  largestConfirmed?: { label: string; value: number };  // drives the guest filter; absent = "Ask us"
  roomsOnSite?: number;                // from the property record where stated
  facts: string[];                     // short, confirmed, card-ready lines
  contact: "amritha" | "central";
  source: string;                      // file in content/ the facts come from
};
```

**Guest filter.** A venue is hidden by the guest filter only when `largestConfirmed` is known and is smaller than the band chosen. A venue with no confirmed figure always stays in the results, marked "Capacity: ask us". So the filter never claims a venue is too small, or big enough, without a number.

**Empty result.** If no card matches, the finder shows the brief panel: "No featured venue fits that yet. Send us the brief and we'll find the right place and arrange it." The button reads **Send your brief**.

## The venues today

Venue order is the site's north-to-south order within each country: India, then Malaysia, then Spain.

### Wave Water Front Resort, Wayanad (India · Kerala)
- **Occasions:** wedding, celebration, retreat, offsite.
- **Facts:** "Hosts weddings, retreats and corporate gatherings"; Karapuzha Lake below the resort; infinity pool; spa; rooms with private balconies.
- **Spaces, capacity, rooms:** none stated → "Ask us".
- **Contact:** central.
- **Source:** the old site's Wave draft pages (`content/`), already used on `pages/stays-wave-water-front-resort-wayanad.md`.
- **Open:** [CLIENT: Wave event spaces (lawn, hall, poolside), seated and standing capacity, in-house catering, rooms for a wedding block.]

### Amritha Heritage, Thiruvananthapuram (India · Kerala)
- **Occasions:** wedding, celebration, meeting, conference.
- **Facts:**
  - Outdoor space for 300 covers.
  - Boardroom for 10.
  - Kohinoor Restaurant & Lounge, 50 covers.
  - The Central Hall and the Cobblestone Courtyard.
  - 5 heritage rooms.
  - In-house catering by Kohinoor.
  - Decorated mandap and bridal preparation on request.
  - 1 km from Thiruvananthapuram Central railway station; 10 km from the airport.
- **Spaces:**

  | Name | Capacity | Note |
  |---|---|---|
  | The Garden Lawn | part of the 300 outdoor covers | under old trees |
  | The Cobblestone Courtyard | part of the 300 outdoor covers | the round forecourt |
  | The Central Hall | [CLIENT] | indoor, lit by courtyards |
  | Kohinoor Restaurant & Lounge | 50 covers | |
  | The Boardroom | 10 | |

- **largestConfirmed:** { "outdoor covers", 300 }.
- **roomsOnSite:** 5.
- **Contact:** amritha (+91 73567 77862, phone and WhatsApp; crs@citrinehotels.com).
- **Source:** `content/external/amritha-heritage.md` (the client update block wins over the brochure).

### Lotus Desaru Beach Resort & Spa, Johor (Malaysia)
- **Occasions:** wedding, celebration, meeting, conference, incentive, offsite. The resort's own site welcomes "incentive groups, small meetings, weddings … family reunions".
- **Facts:**
  - 13 halls, from small meeting rooms to a ballroom with stage lights, an LED screen and a PA system.
  - 793 apartments, suites and penthouses.
  - Beachfront; SPLASH water park; eight restaurants.
  - Team building: treasure hunts, archery, paintball.
  - About 10 to 12 minutes from the Desaru Coast ferry terminal (ferry from Singapore, Thursday to Sunday).
- **Spaces** (sizes from the resort's site; **no capacities are published**):

  | Hall | Size |
  |---|---|
  | Seaview | 58.60 × 24.0 m |
  | Sunflower | 46.90 × 52.10 m |
  | Orchid | 23.60 × 52.10 m |
  | Rose | 23.60 × 52.10 m |
  | Ballroom | 27.7 × 28.5 m (stage lights, LED screen, PA) |
  | Lian Hua | 21.45 × 23.30 m |
  | Bougainvillea | 22.60 × 14.70 m |
  | Thamarai | 23.45 × 14.30 m |
  | Dahlia | 14.30 × 8.20 m |
  | Lavender | 14.60 × 6.40 m |
  | Carnation | 9.10 × 7.10 m |
  | Jasmine | 10.3 × 5.3 m |
  | Lily | 10.3 × 5.3 m |

- **largestConfirmed:** none → "Ask us". Never work out a capacity from a floor area.
- **roomsOnSite:** 793.
- **Contact:** central.
- **Source:** `content/external/lotus-desaru.md`.
- **Open:** [CLIENT: seated capacity of each hall by layout; may Citrine use the resort's photographs?]

### Torres de Selma, Catalonia (Spain)
- **Occasions:** retreat, offsite (leadership and coaching retreats), meeting in the practice room.
- **Facts:**
  - The whole estate can be hired exclusively by a group; the estate considers each request.
  - 8 bedrooms.
  - A practice room above the restaurant.
  - Plant-based meals, Ayurvedic treatments, a pond and a sauna.
  - Help with transfers; about an hour from Barcelona and Reus airports.
  - Adults only (18 and over).
- **Spaces:** Practice room, with no capacity stated.
- **largestConfirmed:** none → "Ask us".
- **roomsOnSite:** 8.
- **Contact:** central.
- **Source:** `content/external/torres-de-selma.md`.
- **Never:** a role line, or any word about how the estate relates to Citrine.
- **Open:** [CLIENT: the largest group the estate can sleep and seat.]

## Not featured (no event fact stated)

**Vanya Holiday Resort is not an events venue:** it has no conference hall and no spa (client, 2026-12-01; recorded in `content/external/vanya-details.md`). The old site was wrong on both. It is not shown as a venue, and no event page mentions it.

Neelagiri Heritage, Anubhav Resort, Le Crown Hotel, Mango Lantern and Vishram Village. None of them has a stated event space. They are not shown as venues; a brief for those places goes through "Send your brief" like any other. [CLIENT: do any of them host events?]

## Structured data

- Each featured venue's property page adds an `EventVenue` node, with `@id` `<property URL>#venue`, `name`, `address` (from the property record) and `containsPlace` for named spaces.
- Add `maximumAttendeeCapacity` **only** from `largestConfirmed`, and only where it means attendees. Today that is Amritha Heritage, at 300, the outdoor figure.
- The hub and the two child pages list the venues in an `ItemList` that points to those `@id`s.
