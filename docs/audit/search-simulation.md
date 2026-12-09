# Search simulation: Citrine Hotels and Resorts

Run on 9 December 2026 against the live site, https://citrinehotels.vercel.app. Part of the audit in `docs/HANDOVER.md`.

Three parts: what a web search returns today, how the pages would look as Google results, and what an AI answer engine would say from the site's own content.

## 1. Real searches today

Method: the web search tool available to the audit (a United States index, not Google itself, and not a search from India). Seven queries, one run each. Results in Google India will differ, so read this as a rough picture, not as rank positions.

| Query | What came back | Citrine's own site in the results |
|---|---|---|
| Citrine Hotels and Resorts | Hotel Citrine, Palo Alto (a Marriott Tribute Portfolio hotel): Sunset, PR Newswire, Hospitality Net, Expedia. Then unrelated hotel groups. | No. Neither citrinehotels.com nor the new site. |
| Citrine hotels Kerala | Travel-agent listings: "Sun View Beach Resort by Citrine" (Varkala) on Trip.com and keralaholidays.com, "The Terrace by Ladder mgd by Citrine" (Thiruvananthapuram) on yappe.in and travelated.com, "Vanya by Citrine" on holiwise.com. Also Citrus Hotels (a different brand), Fodor's, Lonely Planet, Booking.com. | No. |
| Wave Water Front Resort Wayanad | keralaholidays.com, Trip.com, tiket.com, Hotels.com, Expedia, Travelocity, Orbitz, Momondo, under the names "The Wave Wayanad Resort" and "The Wave Water Front Luxury Resort & Spa". | No. |
| Vanya Holiday Resort Nelliampathi | Booking.com, TravelTriangle, Thrillophilia, lastminute.com ("Vanya by Citrine"), holiwise.com, Tripoto, spalba.com. | No. |
| Amritha Heritage Trivandrum wedding venue | weddingz.in, WedMeGood, Bridebook and WeddingWire pages for other venues. No page for Amritha Heritage at all. | No. |
| Hondaafushi Island Resort | Expedia, Hotels.com, Travelocity, lastminute.com, Wotif, Booking.com, Kayak, Priceline. | No. |
| site:citrinehotels.vercel.app | No pages from the site. | Not indexed in this index. |

What this shows:

- The new site cannot rank yet. It is on a `vercel.app` address, has no Search Console property and no links pointing to it.
- The old site, www.citrinehotels.com, did not appear for any of the seven queries in this index either. Travel agents hold the property names.
- The brand name competes with Hotel Citrine in Palo Alto and with Citrine Suites and Resorts in Vrindavan. Neither is connected to Citrine.
- Travel-agent sites list two names that are not on the new site: "Sun View Beach Resort by Citrine" and "The Terrace by Ladder mgd by Citrine". Whether they are still Citrine's places is a question for the client.
- Travel agents name the Wayanad resort "The Wave Wayanad Resort" and "The Wave Water Front Luxury Resort & Spa". The site calls it "Wave Water Front Resort".
- The travel agents disagree with the site on some facts. For Wave, they list 30 rooms and a 3 pm check-in; the site says 21 rooms and 2 pm.

## 2. Simulated Google results

Built from the live `<title>` and meta description of each page. The address is shown on the final domain, citrinehotels.com. Google cuts a title at about 600 px (near 60 characters) and a description at about 155 to 160 characters. Widths here are estimates. Google may also rewrite a title or choose its own description from the page text.

**/**

```
Citrine Hotels and Resorts
https://citrinehotels.com
Citrine Hotels and Resorts · Lake, Forest and Hill Stays
Hotels and resorts where the landscape comes first: by a lake, by the sea, in a forest, among tea hills. Tell us your dates and our representative  plans ...
```

Title 56 characters (about 509 px), shown in full. Description 164 characters, cut.

**/stays/wave-water-front-resort-wayanad**

```
Citrine Hotels and Resorts
https://citrinehotels.com › stays › wave-water-front-resort-wayanad
Lake View Resort in Wayanad · Wave Water Front Resort
An infinity pool over Karapuzha Lake, 21 rooms with private balconies, a spa, a gym and a campfire in Ambalavayal, near the Edakkal Caves. Send an enquiry.
```

