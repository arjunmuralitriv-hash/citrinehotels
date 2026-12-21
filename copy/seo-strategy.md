# SEO strategy: Citrine Hotels and Resorts

Written 2026-11-30 for the new Next.js site. Read with `naming.md` (the spelling of every name) and `client-questions.md` (the facts we still need).

**Brand scope (revised 2026-11-30, `docs/site-rules.md`).** Citrine is a hotel group in three countries: India (seven properties in Kerala), Malaysia (Lotus Desaru Beach Resort & Spa) and Spain (Torres de Selma, in Catalonia). Counts like these live in the data, never in page copy. Brand-level pages (home, `/stays/`, Our Story, Our Team, Contact, Travel Trade, the owners page) and the organisation's structured data target the brand and group terms and name no state or count. The Kerala-wide demand is kept, not dropped: it moves to a region page, `/stays/india/kerala/`, and to region sections inside the business pages. Property pages and guides keep Kerala and their place names, because there they are facts and they are what people type. See "Countries, regions and URLs" below.

## How this was worked out, and its limits

- **No paid keyword tool was used.** There are no search volumes, difficulty scores or click estimates in this file. Every ranking of terms below is reasoned judgement: how specific the term is, how closely it matches what the property really offers, who ranks for it today, and whether a small independent site can win it.
- **Live results were read with web search on 2026-11-30** (US-based search index, so Indian local packs and Google Maps results were not visible). For each main term I looked at who ranks and what their pages cover. A summary of what I saw is in "What the live results show" below.
- **Re-check from India before launch.** Run each primary term in an incognito window from Kerala, Bengaluru and Chennai, and note the map pack. That will show the Google Business Profile competition, which this research could not see.

## Who the site has to win

