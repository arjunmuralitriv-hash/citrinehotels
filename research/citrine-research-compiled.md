# Citrine Hotels and Resorts: research compiled

Compiled 2026-12-08 from the research files in this project. Each part below is the full file, unchanged. [Inferred] marks a reading, not a stated fact; confidence levels are given in each part.


---

<!-- source: research/citrine-brief.md -->

# Citrine Hotels and Resorts: what it actually is

Sources: the live site https://citrinehotels.com (visited 2026-11-30, desktop 1440×900), and the copy the content session captured in `content/properties.md`, `content/images.csv` and `content/pages/*.md`. Quotes are verbatim from the site, typos included. **[Inferred]** marks my own reading, not something the site states.

## In one paragraph

Citrine is a **hotel management company**, based in Thiruvananthapuram, that runs seven working properties across Kerala's hills, forests, lakes and coast, plus one city heritage hotel. Prices, where they are published at all, sit in the **upper-midscale** band (₹6,500 to ₹8,500 a night with breakfast). Guests are mainly domestic leisure travellers: families, couples and weekenders. There are a few business stays. Booking is an **enquiry form and phone numbers**, not a booking engine. The new design presents the places as premium and calm, and lets the photographs and the guests' own words carry the case, so every promise on the site is one each place keeps.

## Who runs it

- "A Leading hospitality management company" (homepage, About Us block).
- Two property pages say "Managed by Citrine Hospitality Ventures Pvt. Ltd." (blog posts on Vanya and on Vishram Village). **[Inferred]** Citrine manages properties owned by others. It is an operator, not an owner-brand like Taj or CGH Earth. This explains why the property names (Vanya, Vishram Village, Le Crown, Mango Lantern…) carry no shared brand.
- The legal name differs between the logo and the footer. The logo reads "HOTELS AND RESORTS PVT. LTD." (`design-system/logo/header-logo.png`). The footer reads "Copyright @ 2025 Citrine Hospitality Ventures pvt.ltd."
- Leadership (Our Story): "Prasad Manjali – CEO & Managing Director", "Ashwadh Prasad – Executive Director", "Smitha Prasad – Director, Citrine", "Samson Benedict – COO & Director". **[Inferred]** A family-led company.
- Base: "Trivandrum Kerala" (header and footer).

## Properties: how many and where

`content/properties.md` lists **ten** properties, two of them outside India: Torres de Selma (filed under Spain) and Lotus Desaru (Malaysia). The Destinations menu shows nine of the ten; Lotus Desaru is not in the menu. Only **seven** have working pages with content, and those seven are the ones on the homepage "Our Resorts" cards.

| # | Property (as named on the site) | Place | Landscape | What the site says it is |
|---|---|---|---|---|
| 1 | Wave Water Front Resort (also "The Wave Lakeview Resort & Spa by Citrine") | Ambalavayal, Wayanad | Lake, hills | "a 4-star nature-inspired resort… Overlooking the scenic Karapuzha Lake… an infinity pool… a relaxing spa, a modern gym" |
| 2 | Vanya Holiday Resort ("Vanya by Citrine") | Nelliampathi, Palakkad | Forest, Western Ghats | "a vibrant haven located amidst the lush greenery of the Nelliampathi forests". It "won both the SATA Award and the Metro Expedition Award for Best Jungle Resort/Lodge in 2022 and… the SATA Award again in 2023" |
| 3 | Anubhav Resort | Munnar (Devikulam, Idukki) | Tea hills | "a serene hill retreat surrounded by lush tea plantations and misty valleys… comfortable valley-view rooms" |
| 4 | Le Crown Hotel | Vagamon | Hills | "in its essence a four-star business class hotel that caters to both, discerning business and leisure travellers" |
| 5 | Vishram Village | Edava, near Varkala | Lake, near the sea | "built on a lush green hill that gently slopes down to the banks of Hariharapuram Lake… bungalows combine Kerala Vastu with French comfort"; "Ayurveda centre, country boat rides, yoga centre" |
| 6 | Mango Lantern ("Mango Lantern Resort by Citrine") | Kollam | Garden resort | "well-appointed family rooms… a work desk, television, and complimentary toiletries… a shared kitchen, dedicated outdoor play area for children" |
| 7 | Neelagiri Heritage | Calicut (Kozhikode) city | City, heritage | "in the heart of Calicut and just a short walk from the Calicut Railway Station… perfect for both business and leisure stays" |

These are not ready to present:
- **Amritha Heritage, Trivandrum**: appears in the nav only. Its link returns **404** (I checked it myself; `content/properties.md` agrees).
- **TORRES de SELMA, "Spain"**: has a listing ("Eco-Wellness Resort… nestled among tranquil forests and mountains"), but no address. Its map coordinates point to Kerala, not Spain (`content/properties.md`).
- **Lotus Desaru Beach Resort & Spa, Malaysia**: has a listing page, but it is not in the nav or on the homepage (`content/properties.md`).

**What this means for the design.** The homepage should present **seven Kerala properties**. Whether to show the Spain, Malaysia and Trivandrum entries is a question for the client (see SUMMARY.md). The site's own "25+ Unique Stays" figure on `/vanya/` does not match any count I could verify. It looks like leftover template text and should not be reused.

## Kinds of stay

- **Leisure and nature (the core).** Six of the seven are hill, forest, lake or garden resorts. The blog sums up the offer as "misty hill stations to waterfront escapes and heritage-inspired stays" (`/why-citrine-hospitality-is-redefining-luxury-travel-experiences-in-india/`).
- **Business.** Le Crown is "four-star business class". Neelagiri Heritage is "perfect for both business and leisure stays". The homepage lists "Corporate Events".
- **Weddings and events.** The homepage service list includes "Weddings Events" and "Corporate Events". Draft pages for Wave say "Events & Weddings — Memorable celebrations in an extraordinary setting" (`/new/`, unlinked). Vanya lists a "Conference Hall". No capacities are stated anywhere. **[Inferred]** Events are a secondary line, not a lead product.
- **Wellness.** Vishram Village has an "Ayurveda centre" and a "yoga centre". Wave and Vanya have a spa. Torres de Selma is billed as "Eco-Wellness".
- **Experiences.** At Vanya: "Jungle Safari; Trekking; Campfire Nights; Tea Estate Walk; Bird Watching; Jeep Ride". At Vishram Village: "country boat rides".

## Price positioning (stated plainly)

- The only published rates are on `/vanya/`: "Hornbill ₹8,500 / night (Special Rate)", "Woodpecker ₹7,500", "Bulbul ₹6,500". Each is for "2 Guests" with "Breakfast Included".
- Every homepage card shows "From / Price on request/Night" (`content/properties.md`).
- Two properties call themselves "4-star": Wave and Le Crown.
- The amenities are the midscale kind: "work desk, television… shared kitchen… kids play area… LCD televisions with satellite channels".
- **[Inferred] Verdict: upper-midscale to "premium midscale" Kerala leisure.** In price and product Citrine sits well below Taj, Oberoi, Leela, CGH Earth or Evolve Back. It sits above budget chains, and close to the top of Lemon Tree's range. The copy reaches higher ("Experience world-class hospitality, where luxury, comfort, and elegance come together"), but the evidence does not support that. The design should express **care, calm and a sense of place**. It should not use five-star signals such as gilded type, "palace" language or the word "luxury" as a headline.

## Who the guests are

- The property copy names "family vacations, leisure stays, and romantic getaways" (Wave); "couples, families, and nature lovers" (Anubhav); "couples, honeymoon travelers, families, and weekend tourists" (Le Crown, in the blog); and "families and groups" (Mango Lantern).
- The testimonials are signed "SOFTWARE DEVLOPER", "BUSINESS MAN", "REAL ESTATE DEVLOPER", "Ananya Sharma, Mumbai, India".
- The site gives a toll-free Indian number and three +91 mobiles. Prices are in rupees.
- **[Inferred]** Mostly domestic travellers from Kerala's own cities and from Bengaluru, Chennai and Mumbai, booking weekends and family holidays by car. Foreign visitors probably come mainly to the Varkala-area property. The site does not confirm any of this, so treat it as a hypothesis to check with the client. It matters for mobile: most of this audience will arrive on a phone, likely on 4G.

## What is distinctive

1. **One state, many landscapes.** Tea hills (Munnar, Vagamon), deep forest (Nelliampathi), a lake under the Wayanad hills, a lakeside hill near the Varkala coast, a family garden resort in Kollam, and a heritage hotel in Calicut. No single property is a destination brand, but together they make a credible "Kerala, chosen by landscape" story. **[Inferred]** This is the strongest idea available, and the opener should be built on it.
2. **One awarded property.** Vanya's SATA and Metro Expedition awards (2022, 2023) are the only third-party proof on the site.
3. **The colour of the brand.** A pink → coral → orange → amber gradient (Citrine Pink `#FF0C62`, coral `#FF374C`, orange `#FF573D`, amber highlight `#FF9A1F`), the butterfly mark, and a small indigo accent (see `design-system/tokens.json`). These are warm, sunrise colours, and the palette is **not gold**. That is unusual among hotel groups, many of which use gold, navy or green.
4. **The hero line "Experience Responsible Hospitality".** The site gives nothing to back it up: no sustainability page, no practices listed. I would not build the opener on it until the client can substantiate it.

## How booking works today

- The header "Book Now" links to `/rooms/`. That page is an enquiry form, "Plan Your Stay — Send us your enquiry and we'll get back to you shortly", with Guest Name, Mobile Number, Check-In, Check-Out, Number of Guests (1 to 5+) and Special Requirements, plus a "Send Enquiry" button. **There is no property selector**, no availability check and no price. I read this from the form fields on the live page.
- The content capture also found a "Plan Your Stay" button on `/rooms/` that links to a placeholder domain: `https://yourdomain.com/property-enquiry/?property=Vishram%20Village` (`content/properties.md`).
- On `/vanya/`, the "Book Now" and "Explore Rooms" buttons only jump within the same page (`#rooms`). They do not lead to a booking engine (`content/properties.md`).
- The phone and email channels are the real booking path: "TOLL FREE 18002020166", "+91 73567 77860 / 61 / 62", "crs@citrinehotels.com".
- The site shows no WhatsApp channel and no OTA links.
- **What this means for the design.** The hero's booking entry point must route an enquiry, with the property, dates and guests prefilled, to a phone call, WhatsApp (if the client confirms a number) or the form. It must not pretend to be a live rate search. If the client later adds a booking engine, the same bar can point at it.

## What the current site is built on, and what it gets wrong

- WordPress with the commercial "Bookora" theme. The theme's demo icons still load from `themexriver.com/wp/bookora/...`. Footer links "Hotel Classic" and "Pricing plan" point to `#`. The meta description on content pages is "Hotel Booking WordPress Theme" (`content/pages/…`).
- The theme already loads GSAP, ScrollTrigger, SplitText and Lenis (scripts on the homepage). The current hero is a type-led "Experience Responsible Hospitality" headline whose letters drop in one by one over a beige field with falling gold lines (screenshot `screenshots/00-citrine-current.jpg`). That is a theme demo effect, not a brand idea.
- `/vanya/` lists "Nearby Attractions" (Top Station 28 km, Munnar Town 40 km, Eravikulam Park 50 km) that belong to Munnar, not Nelliampathi. The page looks copied from a template.