Title 53 characters (about 520 px), shown in full. Description 155 characters, shown in full.

**/stays/vanya-nelliampathi**

```
Citrine Hotels and Resorts
https://citrinehotels.com › stays › vanya-nelliampathi
Vanya, Award-Winning Jungle Resort in Nelliyampathy
SATA Award winner for Best Jungle Resort/Lodge, 2022 and 2023. Forest, birdsong, a pool, safaris and campfires in Nelliampathi. Send an enquiry for your ...
```

Title 51 characters (about 505 px), shown in full. Description 159 characters, cut.

**/stays/amritha-heritage-thiruvananthapuram**

```
Citrine Hotels and Resorts
https://citrinehotels.com › stays › amritha-heritage-thiruvananthapuram
Amritha Heritage: Heritage Hotel in Trivandrum
A restored early-1900s bungalow in Thycaud, 1 km from Trivandrum Central: five heritage rooms, Kohinoor restaurant and events for up to 200 guests. Enquire ...
```

Title 46 characters (about 427 px), shown in full. Description 160 characters, cut.

**/stays/hondaafushi-island-resort**

```
Citrine Hotels and Resorts
https://citrinehotels.com › stays › hondaafushi-island-resort
Hondaafushi Island Resort, Haa Dhaalu, Maldives · Citrine
Beach bungalows among green island forest and white sand in Haa Dhaalu Atoll, a flight and a short boat ride from Malé. Diving, spa, water sports. Enquire.
```

Title 57 characters (about 528 px), shown in full. Description 155 characters, shown in full.

**/stays/lotus-desaru-beach-resort**

```
Citrine Hotels and Resorts
https://citrinehotels.com › stays › lotus-desaru-beach-resort
Lotus Desaru Beach Resort & Spa, Johor, Malaysia · Citrine
A family beach resort in Desaru, Johor: suites with up to four bedrooms, the SPLASH water park, eight places to eat and 13 event halls. Send us your dates.
```

Title 58 characters (about 547 px), shown in full. Description 155 characters, shown in full.

**/stays/torres-de-selma-catalonia**

```
Citrine Hotels and Resorts
https://citrinehotels.com › stays › torres-de-selma-catalonia
Torres de Selma: Ayurveda Retreat in Catalonia · Citrine
An Ayurveda retreat in a stone estate begun around 945, in the Catalan mountains an hour from Barcelona: eight rooms, plant-based food, no Wi-Fi, adults only.
```

Title 56 characters (about 513 px), shown in full. Description 158 characters, shown in full.

**/stays/anubhav-resort-munnar**

```
Citrine Hotels and Resorts
https://citrinehotels.com › stays › anubhav-resort-munnar
Anubhav Resort, Munnar: coming soon · Citrine Hotels and ...
Anubhav Resort, a hill retreat among the tea gardens and misty valleys of Devikulam, Munnar, is coming soon to Citrine. Ask us to tell you first.
```

Title 64 characters (about 609 px), cut. Description 145 characters, shown in full.

**/weddings-and-events**

```
Citrine Hotels and Resorts
https://citrinehotels.com › weddings-and-events
Wedding and Event Venues, Wherever You Need Them · Citrine
Weddings, conferences, offsites and incentive trips, planned by one team. Choose one of our featured venues, or send a brief and we'll find the right one, ...
```

Title 58 characters (about 575 px), shown in full. Description 179 characters, cut.

**/weddings-and-events/weddings**

```
Citrine Hotels and Resorts
https://citrinehotels.com › weddings-and-events › weddings
Wedding Venues in Kerala and Beyond · Citrine
Ceremonies, receptions and engagements at a heritage bungalow in Trivandrum, a lake in Wayanad or the place you choose, with mandap, food and rooms arranged.
```

Title 45 characters (about 429 px), shown in full. Description 157 characters, shown in full.

**/weddings-and-events/meetings**

```
Citrine Hotels and Resorts
https://citrinehotels.com › weddings-and-events › meetings
Meetings, Offsites and MICE in Kerala and Beyond · Citrine
Conferences, board meetings, team offsites and incentive trips, wherever you need them, with rooms, meals, transfers and one contact. Send a brief.
```