| Audience | What they search for | What makes them enquire |
|---|---|---|
| Families and couples from Kochi, Kozhikode, Thiruvananthapuram, Bengaluru, Chennai, Mumbai | Place plus stay ("resorts in Vagamon"), place plus feature ("lake view resort Wayanad", "resort in Kollam with swimming pool"), and trip planning ("Wayanad trip from Bangalore") | Seeing the view, the pool and the room, knowing it suits children or a couple, and a fast human answer on WhatsApp or the phone |
| Wellness and nature travellers | "ayurveda resort Varkala", "jungle resort Nelliyampathy", "things to do in Nelliyampathy" | Concrete detail (the Ayurveda centre, the birdsong, the boat to Kappil), proof (Vanya's awards), and calm |
| Business travellers | "hotel near Calicut railway station", "hotel in Vagamon" | Location in one line, and a quick confirmation |
| Corporate offsite planners | "corporate offsite resorts Kerala", "team outing resorts Kerala" | Capacity, rooms, hall, AV, food and transfers on one page, and one person who answers. **Most of these facts are missing; see `client-questions.md`.** |
| Wedding and event planners | "destination wedding venues Kerala", "small wedding venue Wayanad" | Setting, capacity, catering, rooms for guests, and photos of real events. **Also mostly missing.** |
| Travel agents and tour operators | Agents rarely search; they arrive from a referral, LinkedIn or a trade fair and need a page that answers "can I sell this?" | One contract for several properties, agent rates, fast confirmations, and photo and fact sheets |
| Hotel and resort owners (proposal) | "hotel management company Kerala", "resort management company Kerala" | Proof that Citrine already runs properties well, and a clear description of what it would take on |

## What the live results show

- **Property and place terms are owned by the online travel agencies and aggregators.** For "lake view resort Wayanad Karapuzha", "resorts in Vagamon for family", "resort in Kollam with swimming pool" and "hotels near Calicut railway station", the first results were Booking.com, Expedia, Hotels.com, Trip.com, ixigo, MakeMyTrip and Holidify list pages. A property's own site rarely ranks above them for the broad term ("resorts in Vagamon"). It can rank for the **narrower, feature-led term** and for its **own name**, and it can win the **Google Maps pack** through a complete Google Business Profile.
- **Karapuzha is a crowded micro-market.** Several lakeside resorts near Karapuzha Dam rank (Casa Lake View, Lakerose, Karapuzha Village Resort, Ann' and Tom's Lake View). Wave Water Front Resort has to win on its specific facts: the **infinity pool over the lake**, Ambalavayal, and the walk to Edakkal Caves country.
- **Nelliampathi has few resorts and thin pages.** Results were list articles (Thrillophilia, TravelTriangle, Housing.com, Holidify) and guides (Onmanorama, Outlook Traveller, Kerala Tourism). One list already names "Vanya Jungle Resort". This is the **best chance on the whole site** for a property page and a guide to rank on page one, because the competition is thin and Vanya has the only third-party awards in the portfolio.
- **Search spelling of Nelliampathi varies**: "Nelliyampathy" (Kerala Tourism, most guides), "Nelliampathy" and "Nelliampathi" (Wikipedia, the postal address). Google treats these as near-equivalents, but the title tag of the Vanya page and the guide should carry the most-searched spelling once (see `naming.md`).
- **"Hotels near Calicut railway station"** results were a Booking.com landmark page and individual hotel listings. ixigo already lists "Neelagiri Heritage by Citrine" for this query. A strong own page plus a Google Business Profile with the station in the description can compete.
- **Varkala Ayurveda** results were crowded with dedicated Ayurveda retreats (Amantrhit, Kshetra, Krishnatheeram, Eden Garden). Vishram Village should not claim to be an Ayurveda retreat; it is a lakeside village stay **with** an Ayurveda centre and a yoga centre. The winnable angle is **"lakeside stay near Varkala with Ayurveda"** and **Kappil**, where few resort pages compete.
- **Corporate offsite results** were vendor lists (MakeMyTrip myBiz, VenueLook, Spalba) and big-brand pages (Leela, Abad, Club Mahindra). They rank because they state capacities and packages. Citrine's page will not rank until it carries real capacity and package facts.
- **Destination wedding results** were Kerala Tourism's wedding brochure and property list, Leela, TravelTriangle and WedMeGood. Kerala Tourism runs a "Wedding Properties" listing; getting the properties listed there is worth more than any on-page change.
- **"Hotel management company Kerala"** results were thin: Dimora, KTDC, directory listings. An honest, specific owners page can rank here.
- **Guides**: the "things to do / how to reach / best time" questions for Nelliyampathy, Vagamon, Wayanad and Kappil are answered today by Holidify, TravelTriangle, MakeMyTrip, Onmanorama and Kerala Tourism. Their pages are generic. A guide written from the property, with honest local detail and a clear "where to stay" section, can earn long-tail traffic and links.

## Recommended site structure and URL slugs

All slugs are lowercase, hyphenated, without dates, and end in a trailing slash (pick one convention in `next.config.ts` and redirect the other).

```
/                                          Home
/stays/                                    All stays (group overview, every region)
/stays/india/kerala/                       Region: Kerala (India has one region, so /stays/india/ 302s here)
/stays/lotus-desaru-beach-resort/          Lotus Desaru Beach Resort & Spa (Malaysia)
/stays/torres-de-selma-catalonia/          Torres de Selma (Catalonia, Spain)
/stays/wave-water-front-resort-wayanad/    Wave Water Front Resort
/stays/neelagiri-heritage-calicut/         Neelagiri Heritage
/stays/vanya-nelliampathi/                 Vanya Holiday Resort
/stays/anubhav-resort-munnar/              Anubhav Resort
/stays/le-crown-hotel-vagamon/             Le Crown Hotel
/stays/mango-lantern-kollam/               Mango Lantern
/stays/vishram-village-varkala/            Vishram Village
/stays/amritha-heritage-thiruvananthapuram/ Amritha Heritage
/weddings-and-events/                      Weddings, Events and MICE (hub)
/weddings-and-events/weddings/             Weddings
/weddings-and-events/meetings/             Meetings, conferences and incentives (MICE)
/travel-trade/                             Travel Trade
/hotel-management/                         For hotel and resort owners (PROPOSAL)
/our-story/                                Our Story
/our-team/                                 Our Team (leadership)
/contact/                                  Contact and enquiry
/journal/                                  Journal index
/journal/nelliampathi-travel-guide/        Guide
/journal/bangalore-to-wayanad-weekend/     Guide
/journal/kappil-beach-varkala-guide/       Guide
/journal/things-to-do-in-vagamon/          Guide
```

Why `/stays/` and not `/destinations/`: one property per place, so a destination page and a property page would compete for the same place term. Each property page is the page for its place. If Citrine later has two properties in one place, add `/destinations/<place>/` then.

Why property URLs are flat (`/stays/<property-place>/`, not `/stays/india/kerala/<property-place>/`): see "Countries, regions and URLs" below.

Why the place is in each property slug: it is the second word people type, and it keeps the URL meaningful when shared on WhatsApp.

### Redirects from the current site (301)

| Old URL | New URL |
|---|---|
| `/directory/business/lotus-desaru-beach-resort-spa/`, `/single-location/malaysia/` | `/stays/lotus-desaru-beach-resort/`  |
| `/directory/business/torres-de-selma-eco-wellness-resort/` | `/stays/torres-de-selma-catalonia/` |
| `/vanya/`, `/vanya`, `/directory/business/vanya-holiday-resort/`, `/vanya-holiday-resort-nelliampathy-a-hidden-nature-retreat-in-kerala/` | `/stays/vanya-nelliampathi/` (the blog post's content is folded into the property page and the guide) |
| `/directory/business/wave-water-front-resort/`, `/new/`, `/new1/` | `/stays/wave-water-front-resort-wayanad/` |
| `/directory/business/neelagiri-heritage/` | `/stays/neelagiri-heritage-calicut/` |
| `/directory/business/anubhav-resort/` | `/stays/anubhav-resort-munnar/` |
| `/directory/business/le-crown/` | `/stays/le-crown-hotel-vagamon/` |
| `/directory/business/mango-lantern/` | `/stays/mango-lantern-kollam/` |
| `/directory/business/vishram-village/`, `/vishram-village/`, `/discover-coastal-relaxation-at-vishram-village-varkala/` | `/stays/vishram-village-varkala/` |
| `/?at_biz_dir=<slug>` | the matching property page (handle in middleware, since it is a query string on `/`) |
| `/all-listings/` and every `/single-location/…` archive | `/stays/` |
| `/rooms/` | `/contact/` |
| `/blog/` | `/journal/` |
| `/why-citrine-hospitality-is-redefining-luxury-travel-experiences-in-india/` | `/stays/` |
| `/our-story/`, `/contact/`, `/gallery/`, `/testimonial/`, `/team/` | `/our-story/`, `/contact/`, `/stays/`, `/our-story/`, `/our-team/` (`/team/` is theme demo with placeholder people: redirect it instead of 410 so the URL lands on the real team) |

Return **410 Gone** (not a redirect) for the theme demo and plugin pages listed in `content/REPORT.md`: `/home-2/`, `/home-3/`, `/about/`, `/service/`, `/project/`, `/pricing/`, `/sample-page/`, `/sample-page-2/`, `/shop/`, `/cart/`, `/checkout/`, `/my-account/`, `/dashboard/`, `/add-listing/`, `/sign-in/`, all `-2` duplicates, `/bookora_template/…`, author and date archives. Redirecting junk to the homepage tells Google nothing; 410 removes it faster.

Amritha Heritage is now in the portfolio (client brochure, 2026-12-01): its old URL `/directory/hotels/amritha-heritage-trivandrum/` (and `/amritha-heritage-trivandrum/`) 301s to `/stays/amritha-heritage-thiruvananthapuram/`. Lotus Desaru and Torres de Selma are now in the portfolio (`docs/site-rules.md`, "International properties") and redirect as above.

The draft URL `/corporate-offsites/` (never live, but linked in earlier drafts) 301s to `/weddings-and-events/meetings/` (2026-12-01).

## Countries, regions and URLs

The portfolio is organised country, then region, then property (`docs/site-rules.md`). Each property record carries `country` and `region`; country and region records carry `slug`, `name` and one intro line.

**Chosen scheme: geography pages nested, property pages flat.**

| Page type | URL | Exists when |
|---|---|---|
| Group overview | `/stays/` | always |
| Country | `/stays/<country>/` | the country has two or more regions with properties, or two or more properties that are not in a region page |
| Region | `/stays/<country>/<region>/` | the region has two or more properties |
| Property | `/stays/<property-name-place>/` | always |

A geography URL with only one child is not a page: it 302-redirects to that child, it is not linked, and it is left out of breadcrumbs and the sitemap. Today that gives `/stays/india/kerala/` (seven properties) as the only geography page; `/stays/india/` → `/stays/india/kerala/`, `/stays/malaysia/` → the Lotus Desaru page, `/stays/spain/` → the Torres de Selma page. When a second property or region appears, the 302 is replaced by a real page; nothing else changes.

Why not `/stays/india/kerala/wave-…/` for properties too, as the hierarchy suggests:
- **Nothing ever has to move.** Facts about where a property is can turn out wrong: Torres de Selma's old listing put its pin in Kerala, though the property is in Catalonia. With nested property URLs, correcting a country or splitting a region means 301-redirecting every property under it, and redirects lose a little ranking each time. With flat property URLs, the geography is a field in the data and in the breadcrumb, and the URL is permanent.
- **Search engines read the hierarchy from breadcrumbs, not folders.** `BreadcrumbList` markup (Home → Stays → Kerala → Wave Water Front Resort) is what Google shows under the result instead of the URL path, so nesting buys no visible benefit.
- **The words that matter are already in the slug.** The property slug carries the property name and its place ("wayanad", "varkala"); a folder repeating "india/kerala" adds length to every link shared on WhatsApp and no ranking value.
- **No thin pages.** A country page for one property (Spain, Malaysia) would be a page with one card competing with the property page for the same name. The "exists when" rule prevents that.

How a new country or region slots in, with no rework:

| Layer | Today | A second property in Malaysia (example) |
|---|---|---|
| URL | `/stays/malaysia/` 302s to Lotus Desaru | `/stays/malaysia/` becomes a country page (or `/stays/malaysia/johor/` if both are in Johor); property URLs unchanged |
| Keyword map | Lotus Desaru owns its name only | the country page owns "{country} resorts by Citrine" style terms only if live results show they are winnable; property rows follow the place-plus-stay pattern |
| Home, `/stays/`, footer, contact form | one block per country, built from data | a card is added to the Malaysia block; no copy is rewritten |
| Travel Trade, owners page | one section per region where trade or management is confirmed | a section is added; page primary terms are region-neutral |
| Breadcrumbs | Home → Stays → Lotus Desaru | Home → Stays → Malaysia → each property |
| Internal links | `/stays/` → geography page → properties; properties → their geography page and two neighbours in the same region | the same |
| Counts | `{count:<region>}`, `{count:all}` from data | the same tokens |
| Google Business Profile | one per property | one per property |

**Weddings, Events and MICE (2026-12-01).** The client gave the go-ahead: MICE is a major vertical, and Citrine plans events wherever the client needs them, with its own places as featured venues (`docs/site-rules.md`). The two old drafts are replaced by a hub and two child pages, whose titles and H1s now name Kerala, Malaysia and Spain or "and beyond". The Kerala term stays as the primary on each page because that is where searchers are and where most venues are, while every page also sells "send your brief" for anywhere. Hub: "event venues in Kerala". Weddings: "wedding venues in Kerala", with Trivandrum (Amritha Heritage) as the strongest secondary, since it is the only venue with full wedding facts. Meetings: "MICE in Kerala", with MICE Malaysia and conference venue Trivandrum as secondaries. If a venue opens in another region, add a section for it; the URLs never change.

Earlier note, kept for the record: **Not yet region-neutral: Weddings and Events, Corporate and Offsites.** Their primary terms ("destination wedding venues in Kerala", "corporate offsite resorts in Kerala") stay because every confirmed venue is in Kerala today (Torres de Selma, in Catalonia, can be hired exclusively for retreats, but states no capacity and does not sell itself as a business venue) and that is how planners search; moving them to a generic term ("destination wedding venues") would trade a winnable term for one owned by national brands and listing sites. The cost: if a second region gets event venues, these two pages' title, H1 and first paragraph must be rewritten and the Kerala copy moved to a region section or `/weddings-and-events/kerala/`. That is a decision for the project lead and client (`client-questions.md`, whole group, question 17).

## Keyword map

One primary term per page. No two pages share a primary term, and secondary terms do not repeat a primary term elsewhere. Brand-level pages (home, `/stays/`, Our Story, Our Team, Contact, Travel Trade, owners) carry no state name in their primary term, title, meta description or H1; `tools/check_copy.py` checks both rules. Intent: **T** transactional (ready to enquire), **C** commercial (comparing), **I** informational, **N** navigational (looking for Citrine).

Ranking of priority (1 = work on first) is my judgement of how winnable the term is multiplied by how close it sits to an enquiry.

| Page | Primary term | Intent | Secondary terms | Priority |
|---|---|---|---|---|
| Home `/` | Citrine Hotels and Resorts | N | Citrine Hotels, Citrine Hospitality, Citrine resorts, Citrine hotel group | 2 |
| All stays `/stays/` | Citrine hotel locations | N | Citrine Hotels properties, Citrine resorts list, where are Citrine hotels | 5 |
| Region: Kerala `/stays/india/kerala/` | hotels and resorts in Kerala | C | resorts in Kerala, Kerala hill station resorts, Kerala nature resorts, where to stay in Kerala, Citrine Hotels Kerala | 4 |
| Wave | lake view resort in Wayanad | T | resort near Karapuzha Dam, Ambalavayal resort, Wayanad resort with infinity pool, resort near Edakkal Caves | 1 |
| Neelagiri Heritage | hotel near Calicut railway station | T | heritage hotel in Kozhikode, Calicut hotel for business stays, Neelagiri Heritage Calicut | 1 |
| Vanya | jungle resort in Nelliampathi | T | resorts in Nelliyampathy, Nelliyampathy resort with pool, Vanya Holiday Resort, best jungle resort Kerala award | 1 |
| Anubhav | tea plantation resort in Munnar | T | valley view resort Munnar, Devikulam resort, Munnar resort for couples | 3 |
| Le Crown | hotel in Vagamon | T | Vagamon stay for families, Vagamon hotel for business travellers, Le Crown Vagamon | 3 |
| Mango Lantern | family resort in Kollam | T | resort in Kollam with swimming pool, resort near Ashtamudi Lake, Kollam stay near Varkala | 2 |
| Vishram Village | lakeside resort near Varkala | T | Varkala stay with Ayurveda, resort near Kappil beach, Edava resort, yoga stay Varkala | 1 |
| Amritha Heritage | heritage hotel in Trivandrum | C | heritage wedding venue Trivandrum, wedding venue in Thycaud, small wedding venue Thiruvananthapuram, hotel near Trivandrum Central railway station, Amritha Heritage, Kohinoor restaurant Thycaud, Essenden Bungalow | 2 |
| Weddings, Events and MICE (hub) | event venues in Kerala | C | event planners in Kerala, wedding and conference venues Kerala, event venues in Trivandrum, MICE Kerala, MICE Malaysia, retreat venue Spain | 2 |
| Weddings | wedding venues in Kerala | C | wedding venues in Trivandrum, heritage wedding venue Trivandrum, destination wedding Kerala, engagement venue Trivandrum, small wedding venue Kerala, lakeside wedding venue Wayanad, beach wedding Desaru | 2 |
| Meetings (MICE) | MICE in Kerala | C | corporate offsite Kerala, conference venue Trivandrum, boardroom in Trivandrum, team offsite Kerala, MICE Malaysia, incentive trip Malaysia, conference venue Desaru, company retreat Spain | 2 |
| Travel Trade | hotel trade rates for travel agents | C | Kerala hotels for travel agents (in its Kerala region section), tour operator hotels Kerala, Kerala DMC hotel partner, hotel group for tour operators | 4 |
| Owners (proposal) | hotel management company | C | hotel management company in Kerala (in its region section), resort management company Kerala, hotel operator Kerala, hotel management contract | 3 |
| Our Story | Citrine Hospitality Ventures | N | Citrine Hospitality Ventures Pvt Ltd, about Citrine Hotels and Resorts, hospitality management company Trivandrum | 5 |
| Our Team | Citrine Hotels leadership team | N | Prasad Manjali, Ashwadh Prasad, Smitha Prasad, Samson Benedict, Citrine Hotels directors | 5 |
| Contact | Citrine Hotels contact number | N | Citrine Hotels WhatsApp, Citrine Hotels enquiry, crs citrinehotels | 2 |
| Guide: Nelliampathi | things to do in Nelliyampathy | I | Nelliyampathy travel guide, how to reach Nelliyampathy, best time to visit Nelliyampathy, Seetharkundu viewpoint | 1 |
| Guide: Wayanad | Bangalore to Wayanad weekend trip | I | Wayanad 2 day itinerary, Edakkal Caves timings, Karapuzha Dam | 2 |
| Guide: Kappil | Kappil beach Varkala | I | Kappil backwaters, Kappil boating, quiet beaches near Varkala | 2 |
| Guide: Vagamon | things to do in Vagamon | I | Vagamon meadows, Vagamon pine forest, best time to visit Vagamon | 3 |
| Lotus Desaru | Lotus Desaru Beach Resort | N | Lotus Desaru Beach Resort and Spa, family suites in Desaru, Desaru resort with water park, Desaru beach resort near Singapore, Kota Tinggi beach resort | 6 |
| Torres de Selma | Ayurveda retreat in Catalonia | C | Torres de Selma, panchakarma retreat in Spain, Ayurveda retreat near Barcelona, retreat venue in Catalonia for exclusive hire, Aiguamúrcia, El Pla de Manlleu | 4 |

**Little chance of ranking: Desaru.** Live results (2026-11-30): the resort's own name is answered by online travel agencies (Booking.com, Agoda, Trip.com, Hotels.com, Expedia's brands, Traveloka, Priceline), and the resort's own reservations email appears on those listings. Generic terms ("family resorts in Desaru", "Desaru beach resort") go to OTA lists, Singapore and Malaysian family-travel blogs, and the Desaru Coast resorts of global brands (Anantara, Westin, Hard Rock, Mandarin Oriental's The Sireya), with Lotus Desaru mentioned as the budget pick. Citrine's page cannot win either. The realistic aim is a correct page for guests who already know Citrine, reached from `/stays/` and the trade page. The resort also has its own official site, lotusdesaru.com, with its own booking engine, which will hold first place for its name. Citrine's page should not compete with it: it links to it (`sameAs`) and serves Citrine's own audience, guests from India especially, for whom the Indian restaurant (Lotus Spices) and the Abhyanga and Shirodhara treatments at the spa are real, specific reasons to choose it. A later check (2026-11-30) of water park and Singapore-ferry searches found the same picture: Singapore family blogs and guides lead, Hard Rock and Westin are named first for water parks, and Lotus Desaru is mentioned for its own splash park. Priority 6 = below every Kerala page.

