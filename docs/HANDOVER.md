# Handover: Citrine Hotels and Resorts website

Audited 9 December 2026, 22:55 to 23:50 IST, at commit `eefc5df` on `main`. Owner after handover: Citrine (website administrator).

The site is live at https://citrinehotels.vercel.app (Vercel project `citrinehotels`) and deploys automatically from the `main` branch. Content is edited in Sanity Studio at `/studio` (project `qxy2gjkc`, dataset `production`). Editors' guide: `docs/manual/Citrine-Website-Manual.pdf`. Developer setup: `README.md` and `docs/cms-setup.md`.

## 1. Status

The site is built, tested and ready to hand over. It is not yet on its final domain, citrinehotels.com, and the enquiry forms do not send email until the launch steps in section 6 are done.

| Area | Score out of 100 | Main evidence |
|---|---|---|
| Performance | 76 | Lighthouse mobile median 64 to 100 over seven pages (mean 84), desktop 96 to 100. Three pages have a 4.3 to 4.5 s mobile LCP. No field data yet. |
| Accessibility | 83 | Lighthouse 100 on all 14 runs. axe: 44 of 45 scans clean. Every keyboard check passes. No screen-reader test. |
| Best practices and security | 78 | Lighthouse 100 on all 14 runs. Security headers present. The enquiry form has no bot check until the Turnstile keys are set. |
| Technical SEO | 70 | 37 of 37 sitemap pages answer 200, 0 dead links, valid structured data. Not on the final domain, no Search Console. |
| On-page SEO and content | 71 | 37 unique titles and descriptions, one h1 per page, no image without alt text. No links from other sites, no journal. |
| AEO (answer engines) | 73 | 19 pages carry visible questions with FAQ markup. Five key questions are answered on the site. Three facts differ between pages. |
| GEO (generative engines) | 62 | 15 AI crawlers named and allowed, `/llms.txt` is accurate. The brand is not found in search today and travel agents use other names. |
| Overall | 74 | Weighted mean, see section 5. |

The scores are this audit's own rubric, set out in section 5 so that each number can be worked out again. They are not a Google score.

Two test conditions differ from the plan and matter for reading the numbers:

- The local production server on port 3101 was not running, so every browser test ran against the live site instead.
- The laptop was on battery (40 % charge) during the Lighthouse runs. Lighthouse numbers for blocking time are usually worse on battery.

## 2. Every test, and how it passed

All tests ran on 9 December 2026. "Live" means https://citrinehotels.vercel.app.

### Code

| Test | What it checks | Command | Result |
|---|---|---|---|
| Type check | Every TypeScript file compiles with no type error. | `npx tsc --noEmit` | Pass, exit code 0. |
| Unit tests | The rules in the table below. | `npm test` | 111 of 111 pass, 0 fail, 0 skipped, 0.97 s. |
| Lint | Code style and React rules. Not part of the build. | `npx eslint .` | 36 problems: 19 errors, 17 warnings. None changes behaviour: plain `<a>` links where Next suggests `<Link>`, React Compiler hints about `setState` in effects, unused variables, one unescaped apostrophe. |
| Production build | The site builds. | `npm run build` | Not run in this audit. Passed earlier on 9 December; the live site is built from the same commit. |
| Secrets | No key or token is in the repository. | `git ls-files` filtered for env, secret, token, key files | Only the blank `.env.example` is tracked. `.env.local` is ignored. |

What the unit tests cover, by file (`lib/*.test.ts`):

