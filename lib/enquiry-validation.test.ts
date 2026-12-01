// Run with `npm test` (Node's built-in runner; Node strips the types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { localDate, validateEnquiry, type EnquiryData } from "./enquiry-validation.ts";

const ok: EnquiryData = {
  property: "vanya-holiday-resort",
  checkIn: "2026-12-18",
  checkOut: "2026-12-19",
  adults: "2",
  children: "0",
  name: "Asha",
  mobile: "+91 98765 43210",
  notes: "",
};
const today = "2026-11-30";

test("a complete enquiry passes", () => {
  assert.deepEqual(validateEnquiry(ok, today), {});
});

test("check-out must be after check-in", () => {
  assert.ok(validateEnquiry({ ...ok, checkOut: "2026-12-18" }, today).checkOut);
  assert.ok(validateEnquiry({ ...ok, checkOut: "2026-12-10" }, today).checkOut);
});

test("check-in can't be in the past", () => {
  assert.ok(validateEnquiry({ ...ok, checkIn: "2026-11-29", checkOut: "2026-12-01" }, today).checkIn);
  assert.equal(validateEnquiry({ ...ok, checkIn: today, checkOut: "2026-12-01" }, today).checkIn, undefined);
});

test("name, mobile and guests are checked", () => {
  const e = validateEnquiry({ ...ok, name: " ", mobile: "12ab", adults: "0" }, today);
  assert.ok(e.name && e.mobile && e.adults);
});

test("guests: at least one adult, twenty in all", () => {
  assert.equal(validateEnquiry({ ...ok, adults: "2", children: "3" }, today).adults, undefined);
  assert.ok(validateEnquiry({ ...ok, adults: "15", children: "6" }, today).adults);
  assert.ok(validateEnquiry({ ...ok, adults: "0", children: "2" }, today).adults);
  assert.equal(validateEnquiry({ ...ok, mobile: "9876543210" }, today).mobile, undefined);
  assert.ok(validateEnquiry({ ...ok, mobile: "12345" }, today).mobile);
});

test("localDate crosses month ends", () => {
  assert.equal(localDate(1, new Date(2026, 10, 30)), "2026-12-01");
});