**Torres de Selma: a real chance, with one rival that is the property itself.** Live results (2026-11-30): "Ayurveda retreat Spain" and "panchakarma retreat Spain" go to retreat marketplaces (BookRetreats, Retreat.guru) listing retreats in Mallorca, Alicante and Andalusia. "Ayurveda retreat Catalonia" or "Tarragona" shows marketplace category pages with no dedicated Ayurveda retreat in the province. So the regional term is open, and the page owns it: "Ayurveda retreat in Catalonia" (priority 4). Two cautions:
- **The property's own site, torresdeselma.com, targets the same searches** (its home page title is "Ayurveda Retreat Spain") in English, Spanish and Catalan. It will outrank Citrine for the property's name. Citrine's page should not try to beat it: link to it (`sameAs` in the structured data) and aim for the regional and Kerala-connected terms. The spelling of the property name is a secondary term only.
- **Exclusive-hire searches** ("retreat venue Catalonia") are crowded with venue marketplaces (Naboo, Giggster, Retreat.guru) and other masías and castles near Barcelona and Girona. Secondary only.

**Question searches to answer in FAQ blocks** (seen in "People also ask"-style headings on the ranking guides): How far is Edakkal Caves from Ambalavayal? Is Kappil beach safe for swimming? What is the best time to visit Nelliyampathy? How do I reach Nelliyampathy from Palakkad? Is Vagamon good for a family trip? How far is Ashtamudi Lake from Kollam? Each answer appears once only, on the page that owns it.

