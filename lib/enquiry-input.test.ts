import { test } from "node:test";
import assert from "node:assert/strict";
import { clean, mailDomainOk, pick } from "./enquiry-input.ts";
import { chunkMobile, isMobile, mobileE164 } from "./phone.ts";
import { basicMobile, isEmail, localDate, mobileError, validateEnquiry } from "./enquiry-validation.ts";
import { emptyEventEnquiry, validateEventEnquiry } from "./event-enquiry-validation.ts";

test("mobile numbers: real mobiles by country rules; no + means India; landlines and short numbers fail", () => {
  for (const n of ["+91 98765 43210", "9876543210", "+34 612 345 678", "+60 12-345 6789", "+44 7911 123456", "+971 50 123 4567"]) assert.ok(isMobile(n), n);
  for (const n of ["+91 12345 67890", "+91 98765 4321", "12345678", "0471 2345678", "+1 555 0000", "abc"]) assert.ok(!isMobile(n), n);
  assert.equal(mobileE164("98765 43210"), "+919876543210");
  // chunked for reading once valid; anything else stays exactly as typed
  assert.equal(chunkMobile("9876543210"), "+91 98765 43210");
  assert.equal(chunkMobile("+447911123456"), "+44 7911 123456");
  assert.equal(chunkMobile("98765 4321"), "98765 4321");
  // the quick check the forms use before the country rules load
  assert.ok(basicMobile("+91 98765 43210") && !basicMobile("12-34"));
  assert.match(mobileError("+91 12345 67890", isMobile)!, /doesn't look like a mobile number/);
});

test("emails: a real shape only", () => {
  for (const e of ["asha@example.com", "a.b+events@mail.co.in", "x@sub-domain.example.org"]) assert.ok(isEmail(e), e);
  for (const e of ["asha@example", "asha@@example.com", "asha@example.c", ".asha@example.com", "as..ha@example.com", "asha.@example.com", "asha@-example.com", "asha @example.com", `${"a".repeat(65)}@example.com`, "<script>@x.com"])
    assert.ok(!isEmail(e), e);
});

test("the server keeps only the form's keys and strips hidden characters", () => {
  const d = pick({ name: "Asha‮​\u0007 K", mobile: "+91 98765 43210", admin: "true", notes: 5 }, ["name", "mobile", "notes"] as const);
  assert.deepEqual(d, { name: "Asha K", mobile: "+91 98765 43210", notes: "" });
  assert.equal(clean("line one\nline two\tok"), "line one\nline two\tok");
});

test("an email domain with no mail server and no address is refused; DNS trouble never blocks a guest", async () => {
  const err = (code: string) => async () => Promise.reject(Object.assign(new Error(code), { code }));
  const none = { mx: err("ENOTFOUND"), a: err("ENOTFOUND"), aaaa: err("ENOTFOUND") } as never;
  const mx = { mx: async () => [{ exchange: "mx.example.com", priority: 1 }], a: err("ENODATA"), aaaa: err("ENODATA") } as never;
  const flaky = { mx: err("ETIMEOUT"), a: err("ETIMEOUT"), aaaa: err("ETIMEOUT") } as never;
  const slow = { mx: () => new Promise(() => {}), a: err("ENODATA"), aaaa: err("ENODATA") } as never;
  assert.equal(await mailDomainOk("a@nowhere.invalid", none), false);
  assert.equal(await mailDomainOk("a@example.com", mx), true);
  assert.equal(await mailDomainOk("a@example.com", flaky), true);
  assert.equal(await mailDomainOk("a@example.com", slow, 50), true);
});

test("both forms use the mobile check they are given", () => {
  const stay = { property: "", checkIn: localDate(1), checkOut: localDate(2), adults: "2", children: "0", name: "Asha", mobile: "+91 12345 67890", notes: "" };
  assert.equal(validateEnquiry(stay, localDate(0)).mobile, undefined);
  assert.ok(validateEnquiry(stay, localDate(0), isMobile).mobile);
  const ev = { ...emptyEventEnquiry("business"), occasion: "Conference", dateFrom: localDate(5), guests: "50", company: "Acme", name: "Asha", mobile: "+91 98765 43210", email: "asha@example" };
  assert.match(validateEventEnquiry(ev, localDate(0), isMobile).email!, /email address/);
});