| File | Covers |
|---|---|
| `amenities.test.ts` | Every amenity has a label and an icon; lists name real places; Vanya lists no spa and no event space. |
| `bento.test.ts` | The photo grid keeps every tile once, in order, and each row fills the width. |
| `cms.test.ts` | The CMS import loses nothing; places stay grouped country then region; a place added in the CMS gets a page, a sitemap entry and a place in the lists. |
| `content.test.ts` | No placeholder text; brand copy names no state and no fixed count; no role line; no price in any content file. |
| `dates.test.ts` | Date arithmetic, night counts, the calendar grid, past dates disabled, stay and event ranges. |
| `enquiry-email.test.ts` | The enquiry email text for stays and events; nothing is sent without a key; a failed send reports false. |
| `enquiry-validation.test.ts` | Name, mobile, guests and date order are checked; at least one adult, twenty guests at most. |
| `events.test.ts` | A venue card shows only confirmed numbers; no capacity is worked out from a floor area; no client question reaches a page; no role line on venue data. |
| `gallery.test.ts` | Every stay page has a gallery, each photo once, in a known category, with its size. |
| `google-places.test.ts` | No key or Place ID means nothing is fetched; errors hide the Google part; review text is kept exactly as returned. |
| `jobs.test.ts` | Only live job openings show, soonest deadline first, with dates in India time. |
| `json-ld.test.ts` | CMS text cannot close the structured-data script element. |
| `legal.test.ts` | Every browser storage key is listed in the Cookie Policy; the legal pages exist; every consent group has a switch. |
| `links.test.ts` | No internal link in the built pages leads to a 404. |
| `maps.test.ts` | A Google Maps link is read correctly in each form. |
| `neutral.test.ts` | No tinted colour in `app/` or `components/`. |
| `offers.test.ts` | Draft offers stay off the live site; a live offer has no placeholder and names a real place; `/offers` is linked only while it has content. |
| `redirects.test.ts` | Every old-site redirect lands on a page that exists, in one hop. |
| `stays-consistency.test.ts` | Every stay page has the shared header and the same sections. |
| `turnstile.test.ts` | With no secret every enquiry passes; with a secret only a token Cloudflare accepts passes. |
| `verify.test.ts` | Every fact ID on a page exists in the register; the page carries IDs only. |
| `whatsapp-chat.test.ts` | The WhatsApp message carries the place, dates, nights and guests. |
| `youtube.test.ts` | A YouTube ID is read from every link form an editor might paste. |

### Links, sitemap and crawl

| Test | What it checks | Command or method | Result |
|---|---|---|---|
| Link crawl, live | Every internal link answers 200 and every `#` link has its target. | `node docs/crawl-links.mjs https://citrinehotels.vercel.app` | 37 pages crawled, 4,092 internal links, 0 dead. |
| Link crawl, local | The same, on the local build. | `node docs/crawl-links.mjs http://localhost:3101` | Not run: connection refused, no server on port 3101. |
| Sitemap | Every URL in `/sitemap.xml` answers 200. | Script fetching each `<loc>` | 37 URLs, 37 answer 200. |
| Sitemap against crawl | The sitemap and the pages reachable by links are the same set. | Crawl from `/` following links | 37 reached, 37 in the sitemap, no page in one and not the other. |
| Click depth | How many clicks each page is from the homepage. | The same crawl | 26 pages at one click, 10 (team profiles) at two. Every page has at least 10 pages linking to it. |
| robots.txt | Rules and the sitemap line. | `curl -s <live>/robots.txt` | All crawlers allowed; `/studio` and `/api/` closed; 15 AI crawlers named; sitemap listed. |
| llms.txt | Present, plain text, matches the site. | `curl -s <live>/llms.txt` | 200, `text/plain`. 14 places in 4 countries, 3 event pages, 3 featured venues, 11 offers, contact details. No prices, no role lines. |
| Old-site redirects | Old WordPress addresses reach the new page. | `curl` on 9 old paths, live | All 9 answer 301 to the right page. With the old site's trailing slash (`/about/`) there are two hops: 308 to `/about`, then 301. |
| 404 | An unknown address answers 404. | `curl` on two made-up paths | Status 404. The page is the framework's plain "404: This page could not be found.", with no site header or links. |
| `/studio` | The editor is kept out of search. | `curl` | 200 with `<meta name="robots" content="noindex">`, and closed in robots.txt. |

### Layout

| Test | What it checks | Command | Result |
|---|---|---|---|
| No overlap | No text, button or card overlaps, is squeezed or runs off screen, on 24 pages at 8 widths (320, 390, 768, 1024, 1152, 1280, 1440, 1920 px), as the data stands and with every list doubled and one long name. | `node docs/browser-checks-overlap.mjs https://citrinehotels.vercel.app` (with `NODE_PATH` set to Playwright) | 384 checks, "no overlaps", exit code 0. |

### Accessibility