Title 58 characters (about 538 px), shown in full. Description 147 characters, shown in full.

**/offers**

```
Citrine Hotels and Resorts
https://citrinehotels.com › offers
Offers and Packages · Citrine Hotels and Resorts
Current offers and packages at Citrine's places to stay. Send an enquiry and we'll confirm the details for your dates.
```

Title 48 characters (about 448 px), shown in full. Description 118 characters, shown in full.

**/our-story**

```
Citrine Hotels and Resorts
https://citrinehotels.com › our-story
Our Story · Citrine Hotels and Resorts
Citrine is a hospitality company from Thiruvananthapuram that looks after hotels and resorts and welcomes guests to places with a landscape of their own.
```

Title 38 characters (about 343 px), shown in full. Description 153 characters, shown in full.

**/our-team**

```
Citrine Hotels and Resorts
https://citrinehotels.com › our-team
Citrine Hotels Team · Meet Our Directors and People
Meet the Citrine Hotels team in Trivandrum, led by Prasad Manjali, Smitha Prasad, Ashwadh Prasad and Samson Benedict.
```

Title 51 characters (about 478 px), shown in full. Description 117 characters, shown in full.

**/our-team/prasad-manjali**

```
Citrine Hotels and Resorts
https://citrinehotels.com › our-team › prasad-manjali
Prasad Manjali, CEO and Managing Director · Citrine Hotels ...
Mr Prasad Manjali started Citrine in Thiruvananthapuram in 2016 with Mr Samson Benedict, and has led it ever since as CEO and Managing Director.
```

Title 63 characters (about 600 px), cut. Description 144 characters, shown in full.

**/partner-with-us**

```
Citrine Hotels and Resorts
https://citrinehotels.com › partner-with-us
Partner with Citrine Hotels and Resorts · For hotel and resort ...
Own a hotel or resort, or preparing to open one? Citrine works alongside owners to manage operations, strengthen sales and create better guest experiences. ...
```

Title 69 characters (about 628 px), cut. Description 184 characters, cut.

**/careers**

```
Citrine Hotels and Resorts
https://citrinehotels.com › careers
Careers · Citrine Hotels and Resorts
Work with Citrine Hotels and Resorts: in our hotels and resorts, or with the central team in reservations, sales and events. Send us your CV.
```

Title 36 characters (about 328 px), shown in full. Description 141 characters, shown in full.

Counts across all 37 pages in the sitemap:

- Titles: 37 present, 37 unique, 26 to 69 characters. Three are longer than the cut: `/partner-with-us` (69), `/stays/anubhav-resort-munnar` (64), `/our-team/prasad-manjali` (63).
- Descriptions: 37 present, 37 unique, 64 to 184 characters. Six are longer than 158 characters and would be cut: `/` (164), `/partner-with-us` (184), `/weddings-and-events` (179), `/stays/amritha-heritage-thiruvananthapuram` (160), `/stays/vanya-nelliampathi` (159), `/stays/filitheyo-island-resort` (159). Nine are shorter than 110 characters: eight team profiles and `/cookie-settings`.
- The homepage description has a double space ("representative  plans").

## 3. Simulated AI answers

Method: each answer is written only from the live pages, their structured data and `/llms.txt`, as an answer engine that had read the site would. The engines were not queried. "Source" is the page the answer would most likely cite.

### Where are Citrine's hotels?

> Citrine Hotels and Resorts has 14 places to stay in four countries. In India they are all in Kerala: Wayanad, Calicut, Nelliampathi, Munnar, Vagamon, Kollam, Varkala and Thiruvananthapuram. In the Maldives there are four island resorts: Hondaafushi (Haa Dhaalu Atoll), Filitheyo (Faafu Atoll), Medhufushi (Meemu Atoll) and Canareef (Addu Atoll). There is also Lotus Desaru Beach Resort & Spa in Johor, Malaysia, and Torres de Selma in Catalonia, Spain.

- Source: the homepage question "Where are Citrine's hotels and resorts?" (visible text and FAQ markup), and `/llms.txt` "Places to stay".
- Answered on the page: yes, directly.
- Gap: Anubhav Resort in Munnar is "coming soon" on its own page, but the homepage answer and `/llms.txt` list Munnar with the open places and do not say so. An engine would present it as open.

