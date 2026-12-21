# Naming: one spelling for every name

The current site uses several names for the same property and several spellings for the same place (`content/REPORT.md`, "Inconsistent names and labels"). The new site uses exactly the forms below, everywhere: headings, body copy, navigation, alt text, structured data, Google Business Profiles and OTA listings. **Bold** marks a choice the client should confirm.

## The company

| Use | Form | Why |
|---|---|---|
| Brand, in copy and titles | Citrine Hotels and Resorts | It is the logo's own wording ("HOTELS AND RESORTS") and the Our Story heading. "and", not "&", so it reads the same in a title tag and aloud. |
| Short brand, second mention | Citrine | Natural in running text. |
| Legal name, footer and structured data `legalName` | Citrine Hospitality Ventures Pvt. Ltd. | The form used on Our Story and both blog posts. The footer's "pvt.ltd." and the testimonial's "Citrine Hospitality Pvt Ltd" are typos or variants. **Confirm against the certificate of incorporation.** |
| Never | Citrine Hospitality (as a brand), Citrine Hotels & Resorts, Citrine Hotels (alone) | Variants on the current site. "Citrine Hospitality" survives only inside the legal name. |

## Brand scope: what the brand is called, and what it is not

Citrine Hotels and Resorts is a hotel group, not a Kerala brand (`docs/site-rules.md`, "Brand scope" and "International properties"). It has properties in India (Kerala), Malaysia and Spain. The site states no plan for more, so the copy neither claims nor hints at expansion.

| Level | Kerala and place names | Counts |
|---|---|---|
| Brand (site title, home, `/stays/`, Our Story, Our Team, Contact, Travel Trade, owners page, footer line, navigation, section names, `Organization` data) | Not in titles, meta descriptions, H1s, hero lines, section names or the footer line. Allowed only as a fact about where properties or the office are ("based in Trivandrum, Kerala"; a region block listing Kerala properties). | Never typed. Use a token (`{count:all}`, `{count:kerala}`) or generated lists, or no count at all. |
| Country and region (`/stays/<country>/<region>/`, region sections inside business pages) | Yes: the region is the subject. | From the data. |
| Property and guide | Yes: the place is the fact people search for. | Not needed. |

Never at brand level: "Seven places in Kerala", "Seven Stays Across Kerala", "Kerala's …", "a Kerala resort group", "across the state", "all seven". Also never: "expanding", "new destinations", "coming soon", "across India" (not stated anywhere).

Country and region names: everyday English form (India, Kerala, Malaysia, Johor, Spain). Slugs: lowercase (`india`, `kerala`, `malaysia`, `johor`, `spain`). Never "across India" or "across Asia and Europe": name the countries from the data or say nothing.

## The properties (the list lives in the data)

### India, Kerala

| Property (use this) | Short form (second mention) | Place line under the name | Variants on the current site that are dropped |
|---|---|---|---|
| **Wave Water Front Resort** | Wave | Ambalavayal, Wayanad | "Wave Water Front Resort-Wayanad", "Wave Water Front Resort-Wayand" (typo), "The Wave Lakeview Resort & Spa by Citrine" |
| Neelagiri Heritage | Neelagiri Heritage (no shorter form; "Neelagiri" alone is a mountain range) | Calicut (Kozhikode) | "Neelagiri Heritage-Calicut", "Neelagiri Heritage Hotel" |
| **Vanya Holiday Resort** | Vanya | Nelliampathi, Palakkad | "Vanya by Citrine", "Vanya Holiday Resort-Nelliampathi" |
| Anubhav Resort | Anubhav | Munnar (Devikulam) | "Anubhav Resort-Munnar" |
| Le Crown Hotel | Le Crown | Vagamon | "Le Crown Hotel Vagamon-Munnar" (wrong: it is in Vagamon), "Le Crown Hotel-Vagamon" |
| **Mango Lantern** | Mango Lantern | Kollam | "Mango Lantern-Kollam", "Mango Lantern Resort by Citrine" |
| Vishram Village | Vishram Village | Edava, near Varkala | "Vishram Village-Varkala", "VISHRAM VILLAGE", "Varkala Vishram Village" |
| Amritha Heritage | Amritha Heritage (no shorter form) | Thycaud, Thiruvananthapuram | "Amritha Heritage-Trivandrum" (old nav). Restaurant: **Kohinoor** ("Kohinoor Restaurant", "Kohinoor Restaurant & Lounge" for the space). History: **Essenden Bungalow** (the original house), the Amritha Hotel (1950s). Place: **Thycaud** (not Thaicaud); **Thiruvananthapuram** in copy, **Trivandrum** only in the title tag, H1 and first paragraph as the search spelling, and in secondary terms. Room names exactly: The Magistrate's Chamber, The Residency, The Collector's Chamber, Royal's Chamber, The Plantation. Role line exactly: "An associated property of Citrine Hotels and Resorts" (client, 2026-12-01). Never "Managed by Citrine". Capacities in copy: "outdoor space for 300 covers", "boardroom for 10", Kohinoor "50 covers"; never the brochure's "200 guests" or "46 seats". Space names: The Garden Lawn, The Central Hall, The Cobblestone Courtyard, Kohinoor Restaurant & Lounge, the Boardroom. |

### Malaysia and Spain

