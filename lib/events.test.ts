// Event venues (data/events.ts), the event pages' copy (data/event-pages.ts) and the event enquiry. Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { cardFacts, capacityLine, eventVenues, finderVenues, fitsBand, guestBands, weddingOccasions } from "../data/events.ts";
import { properties } from "../data/properties.ts";
import { eventPages, paths } from "../data/event-pages.ts";
import { emptyEventEnquiry, validateEventEnquiry, type EventEnquiryData } from "./event-enquiry-validation.ts";

const strings = (o: unknown): string[] => (typeof o === "string" ? [o] : o && typeof o === "object" ? Object.values(o).flatMap(strings) : []);
// "1,500" is one number, 1500
const numbers = (s: string) => (s.match(/\d{1,3}(,\d{3})+|\d+(\.\d+)?/g) ?? []).map((n) => n.replace(/,/g, ""));
const has = (source: string, n: string) => new RegExp(`(^|[^\\d.])${n.replace(".", "\\.")}([^\\d]|$)`).test(source);

test("a venue card shows no number that is not in that venue's data", () => {
  for (const v of eventVenues) {
    const source = JSON.stringify(v);
    const card = [...cardFacts(v), capacityLine(v), ...strings(v.blurb)];
    for (const n of card.flatMap(numbers)) assert.ok(has(source, n), `${v.slug}: ${n} is not in its data`);
  }
});