| Test | What it checks | Command or method | Result |
|---|---|---|---|
| axe-core scan | WCAG 2.0, 2.1 and 2.2 level A and AA rules and best practices, on 28 pages: all at 1280 px, 15 also at 375 px, the homepage also with its intro. The cookie banner was open during every scan. | `axe-scan.mjs https://citrinehotels.vercel.app` | 45 scans, 44 with no violation. One violation: the dates button in the homepage enquiry bar at 1280 px (rule 2.5.3). Its name adds a comma that only screen readers hear; the visible text is all inside the name. |
| axe "needs review" | Text over photographs, where axe cannot measure contrast. | Same scan | 20 to 42 items per page are marked "needs review", not failures. Hero text has a shadow for this reason. Not checked by eye in this audit. |
| Keyboard, desktop | Skip link, Stays and About menus (Enter, Tab, Escape), enquiry dialog (focus held inside, returned on close), empty stay form (errors announced and linked), hero pause button and tabs, video popover, offer terms. | `interactive.mjs https://citrinehotels.vercel.app` | All pass. No focused control without a visible indicator and none off screen, on the homepage (70 tabs) and two stay pages (80 tabs each). |
| Keyboard, phone menu and lightbox | Menu opens on Enter, holds focus, closes on Escape and returns focus; the photo lightbox does the same and moves with the arrow keys. | Script written for this audit | All pass. |
| Focus not hidden | No focused control is fully covered by the header, the dock or the cookie banner (2.4.11), on 6 page and width pairs, 120 tabs each. | `probe3.mjs https://citrinehotels.vercel.app` | 0 fully covered. A few are partly off screen in side-scrolling rows, which level AA allows. |
| Events form | Submitted empty, it names only the field on screen and links to it. | `interactive.mjs`, `probe3.mjs` | Pass: "Please check one field", link target exists. |
| Reduced motion | With "reduce motion" set, nothing animates and the slideshow does not advance. | `interactive.mjs` | Pass on 4 pages: 0 running animations. |
| Reflow | No sideways scrolling at 320 px or at 200 % zoom. | `interactive.mjs` | Pass on 2 pages at both sizes. |
| Lighthouse accessibility | Lighthouse's own accessibility checks. | Section 3 | 100 on all 14 runs. |

The accessibility fixes made earlier on 9 December are all confirmed on the live site: the header returns when it takes keyboard focus; the cookie banner leaves focused controls clear; the footer social links wrap at 320 px; hero tab names start with the visible word; duplicate IDs are gone; the events form lists only the field on screen.

Not tested: real screen readers (NVDA, VoiceOver, TalkBack), Windows high-contrast mode, text spacing (1.4.12), and contrast of text over photographs by eye.

### Security

