// The hero cycle must hold while the enquiry sheet (desktop) or the mobile menu is open, and resume once closed.
// Exits non-zero on failure. Usage (Playwright available): node browser-checks-dialog-pause.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3100";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const selected = (p) => p.evaluate(() => document.querySelector("[role=tab][aria-selected=true]")?.textContent);
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };

const browser = await chromium.launch({ channel: "chrome" });
for (const [size, viewport, dwell, open] of [
  ["desktop", { width: 1440, height: 900 }, 7000, (p) => p.locator(".dock").getByRole("button", { name: "Plan your stay" }).click()],
  ["mobile", { width: 390, height: 844 }, 6000, (p) => p.getByRole("link", { name: "Menu" }).click()],
]) {
  const p = await (await browser.newContext({ viewport })).newPage();
  await p.goto(base + "/", { waitUntil: "load" });
  await sleep(2500); // the cycle is running
  await open(p);
  await sleep(300);
  const before = await selected(p);
  const prefill = size === "desktop" ? await p.locator("dialog[open] .lb-trigger").first().textContent() : "";
  await sleep(2 * dwell + 1000);
  const during = await selected(p);
  check(before === during, `${size}: place held while the dialog was open (${before} → ${during})${prefill ? `, form says ${prefill}` : ""}`);
  await p.keyboard.press("Escape");
  await p.mouse.move(5, 5); // off the index, so the hover hold doesn't apply
  await sleep(dwell + 1500);
  const after = await selected(p);
  check(after !== during, `${size}: cycle resumed after closing (${during} → ${after})`);
}
await browser.close();
console.log(failed ? `\n${failed} dialog-pause check(s) FAILED` : "\nall dialog-pause checks passed");
process.exit(failed ? 1 : 0);
