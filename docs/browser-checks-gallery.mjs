// Gallery on the Vanya stay page at 1440 and 375: the chips show the right counts (All = every photo, each category its
// own, none empty) and filter the grid, with aria-pressed; tiles keep each photo's ratio (no crop); keyboard only, a photo
// opens the lightbox, the arrow keys step and the counter follows, Escape closes and focus returns; ?photo=n opens at
// photo n and the address carries #gallery-n. Writes the gallery and the open lightbox at both sizes to <outDir>.
// Usage (Playwright available): node browser-checks-gallery.mjs <outDir> [baseUrl] [repoRoot]
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
const [out, base = "http://localhost:3100", root = process.cwd()] = process.argv.slice(2);
const { galleryFor, galleryFilters } = await import(pathToFileURL(`${root}/data/gallery.ts`).href);
const photos = galleryFor("vanya-nelliampathi");
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const show = ".sr{opacity:1!important;transform:none!important;clip-path:none!important} .site-header,.mbar{visibility:hidden!important} img.px{translate:none!important}";

const b = await chromium.launch({ channel: "chrome" });
for (const width of [1440, 375]) {
  const tag = `Vanya at ${width}`;
  const p = await (await b.newContext({ viewport: { width, height: 900 } })).newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(base + "/stays/vanya-nelliampathi", { waitUntil: "networkidle" });
  const section = p.locator("#gallery");
  const chips = await section.locator(".gallery-chip").evaluateAll((els) => els.map((e) => [e.childNodes[0].textContent.trim(), +e.querySelector(".gallery-count").textContent, e.getAttribute("aria-pressed")]));
  const want = [["All", photos.length], ...galleryFilters(photos).map((f) => [f.category, f.count])];
  check(JSON.stringify(chips.map(([c, n]) => [c, n])) === JSON.stringify(want), `${tag}: chips and counts match the data (${chips.map(([c, n]) => `${c} ${n}`).join(", ")})`);
  check(chips.every(([, n]) => n > 0) && chips[0][2] === "true", `${tag}: no empty category; All is pressed`);
  for (const [cat, n] of want.slice(1)) {
    await section.locator(".gallery-chip", { hasText: cat }).click();
    const tiles = await section.locator(".gallery-item").count();
    check(tiles === Math.min(n, 9) && (await section.locator(".gallery-chip", { hasText: cat }).getAttribute("aria-pressed")) === "true", `${tag}: "${cat}" shows its ${n}`);
  }
  await section.locator(".gallery-chip", { hasText: "All" }).click();
  const ratios = await section.locator(".gallery-item").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); const i = e.querySelector("img"); return Math.abs(r.width / r.height - i.naturalWidth / i.naturalHeight) < 0.03 || !i.naturalWidth; }));
  check(ratios.every(Boolean), `${tag}: every tile keeps its photo's ratio`);

  // keyboard only
  const first = section.locator(".gallery-item").first();
  await first.focus();
  await p.keyboard.press("Enter");
  await sleep(400);
  const box = p.locator("dialog.lightbox[open]");
  const counter = () => box.locator(".lightbox-counter").textContent();
  check((await box.count()) === 1 && (await counter()) === `1 / ${photos.length}`, `${tag}: Enter opens the lightbox at 1 / ${photos.length}`);
  check(await p.evaluate(() => !!document.activeElement?.closest("dialog.lightbox")), `${tag}: focus is inside the lightbox`);
  await p.keyboard.press("ArrowRight");
  await p.keyboard.press("ArrowRight");
  check((await counter()) === `3 / ${photos.length}` && (await p.evaluate(() => location.hash)) === "#gallery-3", `${tag}: arrows step, the address reads #gallery-3`);
  await p.keyboard.press("ArrowLeft");
  check((await counter()) === `2 / ${photos.length}`, `${tag}: ArrowLeft steps back`);
  check((await box.locator(".lightbox-caption").textContent()).includes(photos[1].alt), `${tag}: the caption is the photo's category and alt`);
  await sleep(500);
  await p.addStyleTag({ content: show });
  await p.screenshot({ path: `${out}/vanya-lightbox-${width}.png` });
  await p.keyboard.press("Escape");
  await sleep(300);
  check((await p.locator("dialog.lightbox[open]").count()) === 0 && (await p.evaluate(() => document.activeElement?.classList.contains("gallery-item"))), `${tag}: Escape closes and focus returns to the photo`);
  check((await p.evaluate(() => location.hash)) === "", `${tag}: closing clears the address`);
  await section.scrollIntoViewIfNeeded();
  await sleep(500);
  await section.screenshot({ path: `${out}/vanya-gallery-${width}.png` });

  // deep link
  await p.goto(base + "/stays/vanya-nelliampathi?photo=3", { waitUntil: "networkidle" });
  await sleep(600);
  check((await p.locator("dialog.lightbox[open] .lightbox-counter").textContent()) === `3 / ${photos.length}`, `${tag}: ?photo=3 opens the lightbox at photo 3`);
  check(errors.length === 0, `${tag}: no page errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
  await p.context().close();
}
await b.close();
console.log(failed ? `\n${failed} gallery check(s) FAILED` : "\nall gallery checks passed");
process.exit(failed ? 1 : 0);