| Test | What it checks | Method | Result |
|---|---|---|---|
| Response headers | The headers the live site sends. | `curl -sI https://citrinehotels.vercel.app/` | HSTS (2 years, subdomains), a Content-Security-Policy with `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'` and `form-action 'self'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a Permissions-Policy closing camera, microphone, geolocation, payment and USB. HTTP redirects to HTTPS (308). |
| Code review | API routes, the publish webhook, HTML filled from the CMS, secrets, `proxy.ts` and redirects. | Read by hand earlier on 9 December | One high finding fixed (below), one low finding fixed. |
| Structured-data escape | CMS text cannot break out of the JSON-LD script element. | `lib/json-ld.test.ts`, in `npm test` | Pass. |
| Dependencies | Known advisories. | `npm audit` | 23 advisories: 10 high, 13 moderate, 0 critical. All in Sanity's command-line and build tooling, none in the code the site or Studio runs. |
| Outside scan | Known web vulnerabilities. | nuclei 3.11.1, `docs/security/nuclei-audit-2026-12-09.md` | Nothing above "info". Vercel's firewall challenged the scanner, and about 97 % of responses were the challenge page, so the HTTP part is mostly blocked, not a clean result. The TLS scan completed with no finding. |
| Rate limit | `/api/enquiry` accepts 5 POSTs per 60 s per IP. | Vercel Firewall rule "Enquiry rate limit", set earlier on 9 December | In place. Not re-tested in this audit. |

Fixed on 9 December:

- **Structured data could carry script (high).** The `<` escape in `components/JsonLd.tsx` did nothing, so text typed into the CMS could close the JSON-LD element and run as script for every visitor. Every `<` is now written as its six-character JSON escape (backslash, `u003c`) in `lib/json-ld.ts`, with a test.
- **Malformed enquiry bodies answered with a server error (low).** `/api/enquiry` now answers 400 to anything but a JSON object of text fields.

Open until the launch steps are done:

- **The enquiry form has no bot check until the Turnstile keys are set.** Without `TURNSTILE_SECRET_KEY` every enquiry is accepted. This is by design, so the site works before the keys exist.

Accepted, no action:

- The publish webhook's signature check (from `@sanity/webhook`) does not reject old signatures. A replayed request can only refresh the site's cache.
- The CSP allows inline scripts, which Next.js needs without a nonce setup.
- The Sanity dataset is public: anyone can read published content through Sanity's API. Drafts stay private. Nothing confidential belongs in a published field.
- `npm audit`'s suggested fix is a major downgrade of Sanity. The advisories are waiting on Sanity's own updates.

Checked and fine: enquiry emails are plain text with CR and LF stripped from the subject and reply-to; recipients come only from environment variables; the webhook rejects unsigned and wrongly signed requests and can only refresh one cache tag; every `target="_blank"` link has `rel="noopener noreferrer"`; the Google Places key and the Sanity read token stay on the server; no open redirects.

## 3. Lighthouse

Lighthouse 13.7.0, headless Chrome 158, on the live site, 9 December 2026 from 22:58 IST. Mobile: emulated phone (412 px wide), simulated slow 4G (150 ms round trip, 1.6 Mbps) and 4× CPU slowdown. Desktop: the desktop preset (40 ms, 10 Mbps, no CPU slowdown). Each mobile page ran three times; the table shows the median run. Desktop ran once. The laptop was on battery; its Lighthouse benchmark index was about 1,800 to 2,050.

Command, per page: `npx lighthouse <url> --output=json --output=html --form-factor=mobile --chrome-flags="--headless=new"` (desktop: `--preset=desktop`). The median reports are in `docs/audit/lighthouse/` (JSON and HTML, 28 files, 22 MB).

### Mobile

| Page | Performance (3 runs) | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index | LCP element |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 70 (61, 70, 72) | 100 | 100 | 100 | 1.5 s | 2.2 s | 1,212 ms | 0 | 5.3 s | The first hero photo |
| `/stays/wave-water-front-resort-wayanad` | 64 (60, 64, 64) | 100 | 100 | 100 | 1.3 s | 4.5 s | 820 ms | 0 | 2.9 s | The cookie banner text |
| `/weddings-and-events` | 97 (97, 97, 99) | 100 | 100 | 100 | 1.2 s | 1.2 s | 189 ms | 0 | 3.1 s | The h1 |
| `/offers` | 84 (81, 84, 86) | 100 | 100 | 100 | 1.2 s | 4.4 s | 124 ms | 0 | 2.3 s | The cookie banner text |
| `/our-story` | 100 (99, 100, 100) | 100 | 100 | 100 | 1.2 s | 1.2 s | 35 ms | 0 | 2.7 s | The intro paragraph |
| `/our-team` | 100 (100, 100, 100) | 100 | 100 | 100 | 1.2 s | 1.2 s | 33 ms | 0 | 2.4 s | The intro paragraph |
| `/stays/anubhav-resort-munnar` (coming soon) | 74 (72, 74, 75) | 100 | 100 | 100 | 1.2 s | 4.3 s | 447 ms | 0 | 3.0 s | The cookie banner text |

### Desktop

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index | LCP element |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 96 | 100 | 100 | 100 | 0.4 s | 0.8 s | 4 ms | 0.003 | 2.0 s | The first hero photo |
| `/stays/wave-water-front-resort-wayanad` | 99 | 100 | 100 | 100 | 0.4 s | 0.4 s | 23 ms | 0.004 | 1.2 s | The h1 |
| `/weddings-and-events` | 100 | 100 | 100 | 100 | 0.3 s | 0.3 s | 0 ms | 0.004 | 1.0 s | The h1 |
| `/offers` | 100 | 100 | 100 | 100 | 0.3 s | 0.3 s | 0 ms | 0 | 1.1 s | The h1 |
| `/our-story` | 100 | 100 | 100 | 100 | 0.3 s | 0.3 s | 0 ms | 0 | 1.0 s | The h1 |
| `/our-team` | 100 | 100 | 100 | 100 | 0.3 s | 0.3 s | 0 ms | 0 | 0.9 s | The h1 |
| `/stays/anubhav-resort-munnar` | 99 | 100 | 100 | 100 | 0.3 s | 0.9 s | 0 ms | 0 | 1.0 s | The h1 |

What the reports show:

- On three mobile pages the largest element is the cookie banner's paragraph, which appears 4.3 to 4.5 s into the load. The page's own content is painted by 1.2 to 1.3 s (FCP). A visitor who has already answered the banner does not get it.
- The homepage's mobile blocking time (1.2 s) is script and layout work at load: 2.2 s of script evaluation and 1.5 s of style and layout under the 4× slowdown, most of it in one script chunk.
- Layout shift is 0 on every mobile page and at most 0.004 on desktop.
- Server response is 44 to 126 ms. Pages are served prerendered from Vercel's cache, compressed with Brotli; static files are cached for a year.
- Page weight on mobile is 698 to 843 KB over 27 to 33 requests; on desktop 773 to 1,292 KB over 26 to 40 requests. The homepage HTML is 325 KB, 44 KB compressed.
- Every run flags two small render-blocking stylesheets (33 KB together) and 14 to 16 KB of older-browser JavaScript.
- The earlier local measurement (README, 30 November) had the homepage at 82 to 83 on mobile with a 4.7 s LCP. Live, the LCP is 2.2 s and the score is lower because of blocking time.
- There is no field data (Chrome UX Report) for the site yet: it has no public traffic on its final domain.

## 4. SEO, AEO and GEO

Measured on the live site on 9 December 2026 with scripts that fetch every sitemap URL. The search simulations (real searches, simulated Google results, simulated AI answers) are in [`docs/audit/search-simulation.md`](audit/search-simulation.md).

### Technical SEO

| Check | Result |
|---|---|
| Status codes | 37 of 37 sitemap URLs answer 200. |
| Canonical | Every page has one, pointing at itself. Today it is on `https://citrinehotels.vercel.app`, because `NEXT_PUBLIC_SITE_URL` is not set and the site falls back to Vercel's production address (`config/site.ts`). The sitemap, robots.txt, `/llms.txt`, Open Graph URLs and structured data use the same address. |
| What that means | The `vercel.app` site is open to search engines and names itself as the original. It was not in the search index used for this audit. Once the domain is added in Vercel and `NEXT_PUBLIC_SITE_URL` is set (section 6, step 3), every one of these addresses changes to citrinehotels.com in the next deployment. |
| robots meta | No `noindex` on any public page. Vercel preview deployments carry `noindex` and a closed robots.txt (in code; not tested here). |
| Sitemap | 37 URLs, the same 37 a crawl finds. No `lastmod` dates. |
| Language | `lang="en"` on every page. One language, so no `hreflang` is needed and none is present. Open Graph locale is `en_IN`. |
| HTTPS | HTTP redirects to HTTPS with a 308. HSTS is set. |
| Old-site redirects | 31 old WordPress paths are mapped in `lib/redirects.ts`. 9 of 9 tested on live answer 301 to the right page. The old site's addresses end in a slash; those take two hops (308, then 301). Old theme-demo and shop pages answer 404 by design. |
| 404 | Correct status. The page is the framework default, without the site's header or links. |
| Favicon | `/icon.svg` (61 KB) and `/apple-icon.png` are served. `/favicon.ico` answers 404. |
| Search Console, Bing Webmaster Tools | Not set up. The verification variables are empty. |