## On-page rules for every page

- Primary term in: title tag, H1 (as natural words, not a string), the first paragraph, and one H2 or H3. After that, write for the reader.
- Title tag ≤ 60 characters, brand at the end only when there is room (" | Citrine").
- Meta description 140–160 characters, with one concrete fact and one reason to enquire.
- One H1 per page. The current homepage has three.
- Every image gets alt text describing what is in it, not the keyword. Suggestions are in each page file; the photographer's real subject wins.
- No "luxury", "world-class" or "Responsible Hospitality" (unsubstantiated; see `research/citrine-brief.md`).

## Internal linking plan

- **Hub, geography, spokes.** `/stays/` links to each geography page that exists and to every property card. The region page (`/stays/india/kerala/`) links to every property in it. Every property page links up to its geography page where one exists and to `/stays/` (breadcrumb Home → Stays → Kerala → Property; Home → Stays → Property for Lotus Desaru and Torres de Selma) and to **two neighbours** in the same region, chosen for a real reason a guest would care about:
  - Wave ↔ Vanya (forest and lake, both north and central hills)
  - Anubhav ↔ Le Crown (both tea and hill country in Idukki)
  - Vishram Village ↔ Torres de Selma (both offer Ayurveda: an Ayurveda centre near Varkala, a full Ayurveda retreat in Catalonia, whose owners credit a Kerala healer; the one cross-country pair with a reason a guest cares about)
  - Amritha Heritage ↔ Vishram Village (Thiruvananthapuram is where most guests fly in for the south coast: a city night, then the lake; no distance is stated until the client gives one)
  - Vishram Village ↔ Mango Lantern (both on the Kollam–Varkala side of the south coast; Mango Lantern's listing puts Varkala Cliff 31 km away)
  - Neelagiri Heritage ↔ Wave (Calicut is a common way in to Wayanad)
- **Guides link down to one property each**, with the property name as anchor text once in the "Where to stay" section, and once in the closing call to action:
  - Nelliampathi guide → Vanya
  - Wayanad guide → Wave (and Neelagiri Heritage as the overnight stop if arriving by train in Calicut)
  - Kappil guide → Vishram Village (and Mango Lantern for families wanting a pool)
  - Vagamon guide → Le Crown
- **Property pages link up to the guide** for their place ("Planning the trip? Read our Nelliampathi guide").
- **Event pages** (hub, Weddings, Meetings) link to the featured venues in `events-venues.md`: Amritha Heritage, Wave, Lotus Desaru and Torres de Selma (not Vanya: no conference hall, client 2026-12-01). Each of those property pages links back to the hub, or to the matching child page. Properties with no stated event space are not linked as venues. Amritha Heritage ↔ Weddings is the strongest pair: it carries the only full wedding facts.
- **Our Story ↔ Our Team.** Our Story names the CEO and links to Our Team ("Meet the leadership team"); Our Team links back ("Read our story"). Our Story owns the company term; Our Team owns the people's names, so searches for a director's name land on Our Team. Both are in the footer under Company. Our Team also links out to the stays and business pages, and to the owners page once approved (an owner deciding on an operator will want to see who runs it).
- **Owners page** is linked only from the footer, Our Story and Our Team, and links to Our Team in its "Who we are" section. It is not in the main navigation: guests should not see it while choosing a holiday.
- **Contact** is linked from every page through the enquiry button and footer. Every enquiry button passes the property as a parameter so the form is prefilled (the property name in a query parameter is not personal data).
- **International properties**: Lotus Desaru has no neighbour links, since no other property is near it and pairing it with a Kerala resort gives a guest no reason to follow the link. Torres de Selma links to Vishram Village for the shared Ayurveda (above). They are linked from `/stays/`, the homepage grid and the contact form only, and from Travel Trade once trade terms for them are confirmed.
- **Anchor text**: the property name or the place plus what it is ("our resort on Karapuzha Lake"), never "click here".

## Local SEO

### Google Business Profile, one per property
1. **Claim or create one profile per property** (one for every property in the data), plus one for the Trivandrum office only if it receives visitors (otherwise set it as a service-area business, or do not create one). For Lotus Desaru, a Google profile almost certainly exists already: claim it rather than creating a second one, and set its website link to the Citrine page. For Torres de Selma, a profile may already exist under the owners: claim or link it at Partida Torres de Selma s/n, 43714 El Pla de Manlleu, never at the old Kerala pin.
2. **Use the exact names in `naming.md`.** The profile name is the property's real-world name only: "Wave Water Front Resort", not "Wave Water Front Resort - Best Lake View Resort in Wayanad". Keyword-stuffed names get profiles suspended.
3. **Primary category**: Resort hotel (Wave, Vanya, Anubhav, Mango Lantern, Vishram Village), Hotel (Le Crown, Neelagiri Heritage). Secondary: Wedding venue or Conference centre **only** where the client confirms the facility.
4. **Address**: the full postal address with PIN code. Today only Vanya has one on the site ("Ranimedu Estate, Pulayanpara, Nelliampathi, Muthalamada North, Kerala 678508"). The other six show "Wayanad, Kerala, India", "Neelagiri Heritage, Kozhikode Kerala", "Munnars, Devikulam…", "Le Crown Hotel Vagamon", "mango lantern" or nothing. **Get all six from the client.**
5. **Phone**: a property-specific number if one exists, otherwise the central reservations number. Pick one per property and use the identical number on the website, the profile, and every listing (OTA, Kerala Tourism, JustDial, TripAdvisor).
6. **Website link** to the property page (`/stays/<slug>/`), not the homepage, with UTM tags (`?utm_source=google&utm_medium=organic&utm_campaign=gbp`) so enquiries from Maps can be counted.
7. **Pin**: check that the pin matches the coordinates on the current site's "Get Directions" link (listed in each page file's structured data).
8. **Photos**: at least 10 per property, real and recent: exterior, rooms, pool, dining, the view.
9. **Reviews**: ask every departing guest for a review by WhatsApp with the profile's short review link. Reply to every review, good and bad, within a few days.
10. **Attributes and amenities**: tick only what the property has, matching the page.

