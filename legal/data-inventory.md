# Data inventory: citrine website

Drafted 5 December 2026 from the code, for the legal pages in `data/legal.ts`. **Draft for review by a qualified lawyer in India (and for EU and Malaysian visitors); not legal advice.** Anything not visible in the code is under "Assumptions to confirm".

## Personal data

| Data | Source | Purpose | Basis (India DPDP / EU GDPR) | Shared with | Where stored | Retention |
|---|---|---|---|---|---|---|
| Stay enquiry: property, dates, adults, children, name, mobile, notes (`lib/enquiry-validation.ts`) | Enquiry form and sheet | Reply, check availability, arrange the stay | Given voluntarily for the purpose (DPDP s.7(a)) / steps before a contract (Art. 6(1)(b)) | The property enquired about; the service that receives enquiries | **Nowhere yet**: `submitEnquiry` in `lib/enquiry.ts` is not connected and sends nothing | To confirm |
| Event enquiry: kind, occasion, dates, guests, rooms, nights, venue or place, ceremonies, company, layout, equipment, meals, transfers, budget, name, mobile, email, notes (`lib/event-enquiry-validation.ts`) | Weddings & Events forms | Reply, plan, propose | Same as above | Same | Not connected yet | To confirm |
| Phone, WhatsApp and email conversations | `tel:`, `wa.me`, `mailto:` links | Answer the guest | Same as above | WhatsApp (Meta) for WhatsApp | The team's phones and mailboxes | To confirm |
| IP address, user agent, path, time | Every request | Deliver and secure the site | To confirm (India) / legitimate interests (Art. 6(1)(f)) | Vercel (host) | Vercel logs; region not configured in the repo | Vercel's log retention for the plan |

No accounts and no payments. Analytics and marketing tags (below) load only with consent and only once their IDs are set. Fonts are self-hosted by `next/font` (no request to Google Fonts). Google reviews are fetched on the server (`lib/google-reviews.ts`), so no visitor data goes to Google for them.

## Browser storage (all listed on the Cookie Policy; `lib/legal.test.ts` keeps the list complete)

| Key | Type | Set by | Purpose | Category | Lasts |
|---|---|---|---|---|---|
| `citrine-consent` | localStorage | `lib/consent.ts` | Cookie settings choices, with time and version | Strictly necessary | Until cleared |
| `citrine-hero-paused` | sessionStorage | `components/hero/Hero.tsx` | Slideshow paused by the visitor | Strictly necessary (requested) | Tab |
| `citrine-intro` | sessionStorage | `app/layout.tsx` (head script) | Opening logo already shown this visit | Strictly necessary (requested) | Tab |
| `citrine-featured-closed` | sessionStorage | `components/offers/FeaturedOffer.tsx` | Featured offer closed by the visitor | Strictly necessary (requested) | Tab |
| `citrine-featured-turn` | localStorage | `components/offers/FeaturedOffer.tsx` | Rotate the featured offer between visits | Preferences (switchable) | Until cleared |
| `citrine-review` | cookie (session) | `components/ReviewMode.tsx` | Team review mode, only via a review link | Strictly necessary for that use | Browser session |

## Analytics and marketing tags (`lib/trackers.ts`; IDs from Vercel env; off until set and consented)

| Tool | Env var | Consent group | Receives | Cookies |
|---|---|---|---|---|
| Google Analytics 4 | `NEXT_PUBLIC_GA4_ID` | Analytics | Page views, events, IP-derived location, device; `generate_lead` on a sent enquiry (no personal data) | `_ga`, `_ga_<id>` |
| Microsoft Clarity | `NEXT_PUBLIC_CLARITY_ID` | Analytics | Clicks, scrolls, session recordings with form input masked | `_clck`, `_clsk` |
| Meta Pixel | `NEXT_PUBLIC_META_PIXEL_ID` | Marketing | Page views, `Lead` on a sent enquiry (no personal data) | `_fbp` |
| Search Console, Bing Webmaster | `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | none (a meta tag, no tracking) | nothing from visitors | none |

## Third-party content loaded in the browser

| Service | Where | When it loads | What it receives or sets |
|---|---|---|---|
| Google Maps embed (`google.com/maps … output=embed`) | Stay pages with `gettingThere.mapQuery` (Vanya) | Only after the visitor allows Google Maps | IP, may set Google cookies |
| YouTube poster images (`i.ytimg.com`) | Video reviews | On page view | IP |
| YouTube video (`youtube-nocookie.com`) | Video reviews | Only when the visitor presses play | IP; storage once played |
| WhatsApp, Instagram, LinkedIn, Facebook | Links | Only when clicked | Their own |

## Assumptions to confirm

- How enquiries will reach the team once the form is connected (email service, CRM) and where that data is stored.
- Vercel project region and log retention.
- Who in the team can see enquiries; access controls.
- Retention periods for enquiries, bookings and logs.
- Registered office street address; grievance officer name, email and address.
- Whether the associated properties (Lotus Desaru, Torres de Selma, Amritha Heritage) receive enquiries directly, which makes them recipients (and possibly separate controllers).