### On-page

| Check | Result |
|---|---|
| Titles | 37 present, 37 unique, 26 to 69 characters. Three are longer than Google shows: `/partner-with-us` (69), `/stays/anubhav-resort-munnar` (64), `/our-team/prasad-manjali` (63). |
| Meta descriptions | 37 present, 37 unique, 64 to 184 characters. Six are over 158 characters and would be cut; nine are under 110 (eight team profiles and `/cookie-settings`). The homepage description has a double space. |
| h1 | Exactly one on every page. Stay pages use the place name; the homepage h1 is "Citrine Hotels and Resorts: places to stay, chosen by landscape". |
| Image alt text | 0 images without an `alt` attribute on any page. Photographs have descriptive alt text. Empty alt is used for the repeated logo, the blurred hero backdrop and video thumbnails whose button carries the name. |
| Open Graph and X cards | Title, description, URL, site name and `summary_large_image` on all 37 pages. 30 pages have a share image. 7 have none: `/offers`, `/our-team` and the five team profiles without a photo. The default share image in `app/layout.tsx` is dropped on pages that set their own Open Graph block. |
| Internal links | Every page is one or two clicks from the homepage. 4,092 internal links, 0 dead. |
| Content | Stay pages carry about 2,000 to 3,500 words of text including navigation; event pages about 1,600. `/journal` exists in code but has no content and answers 404. |
| Prices, role lines | No price and no "managed by" or "associated property" line in any structured data or in `/llms.txt`. |

### Structured data

101 JSON-LD nodes on 29 of 37 pages. All parse. A shape check of every node against the properties schema.org and Google expect found no error.

| Template | Types | Google rich result |
|---|---|---|
| Homepage | Organization, WebSite, FAQPage (5 questions) | Organization details can feed Google's knowledge panel. WebSite gives the site name. |
| Stay pages (13) | Resort, BreadcrumbList, FAQPage (6 to 13 questions) | Breadcrumb: eligible. Resort is a kind of LocalBusiness and helps Google understand the place; hotel prices and availability in Google come from Hotel Center feeds, not from this markup. |
| Event pages (3) | Service, ItemList, BreadcrumbList, FAQPage (4 to 8) | Breadcrumb: eligible. Service and ItemList have no rich result of their own. |
| `/our-team` | Organization, AboutPage, 10 × Person, BreadcrumbList, FAQPage (1) | Breadcrumb: eligible. |
| Team profiles (10) | Organization, ProfilePage with Person, BreadcrumbList | Breadcrumb: eligible. ProfilePage is a supported type. |
| `/offers` | Organization, BreadcrumbList, FAQPage (3) | Breadcrumb: eligible. |
| `/our-story`, `/careers`, `/partner-with-us`, coming-soon page, four legal pages (8) | None | None. |