| Property (use this) | Short form | Place line | Variants on the current site that are dropped |
|---|---|---|---|
| Lotus Desaru Beach Resort & Spa | Lotus Desaru | Desaru, Kota Tinggi, Johor, Malaysia | "LOTUS DESARU BEACH RESORT & SPA" (the resort's own site sets it in capitals in headings; copy uses its text form), "Lotus Desaru Beach Resort & SPA" (its page titles), "Lotus Desaru Beach Resort". The resort's own body text writes "Lotus Desaru Beach Resort & Spa", with "&", so that is the form used. Company: Lotus Desaru Beach Resort & Spa Sdn Bhd. Facility names as the resort writes them: SPLASH Water Park, Lotus Spa, Lotus Spices, Teratai Coffee House. |
| Torres de Selma | Torres de Selma | Aiguamúrcia, Catalonia, Spain (postal: El Pla de Manlleu, Tarragona) | "TORRES de SELMA-Spain" (capitals and the "-Spain" suffix are the old listing's styling), "Eco-Wellness Resort Torres de Selma" (a description plus the name; use "Torres de Selma, an eco-wellness resort" in copy) |

Lotus Desaru and Torres de Selma are associated properties (client, 2026-12-01), like Amritha Heritage. Role line exactly: "An associated property of Citrine Hotels and Resorts". Never "Managed by Citrine", "run by", "operated by" or "a Citrine hotel" for any of the three (`docs/site-rules.md`, "Citrine's role"). "Torres de Selma" is exactly how the property writes its own name on its website (title case, "de" lower case); its company is "Torres de Selma SL". Its restaurant is "Nalú" (with the accent). Place names: Aiguamúrcia (with the accent; the municipality), El Pla de Manlleu (the village and postal locality), Catalonia (English form in copy; Catalunya/Cataluña only in quotes), Tarragona (the province).

Notes on the bold choices:
- **Wave Water Front Resort**: used on the listing, the nav, both draft landing pages and the blog. "The Wave Lakeview Resort & Spa" appears once, in the listing description. It may be the property's legal or signboard name. If it is, the client should say which name is on the gate, because the Google Business Profile must match the signboard. "Water Front" is kept as two words because every instance on the site writes it that way.
- **Vanya Holiday Resort**: the name on the awards sentence and the listing. "Vanya by Citrine" appears only on the template landing page. Ask which name the SATA and Metro Expedition award certificates carry, and use that one.
- **Mango Lantern**: chosen over "Mango Lantern Resort by Citrine" because it is the H1, card and homepage name. Add "Resort" only if that is the signboard name.
- **"by Citrine"** is not used after any property name. Each Kerala property page except Amritha Heritage says once, near the top, "Managed by Citrine Hotels and Resorts"; Amritha Heritage, Lotus Desaru and Torres de Selma say "An associated property of Citrine Hotels and Resorts" (the site states management for Vanya and Vishram Village; the client should confirm it is true for every property before it goes on every page).

## Places

| Use | Not | Why |
|---|---|---|
| Wayanad | Wayand | Standard spelling. |
| Ambalavayal | Ambalavalayal | The listing's spelling and the common one. |
| Karapuzha Lake (the reservoir behind Karapuzha Dam) | Karappuzha | The listing writes "Karapuzha Lake". Guides call it Karapuzha Dam or reservoir; the copy says "Karapuzha Lake" and mentions the dam where it helps directions. |
| Edakkal Caves | Edakal | Standard. |
| **Calicut** in copy, with **Kozhikode** on first mention on a page ("Calicut (Kozhikode)") and in the postal address | — | The site and most travellers say Calicut, and the listing says "Calicut Railway Station". The city's official name is Kozhikode and the postal address and structured data should use it. Both are searched. |
| Calicut Railway Station | Kozhikode railway station | As stated on the listing. |
| **Nelliampathi** | Nelliampathy, Nelliyampathy | The postal address and the site's location taxonomy. **Search exception**: the Vanya page title and the Nelliampathi guide title carry "Nelliyampathy" once, because that is the spelling Kerala Tourism and most searchers use. The body text says "Nelliampathi (also spelt Nelliyampathy)" once and "Nelliampathi" thereafter. |
| Palakkad | Palghat | Official name. |
| Munnar | Munnars | "Munnars" in the current address is a typo. |
| Devikulam | Devikolam | Postal spelling on the site. OTAs use "Devikolam". |
| Vagamon | Wagamon | Standard. |
| Kollam | Quilon | Official name. |
| Ashtamudi Lake | — | As on the listing. |
| Thangassery Lighthouse | Thangassery Light House | One word, standard. |
| Thiruvananthapuram International Airport | Trivandrum airport | As on the listing. |
| **Trivandrum** for the office ("Trivandrum, Kerala") | — | As on the site. Use "Thiruvananthapuram" only for the airport. |
| Varkala, Varkala Cliff | — | As on the listing. |
| Edava | Edavai | As on the listing. |
| Hariharapuram Lake | — | As on the listing. |
| Kappil, Kappil beach | Kappal | As on the listing. |
| Western Ghats | — | — |

## Labels and words

| Use | Not |
|---|---|
| Plan your stay, Enquire, Send enquiry, WhatsApp us, Call | Book now, Check availability, Reserve |
| Ayurveda centre, yoga centre (Vishram Village) | Ayurvedic spa, wellness retreat |
| infinity pool (Wave), swimming pool (Vanya), outdoor swimming pool (Mango Lantern) | Pool (alone) on first mention |
| multi-cuisine | multicuisine, multi cuisine |
| Wi-Fi | WiFi, wifi |
| ₹6,500 | Rs. 6500, INR 6,500 |
| 1800 2020 166 (toll free) | 18002020166 (in visible text; it is fine in `tel:` links) |
| +91 73567 77860 | +917356777860 |

## Properties not on the new site (until the client decides)
None at present. Amritha Heritage, once a 404, is now in the copy from the client's brochure (2026-12-01).
