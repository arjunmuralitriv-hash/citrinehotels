# copy/: website copy for Citrine Hotels and Resorts

Search-led sales copy for the new site, for guests (families, couples, weekenders, wellness and nature travellers) and for businesses (corporate planners, wedding and event planners, travel agents, and hotel owners). Written 2026-11-30. Facts come from `content/` (the capture of the current site). Place facts in the guides come from web research, named at the top of each guide.

## What is in this folder

| File | What it is |
|---|---|
| `seo-strategy.md` | Who searches for what, what the live results look like, the keyword map (one primary term per page), site structure and URL slugs, 301/410 redirects from the old site, internal linking plan, local SEO and Google Business Profile plan, and technical notes. |
| `naming.md` | The one spelling to use for every company, property and place name, and for labels ("Enquire", never "Book now"). |
| `client-questions.md` | Every fact we need from the client, grouped by property. Each `[CLIENT: …]` in the pages maps to a question here. ★ marks the ones that hold back sales and search the most. |
| `pages/home.md` | Homepage, in the section order of `research/homepage-flow.md`, with three hero headline options. |
| `pages/stays.md` | All stays: the group overview at `/stays/`, every region and property, generated from the data. |
| `pages/region-kerala.md` | Region page `/stays/india/kerala/`. Owns the Kerala-wide terms ("hotels and resorts in Kerala"). A second region gets a copy of this file. |
| `pages/stays-*.md` | One page per property: eight in Kerala (Amritha Heritage added 2026-12-01 from the client's brochure; role line "An associated property of Citrine Hotels and Resorts"), plus Lotus Desaru Beach Resort & Spa (Malaysia) and Torres de Selma (Catalonia, Spain). Both say "An associated property of Citrine Hotels and Resorts" (client, 2026-12-01), as Amritha Heritage does. Both pages are written from each property's own website (`content/external/torres-de-selma.md`, `content/external/lotus-desaru.md`). |
| `pages/weddings-and-events.md` (hub), `weddings.md`, `meetings-and-events.md`, `travel-trade.md` | Business pages. The three event pages (2026-12-01) replace the old Weddings and Corporate drafts; `corporate-offsites.md` is gone and its URL 301s to `/weddings-and-events/meetings/`. Their venue cards come from `events-venues.md`. |
| `verify-register.md` | Every unconfirmed or conflicting claim, one row each, with an ID written inline in `pages/` (e.g. `[V-01]`), a status (UNCONFIRMED, DISCREPANCY, OLD SITE ONLY, MISSING), the sources, and the question for the client. The checker fails on an inline ID with no row. |
| `amenities.md` | Data source for the amenity icon panels: property-wide and per-room amenities with short icon keys, confirmed facts only, each with its source. |
| `events-venues.md` | Data spec for the event venue cards, the venue finder and `EventVenue` structured data: confirmed facts only. |
| `pages/hotel-management.md` | For hotel and resort owners. **A proposal: the client must approve it before it goes live.** |
| `pages/our-story.md`, `our-team.md`, `contact.md` | Company, leadership team and contact pages. Our Team carries only the four names and titles the site states, with a bio placeholder for each. |
| `pages/journal-*.md` | Four guides: Nelliampathi, a Bengaluru–Wayanad weekend, Kappil beach near Varkala, and Vagamon. Each links to the property there. |
| `tools/check_copy.py` | Self-check: title tags 30–60 characters, meta descriptions 140–160, primary term in title, H1, first paragraph and one subheading, no two pages with the same primary term, no typed "seven", no state name in a brand-level page's primary term, title, meta or H1, no banned words ("luxury", "world-class", "Responsible Hospitality", "Book now", "Check availability", the template stats). Run `python copy/tools/check_copy.py copy/pages`; it currently reports 0 pages with issues. |

## How each page file is laid out

1. **A note** on where its facts come from and what was left out on purpose.
2. **A table** with URL slug, primary term, secondary terms, title tag (with its character count), meta description (with its count) and H1.
3. **BODY**: the copy in page order. `##` is an H2, `###` an H3. Lines such as "Eyebrow:", "Filters:" and form field lists are UI text, not headings.
4. **CALLS TO ACTION**, **IMAGE ALT TEXT SUGGESTIONS**, **FAQ** (bold question, answer below), **STRUCTURED DATA** (types plus the filled JSON-LD where there are enough facts).

Markers inside the copy:
- `[CLIENT: …]`: a fact we don't have. **Never publish a sentence that still has one.** Fill it, or delete the sentence.
- `[VERIFY: …]`: a place fact in a guide (distance, timing, opening hours) that an editor should confirm before publishing.
- `†` (Wave page only): taken from the unpublished draft pages `/new/` and `/new1/`, waiting for the client's confirmation.
- "Note:" paragraphs are for the developer or editor, not for the page.
- `{count:kerala}`, `{count:all}`: a number filled from the property data at build time. No count of properties is typed anywhere (`docs/site-rules.md`, brand scope).
- "Generated from the data": the list, map or answer is built from the property and region records, so it changes when the portfolio does.

## How to load it into the site

The site keeps content in typed local files so it can move to a CMS later (`docs/site-rules.md`). Nothing in `copy/` is code: the developer turns it into TypeScript data. A suggested shape, to adapt to whatever the homepage build already uses:

```ts
// e.g. lib/content/types.ts
export type Seo = { slug: string; title: string; description: string; primaryTerm: string };
export type Faq = { q: string; a: string };
export type Property = {
  id: string;                // e.g. "vanya"; not a closed union, so a new property is data only
  country: string;           // "india" | "malaysia" | "spain" today, as data, not a union
  region?: Region["slug"];   // "kerala"; omitted where no region page exists
  name: string;              // from naming.md
  place: string;             // place line, e.g. "Ambalavayal, Wayanad"
  landscape: "Hills" | "Forest" | "Water" | "Garden" | "City";
  cardFact: string;          // one line from home.md section 2
  geo: { lat: number; lng: number };
  seo: Seo;
  h1: string;
  sections: { h2: string; body: string; h3?: { title: string; body: string }[] }[];
  faqs: Faq[];
  rates?: { room: string; inr: number }[];   // Vanya only, once confirmed
  related: Property["id"][];                 // from the internal linking plan
};
export type Region = { slug: string; name: string; country: string; intro: string; seo: Seo };
```

Steps:
1. One file per property (e.g. `lib/content/properties/vanya.ts`) copied from `copy/pages/stays-*.md`; one file per region (`regions/kerala.ts`, from `region-kerala.md`); one file per other page. Counts, region blocks, the footer stays line and the homepage map are computed from these, never typed.
2. Build JSON-LD from the same objects, so the structured data can never disagree with the page. The filled JSON in each page file shows the intended output.
3. Build the `FAQPage` markup from `faqs`, and leave out any FAQ whose answer is still a placeholder.
4. Make the build fail if any string contains `[CLIENT:` or `[VERIFY:` (a three-line check), so a placeholder can't reach production.
5. Generate `sitemap.xml` from the page objects. Leave out `/hotel-management/` until it is approved.
6. Add the redirects and 410s in `seo-strategy.md` to `next.config.ts` and middleware (the `?at_biz_dir=` URLs need middleware).
7. Enquiry buttons pass the property id (e.g. `/contact/?property=vanya`) so the form is prefilled. Only the property goes in the URL, never the guest's details.

## What I am unsure about

- **Search demand.** No keyword tool was available, so the priorities in the keyword map are judgement, not data. Check them in Google Search Console after launch, and re-run the main terms from India: my searches came from a US index and did not show the Google Maps pack.
- **Draft-page facts for Wave** (boating, sunset cruises, private dining, events). They are on the current site, but only on unpublished drafts. Marked † and listed for confirmation.
- **The `/vanya/` page** is part real, part template. I used its rates (as "published special rates", to confirm), its room names and its amenity and activity lists. I did not use its statistics, nearby distances, booking promises or its one rated quote. If the client says the amenity list is also template, the Vanya page and the corporate page lose some detail.
- **Le Crown's classification.** The site says "four-star business class"; an online travel agency says 3-star. The copy keeps "business class" and leaves "four-star" as a question.
- **"Managed by Citrine Hotels and Resorts"** on every property page except Torres de Selma (which carries no role line, by client decision): stated on the current site for Vanya and Vishram Village only.
- **Nelliampathi spelling.** The site uses Nelliampathi; most searchers type Nelliyampathy. The Vanya title tag and the guide use the search spelling; everything else uses the site's. The checker treats the two as the same.
- **Guide facts** (drive times, the Bandipur night closure, Edakkal opening hours, the Kappil swimming advice, Vagamon's sites) come from travel sites that disagree on details. Each is marked `[VERIFY]`.

- **International properties.** Both pages are now full, from each property's own website, but neither site mentions Citrine and both take their own bookings or enquiries (Lotus Desaru has its own booking engine) (see the questions at the top of `client-questions.md`). Desaru is a market Citrine's site cannot rank in (see `seo-strategy.md`).
- **Brand scope.** The homepage no longer targets Kerala: the region page `/stays/india/kerala/` does. A new page has to earn that ranking, while the homepage would have carried the most links. Weddings and Corporate still target "… in Kerala" (see `seo-strategy.md`, "Regions").

## Where the copy is weaker because facts are missing

Honestly:
- **Anubhav Resort, Le Crown Hotel and Neelagiri Heritage** pages are thin. The current site gives one or two sentences for each: no rooms, no food, no facilities, no address. They read well, but they cannot rank against online travel agency pages that list 20 amenities, and they give a guest little to decide on. Of everything in `client-questions.md`, these three properties need the most answers.
- **Weddings, Events and MICE** pages show only confirmed venue facts. Amritha Heritage has numbers (300 outdoor covers, boardroom 10, restaurant 50); Lotus Desaru has hall sizes but no capacities; Wave and Torres de Selma say "Ask us"; Vanya is not an events venue (no conference hall, no spa: client, 2026-12-01). Planners shortlist on numbers, so the event questions in `client-questions.md` are the ones that most limit this vertical.
- **Travel Trade** has no commercial terms at all. As written, it is a registration page.
- **The owners page** is a proposal built on two facts: Citrine calls itself a management company, and two properties say they are managed by it. It needs the client's services, fee model and owner references before it can persuade an owner.
- **No property has a postal address** except Vanya, which weakens local search for the other six until the Google Business Profiles carry full addresses.
- **Proof is thin.** Vanya's awards and two complete guest quotes are the only third-party proof on the site. Real review scores with their source would help every page more than any rewrite.
- **Rates.** Only Vanya publishes rates. Price is the first question most guests have, and "enquire for a price" loses some of them. Even a "from ₹… a night" line per property would help.
