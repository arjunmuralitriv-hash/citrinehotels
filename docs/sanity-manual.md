# Citrine website: how to use Sanity

| | |
| --- | --- |
| Status | Issue 1 |
| Readers | Editors (no computer experience is necessary), administrators, developers |
| Last updated | 8 December 2026 |
| Language | ASD-STE100 Simplified Technical English |
| Related | [docs/cms-setup.md](cms-setup.md) (technical setup) |

This manual tells you how to change the Citrine website. You do not need computer experience. Do the steps in the
given order. Each step has one instruction.

---

## Contents

1. [Read this first](#1-read-this-first)
2. [Sign in](#2-sign-in)
3. [The parts of the Studio](#3-the-parts-of-the-studio)
4. [How a change gets to the website](#4-how-a-change-gets-to-the-website)
5. [Tasks: the homepage](#5-tasks-the-homepage)
6. [Tasks: places](#6-tasks-places)
7. [Tasks: offers, jobs, team and other pages](#7-tasks-offers-jobs-team-and-other-pages)
8. [Photos](#8-photos)
9. [Messages from the Studio](#9-messages-from-the-studio)
10. [Problems and what to do](#10-problems-and-what-to-do)
11. [Administrator tasks: users and access](#11-administrator-tasks-users-and-access)
12. [For developers](#12-for-developers)

---

## 1. Read this first

### 1.1 What Sanity is

Sanity is the place where you keep the words and photos of the website. The **Studio** is the screen where you
change them. The Studio is part of the website. Its address is:

**https://citrinehotels.vercel.app/studio**

(When the website moves to citrinehotels.com, the address becomes https://citrinehotels.com/studio.)

### 1.2 What you can change

| You can change | Where in the Studio |
| --- | --- |
| The words on the homepage | **Homepage** |
| The photos in the large homepage slideshow | **Our places** → the place → **Main photo** |
| A place: its card, its page, rooms, dining, photos, travel details | **Our places** → the place |
| A place that is not open yet ("coming soon") | **Our places** → the place → **Coming soon page** |
| Wedding and meeting details of a place | **Our places** → the place → **Weddings & events** |
| Videos and the photo gallery of a place | **Our places** → the place → **Videos & gallery** |
| Offers and packages | **Offers & packages** |
| Jobs on the Careers page | **Job openings** |
| Journal stories | **Journal articles** |
| Team cards and profiles | **Team** |
| Our Story, Partner with us, Careers page words | **Brand pages** |
| The questions at the bottom of the homepage | **Homepage questions** |

### 1.3 What you cannot change in the Studio

- The design: colours, letters, layout and the order of the sections.
- The legal pages (privacy, terms, cookies).
- The words on the Weddings & Events page.
- The live Google reviews. Google supplies them. Nobody can write or change them. (You can copy reviews from Google. Refer to [section 6.9](#69-copy-google-reviews).)

To change these items, speak to the web team.

### 1.4 Safety rules

> **CAUTION:** Write only facts that you know are true. Do not guess room numbers, capacities, times or prices.

> **CAUTION:** Do not write a price, except on an offer or a package. The website shows no other prices.

> **CAUTION:** Do not write "Book now" or "Check availability". The website has no booking system. Guests send an
> enquiry.

> **CAUTION:** Do not write "managed by", "operated by" or "run by" for a place.

The Studio checks these rules when you type. Refer to [section 9](#9-messages-from-the-studio).

---

## 2. Sign in

### 2.1 Before the first sign-in

An administrator must invite you first. You get an email from Sanity. Refer to [section 11.2](#112-invite-a-new-user).

1. Open the email from Sanity.
2. Click the link in the email.
3. Sign in with the same email address. Use Google, GitHub, or an email address and password.

### 2.2 Sign in to the Studio

1. Open the browser (for example Chrome).
2. Type **https://citrinehotels.vercel.app/studio** in the address bar.
3. Push the **Enter** key.
4. Click the sign-in method that you used before (Google, GitHub, or E-mail / password).
5. Sign in.

![Figure 1: The sign-in screen.](manual/img/sign-in.png)

> **NOTE:** Use the same sign-in method each time. A different method can make a second account that has no access.

---

## 3. The parts of the Studio

![Figure 2: The Studio after sign-in. The list is on the left. The guide "Start here" is open.](manual/img/studio-guide.jpg)

| Part | Where | What it does |
| --- | --- | --- |
| The list | Left side | Shows all the things that you can change. |
| **Start here: how editing works** | Top of the list | A short guide on the screen. |
| The document | Middle | The boxes that you fill in for one item (one place, one offer). |
| Tabs | Top of a place | Divide a place into parts: **Basics**, **Stay page**, **Coming soon page**, **Weddings & events**, **Videos & gallery**, **Advanced**. |
| **Publish** | Bottom right | Sends your changes to the website. |
| The **⋯** symbol next to **Publish** | Bottom right | Opens more actions: **Discard changes** (only when you have a draft), **Duplicate**, **Delete**. |
| **Published** and **Draft** | Top left of a document | Click **Published** to see the version that is on the website. The **Unpublish** button is there. |
| The **⋯** symbol at the top right | Top right of a document | Opens **History** (earlier versions) and other tools. |

![Figure 3: A place in the Studio. The tabs are at the top. Publish is at the bottom right.](manual/img/place-basics.jpg)

### 3.1 Words used in this manual

| Word | Meaning |
| --- | --- |
| **Document** | One item in the Studio, for example one place or one offer. |
| **Field** | One box in a document, for example **Name**. |
| **Draft** | Your changes before you publish them. Only Studio users see a draft. |
| **Publish** | Make your changes visible on the website. |
| **Unpublish** | Remove a document from the website. The document stays in the Studio. |

---

## 4. How a change gets to the website

1. Change the words or the photos in a document.
2. The Studio keeps your changes as a **draft**. The website does not change yet.
3. Click **Publish**.
4. Wait approximately 1 minute.
5. Open the website page.
6. Make sure that the page shows your change.

> **NOTE:** If the page does not show the change, refresh the page. Push **F5** (Windows) or **Cmd + R** (Mac).

### 4.1 Cancel your changes before you publish

1. Click the **⋯** symbol next to **Publish** (bottom right).
2. Click **Discard changes**.
3. Click **Discard changes** again to confirm.

![Figure 4: The ⋯ symbol next to Publish, with Discard changes.](manual/img/discard.jpg)

> **NOTE:** You can get a discarded draft back from **History**. Refer to section 4.2.

### 4.2 Go back to an earlier version

1. Open the document.
2. Click the **⋯** symbol at the top right of the document.
3. Click **History**.
4. Click the version that you want.
5. Click **Restore**.
6. Click **Publish**.

![Figure 5: The ⋯ symbol at the top right, with History.](manual/img/history-menu.jpg)

---

## 5. Tasks: the homepage

### 5.1 Change the words on the homepage

1. In the list, click **Homepage**.
2. Find the part of the page. The parts are in the same order as on the website.
3. Change the words in the field.
4. Click **Publish**.

| Homepage part on the website | Field in the Studio |
| --- | --- |
| The large words over the photos | **Hero** → **Headline**. Each sentence starts a new line. |
| "About us" text | **About us** |
| The place cards | **Choose your landscape** |
| "Ways to stay" | **Ways to stay** |
| The offers row | **Offers and packages** |
| The story about one place | **One place, up close** |
| The "Plan your stay" card | **Plan your stay** |
| The footer | **Footer** |
| The title and description in Google | **Google search listing** |

![Figure 6: The Homepage document in the Studio.](manual/img/homepage.jpg)

> **NOTE:** The place cards, the offers and the questions come from their own documents. To change them, refer to
> [section 6](#6-tasks-places) and [section 7](#7-tasks-offers-jobs-team-and-other-pages).

### 5.2 Change the photos in the homepage slideshow

The large slideshow at the top of the homepage shows each place. Each slide uses the **Main photo** of a place. The
same photo also shows on the card of the place.

1. In the list, click **Our places**.
2. Click the place.
3. Click the **Basics** tab.
4. Go to **Main photo**.
5. Replace the photo. Refer to [section 8.2](#82-replace-a-photo).
6. Write the **Alt** text. It tells what the photo shows.
7. Click **Publish**.

![Figure 7: Main photo on the Basics tab of a place.](manual/img/main-photo.jpg)

The words under the slideshow photo come from the same place:
**Name** · **Location line** · **Homepage fact**.

![Figure 8: The homepage slideshow on the website. The words under the headline are Name · Location line · Homepage fact of the place.](manual/img/site-hero.jpg)

### 5.3 Change the questions at the bottom of the homepage

1. In the list, click **Homepage questions**.
2. Click the question. To add a question, click the **+** (Create) symbol at the top of the list.
3. Change **Question** and **Answer**.
4. To change the order, change **Position in lists**. The lowest number shows first.
5. Click **Publish**.

> **NOTE:** The website adds the question "Where are Citrine's hotels and resorts?" itself. It uses the list of
> places. You cannot change this question.

---

## 6. Tasks: places

### 6.1 The four conditions of a place

| Condition | What the website shows | What you fill in |
| --- | --- | --- |
| Card only | A card in the lists. No page. | **Basics** only |
| Coming soon | A card and a short "coming soon" page | **Basics** and **Coming soon page** |
| Open | A card and a full page | **Basics** and **Stay page** |
| Not on the website | Nothing | Unpublish the place (refer to 6.6) |

> **NOTE:** When **Stay page** has content, the website shows the full page. It does not show the coming soon page.

### 6.2 Add a new place that is not open yet (coming soon)

1. In the list, click **Our places**.
2. Click the **+** (Create) symbol at the top of the list.

![Figure 9: The list Our places. The + symbol is at the top of the list.](manual/img/places-list.jpg)

3. On the **Basics** tab, write the **Name**.
4. At **Page address**, click **Generate**. The Studio makes the address from the name.
5. Fill in all the fields that have a red message. Refer to the table below.
6. Add the **Main photo**. Refer to [section 8](#8-photos).
7. Click the **Coming soon page** tab.
8. Fill in **Google search listing**, **Label above the title**, **Line under the title**, **What to expect**,
   **Ask to be told when it opens** and **Other places to stay meanwhile**.
9. Click **Publish**.
10. Open the website. Make sure that the new card shows and that its page shows "coming soon".

| Field on Basics | What to write | Example |
| --- | --- | --- |
| **Name** | The name of the place | Le Crown Hotel |
| **Page address** | Click **Generate** | le-crown-hotel |
| **Country** | The country | India |
| **Region** | The state or region | Kerala |
| **Town** | A short town name for lists and the footer | Vagamon |
| **Location line** | The line under the name | Vagamon, Idukki |
| **Area** | The wider area | Idukki hills |
| **Landscape** | Select one from the list | Hills |
| **Homepage fact** | One fact for the homepage slideshow | Rooftop infinity pool |
| **Card line** | One line for the card. No price. | A hotel in the Vagamon hills… |

> **NOTE:** The website puts places in groups: first the country, then the region. A new country or region gets its
> own group automatically.

![Figure 10: The Coming soon page tab of a place.](manual/img/coming-soon.jpg)

### 6.3 Change a coming soon place into an open place

1. In the list, click **Our places**.
2. Click the place.
3. Click the **Stay page** tab.
4. Fill in the fields of the page. The fields with a red message are necessary. The other fields are optional.
5. Add the **Top photo** of the page.
6. Click **Publish**.

![Figure 11: The Stay page tab of a place.](manual/img/stay-page.jpg)

7. Open the page of the place on the website.
8. Make sure that the full page shows.

> **NOTE:** You do not need to remove the **Coming soon page** content. The website ignores it when the **Stay page**
> has content. Keep it, or remove it to keep the document tidy.

> **TIP:** To start quickly, copy the parts of a similar place. Open the similar place in a second browser tab. Copy the
> words and change them.

### 6.4 Change the details of an open place

1. In the list, click **Our places**.
2. Click the place.
3. Click the tab that has the part:

| Part of the page | Tab → field |
| --- | --- |
| Title, line under the title, introduction | **Stay page** → **Page title**, **Line under the title**, **Introduction** |
| The large top photo | **Stay page** → **Top photo** |
| Rooms | **Stay page** → **Rooms** → **Items** |
| Included in every stay | **Stay page** → **Included in every stay** |
| Dining | **Stay page** → **Dining** |
| How to get there, address | **Stay page** → **Getting there** |
| Before you travel | **Stay page** → **Before you travel** |
| Cancellation | **Stay page** → **Cancellation** |
| Questions on the page | **Stay page** → **Questions on the page** |
| Wedding and meeting details | **Weddings & events** |
| Videos and gallery | **Videos & gallery** |

4. Make the change.
5. Click **Publish**.

#### Add, remove or move a room

1. Go to **Stay page** → **Rooms** → **Items**.
2. To add a room, click **Add item**.
3. To remove a room, click the **⋯** symbol on the room. Then click **Remove**.
4. To move a room, drag the handle (six dots) on the left of the room up or down.
5. Click **Publish**.

### 6.5 Change the order of places

1. Click the **Advanced** tab of a place.
2. Change **Position in lists**. The lowest number shows first in its region.
3. Do this for each place that must move.
4. Click **Publish** on each place.

### 6.6 Remove a place from the website

Use this procedure when a place leaves the group or closes for a long time.

1. In the list, click **Our places**.
2. Click the place.
3. At the top left of the document, click **Published**. The Studio shows the version that is on the website.
4. At the bottom right, click the red **Unpublish** button.
5. If the Studio asks you to confirm, click **Unpublish**.

![Figure 12: The published version of a place, with the red Unpublish button.](manual/img/unpublish.jpg)

The website removes the card, the page and the menu link in approximately 1 minute. The place stays in the Studio.

> **CAUTION:** Other documents can show the place, for example an offer or the "One place, up close" story. Before
> you unpublish, remove the place from these documents.

#### Put the place back on the website

1. Open the place.
2. Click **Publish**.

#### Delete a place

> **WARNING:** Delete removes the place from the Studio and from the website. Use **Unpublish** if you are not sure.

1. Unpublish the place (steps above).
2. Click the **⋯** symbol next to **Publish**.
3. Click **Delete**.
4. Click **Delete now** to confirm.

### 6.7 Weddings and events

1. Open the place.
2. Click the **Weddings & events** tab.
3. Select the **Occasions** (Weddings, Celebrations, Meetings and others).
4. Add each hall or lawn at **Spaces**.
5. Write a capacity only if the place confirmed it.
6. Fill in **Source**. Write where the facts come from. The website does not show it.
7. Click **Publish**.

The place then shows in the venue finder on the Weddings & Events page.

> **CAUTION:** Never calculate a capacity from a floor area. Write only a capacity that the place confirmed.

### 6.8 Videos and the photo gallery

1. Open the place.
2. Click the **Videos & gallery** tab.
3. To add a YouTube video, go to **Reviews** → **Videos** → **Add item**.
4. Open the video on YouTube. Copy its link from the address bar or from the **Share** button.
   Paste the link in **YouTube link**. The website finds the video from the link.
5. Write a **Title**. Select a **Kind** (Film or Review).

![Figure 13: A new video. Paste the YouTube link in the first box.](manual/img/video-link.jpg)

6. To add gallery photos, go to **Gallery** and drag the photos in.
7. Give each photo an **Alt** text and a **Category**.
8. Click **Publish**.

### 6.9 Copy Google reviews

Google does not send its reviews to the website at this time. You can copy up to three reviews for each place.

> **WARNING:** Copy each review word for word. Do not write, shorten, correct or change a review. Copy only real reviews from the Google listing of that place.

1. Open the place on Google Maps. Click **Reviews**. Find a five-star review.
2. In the Studio, open the place. Click the **Videos & gallery** tab.
3. Go to **Reviews** → **Google reviews (copied)** → **Add item**.
4. Paste the text of the review in **Text**.
5. Write the name of the reviewer in **Author**, as Google shows it.
6. Write `5` in **Rating**.
7. In **When**, write the date as Google shows it, for example "2 months ago".
8. Do steps 1 to 7 again for the second and third review.
9. Click **Publish**.

The place page shows the reviews with the name of the reviewer and a link to the Google listing. If Google starts to send its reviews again, the website shows the live reviews instead.

---

## 7. Tasks: offers, jobs, team and other pages

### 7.1 Add an offer or a package

1. In the list, click **Offers & packages**.
2. Click the **+** (Create) symbol.
3. Write the **Title**. At **Page address**, click **Generate**.
4. Select **Kind**: offer or package.
5. At **Property**, select the place. Leave it empty if the offer is for all places.
6. Fill in **Summary** and **Includes**.
7. Optional: fill in **Price**. Select how it shows:
   - **A percentage off**: write the number only (20 for 20 % off).
   - **A rate**: select the currency and write the number only (12500).
   - **My own words**: write the price as text (Stay 3, pay 2).
8. Add a photo.
9. Set **Show on the website** to on only when the offer is confirmed.
10. Click **Publish**.

![Figure 14: An offer in the Studio.](manual/img/offer.jpg)

> **NOTE:** The Offers page and its menu link show only when one or more offers are on the website.

To show the offer in the homepage popup, fill in **Homepage popup**.

To stop an offer, set **Show on the website** to off. Then click **Publish**.

### 7.2 Add a job opening

1. In the list, click **Job openings**.
2. Click the **+** (Create) symbol.
3. Fill in **Title**, **Page address** (click **Generate**), **Department** and **Type**.
4. At **Property**, select the place. For a job in the central team, leave it empty and fill in **City**.
5. Fill in **Summary**, **Responsibilities** and **Requirements**. Write one line in each box.
6. Set **Posted** and **Deadline**.
7. Set **Show on the website** to on.
8. Click **Publish**.

The job leaves the website automatically after the deadline day.

> **CAUTION:** Do not write the salary. The website shows no prices or pay.

### 7.3 Add or change a team member

1. In the list, click **Team**.
2. Click the person, or click **+** (Create) for a new person.
3. Fill in **Name**, **Page address** (click **Generate**), **Job title** and **What they do**.
4. Add a **Photo**. Without a photo, the card shows the initials.
5. Click **Publish**.

> **CAUTION:** Write only facts that the person confirmed.

### 7.4 Change Our Story, Partner with us or the Careers page

1. In the list, click **Brand pages**.
2. Click the page.
3. Change the words in the sections.
4. Click **Publish**.

> **CAUTION:** Do not change **Page address** of a page that is on the website. Links to the old address stop.

### 7.5 Add a journal article

1. In the list, click **Journal articles**.
2. Click the **+** (Create) symbol.
3. Fill in **Title**, **Page address** (click **Generate**), **Date** and **Excerpt**.
4. Add a **Cover** photo.
5. Write the text in **Body**. You can add photos between the paragraphs.
6. Click **Publish**.

---

## 8. Photos

### 8.1 Good photos

- Use the original photo from the camera or the photographer. Do not use a photo from WhatsApp. WhatsApp makes photos
  small and less clear.
- Use a wide (landscape) photo, at least 2000 pixels wide, for the large photos.
- Use JPG or PNG files.

### 8.2 Replace a photo

1. Go to the photo field.
2. Click the **⋯** symbol on the photo, or the **Replace** button.
3. Click **Upload**.
4. Select the photo on your computer.
5. Write the **Alt** text. It tells what the photo shows, for people who cannot see it.
   Example: "Rooftop infinity pool at Le Crown Hotel at sunset".
6. Click **Publish**.

You can also drag a photo from your computer onto the photo field.

### 8.3 Photos are not cut

The website shows each photo as it is. You cannot cut (crop) a photo or select its centre point in the Studio. This
rule keeps the design correct.

If a photo shows badly on the website (for example, the top of a building is missing on a phone), tell the web team.
They can set the position of the photo.

---

## 9. Messages from the Studio

The Studio checks your words when you type. It shows a message under the field.

| Colour | Meaning | What to do |
| --- | --- | --- |
| Red | An error. You cannot publish. | Change the words. Then the message goes away. |
| Yellow | A warning. You can publish. | Read the message. Make sure that the words are correct. |

| Message is about | Reason | What to do |
| --- | --- | --- |
| "Required" | The field is necessary. | Fill in the field. |
| "managed by", "operated by", "run by" | The website does not show the role of Citrine at a place. | Remove the words. |
| "Book now", "Check availability" | The website has no booking system. | Use "Enquire" or "Plan your stay". |
| A number of places ("seven resorts") | The website counts the places itself. | Remove the number. |
| A price | Prices show only on offers. | Remove the price, or put it in an offer. |
| A state name on a brand page | Brand pages are for all places, in all countries. | Remove the state name. |
| Too long | The text is too long for the card or heading. | Make the text shorter. |
| Alt text | Each photo needs a description. | Write what the photo shows. |

---

## 10. Problems and what to do

| Problem | Possible cause | What to do |
| --- | --- | --- |
| The website does not show my change. | You did not click **Publish**. | Open the document. Click **Publish**. |
| The website does not show my change. | The browser shows an old copy. | Wait 1 minute. Refresh the page (**F5**). |
| **Publish** is grey. | A field has a red message. | Find the red message. Correct the field. |
| I cannot sign in. | You used a different sign-in method. | Use the method from the invitation. |
| I cannot sign in. | Your invitation is not accepted. | Ask an administrator to send a new invitation. |
| "You do not have access". | Your role cannot edit. | Ask an administrator to change your role to Editor or Administrator. |
| I changed something by mistake. | — | Use History. Refer to [section 4.2](#42-go-back-to-an-earlier-version). |
| A place disappeared from the website. | Someone unpublished it. | Open the place. Click **Publish**. |
| The Google reviews do not show. | Google does not send them at this time. | Copy up to three reviews. Refer to [section 6.9](#69-copy-google-reviews). |
| The Studio shows "CORS" or a blank screen at a new address. | The new address is not on the list. | An administrator adds the address. Refer to [section 11.6](#116-when-the-website-address-changes). |

---

## 11. Administrator tasks: users and access

Administrators do these tasks at **https://www.sanity.io/manage**. Not in the Studio.

### 11.1 Roles

| Role | Can do |
| --- | --- |
| **Administrator** | All. Edit, publish, invite and remove users, change project settings. |
| **Editor** | Edit and publish all documents. Cannot change users or settings. |
| **Viewer** | Look only. Cannot change. |

> **NOTE:** The roles in the list depend on the Sanity plan. Use the roles that the list shows.

Give each person the smallest role that lets them do their work. Most editors need **Editor**.

### 11.2 Invite a new user

1. Go to **https://www.sanity.io/manage**.
2. Sign in.
3. Click the project **Citrine Hotels**.
4. Click **Members**.
5. Click **Invite members**.
6. Write the email address of the person.
7. Select the role (refer to 11.1).
8. Click **Send invite**.
9. Tell the person to open the email and click the link. Refer to [section 2.1](#21-before-the-first-sign-in).

### 11.3 Give a person full control (administrator)

1. Do the steps in 11.2.
2. At step 7, select **Administrator**.

To change the role of a person that is already a member:

1. Go to **Members**.
2. Find the person.
3. Click the role next to the name.
4. Select the new role.

> **CAUTION:** Keep at least 2 administrators. If the only administrator leaves, nobody can manage the users.

### 11.4 Remove a user

1. Go to **Members**.
2. Find the person.
3. Click the **⋯** symbol next to the name.
4. Click **Remove from project**.
5. Confirm.

The person cannot open the Studio after this. Their earlier changes stay.

### 11.5 Give the project to the client

Use this procedure when the client takes full control from the web team.

1. Invite the client as **Administrator** (11.3).
2. Make sure that the client can sign in to the Studio.
3. Make sure that the client sees the **Members** page at sanity.io/manage.
4. Optional: the client removes the web team (11.4).

> **NOTE:** The website itself runs on Vercel, and the Google reviews use Google Cloud. These are separate accounts.
> Give access to them separately.

### 11.6 When the website address changes

Do these steps when the website moves to a new address, for example citrinehotels.com.

1. Go to **https://www.sanity.io/manage** → **Citrine Hotels** → **API**.
2. At **CORS origins**, click **Add CORS origin**.
3. Write the new address, for example `https://citrinehotels.com`.
4. Select **Allow credentials**.
5. Click **Save**.
6. Do steps 2 to 5 again for `https://www.citrinehotels.com`.
7. At **Webhooks**, click the webhook **Site revalidate**.
8. Change the URL to the new address, for example `https://citrinehotels.com/api/revalidate`.
9. Click **Save**.

> **CAUTION:** Do not change the webhook **Secret**. The website uses the same secret. If they are different, the
> website does not update after **Publish**.

---

## 12. For developers

This section is for the web team. The technical setup is in [docs/cms-setup.md](cms-setup.md). Read it first.

### 12.1 Where things are

| Item | File |
| --- | --- |
| Document types and fields | `sanity/schema.ts` |
| Content rules that the Studio checks | `sanity/rules.ts` |
| The Studio list on the left, the icons | `sanity.config.ts` |
| The "Start here" guide in the Studio | `sanity/guide.tsx` |
| Change from Sanity documents to website data | `lib/cms/normalize.ts` |
| Read from Sanity on the server | `lib/cms/fetch.ts` (`getSite()`); in client components `useSite()` |
| The data contract and the fallback content | `data/` |
| The webhook that refreshes pages | `app/api/revalidate/route.ts` |
| The first import | `scripts/cms-seed.ts`, then `npx sanity dataset import` |

### 12.2 Rules for changes

- Pages read content only through `lib/cms`. They never import content from `data/`. A test checks this.
- A new field must exist in three places: the type in `data/`, the field in `sanity/schema.ts`, and the mapping in
  `lib/cms/normalize.ts` if its shape changes. Then run `npm test`.
- Editors never crop a photo or set a focal point. The Studio has no hotspot or crop, the position fields are hidden,
  and `lib/cms/normalize.ts` ignores hotspot and crop data. Set `position` and `positionMobile` yourself when a photo
  needs it.
- Give every new field a plain title and a description that an editor understands. Put rarely used fields on the
  **Advanced** tab of a place.
- Update this manual and the "Start here" guide when a field or a procedure changes.
- Before a change to places, navigation or layout ships, run `docs/browser-checks-overlap.mjs`.

### 12.3 Environment variables

The list is in `.env.example`. The Sanity variables are `NEXT_PUBLIC_SANITY_PROJECT_ID` (`qxy2gjkc`),
`NEXT_PUBLIC_SANITY_DATASET` (`production`), `SANITY_REVALIDATE_SECRET` and, for a private dataset only,
`SANITY_API_READ_TOKEN`. Never commit their values.

> **CAUTION:** Do not import the seed again with `--replace`. It overwrites the changes of the editors.