test("no client question reaches a venue or a page", () => {
  for (const s of [...strings(eventVenues), ...strings(eventPages), ...strings(paths)]) assert.doesNotMatch(s, /\[(CLIENT|VERIFY)/, s);
});

test("the finder lists only properties with events data, each once, in property order", () => {
  const shown = finderVenues({ properties, eventVenues }).map((f) => f.property.slug);
  assert.deepEqual([...shown].sort(), eventVenues.map((v) => v.slug).sort());
  assert.deepEqual(shown, properties.map((p) => p.slug).filter((s) => shown.includes(s)));
  for (const p of properties) if (!eventVenues.some((v) => v.slug === p.slug)) assert.ok(!shown.includes(p.slug), `${p.slug} has no events data`);
  assert.deepEqual(finderVenues({ properties, eventVenues }, weddingOccasions).map((f) => f.property.slug), ["wave-water-front-resort-wayanad", "amritha-heritage-thiruvananthapuram", "lotus-desaru-beach-resort"]);
});

test("a guest band hides a venue only when its confirmed capacity is below the band", () => {
  const amritha = eventVenues.find((v) => v.slug === "amritha-heritage-thiruvananthapuram")!;
  const lotus = eventVenues.find((v) => v.slug === "lotus-desaru-beach-resort")!;
  const band = (label: string) => guestBands.find((b) => b.label === label)!.min;
  assert.ok(fitsBand(amritha, band("151–300")));
  assert.ok(!fitsBand(amritha, band("More than 300")));
  const wave = eventVenues.find((v) => v.slug === "wave-water-front-resort-wayanad")!;
  assert.ok(fitsBand(lotus, band("More than 300")));
  assert.ok(fitsBand(wave, band("11–50")));
  assert.ok(!fitsBand(wave, band("51–150")));
  assert.ok(fitsBand({ ...wave, largestConfirmed: undefined }, band("More than 300")), "no confirmed figure: always stays, marked Ask us");
  assert.equal(capacityLine({ ...wave, largestConfirmed: undefined }), "Ask us");
  assert.equal(capacityLine(lotus), "1,500 guests");
});

test("only the capacities the user confirmed, and none worked out from a floor area", () => {
  // Amritha 200 (its own site), Wave 50 and Lotus Desaru 1,500 (user, 2026-12-09)
  assert.deepEqual(Object.fromEntries(eventVenues.filter((v) => v.largestConfirmed).map((v) => [v.slug, v.largestConfirmed!.value])), {
    "wave-water-front-resort-wayanad": 50,
    "amritha-heritage-thiruvananthapuram": 200,
    "lotus-desaru-beach-resort": 1500,
  });
  for (const v of eventVenues) for (const s of v.spaces) if (s.size) assert.equal(s.capacity, undefined, `${v.slug} ${s.name}`);
});

// docs/site-rules.md "Associated properties": Amritha and Lotus Desaru carry exactly the associated line, never managed, operated or
// run by; Torres de Selma carries no line about Citrine's role (user, 2026-12-07); venue cards carry no role line.
test("roles: the associated properties have exactly the associated line, Torres none, none on venue data", () => {
  for (const slug of ["amritha-heritage-thiruvananthapuram", "lotus-desaru-beach-resort", "torres-de-selma-catalonia"]) {
    const p = properties.find((x) => x.slug === slug)!;
    assert.equal(p.role, slug.startsWith("torres") ? undefined : "An associated property of Citrine Hotels and Resorts", slug);
    assert.doesNotMatch(JSON.stringify(p), /managed by|manages|operated by|run by/i, slug);
  }
  assert.doesNotMatch(JSON.stringify(eventVenues), /managed by|manages|operated by|run by|associated/i);
});

// docs/site-rules.md "Weddings, Events and MICE": never imply a venue is outsourced; a number in the copy must be a venue fact.
test("event page copy never says a venue is outsourced, and its numbers are venue facts", () => {
  const facts = JSON.stringify(eventVenues);
  for (const page of eventPages) {
    const text = [page.seo, page.eyebrow, page.h1, page.lede, page.services, page.extra?.heading, page.extra?.text, page.finder, page.steps, page.brief, page.enquiry, page.faqs, paths.map((x) => [x.title, x.text, x.cta])].flatMap(strings);
    for (const s of text) {
      assert.doesNotMatch(s, /outsourc|third[- ]party|partner venue|not (our|Citrine's) own|managed by/i, s);
      for (const n of numbers(s)) assert.ok(has(facts, n), `${page.path}: "${n}" in "${s}" is not a venue fact`);
    }
  }
});

const ok: EventEnquiryData = { ...emptyEventEnquiry("wedding"), occasion: "Wedding", dateFrom: "2027-02-10", guests: "151–300", name: "Asha", mobile: "+91 98765 43210" };
const biz: EventEnquiryData = { ...ok, kind: "business", occasion: "Conference", company: "Acme", email: "asha@acme.com" };
const today = "2026-12-01";

test("a complete wedding or business enquiry passes, with the optional fields empty", () => {
  assert.deepEqual(validateEventEnquiry(ok, today), {});
  assert.deepEqual(validateEventEnquiry(biz, today), {});
});

test("an event enquiry needs the path, an occasion, a future date and a guest range", () => {
  const e = validateEventEnquiry({ ...emptyEventEnquiry(), name: "Asha", mobile: "+91 98765 43210", dateFrom: "2026-11-30" }, today);
  assert.ok(e.kind && e.occasion && e.dateFrom && e.guests);
});

test("an event may be one day or a range, never backwards", () => {
  assert.equal(validateEventEnquiry({ ...ok, dateTo: "" }, today).dateTo, undefined);
  assert.equal(validateEventEnquiry({ ...ok, dateTo: "2027-02-12" }, today).dateTo, undefined);
  assert.ok(validateEventEnquiry({ ...ok, dateTo: "2027-02-09" }, today).dateTo);
});

test("a business enquiry needs a company and a work email; a wedding doesn't", () => {
  const e = validateEventEnquiry({ ...biz, company: "", email: "" }, today);
  assert.ok(e.company && e.email);
  assert.equal(validateEventEnquiry({ ...ok, email: "" }, today).email, undefined);
});

test("a place in mind needs the place; counts are checked only when given", () => {
  assert.ok(validateEventEnquiry({ ...ok, venue: "elsewhere" }, today).place);
  assert.equal(validateEventEnquiry({ ...ok, venue: "elsewhere", place: "Kovalam" }, today).place, undefined);
  assert.ok(validateEventEnquiry({ ...ok, rooms: "-2" }, today).rooms);
  assert.deepEqual(validateEventEnquiry({ ...ok, rooms: "20", nights: "2" }, today), {});
});
