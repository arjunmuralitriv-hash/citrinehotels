# CMS training: Saturday 19 December 2026, 11:30 IST

With Samson Benedict and Rajeev VR. The step-by-step guide is `docs/sanity-manual.md`; this page is the plan for the session.

> **Time to confirm:** the meeting notes give two times (9:00 for Arjun / 11:30 for Samson, and 6:30 PM). The user's brief says 11:30 IST.

## Before the session (Arjun)

1. **Deploy the site first.** The Studio at `/studio` ships with the site. Until the commits of 18 December are deployed,
   the Studio has no **Holiday package** tick on offers, and the site has no Holidays page or Book now label.
2. **Invite Samson and Rajeev as Editors** at sanity.io/manage, from the client's account. The client owns the project;
   do not share a personal login.
3. **Carry over the 18 December content changes** to the live dataset. Today they exist only in `data/`, the fallback,
   so the live site will not show them until someone edits them in the Studio. These make good practice tasks in the
   session (see "Exercises"):
   - **Offers:** tick **Holiday package** on Torres de Selma weekend retreat, Honeymoon package, Family holiday package,
     Ayurveda and wellness package and Weekend getaway.
   - **Mango Lantern:** make the garden pavilion photo (`mango.jpg`) the **Top photo** of the stay page. Put the cottage
     photo first in the gallery.
   - **Homepage:** change the plan heading "Plan your stay" to **Book now**.
   - **Our Story:** change the heading of the closing ask section to **Book now**.
4. Have ready: a few Indimasi photos (wide, at least 2000 px, uncropped), its town and location line, and one fact for the card.

## In the session

| # | Task | Manual |
| --- | --- | --- |
| 1 | Sign in, tour the Studio, how a change reaches the site (about a minute) | §2–4 |
| 2 | **Add Indimasi Healing Village as a coming soon place.** Basics, then the Coming soon page. Publish. Check the card on /stays and its page. | §6.2 |
| 3 | Add photos to Indimasi: main photo, then gallery. Photos are never cropped and have no focal point to set. | §6.8, §8 |
| 4 | Change a detail of an open place (e.g. a room description), publish, check the page | §6.4 |
| 5 | Add an offer, tick **Holiday package**, publish; it shows on Offers and Packages and on Holidays | §7.1 |
| 6 | Add or change a team member (unit heads: bio at most 200 characters, no other hotel names) | §7.3 |
| 7 | Undo: go back to an earlier version | §4.2 |

## Rules to repeat in the session

- **Everything published is live** within seconds. Keep Indimasi as *coming soon*, or unpublish it (§6.6) at the end,
  until its content is approved.
- No prices anywhere except on offers and packages.
- No "managed by", "operated by" or "run by" lines on any place.
- Write only what is true; the Studio warns about "check availability", "instant booking" and similar.

## Checked on 18 December

- A place with only its Basics shows as a card with no page; adding a coming soon page gives it a page
  (`lib/cms.test.ts`, "a place with only its Basics…"). A full stay page and a new country are covered by the test next to it.
- Indimasi was on the 2022 site (INDIMASI Healing Village, Poovathoor, Thiruvananthapuram). Its return is the client's
  call (`copy/client-questions.md` question 5); the training brings it back.
