# Sanity CMS: setup and how publishing works

For editors and administrators (how to edit, publish, add places, invite users): [docs/sanity-manual.md](sanity-manual.md).

The site reads its content from Sanity when `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, and from the files in `data/` when
it is not (local builds and tests need no account). The editors' Studio is part of the site, at `/studio`.

## What the team can edit

| In the Studio | What appears on the site, with no code change |
| --- | --- |
| Homepage (one document) | Every text on the homepage: hero line, section headings and intros, card texts, button and link labels, the "Plan your stay" card, the "One place, up close" stories, the footer statement, column headings and links |
| Property | Add, edit or delete a place. Its card in every list, the Stays menu and footer (grouped country, then region), its stay page at `/stays/<slug>` (or a "coming soon" page), its venue card on Weddings & Events, its gallery, amenities and video reviews, the sitemap and structured data |
| Team member | A card on `/our-team` and a profile page at `/our-team/<slug>` |
| Offer | A card on `/offers` (only "live" offers show; the page and its menu link appear once one is live), with an optional price: a percentage off, a rate (currency, figure, "per night" and the like) or the editor's own words |
| FAQ | The homepage questions |
| Brand page | A page at `/<slug>`, built from sections (Our Story and Partner with us are two) |
| Journal article | A card in the homepage journal, `/journal` and `/journal/<slug>` |

A property's page covers everything about the place, each part optional unless the page needs it: at a glance,
rooms (add, remove, reorder; size, sleeps and bed as facts; in-room amenities), what every stay includes, amenities,
dining, activities, event halls, getting there, before you travel, cancellation, questions, photos and "also in the
region". Leave an optional part empty and the page simply leaves it out.

Stays in code: layouts, styles and colours, the order of sections, the navigation, the weddings and meetings pages'
copy, the legal pages, and the guest quotes on the homepage (reviews are shown exactly as written, never edited).

The Studio checks the house rules on every text field as editors type (`sanity/rules.ts`):

- **Blocks publishing:** a role line ("managed by", "operated by", "run by"); booking language ("Book now", "Check
  availability"); on brand-level text (homepage, brand pages, homepage questions), a count of places ("seven
  resorts"): the site counts them itself.
- **Warns:** a price or currency anywhere except offers and packages; a state named in brand-level text.
- **Required:** alt text on every photo, and the fields a page cannot do without. Names and headings have length
  limits, so cards keep their layout.
- No colour or style fields: the design stays as built. Capacity fields ask for confirmed figures only.
- No framing: editors upload and replace photos but cannot crop them or set a focal point. How a photo sits in its
  frame is set by the developer only (hidden fields); the site ignores any crop or focal point that reaches the data.

## One-time setup (the account holder does this)

1. Create a free account at sanity.io and a project (dataset `production`, public). Note the **project id**.
2. In the project's settings (sanity.io/manage):
   - **API → CORS origins**: add the site's address (e.g. `https://citrinehotels.com`) and `http://localhost:3000`,
     each with "Allow credentials" ticked, so the Studio can sign in.
   - **API → Webhooks → Create**: URL `https://<site>/api/revalidate`, dataset `production`, trigger on create, update
     and delete, HTTP method POST, and a **secret**: any long random string (keep it; it goes in step 3).
   - **Members**: invite the people who will edit (Editor role).
3. In Vercel (project → Settings → Environment Variables), for Production and Preview:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = the project id
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
   - `SANITY_REVALIDATE_SECRET` = the webhook secret
   - `SANITY_API_READ_TOKEN` only if the dataset is made private (a Viewer token from API → Tokens).

   Never commit these: `.env.local` is ignored by git; `.env.example` lists them empty.
4. Import today's content once, from a checkout with the same values in `.env.local`:

   ```
   node scripts/cms-seed.ts
   npx sanity login
   npx sanity dataset import .sanity/seed.ndjson production
   ```

   The import uploads the photos from `public/`. Run it only once: importing again with `--replace` would overwrite
   what the team has edited since.
5. Redeploy on Vercel. The Studio is at `https://<site>/studio`.

## How a publish reaches the site

Pages are built ahead of time and cached. On every publish, unpublish or delete, Sanity calls the webhook; the site
checks its signature and marks every CMS-built page stale, so the next visit renders fresh content (no redeploy).
A new property or team member gets its page on first visit; a removed one answers 404 within a minute.
Drafts never reach the site; only published documents do.

## Trying it without a Sanity account

`scripts/cms-local.mjs` stands in for a dataset (test only):

```
node scripts/cms-seed.ts --local
SANITY_REVALIDATE_SECRET=test node scripts/cms-local.mjs
```

Then build and start the site with `NEXT_PUBLIC_SANITY_PROJECT_ID=local`, `SANITY_API_HOST=http://localhost:3333`
and `SANITY_REVALIDATE_SECRET=test` (e.g. in `.env.local`). `POST http://localhost:3333/publish` with a document as
JSON stores it and sends the site the signed webhook, as a Studio publish would; `POST /delete?id=<_id>` removes one.
The Studio itself needs a real project.
