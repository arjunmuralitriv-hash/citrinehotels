import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMessage, emptyAnswers, pageContext, validate } from "./whatsapp-chat.ts";

const names = (s: string) => ({ wave: "Wave Water Front Resort, Wayanad" })[s];
const isProperty = (s: string) => s === "wave";

test("the page decides which questions open first and what the button says", () => {
  assert.deepEqual(pageContext("/stays/wave", isProperty), { service: "stay", place: "wave", label: "Ask about this stay" });
  assert.equal(pageContext("/stays/nowhere", isProperty).service, undefined);
  assert.equal(pageContext("/weddings-and-events/weddings", isProperty).service, "wedding");
  assert.equal(pageContext("/weddings-and-events/meetings", isProperty).service, "business");
  assert.equal(pageContext("/", isProperty).service, undefined);
});

test("a stay becomes a message with the place, dates, nights and guests", () => {
  const a = { ...emptyAnswers("wave"), from: "2027-01-11", to: "2027-01-13", children: "1", name: " Asha " };
  const m = buildMessage("stay", a, names, "citrinehotels.com/stays/wave");
  assert.match(m, /^Hello Citrine, I'd like to plan a stay\./);
  assert.match(m, /Place: Wave Water Front Resort, Wayanad/);
  assert.match(m, /Dates: Mon 11 Jan – Wed 13 Jan \(2 nights\)/);
  assert.match(m, /Guests: 2 adults, 1 child/);
  assert.match(m, /Name: Asha\n/);
  assert.match(m, /\(Sent from citrinehotels.com\/stays\/wave\)$/);
});

test("an event without dates or a venue says so, and keeps the company", () => {
  const a = { ...emptyAnswers("suggest"), occasion: "Conference", guests: "51–150", company: "Acme", name: "Ravi" };
  const m = buildMessage("business", a, names, "x");
  assert.match(m, /I'm planning a conference\./);
  assert.match(m, /Dates: Not fixed yet/);
  assert.match(m, /Venue: Please suggest a venue/);
  assert.match(m, /Company: Acme/);
});

test("the checks: a name, dates in order, a question for 'something else'", () => {
  assert.ok(validate("stay", emptyAnswers()).name);
  assert.ok(validate("stay", { ...emptyAnswers(), name: "A", from: "2027-01-11", to: "2027-01-11" }).to);
  assert.ok(validate("wedding", { ...emptyAnswers(), name: "A", from: "2027-01-11", to: "2027-01-10" }).to);
  assert.ok(validate("other", { ...emptyAnswers(), name: "A" }).note);
  assert.deepEqual(validate("stay", { ...emptyAnswers(), name: "A" }), {});
});