### Can Citrine host a wedding for 500 guests?

> Yes, at Lotus Desaru Beach Resort & Spa in Johor, Malaysia, which hosts events for up to 1,500 guests. Citrine's two featured venues in India are smaller: Amritha Heritage in Thiruvananthapuram takes up to 200 guests and Wave Water Front Resort in Wayanad up to 50. For a wedding of 500 elsewhere, Citrine says it can find and arrange a suitable venue if you send the location, date and guest count.

- Source: `/weddings-and-events`, questions "How many guests can be accommodated?" and "Can Citrine arrange an event at a venue that isn't listed?"; `/llms.txt` "Featured venues".
- Answered on the page: yes, by capacity. The number 500 is not mentioned, so the engine has to work it out.
- Gap: no page says in one sentence what Citrine does for a large wedding in India. The engine may answer "only in Malaysia".

### Is there a Citrine resort in the Maldives?

> Yes. Citrine lists four island resorts in the Maldives: Hondaafushi Island Resort (Haa Dhaalu Atoll, 59 bungalows), Filitheyo Island Resort (Faafu Atoll), Medhufushi Island Resort (Meemu Atoll) and Canareef Resort Maldives (Addu Atoll). Enquiries go through Citrine's reservations team.

- Source: the homepage question on places, `/llms.txt`, and the four stay pages (each has Resort markup with `addressCountry` MV).
- Answered on the page: yes.
- Gap: none in the facts. The site does not state Citrine's role at each resort (by the client's decision), so an engine cannot say whether Citrine owns, manages or represents them and may guess.

### How do I contact Citrine reservations?

> Call the toll-free number 1800 2020 166 in India, open 24 hours. The reservations lines +91 73567 77860, 77861 and 77862 are open 9 am to 6 pm. You can also message +91 73567 77860 on WhatsApp or email crs@citrinehotels.com; Citrine says it replies within 6 hours. The office is at 93/1744, VV Road, Pattoor, Pettah PO, Trivandrum 695024, Kerala, India.

- Source: `/llms.txt` "Contact", the Organization markup (telephone, email, address, contact points), the page footer.
- Answered on the page: yes, in the footer of every page and in `/llms.txt`.
- Gap: there is no contact page (`/contact` redirects to the homepage). The time zone of "9 am to 6 pm" is not stated. The Organization markup carries two of the four phone numbers.

### Who founded Citrine?

> Citrine was started in Thiruvananthapuram in 2016 by Mr Prasad Manjali and Mr Samson Benedict. Prasad Manjali is CEO and Managing Director; Samson Benedict is COO and Director. The company's legal name is Citrine Hospitality Ventures Private Limited.

- Source: `/our-story` ("In 2016, Mr Prasad Manjali and Mr Samson Benedict started Citrine in Thiruvananthapuram"), `/our-team/prasad-manjali`, `/our-team/samson-benedict`, the Organization markup (`foundingDate` 2016, `legalName`).
- Answered on the page: yes, on `/our-story` and the two profiles.
- Gap: the Organization markup has no `founder`, `/llms.txt` gives the year but not the names, and the `/our-team` question "Who runs Citrine Hotels and Resorts?" does not mention the founding.

### Facts that differ between pages

| Fact | Where | What it says |
|---|---|---|
| Vanya's awards | `/llms.txt` | "Winner of the SATA Award for Best Jungle Resort/Lodge in 2022 and 2023" |
| | Homepage question, Vanya markup | "SATA Award and the Metro Expedition Award for Best Jungle Resort/Lodge in 2022", "SATA Award again in 2023" |
| | `/our-story` | "Vanya won Silver as Leading Wildlife Lodge, Tented Camp" (2022), "Silver again" (2023) |
| Place name | Vanya title | "Nelliyampathy" |
| | Vanya description, heading, `/llms.txt` | "Nelliampathi" |
| | `/our-story` | "Nelliampathy" |
| Anubhav Resort, Munnar | its own page | Coming soon |
| | Homepage answer, `/llms.txt` | Listed with the open places, no "coming soon" |

An answer engine that reads more than one page may repeat either version.
