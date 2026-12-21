# Plan: "Partner with us" (for hotel and resort owners)

Status: plan only, nothing built (user, 2026-12-04). It is for owners who want a company to run their hotel or resort, so they can reach Citrine.

## 1. What the page must do

- **Audience:** owners and developers of hotels, resorts and heritage or boutique properties. Their property may already be open, being built, or only planned.
- **Their question:** "Can Citrine run my property, and how do I start?"
- **The page answers it:**
  - who Citrine works with;
  - what Citrine takes on;
  - the ways to work together;
  - how the process runs;
  - an owner enquiry form that gets to the right person.
- **It is not a guest page:**
  - no "Plan your stay";
  - owner enquiries never go to the reservations desk (`crs@`).

## 2. Address and where it is linked

- **URL:** `/partner-with-us`. It is brand-level, so the address names no region and no count. It works unchanged for owners in any state or country (docs/site-rules.md, brand scope).
- **Links:**
  - **Footer:** a "Partner with us" link. Owner pages at Marriott and Hilton live in the footer ("Development").
  - **Main navigation:** add "Partner with us" under the Our Story menu, beside Our Team. It stays out of the top row, which is for guests.
  - **Homepage:** optional. A single quiet line near the footer: "Own a hotel or resort? Partner with Citrine →". No new section.
- **Registration:** add the page to `sitePages` in `data/pages.ts` so the footer and the link checks pick it up.

## 3. Page sections, in order

| # | Section | Content | Source / rule |
|---|---|---|---|
| 1 | **Hero** | A photo from one of Citrine's places, chosen for a sense of care, not a room. Eyebrow "For owners". H1, e.g. "Partner with Citrine". One line on looking after the property, its guests and its results. Two buttons: "Start a conversation" (jumps to the form) and "Call us". | Copy to be written; no claims of "leading" (research §6: not supported). |
| 2 | **Who we work with** | Four short cards: hotels and resorts already open; properties being built (pre-opening); heritage and boutique properties; "Wherever your property is: tell us where it is". | No country or region list at brand level. |
| 3 | **What Citrine takes on** | Icon list, one line each. Only what the sources show: operations; sales and marketing; central reservations; events and MICE sales; food and beverage concepts; Ayurveda, yoga and wellness. Revenue management, online distribution, staffing and training, and pre-opening only once the client confirms them. | `content/external/citrine-company-research.md` §1, §5 (teams on the archived About pages). |
| 4 | **Ways to work together** | Up to three models, each a card with "what Citrine does / what you keep". Proposed: **Full management** (Citrine runs it day to day); **Sales and marketing** (Citrine fills it, you run it); **Pre-opening support**. Client to confirm which ones it offers and their names. | No fees or percentages anywhere (prices rule). Do not name or describe any one property's arrangement (Torres de Selma rule). |
| 5 | **How it works** | Four steps: tell us about the property → we visit and assess it → a proposal → handover or opening. No durations unless the client gives them. | Same `.steps` component as /offers. |
| 6 | **What owners say** | Only if the client agrees: owner quotes from Citrine's 2022 site (Hills & Blues / Vanya, Contour Group, The Ladder Group), word for word, with names. Drop any for properties Citrine no longer works with (Contour has left the site). Otherwise the section is left out. | Reviews rule: never write or edit testimonials. |
| 7 | **Our places** | A short photo strip of the places, linking to `/stays/…`. Heading: "See our places", not "Hotels we manage". The count comes from data. | No role tags, and no line saying Citrine manages every place (docs/site-rules.md). |
| 8 | **Owner enquiry form** | See §4. Beside it: a contact card with an owner-facing phone and email (client to confirm), and the reply time from `config/contact.ts`. | |
| 9 | **Questions** | Three to five FAQs, e.g.: Do I keep ownership? Does my property have to carry the Citrine name? What kinds of property do you take on? Where do you work? Is what I share kept confidential? Answers only from the client. "What does it cost?" is answered with "Fees depend on the property and the model; we set them out in the proposal", with no figures. | FAQPage JSON-LD, as on /offers. |

