// House form controls (components/forms): keyboard only, pick a place, dates and guests: in the homepage dock at 1440, and
// in the enquiry sheet at 375 (the dock is a desktop bar; phones open the sheet). Checks the listbox, calendar and guest
// popovers open and close by keyboard, focus returns to each trigger, past days are disabled, nights are counted, and the
// sheet opens with the dock's choices. Then opens each control on an event page. Writes screenshots of every control open,
// desktop and phone, to <outDir>. Usage (Playwright available): node browser-checks-forms.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
const [out, base = "http://localhost:3100"] = process.argv.slice(2);
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const focused = (p) => p.evaluate(() => ({ id: document.activeElement?.id, cls: document.activeElement?.className ?? "", role: document.activeElement?.getAttribute("role"), label: document.activeElement?.getAttribute("aria-label") ?? "", text: document.activeElement?.textContent?.trim() ?? "" }));

/** Place, dates, guests by keyboard, starting with focus on the place trigger inside `scope`. */
async function pickAll(p, scope, tag, shot) {
  const triggers = scope.locator(".lb-trigger, .dp-trigger");
  const [place, dates, guests] = [triggers.nth(0), triggers.nth(1), triggers.nth(2)];
  await place.focus();
  await p.keyboard.press("Enter");
  await sleep(250);
  check((await place.getAttribute("aria-expanded")) === "true" && (await focused(p)).role === "listbox", `${tag}: Enter opens the place list, focus in the listbox`);
  check((await p.locator(".lb-pop:popover-open .lb-group").count()) > 1, `${tag}: places are grouped by country and region`);
  await p.keyboard.press("End");
  await p.keyboard.press("Home");
  await p.keyboard.type("lo");
  await sleep(100);
  await sleep(300);
  await p.screenshot({ path: `${out}/${shot}-place.png` });
  await p.keyboard.press("Enter");
  await sleep(250);
  check((await place.textContent()).includes("Lotus") && (await focused(p)).id === (await place.getAttribute("id")), `${tag}: type-ahead "lo" + Enter chooses Lotus Desaru, focus back on the trigger`);

  await p.keyboard.press("Tab");
  check((await focused(p)).id === (await dates.getAttribute("id")), `${tag}: Tab reaches the dates`);
  await p.keyboard.press("Enter");
  await sleep(300);
  const day0 = await focused(p);
  check(/today/.test(day0.label), `${tag}: the calendar opens on today (${day0.label})`);
  const past = await p.locator(".dp-pop:popover-open .dp-day[aria-disabled]").count();
  const todayDate = new Date().getDate();
  check(todayDate === 1 || past > 0, `${tag}: past days are disabled (${past})`);
  await p.keyboard.press("PageDown");
  const month = await focused(p);
  await p.keyboard.press("PageUp");
  check(month.label !== day0.label && (await focused(p)).label === day0.label, `${tag}: PageDown and PageUp move by a month`);
  for (let i = 0; i < 3; i++) await p.keyboard.press("ArrowRight");
  await p.keyboard.press("Enter");
  await p.keyboard.press("ArrowDown"); // a week later
  await p.keyboard.press("Enter");
  await sleep(200);
  const summary = await p.locator(".dp-pop:popover-open .dp-summary").textContent();
  check(summary === "7 nights", `${tag}: the range shows its nights ("${summary}")`);
  await sleep(300);
  await p.screenshot({ path: `${out}/${shot}-dates.png` });
  await p.keyboard.press("Escape");
  await sleep(250);
  const dateText = await dates.textContent();
  check((await focused(p)).id === (await dates.getAttribute("id")) && /–/.test(dateText) && !/\d+\/\d+\/\d+/.test(dateText), `${tag}: Escape closes, focus back; trigger reads "${dateText}"`);

  await p.keyboard.press("Tab");
  check((await focused(p)).id === (await guests.getAttribute("id")), `${tag}: Tab reaches the guests`);
  await p.keyboard.press("Enter");
  await sleep(250);
  // focus starts on the first enabled stepper ("One adult fewer"); Tab to "One adult more", then to "One child more"
  await p.keyboard.press("Tab");
  check((await focused(p)).label === "One adult more", `${tag}: Tab moves through the steppers`);
  await p.keyboard.press("Enter");
  await p.keyboard.press("Tab");
  await p.keyboard.press("Enter");
  await sleep(150);
  await sleep(300);
  await p.screenshot({ path: `${out}/${shot}-guests.png` });
  await p.keyboard.press("Escape");
  await sleep(250);
  const g = await guests.textContent();
  check(g.includes("3 adults · 1 child") && (await focused(p)).id === (await guests.getAttribute("id")), `${tag}: guests read "${g}", focus back on the trigger`);
  return { place: await place.textContent(), dateText, g };
}

