# Handover: Citrine Hotels and Resorts website

Status: ready to hand over, with the launch steps below still to do · Checked 9 December 2026 · Owner after handover: Citrine (website administrator)

Live today at https://citrinehotels.vercel.app (Vercel project `citrinehotels`), deployed automatically from the `main` branch of the GitHub repository. Content is edited in Sanity Studio at `/studio` (project `qxy2gjkc`, dataset `production`). Editors' guide: `docs/manual/Citrine-Website-Manual.pdf`; developer setup: `README.md` and `docs/cms-setup.md`.

## 1. Before launch: must do

These need Citrine's own accounts. Without the first two, the enquiry forms on the live site tell guests "This form is not connected yet" and nothing is sent.

| # | Step | Where | Variables (Vercel → Project → Settings → Environment Variables, Production) |
|---|---|---|---|
| 1 | Create a Resend account, verify the sending domain (DNS records Resend gives), create an API key. | resend.com | `RESEND_API_KEY`, `ENQUIRY_FROM` (e.g. `Citrine website <enquiries@citrinehotels.com>`), `ENQUIRY_TO` (the reservations inbox) |
| 2 | Create a Cloudflare Turnstile widget for the live domain. Set both keys together with step 1, so the forms are never open without the bot check. | dash.cloudflare.com → Turnstile | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |
| 3 | Point the domain at Vercel (Vercel → Domains, then the DNS records it shows), then set the site address and redeploy. Canonical links, the sitemap, `llms.txt` and structured data use it. | Vercel, domain registrar | `NEXT_PUBLIC_SITE_URL` (e.g. `https://citrinehotels.com`) |
| 4 | Add the new domain to Sanity's CORS origins (with credentials) so `/studio` works there. | sanity.io/manage → API | none |
| 5 | Send one stay enquiry and one event enquiry from the live site and confirm both emails arrive. | live site | none |
| 6 | Done 9 December 2026: Vercel Firewall rule "Enquiry rate limit" (POST `/api/enquiry`, 5 per 60 s per IP). Check it still exists if the project moves to Citrine's own Vercel account. | Vercel → Firewall | none |
| 7 | Remove the Vercel Firewall bypass rule added for the security scanner's IP address (`docs/security/nuclei-audit-2026-12-09.md`). | Vercel → Firewall | none |

After changing any variable, redeploy (Vercel → Deployments → ⋯ → Redeploy); variables apply only to new deployments.

## 2. After launch: should do

