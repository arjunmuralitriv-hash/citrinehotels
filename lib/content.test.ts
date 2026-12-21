// No copy placeholder may reach the site (copy/README.md, step 4): fails if a content file holds [CLIENT: or [VERIFY:.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const files = [...readdirSync("data").map((f) => `data/${f}`), "config/contact.ts", "config/site.ts"];

test("content files hold no [CLIENT: or [VERIFY: placeholder", () => {
  for (const f of files) assert.doesNotMatch(readFileSync(f, "utf8"), /\[(CLIENT|VERIFY):/, f);
});

// Brand scope (docs/site-rules.md): brand-level copy names no state and no count; places and counts come from the data.
import { faqItems, footer, hero, homeFaqs, intro, nav, places, seo } from "../data/home.ts";
import { teamPage } from "../data/team.ts";
import { placeGroups, properties } from "../data/properties.ts";

const brandLevel = [
  seo.title, seo.description, hero.h1, hero.headline, intro.heading, ...intro.paragraphs, places.heading, footer.tagline,
  ...nav.flatMap((n) => [n.label, ...(n.children ?? []).map((c) => c.label)]),
  teamPage.title, teamPage.description, teamPage.h1, teamPage.intro,
];

test("brand-level copy names no state and no hard-coded count", () => {
  for (const s of brandLevel) {
    assert.doesNotMatch(s, /Kerala/, s);
    assert.doesNotMatch(s, /\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b|\d/i, s);
  }
});

const faqs = homeFaqs(properties, faqItems);

test("properties are grouped country, then region, each group once", () => {
  const labels = placeGroups().map((g) => g.label);
  assert.equal(new Set(labels).size, labels.length, `a country or region is split: ${labels.join(" / ")}`);
  assert.equal(placeGroups().reduce((n, g) => n + g.properties.length, 0), properties.length);
  for (const p of properties) assert.ok(p.country, `${p.slug} has no country`);
});

test("the places answer lists every country from the data", () => {
  const a = faqs.find((f) => f.q.startsWith("Where are"))!.a;
  for (const c of new Set(properties.map((p) => p.country))) assert.match(a, new RegExp(c), c);
});

// Client decision (docs/site-rules.md, Citrine's role): nothing may say Citrine manages, operates or runs Torres de Selma.
test("no string about Torres de Selma states Citrine's role", () => {
  const torres = properties.find((p) => p.name === "Torres de Selma")!;
  const strings = [JSON.stringify(torres), ...faqs.map((f) => f.a).filter((a) => a.includes(torres.name))];
  for (const s of strings) assert.doesNotMatch(s, /managed by|manages|operated by|run by/i, s);
});

// docs/site-rules.md "Prices": no prices anywhere on the site. Every visible string comes from data/ and config/, so a rupee
// amount there would reach a page. docs/browser-checks-stay.mjs checks the rendered page as well.
test("no price in any content file", () => {
  for (const f of files) assert.doesNotMatch(readFileSync(f, "utf8"), /₹\s*\d|\bRs\.?\s*\d|\bINR\s*\d/i, f);
});

// Nothing links to a page that would 404: data/pages.ts must list exactly the properties data/stays.ts has pages for.
import { stayPages } from "../data/stays.ts";
import { stayPageSlugs } from "../data/pages.ts";
test("the page list matches the pages that exist", () => {
  assert.deepEqual([...stayPageSlugs].sort(), stayPages.map((s) => s.slug).sort());
  for (const slug of stayPageSlugs) assert.ok(properties.some((p) => p.slug === slug), `${slug} is not a property`);
});

// Client correction (2026-12-01): Vanya has no spa and no conference hall. Checked across every content file, sentence by
// sentence, so a sentence naming Vanya can never claim either.
test("no sentence naming Vanya mentions a spa or a conference", () => {
  for (const f of files) {
    const sentences = readFileSync(f, "utf8").split(/(?<=[.!?;"])\s+|\n/);
    for (const s of sentences.filter((x) => /Vanya/.test(x))) assert.doesNotMatch(s, /\bspas?\b|conference/i, `${f}: ${s.trim()}`);
  }
});

// The footer and other must-not-404 navigation link only to pages in data/pages.ts sitePages; each must have its page.
import { existsSync } from "node:fs";
import { sitePages } from "../data/pages.ts";
test("every listed page has a route", () => {
  for (const path of sitePages) {
    const dynamic = path.match(/^\/(stays|our-team|journal)\/[^/]+$/);
    const own = `app/(site)${path === "/" ? "" : path}/page.tsx`;
    // a brand page (data/info-pages.ts, or one added in the CMS) without a route of its own is served by app/(site)/[slug]
    const file = dynamic ? `app/(site)/${dynamic[1]}/[slug]/page.tsx` : existsSync(own) ? own : "app/(site)/[slug]/page.tsx";
    assert.ok(existsSync(file), `${path}: no ${file}`);
  }
});

// The header and the mobile menu (shownNav) link only to pages that exist, or to an anchor on the same page.
import { shownNavFor } from "../data/home.ts";
import { localSite, pageExists } from "../data/pages.ts";
const shownNav = shownNavFor(localSite);
test("header and mobile-menu links never 404", () => {
  const hrefs = shownNav.flatMap((l) => [l.href, ...l.children.map((c) => c.href)]).filter((h): h is string => !!h);
  for (const h of hrefs) assert.ok(h.startsWith("#") || pageExists(h), `nav links to a missing page: ${h}`);
  // labels without a page stay as menu openers, and nothing the client asked for drops out
  // review meeting, 2026-12-18: Home, Holidays and Testimonials join the header
  assert.deepEqual(shownNav.map((l) => l.label), ["Home", "Stays", ...(pageExists("/holidays") ? ["Holidays"] : []), "Weddings & Events", ...(pageExists("/offers") ? ["Offers & Packages"] : []), "Citrine Rewards", "Testimonials", "About", "Contact"]);
  // Testimonials: each place with reviews, straight to its Reviews section
  const t = shownNav.find((l) => l.label === "Testimonials")!;
  assert.ok(t.children.length > 0 && t.children.every((c) => /^\/stays\/[^/#]+#reviews$/.test(c.href)), "Testimonials lists places' reviews");
  assert.ok(hrefs.includes("/our-team"));
});

// Client answers, 2026-12-01 (content/external/client-answers.md).
import { contact } from "../config/contact.ts";
test("client answers: legal name, reply time, socials, enquiries for the associated properties", () => {
  assert.equal(contact.company, "Citrine Hospitality Ventures Private Limited");
  assert.equal(contact.replyTime, "within 6 hours");
  // only links the client gave: no guessed Facebook, LinkedIn or YouTube pages
  assert.deepEqual(contact.social.map((s) => s.href), ["https://www.instagram.com/citrinehotels/", "https://www.linkedin.com/company/citrinehotelsandresorts/", "https://www.facebook.com/citrinehospitality/"]);
  // Lotus Desaru and Torres de Selma take enquiries through Citrine's own form, never their own booking sites
  for (const slug of ["lotus-desaru-beach-resort", "torres-de-selma-catalonia"]) {
    assert.ok(placeGroups().some((g) => g.properties.some((p) => p.slug === slug)), `${slug}: in the enquiry form's list`);
    const p = JSON.stringify(properties.find((x) => x.slug === slug));
    assert.doesNotMatch(p, /https?:\/\/(?!images\.)/, `${slug}: no outside link`);
  }
});

// Torres de Selma's page (docs/site-rules.md role lines and prices): no role line, no price, no Wi-Fi promised, adults-only stated,
// and its arrival steps in Simplified Technical English (at most 20 words a sentence).
test("the Torres de Selma page: no role, no price, no Wi-Fi, short instructions", () => {
  const s = stayPages.find((x) => x.slug === "torres-de-selma-catalonia")!;
  const all = JSON.stringify(s);
  assert.doesNotMatch(all, /managed by|operated by|run by|associated property|a Citrine hotel/i);
  assert.doesNotMatch(all, /€|EUR\s*\d|from \d/);
  assert.doesNotMatch(all, /free Wi-Fi|complimentary Wi-Fi/i);
  assert.ok(s.programmes!.items.length > 0 && s.glance!.rows.some((r) => /Adults only/.test(r.value ?? "")));
  for (const x of [...s.beforeYouTravel.route!.stops, ...s.beforeYouTravel.tips.items]) for (const sentence of x.text.split(/(?<=\.) /)) assert.ok(sentence.split(" ").length <= 20, sentence);
});

// "Before you travel": the arrival as a route of stops, each with its chip; the rules as a grid; every icon drawn.
import { travelIcons } from "./travel-icons.ts";
test("before you travel: Vanya's route and tips, every icon drawn", () => {
  const b = stayPages.find((s) => s.slug === "vanya-nelliampathi")!.beforeYouTravel;
  assert.deepEqual(b.route?.stops.map((s) => s.chip), ["Before 3 pm", "Paid parking", "Free resort jeep", "From 2 pm"]);
  // Simplified Technical English: short sentences (at most 20 words each), no "so ... " chains
  for (const x of [...b.route!.stops, ...b.tips.items]) for (const sentence of x.text.split(/(?<=\.) /)) assert.ok(sentence.split(" ").length <= 20, sentence);
  assert.deepEqual(b.tips.items.map((t) => t.title), ["Photo ID", "Pool", "Children", "Food", "Pets", "Campfire"]);
  for (const s of stayPages) for (const x of [...(s.beforeYouTravel.route?.stops ?? []), ...s.beforeYouTravel.tips.items]) assert.ok(travelIcons[x.icon]?.length, `${s.slug}: ${x.icon}`);
});

// "One place, up close" tours every property (user, 2026-12-01), Vanya first: each exactly once, no prices.
// shortcut: a property joins once it has a photograph (the tour is a full-bleed photo per place); the Maldives four wait on theirs.
import { features } from "../data/home.ts";
test("the property tour has every property once, Vanya first", () => {
  assert.equal(features[0].slug, "vanya-nelliampathi");
  assert.deepEqual(features.map((f) => f.slug).sort(), properties.filter((p) => p.image).map((p) => p.slug).sort());
  for (const f of features) assert.doesNotMatch(JSON.stringify(f), /₹|\bRs\.?\s*\d|\bINR\b|€\s*\d|RM\s*\d/, f.slug);
});

// WhatsApp lines by property (client, 2026-12-01).
import { whatsappFor } from "../config/contact.ts";
test("WhatsApp goes to the right line for each property", () => {
  assert.match(whatsappFor("neelagiri-heritage-calicut"), /wa\.me\/917356777861$/);
  assert.match(whatsappFor("wave-water-front-resort-wayanad"), /wa\.me\/919072317775$/);
  for (const p of properties.filter((x) => !["neelagiri-heritage-calicut", "wave-water-front-resort-wayanad"].includes(x.slug)))
    assert.match(whatsappFor(p.slug), /wa\.me\/917356777860$/, p.slug);
  assert.equal(whatsappFor("vanya-nelliampathi", "Hello & hi"), "https://wa.me/917356777860?text=Hello%20%26%20hi");
});

// Lotus Desaru (client fact sheet, 2026-12-01): an associated property; no prices, no outside booking, nothing "outsourced".
test("the Lotus Desaru page: no price, no role beyond associated, no outside link, no unconfirmed phone", () => {
  const lotus = stayPages.find((s) => s.slug === "lotus-desaru-beach-resort");
  assert.ok(lotus, "Lotus Desaru has a page");
  // the shared child policy (client, 2026-12-07) speaks of "the room rate" but states none; it is left out of this check
  const all = JSON.stringify(lotus, (_, v) => (v === childPolicy.tip || v === childPolicy.faq || (typeof v === "string" && v.startsWith("Children up to 6 years stay free")) ? undefined : v));
  assert.doesNotMatch(all, /₹|\bRs\.?\s*\d|\bINR\b|\bRM\s*\d|\bMYR\b|\$\s*\d|€\s*\d|\bprices?\b|\brates?\b/i);
  assert.doesNotMatch(all, /managed by|manages|operated by|run by|outsourc|third[- ]part/i);
  assert.doesNotMatch(all, /lotusdesaru\.com|https?:\/\//i);
  assert.doesNotMatch(all, /9567|check-?in|check-?out/i);
  assert.doesNotMatch(lotus.eyebrow, /associated|managed/i); // no role tag (user, 2026-12-02)
  assert.equal(lotus.schema.numberOfRooms, 793);
  assert.equal(lotus.events?.halls?.length, 13);
});

// A photo filed under the wrong property's gallery: each photo's file name starts with its property's name
// (le-crown-… → lecrown-…), so a misplaced entry fails here.
import { galleries } from "../data/gallery.ts";
import { childPolicy } from "../data/policies.ts";
test("each gallery holds only its own property's photos", () => {
  for (const [slug, photos] of Object.entries(galleries)) {
    const prefix = slug.startsWith("le-crown") ? "lecrown" : slug.split("-")[0];
    for (const p of photos) assert.ok(p.src.startsWith(`/images/${prefix}`), `${slug}: ${p.src}`);
  }
});

// No role tag on any property (user, 2026-12-02): no "Managed by Citrine…" or "An associated property…" in any visible copy.
test("no property shows a role tag", () => {
  for (const s of stayPages) assert.doesNotMatch(JSON.stringify({ ...s, schema: undefined }), /managed by|associated property/i, s.slug);
  for (const f of ["data/home.ts", "data/events.ts", "data/event-pages.ts", "data/features.ts"]) assert.doesNotMatch(readFileSync(f, "utf8").replace(/\/\/.*$/gm, ""), /managed by|associated property/i, f);
});

test("the places answer marks a coming-soon place, so it is never listed as open", () => {
  const p = properties[0];
  const a = homeFaqs(properties, faqItems, [p.slug]).find((f) => f.q.startsWith("Where are"))!.a;
  assert.match(a, /\(coming soon\)/);
  assert.doesNotMatch(faqs.find((f) => f.q.startsWith("Where are"))!.a, /coming soon/);
});
