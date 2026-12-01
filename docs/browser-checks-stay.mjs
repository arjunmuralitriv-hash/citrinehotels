// Property page checks: the Vanya page renders, with no price, no copy placeholder and no booking language; properties
// without a page are 404; a room's Enquire opens the sheet with the property and the room filled in.
// Exits non-zero on failure. Usage (Playwright available): node browser-checks-stay.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3100";
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };

const res = await fetch(base + "/stays/vanya-nelliampathi");
const html = await res.text();
check(res.status === 200, `Vanya page is ${res.status}`);
const text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
check(!/₹\s*\d|\bRs\.?\s*\d|\bINR\s*\d/i.test(html), "no rupee amount in the page");
check(!html.includes("[CLIENT"), "no [CLIENT placeholder in the page");
check(!/book now|check availability/i.test(text), "no booking language");
check(!/priceRange|checkoutTime/.test(html), "no priceRange or checkoutTime in the structured data");
check(!/wa\.me|>WhatsApp/.test(html), "WhatsApp is not offered (Call only until the client confirms the number)");
for (const slug of ["wave-water-front-resort-wayanad", "torres-de-selma-catalonia"]) {
  const r = await fetch(`${base}/stays/${slug}`);
  check(r.status === 404, `/stays/${slug} has no page yet (${r.status})`);
}

const b = await chromium.launch({ channel: "chrome" });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const errors = [];
p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await p.goto(base + "/stays/vanya-nelliampathi", { waitUntil: "networkidle" });
check((await p.locator("h1").count()) === 1, "one H1");
await p.getByRole("link", { name: "Enquire about Hornbill" }).click();
await p.waitForTimeout(600);
const sheet = p.locator("dialog[open]");
check((await sheet.locator("[name=property]").inputValue()) === "vanya-nelliampathi", "room enquiry prefills the property");
check((await sheet.locator("textarea").inputValue()) === "Room: Hornbill", "room enquiry prefills the room");
check(errors.length === 0, `no console errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
await b.close();
console.log(failed ? `\n${failed} stay check(s) FAILED` : "\nall stay checks passed");
process.exit(failed ? 1 : 0);