const b = await chromium.launch({ channel: "chrome" });
const errors = [];
const page = async (viewport) => {
  const p = await (await b.newContext({ viewport })).newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return p;
};

{ // desktop: the dock
  const p = await page({ width: 1440, height: 900 });
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await sleep(1200);
  const dock = p.locator(".dock");
  const picked = await pickAll(p, dock, "dock at 1440", "1440-dock");
  await dock.locator("button[type=submit]").press("Enter");
  await sleep(600);
  const sheet = p.locator("dialog.sheet[open]");
  const t = sheet.locator(".lb-trigger, .dp-trigger");
  check((await t.nth(0).textContent()) === picked.place && (await t.nth(1).textContent()).startsWith(picked.dateText.split("7 nights")[0].trim()) && (await t.nth(2).textContent()).includes("3 adults"), "dock at 1440: the sheet opens with the dock's place, dates and guests");
  // the place list inside the open modal sheet sits above it and closes with Escape without closing the sheet
  await t.nth(0).focus();
  await p.keyboard.press("Enter");
  await sleep(250);
  await sleep(300);
  await p.screenshot({ path: `${out}/1440-sheet-place.png` });
  await p.keyboard.press("Escape");
  await sleep(250);
  check((await p.locator("dialog.sheet[open]").count()) === 1, "sheet at 1440: Escape closes the list, not the sheet");
  await p.context().close();
}

{ // phone: the sheet, opened from the bottom bar
  const p = await page({ width: 375, height: 812 });
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await sleep(800);
  await p.evaluate(() => scrollTo(0, 600));
  await sleep(900);
  await p.locator(".mbar .btn-primary").click();
  await sleep(600);
  const sheet = p.locator("dialog.sheet[open]");
  await pickAll(p, sheet, "sheet at 375", "375-sheet");
  const months = await p.evaluate(async () => {
    document.querySelector("dialog.sheet[open] .dp-trigger")?.click();
    await new Promise((r) => setTimeout(r, 300));
    const pop = document.querySelector(".dp-pop:popover-open");
    const r = pop?.getBoundingClientRect();
    return { months: pop?.querySelectorAll(".dp-month").length, bottom: r && Math.round(innerHeight - r.bottom), width: r && Math.round(r.width) };
  });
  check(months.months > 2 && months.bottom === 0 && months.width === 375, `sheet at 375: the calendar is a bottom sheet of scrolling months (${JSON.stringify(months)})`);
  await sleep(300);
  await p.screenshot({ path: `${out}/375-sheet-dates-sheet.png` });
  await p.context().close();
}

for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) { // the event form
  const p = await page(viewport);
  await p.goto(base + "/weddings-and-events", { waitUntil: "networkidle" });
  await sleep(800);
  const form = p.locator("#plan-your-event form");
  await form.scrollIntoViewIfNeeded();
  const kind = form.locator(".lb-trigger").first();
  await kind.focus();
  await p.keyboard.press("Enter");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("ArrowDown");
  await sleep(200);
  await sleep(300);
  await p.screenshot({ path: `${out}/${viewport.width}-event-kind.png` });
  await p.keyboard.press("Enter"); // a meeting, conference, offsite or incentive trip
  await sleep(300);
  check((await form.locator("input[name=company]").count()) === 1, `event form at ${viewport.width}: the business path shows its fields`);
  const dates = form.locator(".dp-trigger").first();
  await dates.focus();
  await p.keyboard.press("Enter");
  await sleep(300);
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await sleep(150);
  check((await p.locator(".dp-pop:popover-open .dp-summary").textContent()).startsWith("One day"), `event form at ${viewport.width}: a single date is allowed`);
  await sleep(300);
  await p.screenshot({ path: `${out}/${viewport.width}-event-dates.png` });
  await p.keyboard.press("Escape");
  const band = form.locator(".lb-trigger").nth(2);
  await band.focus();
  await p.keyboard.press("Enter");
  await sleep(250);
  await sleep(300);
  await p.screenshot({ path: `${out}/${viewport.width}-event-guests.png` });
  await p.keyboard.press("Escape");
  await p.context().close();
}

{ // no JavaScript: native controls, same names
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })).newPage();
  await p.goto(base + "/stays/vanya-nelliampathi", { waitUntil: "load" });
  const names = await p.$$eval("#plan-your-stay form [name]", (els) => els.map((e) => `${e.tagName.toLowerCase()}:${e.getAttribute("name")}`));
  check(["select:property", "input:checkIn", "input:checkOut", "select:adults", "select:children"].every((n) => names.includes(n)), `no JavaScript: the stay form keeps native controls (${names.join(", ")})`);
  await p.context().close();
}

check(errors.length === 0, `no console errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
await b.close();
console.log(failed ? `\n${failed} form check(s) FAILED` : "\nall form checks passed");
process.exit(failed ? 1 : 0);