### NAP consistency (name, address, phone): what the current site gets wrong
From `content/REPORT.md`:
- Names vary by page ("Wave Water Front Resort-Wayand", "The Wave Lakeview Resort & Spa by Citrine", "Le Crown Hotel Vagamon-Munnar"). Fixed in `naming.md`.
- The toll-free number is written two ways ("1800 2020 166" and "18002020166"). Use **1800 2020 166** in text and `tel:18002020166` in links.
- No phone or email is clickable. Every number on the new site is a `tel:` link and the email a `mailto:` link.
- Two different Instagram handles (`citrine_hospitality` and `citrinehotels`). The client must choose one.
- The company has no street address, only "Trivandrum Kerala". The Organization structured data and the Contact page need one.
- No property has its own phone number. If properties do have front-desk numbers, they should go on their pages and profiles.

### Other listings worth claiming (by judgement, no paid data)
- **Kerala Tourism**: the "Where to stay" directory and, if any property qualifies, the destination-wedding "Wedding Properties" list.
- **TripAdvisor** and **Google Travel**: claim each property; the free "business listing" lets you add the official site link.
- **OTA content**: make the descriptions on Booking.com, MakeMyTrip, Goibibo and Agoda match the facts and names on the new site. An OTA currently describes Le Crown differently from the site; see `client-questions.md`.

