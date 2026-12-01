# Citrine Hotels and Resorts: what it actually is

Sources: the live site https://citrinehotels.com (visited 2026-11-30, desktop 1440×900), and the copy the content session captured in `content/properties.md`, `content/images.csv` and `content/pages/*.md`. Quotes are verbatim from the site, typos included. **[Inferred]** marks my own reading, not something the site states.

## In one paragraph

Citrine is a small, Kerala-based **hotel management company** that runs seven working properties across Kerala's hills, forests, lakes and coast, plus one city heritage hotel. Prices, where they are published at all, sit in the **upper-midscale** band (₹6,500 to ₹8,500 a night with breakfast). Guests are mainly domestic leisure travellers: families, couples and weekenders. There are a few business stays. Booking is an **enquiry form and phone numbers**, not a booking engine. The copy says "luxury" throughout, but the product, the photography and the booking flow do not support that claim. The new design should look premium and calm without promising five-star luxury that the properties will not deliver.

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