- FAQ rich results: Google stopped showing them for all sites on 7 May 2026 (Google Search Central, "FAQ structured data"). The FAQ markup on 19 pages is still valid and readable by search and answer engines, but it earns no special display in Google.
- All 13 stay pages use the type `Resort`, including Neelagiri Heritage, Le Crown Hotel and Amritha Heritage, which the site describes as hotels.
- 8 of the 13 Resort nodes have no street address or no postcode. All 13 have coordinates, a country, a phone number and an image.
- The Organization node has the name, legal name, founding year (2016), address, email, two phone contact points and three `sameAs` links (Instagram, LinkedIn, Facebook). It has no `founder`.
- No structured data carries a price, a rating or a review.

### AEO: answer engines

| Check | Result |
|---|---|
| Question-and-answer content | Visible "Questions" sections with matching FAQ markup on 19 pages: the homepage, 13 stay pages, 3 event pages, `/offers` and `/our-team`. 169 questions in all. |
| "Where are Citrine's hotels?" | Answered on the homepage in one paragraph, by country and place. |
| "Can Citrine host a wedding for 500 guests?" | Answered by capacity on `/weddings-and-events`: Lotus Desaru up to 1,500, Amritha Heritage up to 200, Wave up to 50, and other venues on request. The figure 500 is not on the page. |
| "Is there a Citrine resort in the Maldives?" | Answered: four resorts, named on the homepage, in `/llms.txt` and on their own pages. |
| "How do I contact Citrine reservations?" | Answered in the footer of every page, in `/llms.txt` and in the Organization markup. There is no contact page; `/contact` redirects to the homepage. |
| "Who founded Citrine?" | Answered on `/our-story` and two profiles: Prasad Manjali and Samson Benedict, 2016. Not in the markup or `/llms.txt`. |
| Facts that differ between pages | Three: the wording of Vanya's awards (three versions), the spelling of Nelliampathi (three spellings), and Anubhav Resort, which is "coming soon" on its page but listed with open places in the homepage answer and `/llms.txt`. |
| Presence in answer surfaces today | None measured. The site is not indexed on its final domain. |

### GEO: generative engines

| Check | Result |
|---|---|
| Crawler access | robots.txt names and allows 15 AI crawlers: OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Perplexity-User, Google-Extended, Applebot, Applebot-Extended, Bingbot, DuckAssistBot, meta-externalagent and MistralAI-User. Only `/studio` and `/api/` are closed. |
| Readable without JavaScript | Yes. Page text, headings and structured data are in the HTML the server sends. |
| `/llms.txt` | Present, 200, plain text, built from the CMS and refreshed on publish. Its 14 places, 3 event pages, 3 venue capacities, offers and contact details match the site. It gives the founding year but not the founders, and does not mark Anubhav Resort as coming soon. Its links use the `vercel.app` address until the site URL is set. |
| Entity clarity | One Organization node with a stable `@id`, referenced by the stay, team and event markup. Three social profiles linked. No link to a Google Business Profile, Wikidata or a company register entry. |
| Freshness signals | None on the pages: no dates, no `dateModified`, no `lastmod` in the sitemap. |
| Agreement with other sources | Travel-agent sites name the Wayanad resort "The Wave Wayanad Resort" and list 30 rooms; the site says "Wave Water Front Resort" and 21 rooms. They also list "Sun View Beach Resort by Citrine" and "The Terrace by Ladder mgd by Citrine", which are not on the site. |
| Brand search today | A search for "Citrine Hotels and Resorts" returned Hotel Citrine in Palo Alto. Neither the old site nor the new one appeared for any of seven queries. Details in the search simulation. |

## 5. How the scores are worked out

Each area is a weighted list of criteria. A criterion scores its full weight when the evidence fully meets it. Anything that cannot be measured until launch scores 0 and is marked "at launch".

**Performance: 76**

| Criterion | Weight | Score | Evidence |
|---|---|---|---|
| Lighthouse mobile performance, mean of 7 medians | 45 | 37.9 | Mean 84.1 (70, 64, 97, 84, 100, 100, 74). |
| Lighthouse desktop performance, mean of 7 | 15 | 14.9 | Mean 99.1. |
| Mobile lab thresholds met: LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1 | 20 | 14.3 | 15 of 21: LCP 4 of 7, TBT 4 of 7, CLS 7 of 7. |
| Delivery: server response, compression, caching, weight | 10 | 9 | 44 to 126 ms, Brotli, one-year static cache, under 850 KB on mobile. Two blocking stylesheets, 16 KB older-browser script. |
| Field data (Chrome UX Report) | 10 | 0 | At launch. |