## 4. Owner enquiry form

Fields, all short, with the same validation and look as the guest form:

| Field | Type | Required |
|---|---|---|
| Your name | text | yes |
| You are | owner / developer / investor / consultant / other | yes |
| Company | text | no |
| Phone (with WhatsApp tick) | tel | one of phone or email |
| Email | email | one of phone or email |
| Property name | text | no |
| Where it is (city, country) | free text, never a fixed list | yes |
| Stage | open / being built / planned / land only | yes |
| Rooms or keys | number | no |
| Type | hotel / resort / heritage / villa or homestay / other | no |
| Interested in | full management / sales and marketing / pre-opening / not sure yet | no |
| Anything else | textarea | no |

- **Sending:** reuse `submitEnquiry` in `lib/enquiry.ts` with a new `kind: "owner"`.
  - It is not connected yet, so the form currently falls back to email, call or WhatsApp. The owner fallback must use the owner contact, not `crs@`.
  - When a backend is connected, owner leads go to their own inbox.
- **Privacy:** no guest or owner details in URLs (the rule already in `lib/enquiry.ts`), plus a one-line confidentiality note under the button.
- **Precedent:** the events form (`EventEnquiryData`) already does a second enquiry kind, so this follows it.

## 5. Build (when the client has answered §7)

1. `data/partner.ts`: typed copy (hero, audiences, services, models, steps, FAQs, optional quotes), so it can move to a CMS later.
2. `app/partner-with-us/page.tsx`: the sections above, built from existing parts (hero image, `.steps`, ask-card, FAQ details, `EnquireLink`).
3. Owner form: extend `EnquiryForm` with an owner variant, or add a small `OwnerEnquiryForm` if the fields differ too much. Add validation and a test in `lib/`.
4. Links: `sitePages`, footer, the Our Story menu, and the optional homepage line.
5. Metadata: a title along the lines of "Partner with Citrine Hotels and Resorts | Hotel management for owners", plus a description, canonical URL and Open Graph tags; JSON-LD Organization + Breadcrumb + FAQPage.
6. Checks:
   - `npm test` and `npm run build`;
   - add `/partner-with-us` to `docs/browser-checks-overlap.mjs` (cards, models and the form are lists from data);
   - form checks (`browser-checks-forms.mjs`) for the owner form.

## 6. Rules this page must keep

- No fees, percentages or prices.
- No "leading", no unverified awards.
- No staff counts or property counts in copy; counts come from data.
- No role tag on any property. Never say Citrine manages, operates or runs all of its places. Never name or describe the arrangement for Torres de Selma, Lotus Desaru or Amritha Heritage.
- No invented testimonials, results ("up to 30 % more revenue") or timelines.
- Neutral colours and glass actions, as on the rest of the site. No overlap at any width.

## 7. Questions for the client (needed before building)

1. Which models does Citrine offer to owners (full management, sales and marketing only, pre-opening, something else), and what does each one call itself?
2. Which services are included: revenue management, online distribution, recruitment and training, purchasing, pre-opening, technical advice on design and build?
3. Where will Citrine take on properties: anywhere in India, abroad, or only certain regions?
4. What size and type of property does Citrine take on (smallest number of rooms, resorts only, heritage)?
5. Who receives owner enquiries: name, title, phone and email? Should a named person, such as Prasad Manjali, MD, appear on the page?
6. May the page use the owner testimonials from the 2022 site, word for word, with names? Are those owners still partners?
7. Does a partner property carry the Citrine name (e.g. "Vanya by Citrine"), and is that a choice?
8. The answers for the FAQs (ownership, confidentiality, how long the process takes).

## Sources for the page pattern

- Indian owner pages: Pride Hotels "Partner with us" (https://www.pridehotel.com/partner-with-us.html) and Treebo "Join us" (https://www.treebo.com/joinus). Both explain the models, what the company does and what the owner keeps, and end with a form.
- Marriott hotel development (https://www.hotel-development.marriott.com/hotel-development): the routes for owners are new build, conversion of an existing hotel, and adaptive re-use; management and franchise are described side by side.
