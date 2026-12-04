# Plan: moving the site's content into Sanity

Status: plan approved by the user (2026-12-04); nothing installed yet. Prices and limits checked on 2026-12-04 at sanity.io/pricing, sanity.io/docs, the next-sanity repository and vercel.com. All prices in US dollars, before GST.

## 1. What it is for

Today every word and photo on the site lives in code files (`data/*.ts`). Only a developer can change them. With Sanity the client's team edits properties, team, venues, offers and FAQs in a web editor at `/studio` on the site itself, sees the change in a live preview, and publishes. The site updates within seconds, with no redeploy.

## 2. What it costs

| | Sanity Free | Sanity Growth (recommended) |
|---|---|---|
| Price | $0 | $15 per editor per month |
| People who can log in | up to 20 | up to 50 |
| Entries (a property, a person, a venue, an FAQ…) | 10,000 | 25,000 |
| Photo storage | 100 GB | 100 GB |
| Data sent per month | 100 GB | 100 GB |
| Content requests per month | 1 million (cached) | 1 million (cached) |
| Roles | Admin and Viewer only: every editor can also delete content and remove users | Admin, Editor, Contributor, Developer, Viewer |
| Unpublished drafts private | no (content is readable by anyone with the project ID) | yes |
| Schedule a change to go live later | no | yes |
| Comments and tasks between editors | no | yes |
| Restore an earlier version | last 3 days | last 90 days |

The whole site is a few hundred entries and about 70 MB of photos, so either plan has ample room. Growth matters for how the client's team works, not for size: an Editor role that cannot delete or change settings, scheduled offers, and 90 days of history so a mistake noticed a week later can be undone.

Extra use on Growth, unlikely at this size: $1 per 250,000 extra requests, $0.30 per GB of extra data sent, $0.50 per GB of extra storage. A second dataset (e.g. a separate staging copy) is $999 a month, so the plan uses one dataset only.

**Hosting (Vercel).** Vercel's free Hobby plan is for personal, non-commercial use only (Vercel terms, updated 2026-10-19). A hotel site is commercial, so it needs **Vercel Pro: $20 a month per developer** (includes $20 of usage; viewers are free). This applies with or without a CMS.

**Expected running cost:** about **$65 a month** (≈ ₹5,600): Sanity Growth for 3 editors ($45) plus Vercel Pro for one developer ($20). We build on Sanity Free and upgrade before the client's editors are invited; the upgrade needs no rebuild.

## 3. What is needed

From the client:
1. A Sanity account and project in the client's name (so they own the content), with us invited as Admin.
2. The names and emails of the people who will edit, and which of them may publish.
3. A Vercel Pro team for the live site (or confirmation of who holds it).

Technical (we set these up):
- Settings on Vercel and in a local `.env.local` that is never committed: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` (`production`), `SANITY_API_READ_TOKEN` (a read-only Viewer token; it reaches the browser for live preview, so it must never be a write token).
- Allowed origins in Sanity: localhost, the Vercel preview address, the live domain.
- Packages: `sanity` 6.x (needs Node 22.12 or later), `next-sanity` 13.x (works with Next.js 16 and React 19.2.3 or later; the site has 19.3), `@sanity/image-url` 2.x, `styled-components` 6.

**Where the data lives.** Sanity stores content in the EU (Belgium, on Google Cloud) and has no choice of region; reads are served from a worldwide cache with an edge in Mumbai. Only public marketing content goes in: no guest or enquiry data.

**Still to confirm at set-up:** whether Sanity Free allows commercial use (it does not matter once on Growth); limits on Sanity's live-update service; that live updates work with the site's current Next.js caching mode (tested first, on the smallest page).

## 4. How it is built

- **Editor at `/studio`** on the same site and domain, hidden from search engines.
- **Content types follow what the site already has**, so pages change little: property (with rooms, dining, events, gallery, FAQs, before-you-travel), coming-soon property, team member, event venue, offer, and single pages for home, contact, Our Team and the three events pages.
- **The site's rules are built into the editor**, so an editor cannot break them by accident: no prices or currency in any text; no "managed by", "operated by" or "associated property" lines; alt text required on every photo; the sections every property page needs are required. Counts ("N places in N countries") stay worked out from the data.
- **Photos move into Sanity** with their alt text and focal point. Sanity serves them at the right size for each screen, so the site no longer pays Vercel for resizing photos.
- **Live preview:** editors click a heading on a preview of the page and land on that field in the editor.
- **Stays in code:** design, layout, menu structure, the site's rules, and secret keys.

## 5. Steps

1. Make the property pages consistent first, so the content types are built on a settled shape (done alongside this plan).
2. The client creates the Sanity project and sends us the project ID and a Viewer token.
3. A trial on one page (Our Team): editor at `/studio`, live update after publishing.
4. Content types, rules and generated TypeScript types; a one-time script copies today's content and photos into Sanity; an export is kept as a backup.
5. Pages switch from the code files to Sanity one at a time: team, properties, events and venues, offers, home. Each must look identical before and after, and pass the tests and the no-overlap check at every screen width.
6. Live preview, editor roles, and a short guide for the client's editors.
7. The old content files are removed, and the project notes updated to say content lives in Sanity.

## 6. Questions for the client

1. Who will edit, and who may publish?
2. Will the Sanity and Vercel accounts be in Citrine's name? (Recommended: yes.)
3. Is $65 a month (Sanity Growth for 3 editors and Vercel Pro) approved, or start on Sanity Free and decide later?