## Imagery: what exists and whether it can carry a full-screen hero

- `content/images.csv` lists 556 image placements and **256 unique uploads**. **No video files are hosted on the site.**
- I opened the main photos and measured them. The largest originals are **1600 px wide**: `DJI_0037.jpg` and `DJI_0014.jpg` at 1600×900, `DSC_5684.jpg` at 1600×1065, `20211230_065022.jpg` at 1600×1200. The property sliders are **1200×500**. The current hero, `vishram1.jpg`, is **1560×660**.
- The two drone frames (`DJI_0014`, an aerial of Vishram Village's hill and lake; `DJI_0037`, a pool and villa block) are **letterboxed with black bars**. **[Inferred]** They are frame grabs from drone video, so that footage probably exists somewhere. `DJI_0037` also has a printed signboard in frame.
- There is one property film, "Welcome To Vishram Village", on YouTube (channel `@vishramvillage2023`), linked from the homepage.
- **Verdict.** For a full-bleed hero on a 1440-px-wide laptop screen at 2× pixel density, the browser needs about **2880 px** of width. The images on the site are **under half that**, the colour grading is inconsistent, and several are phone shots. They are fine for cards and the mobile hero. They **cannot carry an "Apple-level" full-screen desktop hero** without visible softness. Before choosing between concepts, ask the client for the original files, especially the drone footage. Plan a short shoot as well (see SUMMARY.md).

## Brand assets

- Logo: raster only, 531×212 with the visible mark only 254×89, and slightly translucent alpha. There is no SVG master (`design-system/logo/SOURCES.md`). **Consequence: no "logo draw" animation is possible until a vector master is obtained.** Every concept below that animates the mark is conditional on getting one.
- Colours: Citrine Pink `#FF0C62` to Orange `#FF573D`, with an amber highlight `#FF9A1F` and butterfly indigo `#214CAB` (`design-system/tokens.json`). Typefaces chosen by the design system: Outfit for sans text, Source Serif 4 for serif text.


---

<!-- source: content/external/citrine-company-research.md -->

# Citrine: company research (for the Our Story page)

Researched 2026-12-04 from public web sources. All URLs were accessed on **2026-12-04** unless stated otherwise. Nothing here is invented: where nothing was found, the entry says "not found". Confidence labels:

- **Confirmed**: a primary or official source, or two independent sources agree.
- **Single source**: one source only (often a third-party aggregator or a promotional article).
- **Unclear**: sources conflict, or the link to Citrine is not certain.

Company-registry facts come from third-party mirrors of Ministry of Corporate Affairs (MCA) data (Tofler, Qorpiq). The MCA portal itself was not checked, because it needs a captcha. Zauba Corp, The Company Check and MyCorporateInfo returned HTTP 403. Archived pages were read from the Wayback Machine (web.archive.org) as raw snapshots.

The user confirmed the brand is **Citrine**, not "Citron". No company record uses "Citron" or "Citrin" for this group, so those spellings were not searched further.

---

## 1. Summary

- The operating company is **Citrine Hospitality Ventures Private Limited**, CIN U74999KL2018PTC054900, incorporated on **28 September 2018** and registered in Thiruvananthapuram, Kerala. Status: Active. **Confirmed** (Tofler and Qorpiq agree; the name matches the client and the site footer).
- A **separate, second company, Citrine Hotels and Resorts Private Limited**, exists: CIN U55209KL2022PTC076064, incorporated **10 June 2022**, Thiruvananthapuram, activity "Hotels and Restaurants". **Confirmed** (Tofler and Qorpiq). The logo tagline therefore names a real legal entity that is not the operating company (see §7).
- **Prasad Manjali** is the founder figure. He is a director and promoter of both Citrine companies from incorporation, and the press calls him Managing Director and CEO of Citrine Hospitality Ventures (2019, 2020). **Confirmed**.
- The company describes itself as a **hospitality management company**. It manages or markets hotels and resorts for their owners and also offers MICE, a restaurant brand and wellness/health tourism. This is **Confirmed** by the company's own archived site and by owner testimonials on it (2022–2023).
- **Early activity:** in December 2019 Citrine Hospitality Ventures and KIMS Healthcare launched "KIMS Health First", a medical value travel product sold to overseas tourists. **Single source** (Brand Kerala).
- **Web presence:** citrinehotels.com was "Under Construction" in June and September 2019. A full site with the line "Hospitality beyond borders" was live by May 2022. **Confirmed** (Wayback snapshots).
- **Spain and Malaysia:** Torres de Selma (Cataluña, Spain) and Lotus Desaru Beach Resort & Spa (Johor, Malaysia) were in the site's destination menu by **August 2024**. **Confirmed** (Wayback snapshots).
- **The portfolio has changed a lot.** The 2024–2025 site listed about 14 properties across Kerala, Karnataka, Tamil Nadu, Malaysia and Spain. Several of them (Contour Island Resort & Spa, The Terrace Business Hotel, Sunview Beach Resort, Indimasi Healing Village, Poovar Island Resort, Wind Chimes Retreat, Contour Farm Resort, Talenresort Vythiri Villas, Contour Backwaters) are not on the current site. **Confirmed** (Wayback snapshots).
- **Awards:** the company claims a SATA award for "Leading Hospitality Company" (2022) and a Metro MSME award (2021). **No independent source was found** for either.
- **No trade-press coverage** of openings, deals, funding or appointments was found in any national or trade outlet.

---

## 2. Legal entity

### 2.1 Citrine Hospitality Ventures Private Limited (the operating company)

| Field | Value | Source | Confidence |
|---|---|---|---|
| Legal name | Citrine Hospitality Ventures Private Limited | Tofler [T1]; Qorpiq [Q1]; client (`content/external/client-answers.md`) | Confirmed |
| CIN | U74999KL2018PTC054900 | [T1], [Q1] | Confirmed |
| Incorporated | 28 September 2018 | [T1], [Q1] | Confirmed |
| Status | Active | [T1], [Q1] | Confirmed |
| Registered office | Thiruvananthapuram, Kerala (street address deliberately not recorded) | [T1] | Confirmed |
| Type | Private, unlisted, non-government company limited by shares | [T1] | Single source |
| Classification | NIC 74999 ("other business activities") in the CIN; Tofler shows "Business Services" | [T1] | Confirmed (the CIN itself encodes it) |
| Authorised / paid-up capital | INR 1 lakh / INR 1 lakh | [T1] | Single source |
| Directors | **Prasad Manjali** (DIN 08242202), Director, Individual Promoter, appointed 28 Sep 2018. **Shamson Benedict** (DIN 08242263), Director, Individual Promoter, appointed 28 Sep 2018. Both serving since incorporation. | [T1], [Q1], [Q2] | Confirmed |
| Former names | None listed | [T1] | Single source |
| Last AGM on record | 30 Sep 2022 (Tofler) | [T1] | Single source. Tofler also says its metrics are "based on March 2026 numbers", which is inconsistent. |
| Charge | Punjab National Bank, 0.1 crore, created 13 Oct 2020 | [T1] | Single source |
| Financials | Paywalled. Tofler shows only growth percentages; one search summary quoted a 106.94% revenue increase for FY2023 from The Company Check (page 403, not verified). | [T1] | Unclear, not used |

### 2.2 Citrine Hotels and Resorts Private Limited (second company, same promoter)

| Field | Value | Source | Confidence |
|---|---|---|---|
| Legal name | Citrine Hotels And Resorts Private Limited | Tofler [T2]; Qorpiq [Q1], [Q3] | Confirmed |
| CIN | U55209KL2022PTC076064 | [T2], [Q1] | Confirmed |
| Incorporated | 10 June 2022 | [T2], [Q1] | Confirmed |
| Status | Active | [T2] | Single source |
| Registered office | Thiruvananthapuram, Kerala | [T2] | Single source |
| Activity | Hotels and Restaurants (NIC 55209 in the CIN) | [T2] | Confirmed (encoded in the CIN) |
| Authorised / paid-up capital | INR 10 lakh / INR 20,000 | [T2] | Single source |
| Directors | **Prasad Manjali** (DIN 08242202), Director, Individual Promoter, from 10 Jun 2022. **Smitha Geetha Kumari Singh** (DIN 08316928), Director, Individual Promoter, from 10 Jun 2022. | [T2], [Q1], [Q3] | Confirmed |
| Filings | No AGM or balance sheet shown | [T2] | Single source |

### 2.3 Related companies (shared directors; listed for context, not for the site)

| Company | CIN | Incorporated | Directors on record | Source |
|---|---|---|---|---|
| Ash Hospitality Ventures Pvt Ltd | U55109KL2018PTC056141 | 31 Dec 2018 | Prasad Manjali (Director); Smitha Geetha Kumari Singh (Managing Director) | [T3], [Q1], [Q3] |
| Tavaz Ventures Pvt Ltd | U55101KL2022PTC074520 | 2022 (Prasad Manjali appointed MD 17 Mar 2022) | Prasad Manjali | [Q1], [T1] |
| Coffee Tree Spa Pvt Ltd | U85100KL2022PTC076021 | 2022 (appointments 7 Jun 2022) | Prasad Manjali; Smitha Geetha Kumari Singh | [Q1], [Q3]. "Coffee Tree Spa by Citrine" appears on the 2024 site [W-cts]. |
| Satyaka Yoga and Wellness Pvt Ltd | U55101KL2025PTC098533 | 2025 (appointment 14 Nov 2025) | Prasad Manjali | [Q1] |

**Answer to the naming question:**
- **Citrine Hospitality Ventures Private Limited** is real and is the operating company.
- **Citrine Hotels and Resorts Private Limited** is also real, but it is a different company.
- No company named "Citron Hospitality Ventures" or "Citron Hotels and Resorts" was found for this group.

---

## 3. Timeline

| Year | Event | Source | Confidence |
|---|---|---|---|
| 2016 | LinkedIn page gives "Founded 2016" | [LI] | Single source; conflicts with 2018 incorporation (§7) |
| 2018 (28 Sep) | Citrine Hospitality Ventures Pvt Ltd incorporated in Thiruvananthapuram; Prasad Manjali and Shamson Benedict directors | [T1], [Q1], [Q2] | Confirmed |
| 2018 (31 Dec) | Ash Hospitality Ventures Pvt Ltd incorporated (same promoter) | [T3], [Q1] | Confirmed |
| 2019 (Jun, Sep) | citrinehotels.com shows "Under Construction" | [W-2019] | Confirmed |
| 2019 (Dec) | Launch with KIMS Healthcare of "KIMS Health First", a medical value travel product for overseas tourists; marketing in the UK, Europe, GCC and parts of Africa | [BK] | Single source |
| 2020 (Aug) | Prasad Manjali interviewed as MD & CEO of Citrine Hospitality Ventures and director of Contour Group of Hotels & Resorts, about reopening Contour Island Resort & Spa, Wayanad, after lockdown | [TNL] | Single source |
| 2020 (Oct) | Bank charge (Punjab National Bank) registered on the company | [T1] | Single source |
| 2020 (Dec) | "Eat by Citrine" restaurant/delivery brand active in Thiruvananthapuram (customer blog) | [IMP] | Single source |
| 2021 | Company site says Citrine won the "Metro MSME Awards in 2021" | [W-home2025] | Single source (company claim, not verified) |
| 2022 | Company site says Citrine won the "SATA Awards for Leading Hospitality Company in 2022" | [W-home2025] | Single source (company claim, not verified) |
| 2022 (May) | Full site live, "Hospitality beyond borders". Divisions: Citrine Hotels & Resorts, Citrine Wellness & Health Tourism, Citrine MICE, Eat by Citrine (EBC outlets in Trivandrum, Wayanad, Nelliampathy). Featured: Contour Island Resort & Spa (Wayanad), INDIMASI Healing Village (Poovathoor, Trivandrum), Wave Wayanad, Annai Resort & Spa (Kanyakumari), VANYA Holiday Resort (Nelliampathy), The Terrace Business Hotel (Trivandrum). | [W-home2022] | Confirmed (official archived site) |
| 2022 (Jun) | Citrine Hotels and Resorts Pvt Ltd and Coffee Tree Spa Pvt Ltd incorporated | [T2], [Q1], [Q3] | Confirmed |
| c. 2022 | Facebook video presents "Wave by Citrine, Wayanad" as a new addition to the Citrine family (date estimated from the "days ago" count in a search snippet) | [FB-wave] | Unclear (date approximate) |
| 2023 (May) | "About Us" leadership: Prasad Manjali (MD), Samson Benedict (COO & Director), Naveen Mohan (VP), Biju Ankoth (GM Sales), Midhun Muraleedharan (Assoc. Director of Sales, MICE) | [W-about2023] | Confirmed (official archived site) |
| 2024 (May) | Promotion in Kerala Link (UK): Citrine Hospitality Ventures "oversees 14 hotels and resorts"; Contour Island Resort named TripAdvisor Travellers' Choice 2021–2023 | [KL] | Single source (promotional) |
| 2024 (Aug) | New site (".php" version) lists about 14 properties in Kerala, Karnataka (Wind Chimes Retreat, Coorg), Tamil Nadu (Contour Farm Resort, Madurai), **Malaysia (Lotus Desaru)** and **Spain (Torres de Selma, Cataluña)**. "Meet the Team" lists 13 people, including the four on today's site. | [W-about2024], [W-dest2024] | Confirmed (official archived site) |
| 2024 (Oct) | Neelagiri Heritage page first archived | Wayback CDX [W-cdx] | Confirmed (first archived date, not opening date) |
| 2024 (Dec) | Vishram Village page first archived | [W-cdx] | Confirmed (first archived date) |
| 2025 (Nov) | About page still lists the same four directors; Wave and Wind Chimes no longer in the menu | [W-about2025] | Confirmed |
| 2025 (Sep) | Prasad Manjali, as Secretary General of the South Kerala Hoteliers Forum, welcomes delegates to the Hospitality Human Resources Conclave, Trivandrum | [ME] | Single source |
| 2025 (Nov) | Satyaka Yoga and Wellness Pvt Ltd incorporated (Prasad Manjali director) | [Q1] | Single source |
| 2026 (Mar–May) | Current WordPress site (Bookora theme) goes live: blog posts dated March–April 2026; "Our Story" with four team members first archived 14 May 2026 | [W-cdx]; `content/pages/our-story.md` | Confirmed |

Not found: an opening date, signing date or press release for any individual property; any funding or investment news; any rebrand announcement.

---

## 4. People

### 4.1 The four "Meet the Team" people (from `content/pages/our-story.md`)

| Name on site | Title on site | Company records | Other sources | Assessment |
|---|---|---|---|---|
| **Prasad Manjali** | CEO & Managing Director | Director and promoter of Citrine Hospitality Ventures (from 28 Sep 2018) and Citrine Hotels and Resorts (from 10 Jun 2022); five other current directorships [Q1] | "Managing Director and CEO" in Brand Kerala 2019 [BK] and Tourism News Live 2020 [TNL]; "Managing Director" on the 2023 site [W-about2023]; Secretary General, South Kerala Hoteliers Forum, 2025 [ME]; director of Contour Group of Hotels & Resorts in 2020 [TNL] | **Confirmed.** Registry shows him as "Director"; "Managing Director" is from press and the site. |
| **Ashwadh Prasad** | Executive Director | Not a director of either Citrine company in the records seen [T1], [T2] | Appears on the company's own team page since Aug 2024 [W-about2024]. Nothing else found online under this spelling. | **Single source** (company site). "Executive Director" is a job title, not a board seat on record. Spelling to confirm. |
| **Smitha Prasad** | Director, Citrine | No director named "Smitha Prasad". A **Smitha Geetha Kumari Singh** is director of Citrine Hotels and Resorts Pvt Ltd, Coffee Tree Spa and Ash Hospitality Ventures [Q3]. | On the company team page since Aug 2024 [W-about2024]. | **Unclear.** Possibly the same person under a different name form, but no source links the two. Ask the client. |
| **Samson Benedict** | COO & Director | **Shamson** Benedict is a director and promoter of Citrine Hospitality Ventures from 28 Sep 2018 [Q2], [T1] | "COO & Director" on the 2023 site [W-about2023] | **Confirmed** as director; spelling differs ("Samson" on the site, "Shamson" in the registry). |

### 4.2 Other people named on earlier official pages (not for the new site without client approval)

- **2023:** Naveen Mohan (Vice President), Biju Ankoth (GM – Sales), Midhun Muraleedharan (Associate Director of Sales – MICE) [W-about2023].
- **2024–2025:** Jayesh Kumar (Concept Chef), Sajith Krishna (F&B Manager, Rasa Kitchen; 2024 only), Sojan SJ and Sandeep S (central reservations), Ravidranath Menon (Director, Ayurveda, Yoga & Wellness), John Benseraj (Operations Manager, Terrace Business Hotel) [W-about2024], [W-about2025].

House rule: the Our Team page uses only the four current names. These are listed only so they are not mistaken for new facts.

### 4.3 Founders

- **Founder:** none named explicitly. The 2023 About page credits "our founder's visionary leadership" without a name [W-about2023].
- **Promoters on record:** Prasad Manjali and Shamson Benedict are the only individual promoters of the operating company [Q1], [Q2].
- **Backgrounds:** no biography, education or career history was found for any of the four, and none should be invented.

---

## 5. What the company says about itself vs what outside sources confirm

| Claim (who said it, when) | Outside confirmation |
|---|---|
| "A leading hospitality management company" (site, 2025) [W-home2025]; "leading hospitality management firm" (Kerala Link, 2024) [KL] | Its role as a management company is borne out by owner testimonials on its 2022 site (Hills & Blues / Vanya; Contour Group; The Ladder Group) [W-home2022] and by OTA names such as "The Terrace by Ladder Mgd by Citrine" [BKG], "Sunview Beach Resort by Citrine" [TRIP] and "VANYA by Citrine" [TA]. **"Leading" is not supported.** |
| "Hospitality beyond borders" (site tagline, 2022) [W-home2022] | Spain and Malaysia listings from 2024 [W-dest2024]; Facebook intro mentions India, Malaysia and Spain (search snippet) [FB]. Citrine's role at those two is not stated anywhere (see `docs/site-rules.md`). |
| Oversees 14 hotels and resorts (Kerala Link, 2024) [KL] | The 2025 site's booking menu lists 14 properties [W-home2025]. These are company-controlled sources only. **Do not use a count** (house rule: counts come from data). |
| SATA "Leading Hospitality Company" 2022 and Metro MSME Awards 2021 (site) [W-home2025]; "International Awards ... twice and MSME Awards thrice" (Kerala Link) [KL] | **Not found** in any SATA winners coverage or MSME award listing searched. The two company statements also disagree on counts. |
| Partnered with local authorities and business leaders "over the last few years" (About, 2023) [W-about2023] | Partly supported: KIMS tie-up 2019 [BK]; leadership role in South Kerala Hoteliers Forum [ME]. |
| "One of the most well-established hotels in India" (footer, 2022–2023) [W-home2022] | Not supported; demo-style copy. Do not reuse. |
| `/vanya/` stats: "25+ Unique Stays", "10K+ Happy Guests", "4.8/5" (current site; `content/REPORT.md`) | Not supported anywhere. Do not reuse. |
| LinkedIn: founded 2016, 11–50 employees, HQ Thiruvananthapuram, specialty "Resorts" [LI] | 2016 conflicts with the 2018 incorporation. The headquarters city matches the registry. |

---

## 6. Press and articles

| Title | Outlet | Date | URL | Summary |
|---|---|---|---|---|
| KIMS, Citrine Hospitality launch Health card | Brand Kerala | 14 or 19 Dec 2019 (URL and page disagree) | https://www.brandkeralaonline.com/2019/12/14/kims-citrine-hospitality-launch-health-card/ | Citrine Hospitality Ventures and KIMS Healthcare launch "KIMS Health First" medical value travel checkups for foreign tourists; Prasad Manjali named MD and CEO. |
| [Wayanad Matters] Wayanad would be the first destination in Kerala to recover from the downturn: Prasad Manjali | Tourism News Live | 22 Aug 2020 | https://www.tourismnewslive.com/2020/08/22/wayanad-matters-prasad-manjali/ | Covid-era interview; he asks for loan moratoriums and wage support; describes reopening Contour Island Resort & Spa. Quote: "The staff panicked as they realised that the pandemic had created instability." |
| Eat by Citrine – the first impression | imperfectpost.com (personal blog) | 4 Dec 2020 | https://imperfectpost.com/2020/12/04/eat-by-citrine-the-first-impression | A customer reviews food ordered from Eat by Citrine. Not a press source. |
| Win 2 Nights Stay at Citrine Hotels & Resorts in Kerala – First Draw Today 1st May | Kerala Link (UK Malayali news site) | 1 May 2024 | https://www.keralalink.co.uk/win-2-nights-stay-at-citrine-hotels-resorts-in-kerala-first-draw-today-1st-may/ | Promotional contest. Gives the company's own claims (14 properties, awards) and names Contour Island Resort & Spa by Citrine as the prize venue. |
| Hospitality Human Resources Conclave 2025 Concludes Successfully in Trivandrum | Metro Expedition | 1 Sep 2025 | https://metroexpedition.com/hospitality-human-resources-conclave-2025-concludes-successfully-in-trivandrum-2/ | Industry HR conclave; Prasad Manjali welcomes delegates as Secretary General of the South Kerala Hoteliers Forum. Citrine is not named. |

Nothing about Citrine was found in The Hindu, Times of India, Deccan Chronicle, Mathrubhumi English, Manorama Online, Hotelier India, Hospitality Biz India, ET HospitalityWorld, BW Hotelier, Travel Trade Journal or PR Newswire India. These outlets were covered by the general web searches listed in §10; no site-by-site search was run.

---

## 7. Conflicts and gaps

1. **"Citrine Hotels and Resorts Pvt. Ltd." is a separate registered company.**
   - `client-answers.md` treats it as a marketing name for Citrine Hospitality Ventures. In fact it is a distinct company, CIN U55209KL2022PTC076064, incorporated in 2022 with a different second director.
   - Printing "Pvt. Ltd." next to the brand names that company, not the operating one.
   - **Ask the client:** which company operates the properties and takes enquiries? Which name goes in the copyright line and the `legalName` field?
2. **Founding year:** LinkedIn says 2016 [LI]; the operating company was incorporated in 2018 [T1]. A predecessor business may explain the gap. Ask before printing any "since" year.
3. **Smitha Prasad vs Smitha Geetha Kumari Singh.** The site shows "Smitha Prasad, Director, Citrine". The only Smitha in the records is Smitha Geetha Kumari Singh, who is a director of Citrine Hotels and Resorts Pvt Ltd, not of Citrine Hospitality Ventures. Confirm the name form and which board she sits on.
4. **Samson / Shamson Benedict:** the spelling differs between the site and the registry. Confirm the preferred public spelling.
5. **Ashwadh Prasad:** not on either company's board in the records. Confirm the spelling and that "Executive Director" is a job title.
6. **Awards are unverified.** The site names SATA 2022 and Metro MSME 2021; Kerala Link says "twice" and "thrice". Ask for certificates or links before using either.
7. **Portfolio drift.**
   - The 2022–2025 sites list properties that are not on the current site: Contour Island Resort & Spa, Contour Backwaters, Contour Farm Resort, Talenresort Vythiri Villas, Sunview Beach Resort, Indimasi Healing Village, The Terrace Business Hotel, Poovar Island Resort, Wind Chimes Retreat (Coorg) and Annai Resort (Kanyakumari).
   - The current site has properties the older sites did not: Le Crown, Mango Lantern and Amritha Heritage.
   - Ask which past relationships may be mentioned. A "properties we have worked with" line could be powerful but needs consent.
8. **Wave naming:** "Wave Wayanad" (2022), "The Wave Lakeview Resort" (2024) and "Wave Water Front Resort" (current site). Confirm the current name.
9. **The Maldives resorts (`content/external/maldives.md`)** do not appear on any archived Citrine page found, and their fact sheets name AAA Hotels & Resorts. No public source links Citrine to them.
10. **Torres de Selma and Lotus Desaru:**
    - Both are on Citrine's site from August 2024, and the Facebook intro names India, Malaysia and Spain.
    - No outside source states any relationship to Citrine. Lotus Group's own pages name their own management.
    - This is consistent with the house rule of showing no role line.
11. **Torres de Selma country:** the 2024 site says "Cataluña, Spain", which supports the nav label, but the current listing's map pin is in Kerala (`content/REPORT.md`).
12. **Registry filings:** Tofler shows the last AGM as 2022 but also refers to March 2026 numbers. This only matters if filing status is ever cited; it should not be.
13. **The office address is in public archives.** A full Thiruvananthapuram street address appeared on the 2024–2025 site footer, and LinkedIn shows a similar one. The client said the address will come later, so it is not reproduced here.
14. **Gaps:**
    - No property opening dates.
    - Nothing on how Citrine started (the founder's prior career).
    - No mission statement beyond generic copy.
    - No employee count beyond LinkedIn's band.
    - No independent awards.
    - No Kerala Tourism classification for Citrine itself. The Kerala Tourism trade-fair registrant PDFs surfaced in search for "Prasad Manjali", but their text could not be extracted, so their content is unchecked.

---

## 8. Near-misses (NOT this company)

| Name | Why it is not Citrine | Source |
|---|---|---|
| Citrine International Pvt Ltd | Maharashtra company, CIN U45500MH2017PTC292054 (construction) | https://www.tofler.in/citrine-international-private-limited/company/U45500MH2017PTC292054 |
| Citrine Real Estate Pvt Ltd | West Bengal, CIN U45309WB2018PTC224989 | https://paperli.ai/company/citrine-real-estate-private-limited-U45309WB2018PTC224989 |
| Citrine Management Pvt Ltd | Goa, CIN U68200GA2026PTC018084 (real estate) | https://www.taxaj.com/company/citrine-management-private-limited-U68200GA2026PTC018084 |
| Citrine Hotel, Bengaluru | An unrelated Bengaluru hotel on Cvent | https://www.cvent.com/venues/en-US/bengaluru/hotel/citrine-hotel/venue-ea476750-c347-4d56-a37f-6c4dc967d1aa?p=4 |
| Citrus Hotels / Citrus Retreats / Citrus Resorts Chennai | A different brand ("Citrus"), Mumbai/Delhi companies | https://www.tofler.in/citrus-retreats-private-limited/company/U55101MH2005PTC219873 |
| Citrus Backwater Spa Retreat, Alleppey | A different brand, accredited by Kerala Tourism | https://www.keralatourism.org/accredited-centres/view_details/MjMyOQ== |
| Lotus Destinations Pvt Ltd (Kochi), Lotusvalley Beach Resorts Pvt Ltd (Varkala) | Kerala "Lotus" companies, unrelated to Lotus Desaru (Malaysia) or to Citrine | https://www.tofler.in/lotus-destinations-private-limited/company/U63040KL2011PTC027744 |
| "Citron" restaurants, Citron hotels | No company record of this group uses "Citron" | (search dropped on user instruction) |

---

## 9. Suggested material for the Our Story page

What can be said truthfully, each point tied to its source. House rules still apply: no "luxury", no count of properties, no "Kerala brand" framing, and no role lines for individual properties.

1. **Who we are.**
   - Citrine Hospitality Ventures is a hospitality company based in Thiruvananthapuram, incorporated in 2018 [T1].
   - It looks after hotels and resorts on behalf of their owners and handles their sales, marketing and operations. This rests on owner testimonials on the 2022 site [W-home2022]; get the client's wording.
   - Do not claim that Citrine manages every property (`docs/site-rules.md`).
2. **Beyond one place.** From its home in Kerala, Citrine now presents places in other countries, including Spain and Malaysia [W-dest2024]. This fits the brand-scope rule. The 2022 tagline "Hospitality beyond borders" [W-home2022] is the company's own and could return if the client likes it.
3. **More than rooms.**
   - MICE planning and arranging events [W-home2022], [W-home2025].
   - Wellness and health tourism, including the 2019 KIMS medical-travel tie-up [BK].
   - Its own food concepts: Eat by Citrine, Rasa Kitchen [W-home2022], [W-home2025].
   - Use these only if they are still active (ask).
4. **Leadership.** Prasad Manjali leads the company as CEO and Managing Director [BK], [TNL], [Q1] and is active in the local industry body, the South Kerala Hoteliers Forum [ME]. List the other three exactly as the client confirms them.
5. **Avoid until confirmed:** a founding year (2016 vs 2018), awards, guest or property counts, ratings, and any former property names.

### Questions for the client

1. Which legal entity runs the business and takes guest enquiries: Citrine Hospitality Ventures Pvt Ltd (2018) or Citrine Hotels and Resorts Pvt Ltd (2022)? Which name goes in the copyright line and the structured data?
2. When did Citrine start? LinkedIn says 2016; the company was incorporated in 2018. Is there an earlier history, for example Prasad Manjali's earlier career, that you want told?
3. Please confirm the exact public names and titles: "Smitha Prasad" (records show Smitha Geetha Kumari Singh), "Samson" or "Shamson" Benedict, and "Ashwadh Prasad".
4. Can you send proof (certificate, link or photo) of the SATA "Leading Hospitality Company" 2022 and Metro MSME 2021 awards, and confirm how many awards there are in total?
5. May the site mention properties Citrine worked with before (Contour Island Resort, The Terrace, Sunview, Poovar Island, Indimasi, Wind Chimes and others)? Or should it stay with today's portfolio only?
6. Are Eat by Citrine, Rasa Kitchen, Coffee Tree Spa, the Wellness & Health Tourism line and the KIMS medical-travel product still active?
7. Do you have a short mission or founding story in your own words, and do you want "Hospitality beyond borders" back as a line?
8. Are the Maldives resorts part of Citrine's portfolio, and in what way? No public source links them to Citrine.

---

## 10. Sources checked

Short codes used above:

| Code | URL | Result |
|---|---|---|
| T1 | https://www.tofler.in/citrine-hospitality-ventures-private-limited/company/U74999KL2018PTC054900 | Read: registry facts |
| T2 | https://www.tofler.in/citrine-hotels-and-resorts-private-limited/company/U55209KL2022PTC076064 | Read: registry facts |
| T3 | https://www.tofler.in/ash-hospitality-ventures-private-limited/company/U55109KL2018PTC056141 | Read: registry facts |
| Q1 | https://qorpiq.com/director/prasad-manjali/08242202 | Read: six directorships with dates |
| Q2 | https://qorpiq.com/director/shamson-benedict/08242263 | Read: one directorship |
| Q3 | https://qorpiq.com/director/smitha-geetha-kumari-singh/08316928 | Read: three directorships |
| LI | https://www.linkedin.com/company/citrinehotelsandresorts/ | Public view read (founded 2016, 11–50 staff, Thiruvananthapuram) |
| FB | https://www.facebook.com/citrinehospitality/ | Only the page name was readable; "India \| Malaysia \| Spain" seen in a search snippet only |
| FB-wave | https://www.facebook.com/citrinehospitality/videos/wave-by-citrine-wayanad/1099721944162029/ | Seen in search results only |
| BK | https://www.brandkeralaonline.com/2019/12/14/kims-citrine-hospitality-launch-health-card/ | Read |
| TNL | https://www.tourismnewslive.com/2020/08/22/wayanad-matters-prasad-manjali/ | Read |
| KL | https://www.keralalink.co.uk/win-2-nights-stay-at-citrine-hotels-resorts-in-kerala-first-draw-today-1st-may/ | Read |
| ME | https://metroexpedition.com/hospitality-human-resources-conclave-2025-concludes-successfully-in-trivandrum-2/ | Read |
| IMP | https://imperfectpost.com/2020/12/04/eat-by-citrine-the-first-impression | Seen in search results only |
| BKG | https://bookitbutton.booking.com/hotel/in/the-terrace-tvm.en-gb.html | Seen in search results ("The Terrace by Ladder Mgd by Citrine") |
| TRIP | https://ae.trip.com/hotels/varkala-hotel-detail-11026116/sunview-beach-resort | Seen in search results ("Sun View Beach Resort by Citrine") |
| TA | https://www.tripadvisor.ca/Hotel_Review-g2294765-d23338761-Reviews-VANYA_by_Citrine-Nelliyampathy_Palakkad_District_Kerala.html | Seen in search results ("VANYA by Citrine") |
| W-cdx | https://web.archive.org/cdx/search/cdx?url=citrinehotels.com&matchType=domain | Read: capture index (first capture 17 Jun 2019) |
| W-2019 | https://web.archive.org/web/20190617082436/http://citrinehotels.com/ (and 20190913185606) | Read: "Under Construction" |
| W-home2022 | https://web.archive.org/web/20220513044536/https://www.citrinehotels.com/ | Read |
| — | https://web.archive.org/web/20230521033228/https://www.citrinehotels.com/ and 20240301014914 | Read: same layout as 2022 |
| W-about2023 | https://web.archive.org/web/20230521050420/https://www.citrinehotels.com/about-us/ | Read |
| W-about2024 | https://web.archive.org/web/20240807050609/https://www.citrinehotels.com/about.php | Read |
| W-dest2024 | https://web.archive.org/web/20240807064033/https://www.citrinehotels.com/our-destinations.php | Read |
| W-cts | https://web.archive.org/web/20240807064208/https://www.citrinehotels.com/coffee-tree-spa.php | Read: placeholder text only |
| — | https://web.archive.org/web/20240807055723/https://www.citrinehotels.com/ruchikoot.php | Read: menu only |
| — | https://web.archive.org/web/20240807050152/https://www.citrinehotels.com/resort-contour-island-resort-spa.php | Fetched; not needed beyond the menu |
| W-about2025 | https://web.archive.org/web/20251106220014/https://citrinehotels.com/about.php | Read |
| W-home2025 | https://web.archive.org/web/20251011165143/https://citrinehotels.com/ | Read: awards claim, 14-property menu |
| — | https://web.archive.org/web/20240807064125/https://www.citrinehotels.com/ and 20240416205645 | "Internet Archive temporarily offline" at fetch time |
| — | https://web.archive.org/web/20251110110558/https://citrinehotels.com/our-destinations.php | Fetch failed |

Also tried, with nothing useful or no access:

- **Registry mirrors that returned HTTP 403:**
  - https://www.zaubacorp.com/CITRINE-HOSPITALITY-VENTURES-PRIVATE-LIMITED-U74999KL2018PTC054900
  - https://www.thecompanycheck.com/company/citrine-hospitality-ventures-private-limited/U74999KL2018PTC054900
  - https://mycorporateinfo.com/business/citrine-hospitality-ventures-private-limited
- **Current site page:** https://citrinehotels.com/our-destinations.php/ returned 404 (an old URL).
- **Kerala Tourism PDF:** https://apps.keralatourism.org/pdfs/Domestic-Partnership-Meets-2025-26-Registrants.pdf (a search hit for "Prasad Manjali") downloaded, but its text was not extractable here. The 2024-25 trade-fair PDF (https://keralatourism.org/pdfs/Domestic-Trade-Fairs2024-25-Registrants.pdf) was not opened.
- **Directory listing:** https://ftp.keralaholidays.com/hotels/Sunview-Beach-Resort-Spa-by-Citrine (search result only).
- **Web searches run:**
  - "Citrine Hospitality Ventures" Private Limited CIN
  - Citrine Hotels and Resorts Kerala Prasad Manjali
  - "Citrine Hotels and Resorts Private Limited" U55209KL2022PTC076064
  - "Citrine Hotels" Kerala resort
  - "Citrine Hospitality" Thiruvananthapuram
  - "managed by Citrine" hotel Kerala
  - "Citrine Hospitality" Kerala hotel management company news
  - "Citrine Hospitality Ventures"
  - Citrine Hospitality SATA award "Leading Hospitality Company" (no Citrine result)
  - Metro MSME Awards 2021 Citrine Hospitality (no Citrine result)
  - "Prasad Manjali" hospitality
  - "Samson Benedict" OR "Shamson Benedict" hotel Kerala (nothing)
  - "Ashwadh Prasad" (nothing)
  - "Citrine" "Torres de Selma" Ayurveda Spain Kerala (nothing linking the two)
  - "Citrine" "Lotus Desaru" Kerala management (nothing linking the two)
  - "Citrine Hotels" OR "Citrine Hospitality" Wayanad/Varkala/Nelliampathy news 2024–2026
  - "Eat by Citrine" OR "Citrine MICE" OR "Rasa Kitchen" Citrine Trivandrum
- **Not attempted:** the MCA portal (captcha), logged-in LinkedIn and Facebook views, and paid registry reports.


---

<!-- source: research/citrine-timeline.md -->

# Citrine timeline: dated, sourced facts for the Our Story page

Researched 2026-12-08 from public web sources. This file extends two earlier files and does not repeat their detail:

- `content/external/citrine-company-research.md`: registry facts, archived sites and early press
- `content/external/prasad-manjali-due-diligence.md`: directorships and record checks

Rows that come from those files carry the tag **[prev]**. Every other row was found or re-checked today. The page's current timeline (`data/info-pages.ts`, `storyPage`, "The story so far") uses these years: 2018, 2019, 2020 (twice), 2022, 2024 and 2025.

**Confidence**

- **High**: an official or primary source (the awarding body's own winners list, the company registry, a government press release, a Wayback snapshot of the company's site), or two independent outlets that agree.
- **Medium**: one reputable news report, or a wire story (PTI, UNI) that other outlets syndicated.
- **Low**: the company's own claim, a promotional piece, or a search snippet whose page could not be opened.

"Date the source gives" is the publication date of the article or release, not the date it was read.

---

## 1. Chronological table

| When | Event | Source (date the source gives) | Confidence |
|---|---|---|---|
| 2016 | Citrine's LinkedIn page says "Founded 2016". **Conflicts** with the 2018 incorporation. | https://www.linkedin.com/company/citrinehotelsandresorts/ (undated) [prev] | Low |
| 2018, 28 Sep | Citrine Hospitality Ventures Pvt Ltd is incorporated in Thiruvananthapuram (CIN U74999KL2018PTC054900). Prasad Manjali and Shamson (Samson) Benedict are its directors and promoters. | https://www.tofler.in/citrine-hospitality-ventures-private-limited/company/U74999KL2018PTC054900; https://qorpiq.com/director/prasad-manjali/08242202 [prev] | High |
| 2019, Dec | Citrine and KIMS Healthcare launch "KIMS Health First", a medical-travel product for overseas visitors. Prasad Manjali is named MD and CEO. | https://www.brandkeralaonline.com/2019/12/14/kims-citrine-hospitality-launch-health-card/ (14 or 19 Dec 2019; the URL and the page differ) [prev] | Medium |
| 2020, 22 Aug | Interview with Prasad Manjali during Covid, "Wayanad would be the first destination in Kerala to recover". He asks for loan moratoriums and wage support. | https://www.tourismnewslive.com/2020/08/22/wayanad-matters-prasad-manjali/ (22 Aug 2020) [prev] | Medium |
| 2020, Dec | Eat by Citrine is serving food in Thiruvananthapuram. The evidence is a customer's blog post. | https://imperfectpost.com/2020/12/04/eat-by-citrine-the-first-impression (4 Dec 2020) [prev] | Low |
| 2021 | The company says it won the "Metro MSME Awards in 2021". **No independent source found** (searched again today). | Citrine site, archived 11 Oct 2025: https://web.archive.org/web/20251011165143/https://citrinehotels.com/ [prev] | Low |
| 2022, 17 Mar | Tavaz Ventures Pvt Ltd is incorporated, with Prasad Manjali as Managing Director. Its board includes Siji Chandra Sekaran Nair. **This is the company that co-organises GTM** (see §3). | https://qorpiq.com/company/tavaz-ventures-private-limited/U55101KL2022PTC074520 [prev] | Medium (registry mirror, one source) |
| 2022, May | The company site is live under the line "Hospitality beyond borders". It lists four divisions: Hotels & Resorts, Wellness & Health Tourism, MICE, and Eat by Citrine. Vanya, Wave and others are featured. | https://web.archive.org/web/20220513044536/https://www.citrinehotels.com/ (13 May 2022) [prev] | High |
| 2022, 10 Jun | Citrine Hotels and Resorts Pvt Ltd is incorporated (CIN U55209KL2022PTC076064). It is a second company, separate from Citrine Hospitality Ventures. | https://www.tofler.in/citrine-hotels-and-resorts-private-limited/company/U55209KL2022PTC076064 [prev] | High |
| 2022, 29–30 Sep | **SATA 2022** (South Asian Travel Awards, 6th edition, Adaaran Select Hudhuran Fushi, Maldives). **Citrine Hospitality Ventures Pvt Ltd** is listed as a SILVER AWARDS winner, India (South). The official card shows no category name. Sources disagree on the category (see §4, conflict 1). | Official winners list. The URL says 2021 but the page title is "Winners — 2022": https://www.southasiantravelawards.com/winners/2021 (read 2026-12-08). Host venue: https://www.southasiantravelawards.com/hosts/6/2022-adaaran-select-hudhuran-fushi | High (that it won); Low (the category) |
| 2022, 29–30 Sep | **SATA 2022: Vanya Holiday Resort**, SILVER AWARDS, India (South), "Leading Wildlife Lodge, Tented Camp". | Same official page as above | High |
| 2022 | The company says Vanya also won the **Metro Expedition Award** for "Best Jungle Resort/Lodge" in 2022. No independent source found. | https://citrinehotels.com/directory/business/vanya-holiday-resort/ (current site, undated) | Low |
| c. 2022 | A Facebook video presents "Wave by Citrine, Wayanad" as a new addition. The date is estimated from a search snippet. | https://www.facebook.com/citrinehospitality/videos/wave-by-citrine-wayanad/1099721944162029/ [prev] | Low |
| 2023, 19 May | The Global Travel Market is announced for 27–30 Sep 2023 in Thiruvananthapuram. The organisers are **Tavaz Ventures** and the South Kerala Hoteliers Forum, with partner bodies. Registration is at gtmt.in. | https://indiaeducationdiary.in/?p=404716 (19 May 2023) | Medium |
| 2023, 25 Sep | A PTI preview of GTM 2023 quotes **"Prasad Manjali, GTM chief coordinator"**: most buyers are visiting Kerala for the first time. | https://www.devdiscourse.com/article/science-environment/2607002-tourism-sector-stakeholders-from-across-world-to-assemble-in-thiruvananthapuram-for-travel-expo (PTI, 25 Sep 2023) | Medium |
| 2023, 27–30 Sep | **GTM 2023, the first edition.** It opens at The Leela Kovalam, with the expo at the Travancore International Convention Centre, Greenfield Stadium, Karyavattom. A closing statement lists **Citrine Hospitality Ventures** among the organisers, with SKHF, TCCI, Tavaz Ventures and Metro Media. Reported scale: participants from about 24 countries and more than 20 states, 1,000+ trade visitors, 200+ stalls. | https://newsdrum.in/business/focus-more-on-niche-products-to-tap-market-demand-global-travel-market-1426474 (PTI, 30 Sep 2023); the same PTI text at https://www.latestly.com/agency-news/india-news-focus-more-on-niche-products-to-tap-market-demand-global-travel-market-5452895.html | Medium (one wire story; the 25 Sep preview does not list Citrine) |
| 2023, 9–10 Oct | **SATA 2023** (7th edition, Sheraton Grand Bangalore at Brigade Gateway). Three Citrine-branded SILVER awards, all India (South): **Vanya Holiday Resort, By Citrine**, "Leading Wildlife Lodge, Tented Camp"; **Isola Di Cocco By Citrine**, "Leading Boutique Hotel/Resort"; **Indimasi Healing Village by Citrine**, with no category on its card. | Official winners list: https://www.southasiantravelawards.com/winners/2023 (read 2026-12-08). Event dates: https://www.southasiantravelawards.com/news/topic/114 | High |
| 2024, 1 May | A promotion in Kerala Link (UK) says Citrine "oversees 14 hotels and resorts" and has won international awards "twice". | https://www.keralalink.co.uk/win-2-nights-stay-at-citrine-hotels-resorts-in-kerala-first-draw-today-1st-may/ (1 May 2024) [prev] | Low |
| 2024, Aug | Torres de Selma (Cataluña, Spain) and Lotus Desaru (Johor, Malaysia) are in the company site's destination menu. This is the first snapshot that shows them, not a date they joined. | https://web.archive.org/web/20240807064033/https://www.citrinehotels.com/our-destinations.php (7 Aug 2024) [prev] | High (for "listed by"); unknown join date |
| 2024, 25 Sep | **Prasad Manjali, "Award Judging Committee Chairman"**, attends the Metro Expedition Tourism Awards 2024 function, held on board Classical Imperial Cruise. | KITTS press release on keralatourism.org: https://www.keralatourism.org/articlesonkerala/25_09_202420240926061006_1.pdf (26 Sep 2024) | High |
| 2024, Oct / Dec | The Neelagiri Heritage page (Oct) and the Vishram Village page (Dec) are first archived on citrinehotels.com. These are first-archived dates, not opening dates. | https://web.archive.org/cdx/search/cdx?url=citrinehotels.com&matchType=domain [prev] | Medium |
| 2025, 9 Apr | Kerala Tourism and Malaysia Airlines launch a "Look East" partnership in Thiruvananthapuram. **Prasad Manjali, Secretary General of the South Kerala Hoteliers Forum**, gives a presentation. | Kerala Tourism newsletter, issue 381: https://www.keralatourism.org/newsletter/news/2025/kt-strengthens-east-asian-links-through-malaysia-airlines-partnership/2312 (May 2025) | High (state tourism department) |
| 2025, ~1 Sep | As SKHF Secretary General, Prasad Manjali gives the welcome at the Hospitality Human Resources Conclave in Trivandrum. | https://metroexpedition.com/hospitality-human-resources-conclave-2025-concludes-successfully-in-trivandrum-2/ (1 Sep 2025) [prev] | Medium |
| 2025, Oct | Prasad Manjali ("Citrine Hotels") is elected to the Kerala Travel Mart Society committee for 2025–27. **Unverified:** the KTM pages return 404, and today's search found a different partial list of officers that does not name him. | Search snippets of https://www.keralatravelmart.org/?p=127 and https://keralatravelmart.org/Content/Uploads/Admin/List_of_Nominations_received.pdf [prev] | Low |
| 2026, 30 May | Press meet for GTM 2026, attended by **"Shri Prasad Manjali, Secretary, SKHF"** and Siji Nair (CEO, GTM). | https://thevoiceofchandigarh.com/?p=68761 (30 May 2026) | Medium |
| 2026, 3–5 Jun | **GTM 2026, the second edition.** It opens at Kovalam. The expo is at Golden Palace Convention Centre, Neyyattinkara. Organisers: SKHF, TCCI, Thavass Ventures and Metro Mart, with Kerala Tourism and India Tourism. **No 2026 report names Citrine as an organiser.** Reported scale: 60,000+ B2B meetings (against about 38,000 at the first edition), 228 stalls, about 2,000 domestic and 100 international buyers. Prasad Manjali, "Secretary of South Kerala Hoteliers Forum", is present at the inauguration. | https://english.metrovaartha.com/news/kerala/gtm-2026-clocks-over-60000-b2b-meets-imparts-momentum-to-kerala-tourism (6 Jun 2026); https://www.bizzbuzz.news/Industry/Tourism/ap-gets-award-for-tourism-promotion-in-kerala-1393374 (5 Jun 2026); https://www.onmanorama.com/travel/kerala/2026/05/03/global-travel-market-2026-in-thiruvananthapuram-dates.html (3 May 2026) | High (the event itself, several outlets); Medium (the figures, which come from the organisers) |
| 2026, 21 Jun | As SKHF Secretary General, Prasad Manjali welcomes the state budget's pilgrimage and heritage tourism proposals. | https://thevoiceofchandigarh.com/skhf-welcomes-budget-proposals-on-pilgrimage-and-heritage-tourism/ (21 Jun 2026) [prev] | Medium |
| 2026, 28 Nov | GTM's **third edition** is announced for 9–10 Jun 2027 in Thiruvananthapuram. Expected: 300+ exhibitors, 500 hosted buyers, 2,000 trade visitors. **Conflicts** with a 6 Jun 2026 report that the next edition would be in Andhra Pradesh. | https://www.uniindia.com/south-india/tourism-kerala-gtm/259736 (UNI, 28 Nov 2026; behind a paywall after the first lines) | Medium |

**Properties with no dated public source** (searched today and earlier): Anubhav Resort (Munnar), Le Crown Hotel (Vagamon), Mango Lantern (Kollam), Amritha Heritage (Thiruvananthapuram), and the four Maldives resorts (Hondaafushi, Filitheyo, Medhufushi, Canareef). No public source links the Maldives resorts to Citrine; their fact sheets name AAA Hotels & Resorts. For Wave, Neelagiri, Vishram, Torres de Selma and Lotus Desaru, only "first seen on Citrine's site" dates exist (above). No signing or opening date was found for any property.

---

## 2. Prasad Manjali

| Fact | Source and date | Confidence |
|---|---|---|
| Director and promoter of Citrine Hospitality Ventures since 28 Sep 2018 (DIN 08242202) | Tofler, Qorpiq [prev] | High |
| Called MD and CEO of Citrine Hospitality Ventures in the press (Dec 2019, Aug 2020); "CEO & Managing Director" on today's site | Brand Kerala 2019; Tourism News Live 2020 [prev] | High |
| Managing Director of Tavaz Ventures Pvt Ltd since 17 Mar 2022. Tavaz is a GTM co-organiser: "Tavaz Ventures" in 2023 reports, "Tavas" in one 2023 report, "Thavass Ventures" in 2026 reports | Qorpiq [prev]; PTI 25 and 30 Sep 2023; Metrovaartha 6 Jun 2026 | Medium. That Tavaz and Thavass are the same company is *inference* from the near-identical names; no source says so |
| **GTM chief coordinator** (first edition, 2023) | PTI via Devdiscourse, 25 Sep 2023 | Medium (one wire story) |
| South Kerala Hoteliers Forum: **"Secretary General"** (Apr 2025, Sep 2025, Jun 2026) and **"Secretary"** (30 May and 5 Jun 2026) | Kerala Tourism newsletter May 2025; Metro Expedition 1 Sep 2025; Voice of Chandigarh 30 May and 21 Jun 2026; BizzBuzz 5 Jun 2026 | High (an SKHF office-bearer); the exact title varies |
| Award Judging Committee Chairman, Metro Expedition Tourism Awards 2024 | KITTS press release, 26 Sep 2024 | High |
| Presented at the Kerala Tourism–Malaysia Airlines "Look East" launch, 9 Apr 2025 | Kerala Tourism newsletter, May 2025 | High |
| Kerala Travel Mart Society committee, 2025–27 | Search snippets only [prev] | Low |
| **Earlier career:** undated Tripadvisor review replies, seen only as search snippets, are signed "Prasad Manjali, Corporate Director, Uday Samudra Leisure Beach Hotel & Spa, Kovalam" and "Director / Owner, Contour Island Resort & Spa, Wayanad". He is **not** a director of Contour Holiday Resorts Pvt Ltd on record [prev]. No dates, so these cannot go on a timeline. | https://www.tripadvisor.com/Hotel_Feature-g311295-d595650-zft19090-Uday_Samudra_Leisure_Beach_Hotel_Spa.html (HTTP 403, snippet only); Contour Tripadvisor pages (snippets) | Low |
| Personal awards, education, roles before 2018 | **Not found** | — |

The GTM 2026 award night was the "Metro Expedition-GTM Tourism Awards". A Kerala Kaumudi snippet names Siji Nair as managing director of Metro Awards. So Prasad's 2024 judging role and GTM share one organiser network (SKHF, Metro Media/Mart, Tavaz). That is context only, not for the page.

---

## 3. Global Travel Market (GTM)

**Name:** the press calls it the "Global Travel **Market**" almost everywhere. The 30 May 2026 article also says "Global Travel **Mart** Expo 2026". The user's brief says "Global Travel Mart". **Confirm the official name** before printing it. Do not confuse it with the Kerala Travel Mart (KTM), a separate Kochi show, or with India Tourism's own "Global Travel Mart" (Travtalk India tag page).

| Edition | Dates | Venues | Organisers named | Scale reported | Sources |
|---|---|---|---|---|---|
| 1st, GTM 2023 | 27–30 Sep 2023 (opening on World Tourism Day) | Opening at The Leela Kovalam; expo at the Travancore International Convention Centre, Greenfield Stadium, Karyavattom; closing at Kerala Arts and Crafts Village, Kovalam | May 2023: Tavaz Ventures and SKHF, with SIHRA, Kerala Tourism, KTDA and TCCI. 25 Sep: SKHF, TCCI, Tavas Ventures, Metro Media. **30 Sep: the same plus Citrine Hospitality Ventures** | About 24 countries, 20+ states; 1,000+ trade visitors; 600+ domestic and 100 international tour operators; 100+ corporate buyers; 200+ stalls. About 38,000 B2B meetings, per the CEO in June 2026 | indiaeducationdiary 19 May 2023; PTI 25 Sep 2023; PTI 30 Sep 2023; Metrovaartha 6 Jun 2026 |
| 2nd, GTM 2026 | 3–5 Jun 2026 | Opening at Uday Samudra, Kovalam (opened by CM V D Satheesan); expo at Golden Palace Convention Centre, Neyyattinkara; awards at The Leela Kovalam; closing at Kerala Arts and Crafts Village | SKHF, TCCI, Thavass Ventures, Metro Mart, with Kerala Tourism and India Tourism | 60,000+ B2B meetings; 228 stalls; about 2,000 domestic and 100 international buyers; 300 corporate buyers. Metro Expedition-GTM Tourism Awards: Andhra Pradesh named Best Tourism Promotion State | Onmanorama 3 May 2026; Voice of Chandigarh 30 May 2026; BizzBuzz 5 Jun 2026; Metrovaartha 6 Jun 2026 |
| 3rd, announced | 9–10 Jun 2027 | Thiruvananthapuram | Not visible (paywall) | Expected: 300+ exhibitors, 500 hosted buyers, 2,000 trade visitors | UNI 28 Nov 2026 |

- **No 2024 or 2025 edition was found.** The second edition came in 2026, so the show is not yearly in practice, even though the 2023 preview called it "annual".
- **Spokespeople:** Siji Nair is CEO of GTM in every report. Prasad Manjali was "chief coordinator" in 2023 and appears as SKHF Secretary in 2026.
- The GTM website, gtmt.in, returned an empty page today.

---

## 4. Conflicts

1. **The SATA 2022 category for Citrine Hospitality Ventures.** The official winner card (Silver, India (South)) shows no category. A search summary of the official list and of an Ayurveda Magazine article (now 404) said "Leading Destination Promoter". The company's site says "Leading Hospitality Company". SATA's nominee page for "Leading Hospitality Development Company" (https://southasiantravelawards.com/categories/63, no year shown) lists Citrine. Use "SATA 2022, Silver" with no category until the client sends the certificate.

> **Settled (user, 2026-12-08):** Citrine Hospitality Ventures' SATA 2022 award category is **Leading Hospitality Company**. "Leading Destination Promoter" (Ayurveda Magazine) is not to be used.

2. **Vanya's 2022 category.** The official list says "Leading Wildlife Lodge, Tented Camp". The company's page and the Ayurveda Magazine snippet say "Jungle Resort". Prefer the official wording.
3. **Award level.** Every Citrine award on the SATA lists is **Silver**, not Gold. Copy must not imply "South Asia's leading" without the level. *Inference from the page layout:* the India (South) region tag suggests these are regional awards.
4. **Citrine as a GTM organiser.** Only the 30 Sep 2023 PTI statement lists Citrine. The May and 25 Sep 2023 reports and every 2026 report do not; Tavaz/Thavass Ventures, Prasad Manjali's other company, is listed instead.

> **Confirmed (user, 2026-12-08):** "He was there": Prasad Manjali was at GTM. This confirms his presence, not Citrine's organiser role or his title; keep those open.
5. **Prasad Manjali's SKHF title:** "Secretary General" vs "Secretary".
6. **GTM's next host:** Andhra Pradesh (Metrovaartha, 6 Jun 2026) vs Thiruvananthapuram, 9–10 Jun 2027 (UNI, 28 Nov 2026). The later report probably reflects the current plan, but this is unconfirmed.
7. **Founding year:** 2016 (LinkedIn) vs 2018 (incorporation) [prev].
8. **Award counts.** The company claims SATA 2022 and Metro MSME 2021; Kerala Link says "international awards twice, MSME thrice" [prev]. The official SATA lists show one company award (2022) and four property awards (2022: Vanya; 2023: Vanya, Isola Di Cocco, Indimasi).

---

## 5. Gaps and claims that need the client's confirmation

1. **SATA certificates.** Ask for the 2022 company award (and its category) and the Vanya 2022 and 2023 certificates. The official lists confirm the wins (Silver); only the category wording is open.
2. **Isola Di Cocco and Indimasi Healing Village** won SATA 2023 "by Citrine", but neither is in today's portfolio. May the page mention awards won by past properties?
3. **Metro Expedition Award (Vanya, 2022) and Metro MSME (2021):** no outside source. Ask for proof.
4. **GTM.** Confirm the official name ("Market" or "Mart"), Citrine's role (organiser in 2023? in 2026?), Prasad Manjali's title at GTM, the link between Tavaz and Thavass Ventures, and whether a third edition is set for June 2027.
5. **Property join dates.** No public date exists for when any current property joined Citrine. Ask for a year for each: Wave, Neelagiri, Vanya, Anubhav, Le Crown, Mango Lantern, Vishram Village, Amritha Heritage, Torres de Selma, Lotus Desaru, and the Maldives resorts (if they are Citrine's at all).
6. **Prasad Manjali's career before 2018,** including the undated Uday Samudra and Contour roles, his education, and his SKHF title and the year he took it.
7. **KTM Society committee 2025–27:** still unverified.
8. **Founding year (2016 or 2018)** and whether the September 2018 "two founders" framing is how the client wants it told.

---

## 6. Searches and pages that gave nothing

**Searches with no Citrine result:**
- "Global Travel Mart" Prasad Manjali
- "Prasad Manjali" GTM OR "Global Travel Market"
- "Citrine Hospitality" GTM organisers
- Tavaz OR Thavass Ventures Siji Nair
- "Prasad Manjali" interview/career/general manager
- "Anubhav" Munnar Citrine
- "by Citrine" resort opened/launched
- Citrine with Le Crown, Neelagiri, Mango Lantern, Vishram or Amritha
- Citrine Maldives AAA Hondaafushi etc.
- Metro MSME / Metro Expedition award Citrine
- SATA winners 2018, 2019, 2024, 2025 and 2026: no Citrine entries (2018 and 2019 list only Uday Samudra)

**Pages that could not be read:**
- Ayurveda Magazine SATA 2022 article (404)
- SATA news pages /news/topic/101 and /114 (404 to the fetcher; seen in search only)
- theprint.in (timeout)
- inkl.com (403)
- tourismindia.org (connection refused)
- Tripadvisor (403)
- keralatravelmart.org pages (404)
- web.archive.org (blocked for this tool)


---

<!-- source: content/external/prasad-manjali-due-diligence.md -->

# Prasad Manjali: business due diligence

Researched 2026-12-05 from public web sources. This file extends `content/external/citrine-company-research.md`; facts already set out there are referenced, not repeated in full. The scope is his professional and public business record only. No home address, family details, personal contact details or other private information was collected.

**Confidence marks**
- **Confirmed**: two independent sources agree.
- **Single source**: only one source.
- **Unverified**: a search snippet or company claim that could not be opened or checked.

**Facts and inference are kept apart.** Every line marked *Inference* is our reading of the facts. No source states it.

---

## Summary verdict

The public record shows an established hospitality entrepreneur with a clean record. Prasad Manjali (DIN 08242202) has been a director of six active private companies in Thiruvananthapuram since 2018, Citrine Hospitality Ventures among them. No company of his shows as struck off, dormant or in liquidation in the registry mirrors read. Indian Kanoon returned no judgment naming him or Citrine Hospitality, and no news report of fraud, unpaid dues, a consumer case, insolvency or a cheque-bounce case was found. His public profile is consistent and verifiable. The press called him MD and CEO of Citrine (2019, 2020). He spoke as Secretary General of the South Kerala Hoteliers Forum (2025, 2026). He was listed on the Kerala Travel Mart Society's elected committee for 2025–27. Nothing found traces his career before 2018, and the company's award claims are still unverified. Much of the record is not public: private-company filings sit behind paywalls and the press covers few of them. "No adverse finding" therefore means nothing turned up in free public sources. It is not a clearance. It is safe to promote him on the Our Story page in the confirmed terms listed at the end.

---

## 1. Identity and roles

| Fact | Source | Confidence |
|---|---|---|
| Name in the registry: PRASAD MANJALI, DIN 08242202, DIN status "Approved", no deactivation shown | https://qorpiq.com/director/prasad-manjali/08242202 | Single source (the MCA portal was not checked because of its captcha) |
| Director and individual promoter of Citrine Hospitality Ventures Pvt Ltd (CIN U74999KL2018PTC054900) since 28 Sep 2018 | Qorpiq (above); https://www.tofler.in/citrine-hospitality-ventures-private-limited/company/U74999KL2018PTC054900 | Confirmed |
| Called "Managing Director and CEO" of Citrine Hospitality Ventures | https://www.brandkeralaonline.com/2019/12/14/kims-citrine-hospitality-launch-health-card/ (2019); https://www.tourismnewslive.com/2020/08/22/wayanad-matters-prasad-manjali/ (2020) | Confirmed (the registry shows "Director"; MD/CEO is his job title in the press) |
| Called "Director of Contour Group of Hotels & Resorts" (Aug 2020) | Tourism News Live (above) | Single source. He is **not** a director on record of Contour Holiday Resorts Pvt Ltd (CIN U55101KL2006PTC019652), whose board is Suresh Narayanan Nair and Lekha Suresh: https://www.tofler.in/contour-holiday-resorts-private-limited/company/U55101KL2006PTC019652. *Inference:* "Director" there was a working title tied to Citrine's management of Contour Island Resort, not a board seat. |
| Secretary General, South Kerala Hoteliers Forum (SKHF) | https://metroexpedition.com/hospitality-human-resources-conclave-2025-concludes-successfully-in-trivandrum-2/ (Sep 2025); https://thevoiceofchandigarh.com/skhf-welcomes-budget-proposals-on-pilgrimage-and-heritage-tourism/ (21 Jun 2026) | Confirmed |
| Committee member of the Kerala Travel Mart (KTM) Society, elected 2025 for 2025–27, listed as "Prasad Manjali (Citrine Hotels)". The 2025 nomination list names him under "Citrine Hospitality Ventures Pvt Ltd" | Search snippets of https://www.keralatravelmart.org/?p=127 and https://keralatravelmart.org/Content/Uploads/Admin/List_of_Nominations_received.pdf (both return 404 now; the Wayback Machine could not be reached) | Unverified (seen in two search snippets but not read directly) |
| Team page on citrinehotels.com: "Managing Director, Citrine Hospitality Ventures pvt.ltd." | Search snippet of https://www.citrinehotels.com/team/prasad-manjali/ (404 now) | Unverified (the company's own page in any case) |

## 2. Companies (all directorships found)

Source for every row: https://qorpiq.com/director/prasad-manjali/08242202. The company pages on qorpiq.com and tofler.in are cited where they add something. The mirror shows **six current directorships, no past or ceased ones, and none struck off, dormant, amalgamated or in liquidation.**

| Company | CIN | Since | Role | Status | Notes | Confidence |
|---|---|---|---|---|---|---|
| Citrine Hospitality Ventures Pvt Ltd | U74999KL2018PTC054900 | 28 Sep 2018 | Director, promoter | Active | Co-director Shamson Benedict. Paid-up INR 1 lakh. One open charge, Punjab National Bank, INR 10 lakh, 13 Oct 2020. Tofler: "No risks identified". Last AGM shown is **30 Sep 2022**. | Confirmed (Tofler and Qorpiq) |
| Ash Hospitality Ventures Pvt Ltd | U55109KL2018PTC056141 | 31 Dec 2018 | Director, promoter | Active | Co-director Smitha Geetha Kumari Singh. No charges. Tofler: "No risks identified". Last AGM shown is **30 Nov 2021**. https://www.tofler.in/ash-hospitality-ventures-private-limited/company/U55109KL2018PTC056141 | Confirmed |
| Tavaz Ventures Pvt Ltd | U55101KL2022PTC074520 | 17 Mar 2022 | Managing Director, promoter | Active | Activity "Trading". Paid-up INR 1 lakh. Board: Prasad Manjali, Siji Chandra Sekaran Nair, Raveendranath Mohanakumar, Sajeev Kumar Nadarajan Pillai. Accounts and annual return for FY 2023-24 filed (10 May 2024, 31 Jan 2025). The auditor appointed 21 Apr 2022 resigned 9 May 2023. https://qorpiq.com/company/tavaz-ventures-private-limited/U55101KL2022PTC074520 | Single source |
| Coffee Tree Spa Pvt Ltd | U85100KL2022PTC076021 | 7 Jun 2022 | Director, promoter | Active | Co-director Smitha Geetha Kumari Singh. Paid-up INR 20,000. No charges. https://qorpiq.com/company/coffee-tree-spa-private-limited/U85100KL2022PTC076021 | Confirmed (in the first research file) |
| Citrine Hotels and Resorts Pvt Ltd | U55209KL2022PTC076064 | 10 Jun 2022 | Director, promoter | Active | Co-director Smitha Geetha Kumari Singh. No charge ever registered. https://qorpiq.com/company/citrine-hotels-and-resorts-private-limited/U55209KL2022PTC076064 | Confirmed |
| Satyaka Yoga and Wellness Pvt Ltd | U55101KL2025PTC098533 | 14 Nov 2025 | Director | Active | Nothing else found. A general web search finds no trace of it. | Single source |

**Facts on compliance:**
- No strike-off, disqualification or "active non-compliant" flag appears on any page read.
- Qorpiq states that it did **not** run a DIN-disqualification or non-compliant-company check, so no flag means "not checked" rather than "clear".
- Filing histories for four of the companies are behind paid reports.

**Inference (unverified):** Tofler shows the last AGM as 2022 for Citrine Hospitality Ventures and 2021 for Ash Hospitality. Either the mirror is out of date or annual filings are late. Only the MCA master data or a paid report can settle this. It matters for the client's own compliance, not for the website.

**Inference:** Siji Chandra Sekaran Nair, a director of Tavaz, may be the Siji Nair, CEO of Global Travel Market, quoted next to Prasad Manjali in the June 2026 SKHF article. No source links the two names, but if they are the same person it shows an established local network rather than a concern.

## 3. Career

| Fact | Source | Confidence |
|---|---|---|
| Runs Citrine Hospitality Ventures as MD/CEO from 2018–19 | See §1 | Confirmed |
| Took part in the Contour Island Resort & Spa, Wayanad, reopening after lockdown (2020); the property was later sold as "Contour Island Resort & Spa by Citrine" | Tourism News Live (above); https://m.booking.com/hotel/in/contour-island-resort-and-spa.en-gb.html | Confirmed (two sources for the link between Citrine and Contour Island) |
| Career **before 2018**: hotel groups, roles, years, education | No source found (searches covered LinkedIn, the press and interviews) | **Not found** |

*Inference:* the DIN 08242202 was issued in 2018, when the companies were set up, so he was not a company director before then. That fits a career as a hotel professional or manager before he set up his own firm, but nothing confirms it. Ask him.

## 4. Press

**Positive or neutral** (no negative coverage was found):

| Date | Outlet | What | URL | Confidence |
|---|---|---|---|---|
| Dec 2019 | Brand Kerala | KIMS and Citrine "KIMS Health First" medical-travel launch; he is named MD & CEO | https://www.brandkeralaonline.com/2019/12/14/kims-citrine-hospitality-launch-health-card/ | Single source |
| 22 Aug 2020 | Tourism News Live | Interview, "Wayanad Matters": he predicts Wayanad would recover first and asks for loan moratoriums and wage support for tourism | https://www.tourismnewslive.com/2020/08/22/wayanad-matters-prasad-manjali/ | Single source |
| 1 Sep 2025 | Metro Expedition | He welcomes delegates to the Hospitality Human Resources Conclave, Trivandrum, as SKHF Secretary General | https://metroexpedition.com/hospitality-human-resources-conclave-2025-concludes-successfully-in-trivandrum-2/ | Single source |
| 21 Jun 2026 | The Voice of Chandigarh | As SKHF Secretary General he welcomes the state budget's pilgrimage and heritage tourism proposals and argues for Sree Padmanabhaswamy Temple in the strategy | https://thevoiceofchandigarh.com/skhf-welcomes-budget-proposals-on-pilgrimage-and-heritage-tourism/ | Single source |
| 2025 | Kerala Travel Mart Society | Elected committee member, 2025–27 | see §1 | Unverified |

**Awards:** the company claims SATA 2022 and Metro MSME 2021. No independent source was found (see the first research file, §5). No award in his own name was found.

## 5. Legal and regulatory

| Check | Result | Source | Confidence |
|---|---|---|---|
| Indian Kanoon, "Prasad Manjali" | No results | https://indiankanoon.org/search/?formInput=%22Prasad%20Manjali%22 | Single source (searched directly) |
| Indian Kanoon, "Citrine Hospitality" | No results | https://indiankanoon.org/search/?formInput=%22Citrine%20Hospitality%22 | Single source (searched directly) |
| Consumer commission, NCLT or insolvency news for Citrine Hotels or Citrine Hospitality | Nothing found. A Thiruvananthapuram bedbug compensation case (Oct 2026) concerns **Roop Mahal Hotel**, which is not linked to Citrine. | https://www.onmanorama.com/news/kerala/2026/10/10/hotel-ordered-to-pay-compensation-for-bedbug-bites.html | Single source |
| Cheque bounce (Section 138 NI Act), fraud, unpaid-dues or labour news | Nothing found in web searches | searches listed in §10 | Single source |
| Registry risk flags | Tofler "No risks identified" for Citrine Hospitality Ventures and Ash Hospitality | Tofler pages (§2) | Single source each |
| eCourts district case search, MCA master data, DIN disqualification list, paid litigation reports | **Not checked** (captcha or paywall) | — | — |

Indian Kanoon mostly holds High Court and Supreme Court judgments. District magistrate cheque-bounce cases and consumer complaints are often not on it, so a clean result there does not prove that no lower-court case exists.

## 6. Reputation

| Signal | Finding | Source | Confidence |
|---|---|---|---|
| Employee reviews (Glassdoor, AmbitionBox) | No listing for Citrine Hospitality Ventures. AmbitionBox "Citrine Hotel" (2.3/5, 4 reviews) appears to be the **unrelated Bengaluru Citrine Hotel**: it has a Bengaluru location page and the page itself returned 403. Do not attribute it to the client. | https://ambitionbox.com/reviews/citrine-hotel-reviews | Unverified |
| Guest reviews naming management | No public complaint naming Citrine's management or Prasad Manjali was found. Properties appear on OTAs as "… by Citrine" (Contour Island, Sunview, VANYA). | Booking.com, Trip.com (above, and first research file) | Single source |
| Standing in the trade | Office-bearer of a regional hoteliers' body; elected to the KTM Society committee | §1 | Confirmed (SKHF) / Unverified (KTM) |

## 7. Red flags

No hard red flag (litigation, fraud, strike-off, disqualification or adverse press) was found. The points below are soft points worth knowing:

1. **Late filings possible (unverified).** The last AGM on Tofler is 2022 for Citrine Hospitality Ventures and 2021 for Ash Hospitality. Sources: the Tofler pages in §2. This may just be lag in the mirror.
2. **Title vs record.** "Director, Contour Group" (2020) is not a board seat on record (§1). This is common practice in hotel management, but don't repeat the title on the site.
3. **Unverified awards** are claimed by the company (first research file, §5).
4. **Portfolio churn.** Many properties managed in 2022–2025 have since left (first research file, §7). This is normal for a management company, but it means that "properties we have run" claims need consent.
5. **Auditor resignation at Tavaz Ventures** (9 May 2023), about a year after appointment. Source: Qorpiq. This is often routine, and the reason is unknown.
6. **Limited public sources.** Private-company filings are mostly behind paywalls, and there is no public career trail before 2018.

## 8. Same-name confusion risk

- **Spellings.** "Manjali" is the registry spelling and is used consistently by the press. "Manjaly" and "Manjalil" returned **no** matching hospitality person.
- **Unrelated people and places.** Manjali / Manjaly is a place name (near North Paravur, Ernakulam). "Manjaly Backwater Resort, Cochin" is an unrelated property. Franson Manjali (a linguist, died 2023) is unrelated.
- **Unrelated "Citrine" companies** are listed in the first research file, §8; also Citrine Medspa (Nebraska, USA) and "Citrin" (USA) in the review sites.
- **Rule:** match on **DIN 08242202** or "Citrine Hospitality Ventures" before attributing anything to him.

## 9. Open questions (for the client or a paid check)

1. What was his career before Citrine (employers, roles, years, education)? Ask him for a short bio he approves.
2. Are Citrine Hospitality Ventures' and Ash Hospitality's annual filings up to date (AGM after 2022 / 2021)? A paid Tofler or MCA master-data check would settle it.
3. Kerala Travel Mart committee 2025–27: can he confirm it, and send a link or letter?
4. SATA and Metro MSME awards: ask for certificates.
5. Is "Contour Group of Hotels & Resorts" a past management contract? May it be mentioned?
6. What does Satyaka Yoga and Wellness (2025) do, and is it part of the Citrine story?
7. For a full clearance, run an eCourts party-name search (Thiruvananthapuram district courts) and a paid litigation report. These were not done here.

## 10. Searches run (2026-12-05)

`"Prasad Manjali"`; `"Prasad Manjaly" hotel OR resort OR hospitality`; `"Prasad Manjali" OR "Prasad Manjaly" OR "Prasad Manjalil" Kerala`; `Prasad Manjali hotelier Thiruvananthapuram tourism`; `"Prasad Manjali" linkedin OR "general manager" OR "Contour"`; `"Prasad Manjali" SKHF OR "Hoteliers Forum" OR "Travel Mart" news`; `"South Kerala Hoteliers Forum" Prasad`; `"South Kerala Hoteliers Forum" Secretary General`; `Kerala Travel Mart election 2025 result Prasad Manjali Citrine`; `"Manjali" "Citrine" Kerala Travel Mart 2025 committee`; `"Citrine Hospitality" complaint OR fraud OR cheated OR salary OR dues OR case`; `"Citrine Hotels" OR "Citrine Hospitality" consumer commission OR "consumer forum" OR NCLT Kerala`; `"by Citrine" resort review management refund complaint Kerala`; `Citrine Hospitality Ventures reviews employees ambitionbox OR glassdoor`; `"Contour Island Resort" Wayanad management Citrine Prasad`; `"Contour Group of Hotels" Kerala director`; `Tavaz Ventures Private Limited U55101KL2022PTC074520`; `Satyaka Yoga and Wellness Private Limited Kerala`. Indian Kanoon was searched directly for both names.

**Blocked or unavailable:** Zauba Corp, MyCorporateInfo and AmbitionBox (all HTTP 403); KTM pages and the citrinehotels.com team page (404); the Wayback Machine (unreachable from this tool); MCA and eCourts (captcha).

---

## Marketable facts for the Our Story page

These are only the facts that are confirmed, positive, public and professional:

1. **Prasad Manjali is the Managing Director and CEO of Citrine Hospitality Ventures**, which he founded as a promoter-director in 2018 (registry and press, 2019 and 2020).
2. **He is Secretary General of the South Kerala Hoteliers Forum** and speaks for the region's hoteliers on tourism policy (Metro Expedition 2025; The Voice of Chandigarh 2026).
3. **Under him Citrine partnered with KIMS Healthcare** on a medical-value-travel product for overseas visitors (2019). This rests on a single source; use it only if the client confirms it.

Before using a KTM committee line, any award, or a "since 20XX" career span, get the client to confirm it.


---

<!-- source: content/CLIENT-GAPS-story.md -->

# Our Story: what we need from the client

6 December 2026. The page uses only confirmed facts (`content/external/citrine-company-research.md`) and the names and titles on the Our Team page. Please confirm or replace:

| # | Item | Why |
|---|---|---|
| ST-01 | "We believe a hotel is at its best when the people looking after it care for it as its owners do …" | A statement of belief written for the page, not a sourced fact. Approve it, or send a line in your own words. |
| ST-02 | "Hospitality beyond borders" as the page title | The company's own line from its 2022 site. Keep it or replace it. |
| ST-03 | Founded in 2018 | The company was incorporated on 28 September 2018; LinkedIn says 2016. Confirm the year to show. |
| ST-04 | "Samson Benedict" | Answered 2026-12-07: "Samson Benedict" everywhere. |
| ST-05 | Leadership cards | The section shows every team member whose title includes "Director". Confirm that is the right group. |
| ST-06 | Awards, past properties | Left out until you confirm they may be mentioned (research §9, questions 4–5). The KIMS medical-travel tie-up (2019) and Eat by Citrine are now in "Where it began" (client, 2026-12-07); confirm the line: "In December 2019, with KIMS Healthcare, we launched KIMS Health First: medical travel for visitors from overseas, with health check-ups at KIMS. Our own food brand, Eat by Citrine, followed, with outlets in Thiruvananthapuram, Wayanad and Nelliampathy." |
| ST-07 | The story timeline and the profiles (rewritten 2026-12-07 as a story, from sourced facts only) | Please confirm: the 2020 pandemic lines (from a Tourism News Live interview, Aug 2020); Eat by Citrine starting in 2020; Prasad Manjali on the Kerala Travel Mart Society committee (2025-27; seen only in search results, and taken as the "GTM" the user mentioned); the role lines for Smitha Prasad, Ashwadh Prasad, Rajeev VR, Anu and the reservations team (they describe each title, not a biography). Biographies with each person's own background still need their words (TM-07) |