**Accessibility: 83**

| Criterion | Weight | Score | Evidence |
|---|---|---|---|
| Lighthouse accessibility | 15 | 15 | 100 on 14 of 14 runs. |
| axe-core, WCAG 2.2 AA | 30 | 28 | 44 of 45 scans clean; one known 2.5.3 report; "needs review" contrast items not checked by eye. |
| Keyboard operation | 25 | 25 | Every walk-through passes. |
| Reflow, zoom, reduced motion, focus not hidden | 10 | 10 | All pass. |
| No-overlap rule | 5 | 5 | 384 of 384 checks. |
| Screen readers, high contrast, text spacing | 15 | 0 | Not tested. |

**Best practices and security: 78**

| Criterion | Weight | Score | Evidence |
|---|---|---|---|
| Lighthouse best practices | 15 | 15 | 100 on 14 of 14 runs. |
| Security headers | 20 | 17 | All present; the CSP allows inline scripts. |
| Code review and fixes | 20 | 18 | Two findings fixed, one with a test; three accepted risks. |
| Dependencies | 10 | 6 | 23 advisories, all in build tooling, 0 critical. |
| Outside scan | 10 | 5 | Nothing found, but most requests were blocked by the firewall. |
| Form protection | 15 | 7 | Rate limit live. No bot check until the Turnstile keys are set. |
| Secrets | 10 | 10 | None tracked. |

**Technical SEO: 70**

| Criterion | Weight | Score | Evidence |
|---|---|---|---|
| Crawlability: robots, sitemap, status codes, links | 15 | 15 | 37 of 37 answer 200, sitemap matches crawl, 0 dead links. |
| Canonical and final domain | 15 | 10 | Self-canonical everywhere, but on the `vercel.app` address. |
| Redirects from the old site | 10 | 7 | 9 of 9 work; two hops for addresses ending in a slash. |
| Structured data | 15 | 11 | 101 valid nodes; 8 pages without any; hotel pages typed Resort; 8 incomplete addresses. |
| Mobile speed | 10 | 7 | Section 3. |
| HTTPS and headers | 5 | 5 | Section 2. |
| Titles, descriptions, h1, language | 10 | 9 | All present and unique; 3 long titles. |
| Share tags | 5 | 3 | 7 pages without a share image. |
| 404 page | 5 | 3 | Correct status, plain page. |
| Search Console, Bing, indexing | 10 | 0 | At launch. |

**On-page SEO and content: 71**

| Criterion | Weight | Score | Evidence |
|---|---|---|---|
| Titles | 15 | 13 | Unique, place and type in most; 3 too long. |
| Descriptions | 10 | 8 | Unique; 6 long, 9 short, one double space. |
| Headings | 10 | 9 | One h1 per page; ordered h2 to h4. |
| Depth and uniqueness of page text | 20 | 17 | Every stay page has its own facts, rooms and questions. |
| Image alt text | 10 | 10 | None missing. |
| Internal linking | 10 | 10 | Two clicks at most, 10 or more inbound pages each. |
| Topic coverage beyond place pages | 10 | 4 | No journal content, no destination or region pages. |
| Authority: links from other sites, reviews in search, business profiles | 15 | 0 | At launch. |

**AEO: 73**

| Criterion | Weight | Score | Evidence |
|---|---|---|---|
| Visible question-and-answer content | 25 | 23 | 19 pages, 169 questions. |
| Valid markup for it | 15 | 13 | All valid; no Google FAQ display since May 2026. |
| The five key questions answered | 25 | 20 | 5 of 5 answerable; two need the engine to infer or to read a second page. |
| Facts agree across pages | 15 | 9 | Three differences. |
| Contact, address and hours for voice answers | 10 | 8 | Present; no time zone, no contact page. |
| Presence in answer surfaces | 10 | 0 | At launch. |

**GEO: 62**

| Criterion | Weight | Score | Evidence |
|---|---|---|---|
| AI crawler access | 15 | 15 | 15 crawlers allowed; text in the HTML. |
| `/llms.txt` | 15 | 12 | Accurate; two omissions; `vercel.app` links for now. |
| Entity clarity | 20 | 14 | Full Organization node; no founder, no outside identifiers. |
| Quotable facts | 15 | 13 | Specific numbers and short answers on every stay page. |
| Agreement with other sources | 10 | 4 | Names and room counts differ on travel-agent sites. |
| Freshness signals | 10 | 3 | No dates on pages or in the sitemap. |
| Mentions and citations elsewhere | 15 | 1 | Brand not found in search; name shared with other hotels. |

