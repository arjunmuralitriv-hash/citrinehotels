// Date range picker logic (lib/dates.ts). Run with `npm test`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { addDays, addMonths, isPast, isYmd, longDay, monthGrid, monthLabel, moveFocus, nights, nightsLabel, pick, rangeLabel, rangeState } from "./dates.ts";

test("days and months add across month and year ends", () => {
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2027-03-01", -1), "2027-02-28");
  assert.equal(addMonths("2027-01-31", 1), "2027-02-28");
  assert.equal(addMonths("2028-01-31", 1), "2028-02-29");
  assert.equal(addMonths("2026-12-15", -12), "2025-12-15");
});

test("nights count calendar days, and read naturally", () => {
  assert.equal(nights("2026-12-01", "2026-12-02"), 1);
  assert.equal(nights("2027-03-27", "2027-03-30"), 3); // across a European clock change
  assert.equal(nights("2026-12-30", "2027-01-02"), 3);
  assert.equal(nightsLabel(1), "1 night");
  assert.equal(nightsLabel(4), "4 nights");
});

test("a month grid starts on Monday and holds every day once", () => {
  const g = monthGrid("2026-12-01"); // 1 December 2026 is a Tuesday
  assert.equal(g[0][0], null);
  assert.equal(g[0][1], "2026-12-01");
  assert.ok(g.every((w) => w.length === 7));
  assert.equal(g.flat().filter(Boolean).length, 31);
  assert.equal(monthGrid("2027-02-01").flat().filter(Boolean).at(-1), "2027-02-28");
});

test("past dates are disabled, today is not", () => {
  assert.ok(isPast("2026-11-30", "2026-12-01"));
  assert.ok(!isPast("2026-12-01", "2026-12-01"));
});

test("a stay range needs at least one night", () => {
  let r = pick({ from: "", to: "" }, "2026-12-10");
  assert.deepEqual(r, { from: "2026-12-10", to: "" });
  assert.deepEqual(pick(r, "2026-12-10"), { from: "2026-12-10", to: "" }); // same day: still choosing check-out
  assert.deepEqual(pick(r, "2026-12-08"), { from: "2026-12-08", to: "" }); // earlier: starts again
  r = pick(r, "2026-12-12");
  assert.deepEqual(r, { from: "2026-12-10", to: "2026-12-12" });
  assert.deepEqual(pick(r, "2026-12-20"), { from: "2026-12-20", to: "" }); // a full range: a new pick starts again
});

test("an event may be a single day or a range", () => {
  const r = pick({ from: "", to: "" }, "2027-02-10", true);
  assert.deepEqual(pick(r, "2027-02-10", true), { from: "2027-02-10", to: "" });
  assert.deepEqual(pick(r, "2027-02-12", true), { from: "2027-02-10", to: "2027-02-12" });
});

test("each day knows its place in the range", () => {
  const r = { from: "2026-12-10", to: "2026-12-12" };
  assert.equal(rangeState("2026-12-10", r), "start");
  assert.equal(rangeState("2026-12-11", r), "in");
  assert.equal(rangeState("2026-12-12", r), "end");
  assert.equal(rangeState("2026-12-13", r), undefined);
  assert.equal(rangeState("2026-12-10", { from: "2026-12-10", to: "" }), "single");
});

test("the trigger reads like a person writes the dates", () => {
  assert.equal(rangeLabel({ from: "2026-12-01", to: "2026-12-02" }), "Tue 1 Dec – Wed 2 Dec");
  assert.equal(rangeLabel({ from: "2026-12-01", to: "" }), "Tue 1 Dec");
  assert.equal(rangeLabel({ from: "", to: "" }), "");
});

test("keys move by day, week, month and to the week's ends", () => {
  assert.equal(moveFocus("2026-12-01", "ArrowRight"), "2026-12-02");
  assert.equal(moveFocus("2026-12-01", "ArrowUp"), "2026-11-24");
  assert.equal(moveFocus("2026-12-31", "PageDown"), "2027-01-31");
  assert.equal(moveFocus("2026-12-02", "Home"), "2026-11-30"); // Monday
  assert.equal(moveFocus("2026-12-02", "End"), "2026-12-06"); // Sunday
  assert.equal(moveFocus("2026-12-02", "x"), undefined);
});

test("only real dates count as dates", () => {
  assert.ok(isYmd("2028-02-29"));
  assert.ok(!isYmd("2027-02-29"));
  assert.ok(!isYmd("12/01/2026"));
});

test("day labels read in Indian English, the same on every call (formatters are reused)", () => {
  assert.equal(longDay("2026-12-01"), "Tuesday 1 December 2026");
  assert.equal(longDay("2026-12-01"), "Tuesday 1 December 2026");
  assert.equal(rangeLabel({ from: "2026-12-01", to: "2026-12-02" }), "Tue 1 Dec – Wed 2 Dec");
  assert.equal(monthLabel("2027-01-15"), "January 2027");
});