## Technical notes for the developer
- Each page file lists the structured data types and fields. Output as JSON-LD in the page `<head>`.
- Use `Resort` (schema.org) for resorts and `Hotel` for hotels; both are `LodgingBusiness`. Add `containedInPlace` with the town, `geo` with the coordinates, `parentOrganization` pointing to the Organization node on the homepage (`@id: https://citrinehotels.com/#organization`).
- Do not output `starRating` from the site's own "4-star" wording unless the client confirms it is an official classification (Ministry of Tourism, India). A self-description is not a rating.
- Do not output `aggregateRating` or `review` until the site shows real reviews with their source. Google does not allow self-serving review markup for hotels written by the hotel.
- `FAQPage` markup: Google shows FAQ rich results only for some government and health sites now, but the markup still helps other search and AI tools read the answers. Keep it, and keep the answers visible on the page.
- Generate `sitemap.xml` from the content files; leave out `/hotel-management/` until the client approves it.
- One canonical domain. The current site serves `https://citrinehotels.com/`; the task brief says `www.citrinehotels.com`. Pick one and 301 the other (client question).
- `hreflang` is not needed while the site is English only. If Spanish or Malay pages are added for the international properties, add `hreflang` then.

## Measuring it
- Google Search Console for queries and pages, from launch day (verify the domain property before the switch so the old URLs' data carries over).
- Count enquiries by source: form (with the page it came from), WhatsApp click, phone click. These are events, not page views.
- Review the primary terms monthly for the first six months. Rewrite a page's title and first paragraph if it has impressions but few clicks.