| Step | Notes |
|---|---|
| Google Search Console and Bing Webmaster Tools | Verify with the HTML-tag method: put the codes in `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`, redeploy, verify, then submit `https://<domain>/sitemap.xml` in both. |
| Old site redirects | The old WordPress addresses redirect to the new pages (`lib/redirects.ts`) once the domain points here. Watch Search Console's "Not found" report for a month. |
| Analytics (optional) | `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. They load only after a visitor consents. Read `legal/compliance-gaps.md` G-10 to G-12 before switching each on. |
| Google reviews | `GOOGLE_PLACES_API_KEY` is set. In Google Cloud, restrict the key to Places API (New) and set a budget alert. |
| Sanity members | Invite each editor at sanity.io/manage → Members with the Editor role; keep Administrator to one or two people. |
| Legal | The policies carry the client's wording. A lawyer's review is still advised (`legal/compliance-gaps.md` lists what remains open, such as the rights-request process, G-06). |

## 3. What was checked on 9 December 2026

| Check | Result |
|---|---|
| Type check (`npx tsc --noEmit`) | Pass |
| Unit tests (`npm test`) | 111 of 111 pass |
| Production build (`npm run build`) | Pass |
| Links (`node docs/crawl-links.mjs`) | 37 pages, 4,092 internal links, 0 dead |
| Layout overlap (`node docs/browser-checks-overlap.mjs`), 320 to 1920 px | No overlaps |
| Secrets in the repository | None tracked; `.env*` ignored except the blank `.env.example` |
| Security | One high finding fixed, see section 4 |
| Accessibility | Fixed, 43 of 44 axe scans clean, see section 5 |
| Lint (`npx eslint .`) | 19 errors, 17 warnings, none affecting behaviour: plain `<a>` links where Next suggests `<Link>`, React Compiler hints about `setState` in effects, one unescaped apostrophe in the Studio guide. Lint is not part of the build. |

## 4. Security

Reviewed 9 December 2026: the API routes, the publish webhook, the HTML the CMS fills, secrets, the live response headers, dependencies and `proxy.ts`/redirects. An outside scan (nuclei) found nothing above "info" (`docs/security/nuclei-audit-2026-12-09.md`).

Fixed in this review:
- **Structured data could carry script (high).** The `<` escape in `components/JsonLd.tsx` was a no-op, so text an editor typed into the CMS could close the JSON-LD element and run as script for every visitor. It now writes `<` (`lib/json-ld.ts`, test `lib/json-ld.test.ts`).
- **Malformed enquiry bodies answered with a server error (low).** `/api/enquiry` now answers 400 to anything but a JSON object of text fields.

Open, and on Citrine's launch list:
- **The enquiry form has no bot check until the Turnstile keys are set.** Without `TURNSTILE_SECRET_KEY` every enquiry is accepted (by design, so the site works before the keys exist). Set both Turnstile keys in the same deploy as the Resend keys (section 1, steps 1 and 2).
- **Rate limit on `/api/enquiry`:** added 9 December 2026 as a Vercel Firewall rule (5 POSTs per 60 s per IP).

Accepted, no action:
- The publish webhook's signature check (from `@sanity/webhook`) does not reject old signatures. A replayed request can only refresh the site's cache.
- The CSP allows inline scripts (`next.config.ts`), which Next.js needs without a nonce setup. The JSON-LD fix removes the way CMS text could use it.
- The Sanity dataset is public: anyone can read *published* content through Sanity's API. Drafts stay private. Never put anything confidential in a published field.
- `npm audit`: 23 advisories (10 high, 13 moderate, 0 critical), all in Sanity's command-line and build tooling, none on the code the site or Studio runs. npm's suggested fix is a major downgrade; wait for Sanity's updates instead.

Checked and fine: enquiry emails are plain text with CR/LF stripped from the subject and reply-to; recipients come only from environment variables; the webhook rejects unsigned and wrongly signed requests and can only refresh one cache tag; all `target="_blank"` links have `rel="noopener noreferrer"`; React blocks `javascript:` links; the Google Places key and the Sanity read token stay on the server; the live site sends HSTS, a CSP with `frame-ancestors 'none'`, nosniff, Referrer-Policy and Permissions-Policy; no open redirects.

## 5. Accessibility

Tested 9 December 2026 against WCAG 2.2 AA:
- axe-core on 28 pages: every page in the sitemap at desktop, 15 of them also at 375 px phone width.
- Keyboard-only walk-throughs of the menus, the enquiry dialog and forms, offer terms, the photo lightbox and the video popover.
- Reduced motion, and reflow at 320 px and at 200 % zoom.

Fixed in this pass:
- **Header off screen while it had focus (2.4.11).** The header that hides on scroll now returns whenever keyboard focus enters it.
- **Cookie banner over focused controls (2.4.11).** While the banner is open the page keeps its height free, so focused links and fields scroll clear of it, the last footer links included.
- **Footer cut off at 320 px (1.4.10).** The social links now wrap.
- **Hero tab names (2.5.3).** Each tab's name now starts with the visible word, e.g. "Trivandrum: Amritha Heritage".
- **Duplicate IDs and landmark names.** Fixed on /offers, /privacy and /weddings-and-events, and on the homepage carousel.
- **Event enquiry form.** Submitted empty, its error list named fields not yet on screen; it now lists only the field shown.
- **Small text over photographs (1.4.3).** Hero tab labels and the eyebrow lines on stay, info and coming-soon heroes now have a soft shadow, and the eyebrows are full white, so they stay readable over bright parts of any photo.

Result after the fixes: 43 of 44 scans clean. The one remaining axe report is the dates button in the enquiry bar (2.5.3). Its name includes a comma that only screen readers hear ("12 Dec – 14 Dec, 2 nights"), so axe flags it; the visible text is fully inside the name. Passing on keyboard: skip link, both header menus, mobile menu, hero tabs, enquiry dialog (focus kept inside and returned), stay form errors (announced and linked), lightbox, video popover, slideshow pause, reduced motion.

Not tested: real screen readers (NVDA, VoiceOver), Windows high-contrast mode, text spacing (1.4.12).

## 6. Known limitations

- Enquiries are emailed only; nothing is stored on the website. A copy lives in the reservations inbox.
- Visitors' consent choices are stored only in their own browser (`legal/compliance-gaps.md` G-05).
