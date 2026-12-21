# All stays (group overview)

Brand level (`docs/site-rules.md`): this page lists every property in the data, grouped by country, then region, and names no place or count of its own. The Kerala-wide terms belong to the region page `/stays/india/kerala/` (`region-kerala.md`). A geography heading links to a page only where that page exists (see `seo-strategy.md`, "Countries, regions and URLs"). A new country or region adds a block; nothing here is rewritten.

| Field | Value |
|---|---|
| URL slug | `/stays/` |
| Primary term | Citrine hotel locations |
| Secondary terms | Citrine Hotels properties, Citrine resorts list, where are Citrine hotels |
| Title tag (52) | Citrine Hotel Locations · All Our Hotels and Resorts |
| Meta description (147) | Every Citrine hotel and resort in one place, grouped by country and by landscape. Choose the view you want to wake up to, then send us one enquiry. |
| H1 | Citrine hotel locations: every stay, by country and landscape |

---

**BODY**

These are the Citrine hotel locations: every hotel and resort in the group, grouped by country and region. Each one sits in its own landscape, so choose the view you want to wake up to, then tell us your dates. One enquiry reaches our team.

Filters: All · Hills · Forest · Water · Garden · City · Beach, and Country (shown because the data holds more than one country).

## Citrine hotel locations by country

One block per country in the data, then one sub-block per region, in data order. Each block: the country name as an H3, the region name as a label, one line about the region where there is one, the property cards (name, place, landscape, card line from `home.md` section 2, Explore · Enquire), and a link to the region page where one exists.

### India
**Kerala.** Forest, tea hills, lakes, the coast and an old trading city, from Wayanad in the north to Varkala in the south.
Cards: Wave Water Front Resort · Neelagiri Heritage · Vanya Holiday Resort · Anubhav Resort · Le Crown Hotel · Mango Lantern · Vishram Village · Amritha Heritage
All our stays in Kerala →

### Malaysia
**Johor.** Card: Lotus Desaru Beach Resort & Spa · Desaru, Johor · Beach · "Family suites for up to eight, a water park and the beach at the door."

### Spain
**Catalonia.** Card: Torres de Selma · Aiguamúrcia, Catalonia · Forest · "An Ayurveda retreat in a stone estate begun around 945."

## Not sure which one?

Tell us who is coming, when, and what you'd like to wake up to. We'll suggest the stay that fits and come back with a price.

**Plan your stay** · WhatsApp us · Call 1800 2020 166

---

**CALLS TO ACTION**
- Plan your stay (no property preselected; the form offers "Not sure, suggest one")
- Enquire on each card (prefilled)
- Region link: All our stays in {region} → (only where a region page exists)

**IMAGE ALT TEXT SUGGESTIONS**
- One card image per property, reusing the hero alt texts from `home.md`.
- A map per region, e.g. "Map of Kerala showing Citrine's hotels and resorts from Wayanad to Varkala" (the same map as the region page).

**FAQ**

**Where are Citrine's hotels and resorts?**
Generated from the data, by country and region. Today: in India (Kerala: Wayanad, Calicut, Nelliampathi, Munnar, Vagamon, Kollam, Edava near Varkala and Thiruvananthapuram), Malaysia (Desaru, Johor) and Spain (Torres de Selma, in the mountains of Catalonia).

**Can I enquire about more than one property at once?**
Yes. Choose "Not sure" in the enquiry form and tell us what you're looking for. We'll suggest options.

(The pool and "how many in Kerala" questions live on the region page, so each answer appears once.)

**STRUCTURED DATA**
- `CollectionPage` with `hasPart` → each country or region page that exists.
- `ItemList` of every property URL in the data, in the order shown.
- `BreadcrumbList`: Home → Stays.
- `FAQPage` for the two questions.