**Overall: 74.** Weights: technical SEO 20 %; performance, accessibility, best practices and security, and on-page SEO 15 % each; AEO and GEO 10 % each.

## 6. Launch steps

### Must do before launch

These need Citrine's own accounts. Without the first two, the enquiry forms on the live site tell guests "This form is not connected yet" and nothing is sent.

| # | Step | Where | Variables (Vercel → Project → Settings → Environment Variables, Production) |
|---|---|---|---|
| 1 | Create a Resend account, verify the sending domain (DNS records Resend gives), create an API key. | resend.com | `RESEND_API_KEY`, `ENQUIRY_FROM` (e.g. `Citrine website <enquiries@citrinehotels.com>`), `ENQUIRY_TO` (the reservations inbox) |
| 2 | Create a Cloudflare Turnstile widget for the live domain. Set both keys together with step 1, so the forms are never open without the bot check. | dash.cloudflare.com → Turnstile | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |
| 3 | Point the domain at Vercel (Vercel → Domains, then the DNS records it shows), then set the site address and redeploy. Canonical links, the sitemap, robots.txt, `/llms.txt`, share tags and structured data all take their address from it. | Vercel, domain registrar | `NEXT_PUBLIC_SITE_URL` (`https://citrinehotels.com`) |
| 4 | Add the new domain to Sanity's CORS origins (with credentials) so `/studio` works there. | sanity.io/manage → API | none |
| 5 | Send one stay enquiry and one event enquiry from the live site and confirm both emails arrive. | live site | none |
| 6 | Done 9 December 2026: Vercel Firewall rule "Enquiry rate limit" (POST `/api/enquiry`, 5 per 60 s per IP). Check it still exists if the project moves to Citrine's own Vercel account. | Vercel → Firewall | none |
| 7 | Remove the Vercel Firewall bypass rule added for the security scanner's IP address (`docs/security/nuclei-audit-2026-12-09.md`). | Vercel → Firewall | none |
| 8 | After step 3, open `/robots.txt`, `/sitemap.xml` and `/llms.txt` on the new domain and confirm every address in them starts with `https://citrinehotels.com`. | live site | none |

After changing any variable, redeploy (Vercel → Deployments → ⋯ → Redeploy). Variables apply only to new deployments.

### Should do after launch

| Step | Notes |
|---|---|
| Google Search Console and Bing Webmaster Tools | Verify with the HTML-tag method: put the codes in `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`, redeploy, verify, then submit `https://citrinehotels.com/sitemap.xml` in both. |
| Old-site redirects | The old WordPress addresses redirect to the new pages (`lib/redirects.ts`) once the domain points here. Watch Search Console's "Not found" report for a month. |
| Analytics (optional) | `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_CLARITY_ID`, `NEXT_PUBLIC_META_PIXEL_ID`. They load only after a visitor consents. Read `legal/compliance-gaps.md` G-10 to G-12 before switching each on. |
| Google reviews | `GOOGLE_PLACES_API_KEY` is set. In Google Cloud, restrict the key to Places API (New) and set a budget alert. |
| Sanity members | Invite each editor at sanity.io/manage → Members with the Editor role; keep Administrator to one or two people. |
| Legal | The policies carry the client's wording. A lawyer's review is still advised (`legal/compliance-gaps.md` lists what remains open, such as the rights-request process, G-06). |

## 7. Known limitations

- Enquiries are emailed only. Nothing is stored on the website; the copy is in the reservations inbox.
- Until launch steps 1 and 2 are done, the forms send nothing and have no bot check.
- Until launch step 3 is done, every canonical link, the sitemap and `/llms.txt` name the `vercel.app` address.
- Visitors' consent choices are stored only in their own browser (`legal/compliance-gaps.md` G-05).
- There is no booking engine and no prices outside offers, by the client's decision. Google's hotel price features do not apply.
- No role line is shown for any place, by the client's decision, so the site does not say what Citrine's part is at each one.
- Lighthouse results are lab measurements from one laptop on battery. Field data will exist only after the site has traffic on its own domain.
- Not tested: real screen readers, Windows high-contrast mode, text spacing, real phones, browsers other than Chrome, the forms' email delivery (no keys yet), the rate limit under load, and Vercel preview deployments.
- The real-search results came from a United States search index, not from Google in India.
- The outside security scan was mostly blocked by Vercel's firewall, so it is not proof that nothing is exposed.
- Lint reports 19 errors and 17 warnings that do not affect behaviour.
