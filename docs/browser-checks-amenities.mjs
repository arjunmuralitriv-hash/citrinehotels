// Amenities on the Vanya stay page at 1440 and 375: the panel shows icon + label tiles (past ten, the first eight and the
// rest behind a native "Show all amenities" disclosure; Vanya has fewer, so all show and there is no disclosure); every icon is decorative (aria-hidden) and has a
// visible label; each room shows exactly its stated amenities (an empty list renders nothing); the page says nothing about a spa or a conference
// hall for Vanya. Writes the panel, open, and the first room row to <outDir>.
// Usage (Playwright available): node browser-checks-amenities.mjs <outDir> [baseUrl] [repoRoot]
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const [out, base = "http://localhost:3100", root = process.cwd()] = process.argv.slice(2);
const { findStay } = await import(pathToFileURL(`${root}/data/stays.ts`).href);
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const show = ".sr{opacity:1!important;transform:none!important;clip-path:none!important} .site-header,.mbar{visibility:hidden!important} img.px{translate:none!important}";

const b = await chromium.launch({ channel: "chrome" });
for (const width of [1440, 375]) {
  const tag = `Vanya at ${width}`;
  const p = await (await b.newContext({ viewport: { width, height: 900 } })).newPage();
  await p.goto(base + "/stays/vanya-nelliampathi", { waitUntil: "networkidle" });
  const panel = p.locator("section:has(#amenities-title)");
  const first = await panel.locator(".amenity-grid").first().locator("li").count();
  const total = await panel.locator(".amenity-tile").count();
  check(total > 0 && first === (total > 10 ? 8 : total), `${tag}: ${first} of ${total} tiles shown at once`);
  check(await panel.locator(".amenity-tile").evaluateAll((els) => els.every((e) => e.querySelector("svg[aria-hidden=true]") && e.textContent.trim().length > 2)), `${tag}: every icon is decorative and has a visible label`);
  if (total > 10) {
    const summary = panel.locator("summary");
    check(!(await panel.locator("details").evaluate((d) => d.open)), `${tag}: the rest are collapsed`);
    await summary.focus();
    await p.keyboard.press("Enter");
    check(await panel.locator("details").evaluate((d) => d.open), `${tag}: Enter on "Show all amenities" opens the rest`);
  } else check((await panel.locator("details").count()) === 0, `${tag}: no disclosure for ${total} amenities`);
  const rooms = findStay("vanya-nelliampathi").rooms.items;
  const shown = await p.locator(".room-row").evaluateAll((els) => els.map((e) => e.querySelectorAll(".room-amenities li").length));
  check(JSON.stringify(shown) === JSON.stringify(rooms.map((r) => r.amenities?.length ?? 0)), `${tag}: each room shows exactly its amenities (${shown.join(", ")}); none renders for an empty list`);
  check(await p.locator(".room-amenities li").evaluateAll((els) => els.every((e) => e.querySelector("svg[aria-hidden=true]") && e.textContent.trim())), `${tag}: every room icon has a visible label`);
  const text = await p.locator("main").innerText();
  check(!/\bspas?\b|conference/i.test(text), `${tag}: no spa or conference hall on Vanya's page`);
  await panel.scrollIntoViewIfNeeded();
  await sleep(600);
  await p.addStyleTag({ content: show });
  await sleep(200);
  await panel.screenshot({ path: `${out}/vanya-amenities-${width}.png` });
  await p.locator(".room-row").first().screenshot({ path: `${out}/vanya-room-row-${width}.png` });
  await p.context().close();
}
await b.close();
console.log(failed ? `\n${failed} amenity check(s) FAILED` : "\nall amenity checks passed");
process.exit(failed ? 1 : 0);
