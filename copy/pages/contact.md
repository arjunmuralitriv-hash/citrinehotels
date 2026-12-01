# Contact and enquiry

Replaces `/contact/` and the `/rooms/` "Plan Your Stay" form. Contacts are the group-wide ones on the current site (`content/global.md`). Every number is a `tel:` link and the email a `mailto:` link (today none of them is clickable).

| Field | Value |
|---|---|
| URL slug | `/contact/` |
| Primary term | Citrine Hotels contact number |
| Secondary terms | Citrine Hotels WhatsApp, Citrine Hotels enquiry, crs citrinehotels |
| Title tag (51) | Citrine Hotels Contact Number, WhatsApp and Enquiry |
| Meta description (147) | Call 1800 2020 166 toll free, WhatsApp us or send an enquiry for any Citrine hotel or resort. A person on our team reads every message and replies. |
| H1 | Citrine Hotels contact number, WhatsApp and enquiry |

---

**BODY**

The Citrine Hotels contact number for reservations is 1800 2020 166, toll free from India [B-03]. From anywhere else, call or WhatsApp +91 73567 77860 [B-01] [CLIENT: confirm]. Or WhatsApp, email or send the form below, whichever suits you. There is no booking engine and no bot. A person on our reservations team reads every message, checks with the property, and replies with options and a price.

## Plan your stay

Which property? [generated from the data, grouped by country: India: Wave Water Front Resort · Neelagiri Heritage · Vanya Holiday Resort · Anubhav Resort · Le Crown Hotel · Mango Lantern · Vishram Village · Amritha Heritage; Malaysia: Lotus Desaru Beach Resort & Spa; Spain: Torres de Selma · Not sure, suggest one]
Check-in · Check-out · Adults · Children (ages) · Rooms
Name · Mobile number (with WhatsApp? ☐) · Email (optional)
Anything we should know? (an occasion, a diet, a late arrival, Ayurveda at Vishram Village…)
☐ I agree to Citrine contacting me about this enquiry [B-14] [CLIENT: privacy policy link]

**Send enquiry**

After sending: Thank you, {name}. We have your enquiry for {property}, {check-in} to {check-out}. We'll reply on {mobile} within 6 hours.

Validation (for the developer): mobile must be a valid number; check-out after check-in; dates not in the past; guests at least 1. Validate again on the server and rate-limit submissions. Never put the guest's details in the URL.

## Citrine Hotels contact numbers

### Call toll free
1800 2020 166

### Call or WhatsApp
+91 73567 77860 (WhatsApp [B-01] [CLIENT: confirm]) · +91 73567 77861 [B-02] · +91 73567 77862

### Email
crs@citrinehotels.com

### Hours
We reply to every enquiry within 6 hours. [B-58] [CLIENT: reservation desk hours, e.g. "8 am to 10 pm IST, every day"]

## For events, groups and the trade

- Weddings and celebrations → Send your date
- Meetings, offsites and incentive trips → Send your brief
- Travel agents and tour operators → Ask for trade rates
- Hotel owners → [B-15] [CLIENT: business development contact, once the owners page is approved]

## Our office

Citrine Hospitality Ventures Pvt. Ltd.
[B-08] [CLIENT: street address], Trivandrum, Kerala [B-08] [CLIENT: PIN]
Map: embed the office location once the address is confirmed. (The current map searches the company name only.)

## Our properties

Each property page has its own map and directions:
Wave Water Front Resort, Wayanad · Neelagiri Heritage, Calicut · Vanya Holiday Resort, Nelliampathi · Anubhav Resort, Munnar · Le Crown Hotel, Vagamon · Mango Lantern, Kollam · Vishram Village, near Varkala · Amritha Heritage, Thiruvananthapuram (enquiries on +91 73567 77862)

## Follow us

Instagram: citrinehotels (https://www.instagram.com/citrinehotels/) · Facebook, LinkedIn, YouTube [B-59] [CLIENT: page links, to be supplied; link none until then]

---

**CALLS TO ACTION**
- Send enquiry (primary)
- Call 1800 2020 166
- WhatsApp us
- Email

**IMAGE ALT TEXT SUGGESTIONS**
None needed. If a photo is used: "Citrine reservations team at the Trivandrum office".

**FAQ**

**What is Citrine Hotels' contact number?**
Call 1800 2020 166 toll free, or +91 73567 77860, +91 73567 77861 or +91 73567 77862.

**Can I book on WhatsApp?**
Yes. Message +91 73567 77860 with the property, dates and number of guests [B-16] [CLIENT: confirm number].

**Can I book online?**
Send the enquiry form. We confirm availability and price by reply; there is no instant online booking.

**What is the email for reservations?**
crs@citrinehotels.com.

**Where is Citrine's office?**
In Trivandrum (Thiruvananthapuram), Kerala [B-08] [CLIENT: street address].

**STRUCTURED DATA**
- `ContactPage`, with `mainEntity` → `#organization` (whose `contactPoint` is defined on the homepage).
- `BreadcrumbList`: Home → Contact.
- `FAQPage`.
