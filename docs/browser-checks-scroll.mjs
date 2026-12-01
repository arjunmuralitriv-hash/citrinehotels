// Scrollable overlays scroll themselves, not the page (Lenis owns the page's wheel; overlays opt out with
// data-lenis-prevent). On the event form: the longest list (the venue list) scrolls under the mouse wheel at 1440 while the
// page stays put; at 375 the calendar's months do the same. Options and group labels are not text-selectable.
// Usage (Playwright available): node browser-checks-scroll.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3100";
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch({ channel: "chrome" });

async function wheelOver(p, sel, label) {
  const box = await p.locator(sel).boundingBox();
  await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const before = await p.evaluate((s) => ({ list: document.querySelector(s).scrollTop, page: scrollY }), sel);
  for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 120); await sleep(80); }
  await sleep(600);
  const after = await p.evaluate((s) => ({ list: document.querySelector(s).scrollTop, page: scrollY }), sel);
  check(after.list > before.list, `${label}: the wheel scrolls the list (${before.list} → ${after.list})`);
  check(after.page === before.page, `${label}: the page stays put (${before.page} → ${after.page})`);
}

{
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(base + "/weddings-and-events", { waitUntil: "networkidle" });
  await sleep(800);
  const form = p.locator("#plan-your-event form");
  await form.scrollIntoViewIfNeeded();
  await sleep(600);
  // the venue and date fields appear once the kind of event is chosen
  await form.locator(".lb-trigger").first().focus();
  await p.keyboard.press("Enter");
  await sleep(200);
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("ArrowDown"); // a meeting or offsite: its venue list is the longest
  await p.keyboard.press("Enter");
  await sleep(400);
  // open each list and keep the one that overflows (the venue list)
  let found = false;
  for (const t of await form.locator(".lb-trigger").all()) {
    await t.click();
    await sleep(300);
    const overflows = await p.evaluate(() => { const el = document.querySelector(".lb-pop:popover-open"); return el && el.scrollHeight > el.clientHeight + 4; });
    if (overflows) { found = true; break; }
    await p.keyboard.press("Escape");
    await sleep(200);
  }
  check(found, "1440: a list on the event form is long enough to scroll");
  if (found) {
    await wheelOver(p, ".lb-pop:popover-open", "1440 venue list");
    const sel = await p.evaluate(() => ["lb-option", "lb-group"].map((c) => getComputedStyle(document.querySelector(`.lb-pop:popover-open .${c}`)).userSelect));
    check(sel.every((v) => v === "none"), `1440: options and group labels are not selectable (${sel})`);
  }
  await p.close();
}
{
  const p = await b.newPage({ viewport: { width: 375, height: 812 } });
  await p.goto(base + "/weddings-and-events", { waitUntil: "networkidle" });
  await sleep(800);
  const form = p.locator("#plan-your-event form");
  await form.scrollIntoViewIfNeeded();
  await sleep(600);
  // the venue and date fields appear once the kind of event is chosen
  await form.locator(".lb-trigger").first().focus();
  await p.keyboard.press("Enter");
  await sleep(200);
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("ArrowDown"); // a meeting or offsite: its venue list is the longest
  await p.keyboard.press("Enter");
  await sleep(400);
  await form.locator(".dp-trigger").first().click();
  await sleep(700);
  await wheelOver(p, ".dp-pop:popover-open .dp-months", "375 calendar months");
  await p.close();
}
await b.close();
console.log(failed ? `\n${failed} scroll check(s) FAILED` : "\nall scroll checks passed");
process.exit(failed ? 1 : 0);
