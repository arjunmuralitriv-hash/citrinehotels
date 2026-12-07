// Reviews section (components/reviews) at 1440 and 375 on the homepage: no request to any YouTube host and no player
// before a click (posters come through /_next/image); a click opens the dialog with the youtube-nocookie player
// (autoplay, playsinline, rel=0) and focus inside; the hero holds its slide while it is open; Escape and a backdrop click
// close it, remove the player and return focus to the card. The Google part is hidden without GOOGLE_PLACES_API_KEY, and
// a property with no videos and no Google data has no Reviews section. Writes the dialog open at both sizes to <outDir>.
// Usage (Playwright available): node browser-checks-reviews.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
const [out, base = "http://localhost:3100"] = process.argv.slice(2);
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const yt = /(^|\.)(youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com)$/;

const b = await chromium.launch({ channel: "chrome" });
for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
  const tag = `home at ${viewport.width}`;
  const p = await (await b.newContext({ viewport })).newPage();
  const hits = [];
  const errors = [];
  p.on("request", (r) => yt.test(new URL(r.url()).hostname) && hits.push(r.url()));
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  const card = p.locator(".video-poster").first();
  await card.scrollIntoViewIfNeeded();
  await sleep(1500);
  check(hits.length === 0, `${tag}: no request to a YouTube host before a click${hits.length ? ` (${hits[0]})` : ""}`);
  check((await p.locator("iframe").count()) === 0, `${tag}: no player in the page before a click`);
  check(new URL(await p.locator(".video-poster img").first().getAttribute("src"), base).pathname === "/_next/image", `${tag}: the poster comes through the site's image optimiser`);
  check((await p.locator(".video-card").first().textContent()).includes("Film"), `${tag}: Vishram's film is labelled Film`);

  const slide = () => p.evaluate(() => document.querySelector("[role=tab][aria-selected=true]")?.textContent);
  const before = await slide();
  await card.click();
  await sleep(400);
  const dlg = p.locator("dialog.video-dialog[open]");
  check((await dlg.count()) === 1, `${tag}: a click opens the video dialog`);
  const src = await dlg.locator("iframe").getAttribute("src");
  check(/^https:\/\/www\.youtube-nocookie\.com\/embed\/aVQPpfvgCV8\?/.test(src) && /autoplay=1/.test(src) && /playsinline=1/.test(src) && /rel=0/.test(src), `${tag}: player from youtube-nocookie with autoplay (${src})`);
  check(await p.evaluate(() => !!document.activeElement?.closest("dialog.video-dialog")), `${tag}: focus moves into the dialog`);
  await sleep(viewport.width === 1440 ? 7500 : 2500);
  if (viewport.width === 1440) check((await slide()) === before, `${tag}: the hero holds its slide while the video is open (${before})`);
  await p.screenshot({ path: `${out}/video-dialog-${viewport.width}.png` });
  await p.keyboard.press("Escape");
  await sleep(300);
  check((await p.locator("dialog.video-dialog[open]").count()) === 0 && (await p.locator("iframe").count()) === 0, `${tag}: Escape closes the dialog and removes the player`);
  check(await p.evaluate(() => document.activeElement?.classList.contains("video-poster")), `${tag}: focus returns to the card`);
  await card.click();
  await sleep(400);
  await p.mouse.click(4, viewport.height - 4); // the backdrop
  await sleep(300);
  check((await p.locator("dialog.video-dialog[open]").count()) === 0, `${tag}: a backdrop click closes the dialog`);
  check((await p.locator(".google-credit").count()) === 0, `${tag}: no Google part without a key`);
  check(errors.length === 0, `${tag}: no page errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
  await p.context().close();
}

{
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })).newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.locator(".video-poster").first().click();
  await sleep(300);
  check((await p.evaluate(() => getComputedStyle(document.querySelector("dialog.video-dialog")).animationName)) === "none", "reduced motion: the dialog opens without the zoom");
  await p.context().close();
}

{
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto(base + "/stays/anubhav-resort-munnar", { waitUntil: "networkidle" });
  check((await p.locator("#reviews-title").count()) === 0, "Anubhav (no videos, no Place ID): no Reviews section");
  await p.context().close();
}
await b.close();
console.log(failed ? `\n${failed} review check(s) FAILED` : "\nall review checks passed");
process.exit(failed ? 1 : 0);
