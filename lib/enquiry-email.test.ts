import { test } from "node:test";
import assert from "node:assert/strict";
import { defaultRecipients, eventMail, sendMail, stayMail } from "./enquiry-email.ts";
import { emptyEventEnquiry } from "./event-enquiry-validation.ts";

const names = (s: string) => ({ "le-crown-hotel-vagamon": "Le Crown Hotel" })[s];

test("a stay enquiry reads as an email: the place by name, the dates, the guest, their notes; empty lines left out", () => {
  const m = stayMail({ property: "le-crown-hotel-vagamon", checkIn: "2027-01-10", checkOut: "2027-01-12", adults: "2", children: "0", name: "Asha\r\nBcc: x@y.z", mobile: "+91 98470 00000", notes: "Late arrival" }, names);
  assert.equal(m.subject, "Stay enquiry: Le Crown Hotel, 2027-01-10 to 2027-01-12 (Asha Bcc: x@y.z)");
  assert.match(m.text, /^Place: Le Crown Hotel\nCheck-in: 2027-01-10\nCheck-out: 2027-01-12\nAdults: 2\nChildren: 0\nName: Asha Bcc: x@y.z\nMobile: \+91 98470 00000\n\nNotes \(written by the guest\):\nLate arrival\n/);
  assert.equal(m.replyTo, undefined);
});

test("an event enquiry names the venue, keeps the company, and replies go to the guest's email", () => {
  const m = eventMail({ ...emptyEventEnquiry("business"), occasion: "Conference", dateFrom: "2027-03-01", venue: "suggest", company: "Acme", name: "Ravi", mobile: "9847000000", email: "ravi@acme.in", transfers: "yes", transfersFrom: "TRV airport" }, names);
  assert.equal(m.subject, "Event enquiry: Conference, 2027-03-01 (Acme)");
  assert.match(m.text, /Venue: Citrine to suggest/);
  assert.match(m.text, /Transfers: Yes, from TRV airport/);
  assert.doesNotMatch(m.text, /Layout:|Notes/);
  assert.equal(m.replyTo, "ravi@acme.in");
});

test("sending: nothing without a key; both inboxes by default; a failed or unreachable API is false", async () => {
  const m = { subject: "s", text: "t" };
  let sent: { url: string; body: Record<string, unknown>; auth: string } | undefined;
  const ok = (async (url: string, init: RequestInit) => {
    sent = { url, body: JSON.parse(String(init.body)), auth: new Headers(init.headers).get("authorization") ?? "" };
    return new Response("{}", { status: 200 });
  }) as unknown as typeof fetch;
  assert.equal(await sendMail(m, { from: "a@b.c" }, ok), false);
  assert.equal(sent === undefined, true);
  assert.equal(await sendMail(m, { key: "k", from: "Citrine <e@citrinehotels.com>" }, ok), true);
  assert.equal(sent?.url, "https://api.resend.com/emails");
  assert.equal(sent?.auth, "Bearer k");
  assert.deepEqual(sent?.body.to, ["crs@citrinehotels.com"]);
  assert.deepEqual(sent?.body.cc, ["samson@citrinehotels.com"]);
  assert.deepEqual(defaultRecipients, { to: ["crs@citrinehotels.com"], cc: ["samson@citrinehotels.com"] });
  const bad = (async () => new Response("{}", { status: 422 })) as unknown as typeof fetch;
  const down = (async () => { throw new Error("offline"); }) as unknown as typeof fetch;
  assert.equal(await sendMail(m, { key: "k", from: "e@x.y" }, bad), false);
  assert.equal(await sendMail(m, { key: "k", from: "e@x.y" }, down), false);
});
