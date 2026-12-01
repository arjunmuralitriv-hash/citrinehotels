// Weddings & Events pages (/weddings-and-events, /weddings, /meetings) at 1440 and 375: no console errors; the finder shows
// exactly the featured venues for that page; no venue card shows a number that is not in that venue's data; the largest
// guest band hides only venues with a smaller confirmed capacity (the rest stay, "Capacity: ask us"); the enquiry form
// blocks an empty submit and shows the business fields only on that path; a card's link chooses its venue; the old
// /corporate-offsites URL 301s to the meetings page. Writes a full-page screenshot of each page and size to <outDir>.
// Usage (Playwright available): node browser-checks-events.mjs <outDir> [baseUrl] [repoRoot]
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const [out, base = "http://localhost:3100", root = process.cwd()] = process.argv.slice(2);
const { eventVenues, finderVenues, fitsBand, guestBands } = await import(pathToFileURL(`${root}/data/events.ts`).href);
const { hub, weddings, meetings } = await import(pathToFileURL(`${root}/data/event-pages.ts`).href);
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const b = await chromium.launch({ channel: "chrome" });
for (const page of [hub, weddings, meetings])
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const tag = `${page.path} at ${viewport.width}`;
    const p = await (await b.newContext({ viewport })).newPage();
    const errors = [];
    p.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(m.text()));
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(base + page.path, { waitUntil: "networkidle" });
    await sleep(800);

    const expected = finderVenues(page.choices).map((f) => f.property.slug).sort();
    const cards = await p.$$eval(".venue-card", (els) => els.map((e) => ({ slug: e.dataset.venue, text: e.innerText })));
    check(JSON.stringify(cards.map((c) => c.slug).sort()) === JSON.stringify(expected), `${tag}: finder shows exactly the featured venues (${cards.length})`);
    for (const c of cards) {
      const v = eventVenues.find((x) => x.slug === c.slug);
      const source = JSON.stringify(v);
      const stray = (c.text.match(/\d+(\.\d+)?/g) ?? []).filter((n) => !source.includes(n));
      check(stray.length === 0, `${tag}: ${c.slug} card numbers all in its data${stray.length ? ` (stray: ${stray.join(", ")})` : ""}`);
      check(c.text.includes(v.largestConfirmed ? `Capacity: ${v.largestConfirmed.value}` : "Capacity: ask us"), `${tag}: ${c.slug} capacity line`);
      check(!/managed by|associated property/i.test(c.text), `${tag}: ${c.slug} card carries no role line`);
    }

    // the largest band, by keyboard: hides only venues whose confirmed capacity is smaller
    const top = guestBands.at(-1);
    await p.locator("#finder-guests").focus();
    await p.keyboard.press("Enter");
    await p.keyboard.press("End");
    await p.keyboard.press("Enter");
    await sleep(200);
    const shown = await p.$$eval(".venue-card", (els) => els.map((e) => e.dataset.venue));
    const want = expected.filter((s) => fitsBand(eventVenues.find((v) => v.slug === s), top.min));
    check(JSON.stringify(shown.sort()) === JSON.stringify(want), `${tag}: "${top.label}" shows ${shown.length}, as the data says`);
    await p.locator("#finder-guests").focus();
    await p.keyboard.press("Enter");
    await p.keyboard.press("Home");
    await p.keyboard.press("Enter");

    // a card's call to action chooses that venue in the form
    const form = p.locator("#plan-your-event form");
    const first = p.locator(".venue-card").first();
    const name = await first.locator("h3").textContent();
    await first.locator(".venue-links a[href='#plan-your-event']").click();
    await sleep(1800); // the smooth scroll to the form settles before the next click
    const choose = async (nth, optionText) => {
      await form.locator(".lb-trigger").nth(nth).click();
      await sleep(250);
      await p.locator(".lb-pop:popover-open [role=option]", { hasText: optionText }).first().click();
      await sleep(200);
    };
    if (!page.form) await choose(0, "A wedding or celebration");
    const venueTrigger = form.locator(".lb-trigger", { hasText: name });
    check((await venueTrigger.count()) === 1, `${tag}: the card's link chooses ${name} in the form`);

    // the empty submit is blocked; the business path shows its own fields
    await form.locator("button[type=submit]").click();
    check(await form.locator("[role=alert]").isVisible(), `${tag}: an incomplete enquiry shows the error summary`);
    const company = () => form.locator("input[name=company]").count();
    if (!page.form) {
      check((await company()) === 0, `${tag}: no company field for a wedding`);
      await choose(0, "A meeting, conference");
    }
    if (page.form !== "wedding") check((await company()) === 1 && (await form.locator(".lb-trigger", { hasText: "Choose one" }).count()) >= 2, `${tag}: the business path asks for the company and the layout`);

    const html = await (await fetch(base + page.path)).text();
    check(!/\[CLIENT|managed by Citrine[^<]*Amritha|Amritha[^<]*managed by/i.test(html), `${tag}: no client question and no "managed by" for Amritha`);
    check(errors.length === 0, `${tag}: no console errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
    // scroll through first so every scroll reveal has fired, then shoot from the top
    for (let y = 0; y < (await p.evaluate(() => document.body.scrollHeight)); y += 400) { await p.evaluate((v) => scrollTo(0, v), y); await sleep(120); }
    await sleep(1200);
    await p.evaluate(() => scrollTo(0, 0));
    await sleep(600);
    await p.screenshot({ path: `${out}/events${page.path.replace(/\//g, "-")}-${viewport.width}.png`, fullPage: true });
    await p.context().close();
  }
const r = await fetch(base + "/corporate-offsites", { redirect: "manual" });
check(r.status === 301, `/corporate-offsites redirects permanently (${r.status}) to ${r.headers.get("location")}`);
check((r.headers.get("location") ?? "").endsWith("/weddings-and-events/meetings"), "/corporate-offsites goes to the meetings page");
await b.close();
console.log(failed ? `\n${failed} event check(s) FAILED` : "\nall event checks passed");
process.exit(failed ? 1 : 0);
