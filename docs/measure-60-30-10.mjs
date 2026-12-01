// Measures the 60-30-10 colour split of a page from a full-page screenshot, photographs masked out.
// 60 = white (surface-page); 30 = everything neutral (blush bands, footer, ink text, borders, ink-900 band);
// 10 = the brand ramp (saturated pink, orange, amber pixels). Reduced motion, so every section is in its final state.
// Usage (Playwright and sharp available): node measure-60-30-10.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
import sharp from "sharp";
const out = process.argv[2];
const base = process.argv[3] ?? "http://localhost:3100";
const browser = await chromium.launch({ channel: "chrome" });

function classify(r, g, b) {
  if (r >= 250 && g >= 250 && b >= 250) return 0; // white
  const max = Math.max(r, g, b), min = Math.min(r, g, b), s = max ? (max - min) / max : 0;
  let h = 0;
  if (max !== min) {
    if (max === r) h = ((g - b) / (max - min)) * 60;
    else if (max === g) h = ((b - r) / (max - min) + 2) * 60;
    else h = ((r - g) / (max - min) + 4) * 60;
    if (h < 0) h += 360;
  }
  if (s > 0.45 && max > 90 && (h >= 320 || h <= 50)) return 2; // brand: pink → orange → amber
  return 1; // neutral
}

for (const [name, path, width] of [["home", "/", 1440], ["our-team", "/our-team", 1440], ["home-mobile", "/", 390], ["our-team-mobile", "/our-team", 390]]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(base + path, { waitUntil: "networkidle" });
  // Scroll through once so lazy images load before the full-page shot, then back to the top.
  for (let y = 0; y < (await p.evaluate(() => document.body.scrollHeight)); y += 600) {
    await p.evaluate((v) => window.scrollTo(0, v), y);
    await p.waitForTimeout(120);
  }
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForLoadState("networkidle");
  await p.waitForTimeout(800);
  const photos = await p.evaluate(() =>
    [...document.querySelectorAll("img, .hero-frame")]
      .filter((el) => !el.closest(".logo"))
      .map((el) => { const r = el.getBoundingClientRect(); return [r.left, r.top + scrollY, r.right, r.bottom + scrollY]; }),
  );
  const file = `${out}/60-30-10-${name}.png`;
  await p.screenshot({ path: file, fullPage: true });
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const counts = [0, 0, 0];
  const inPhoto = (x, y) => photos.some(([l, t, r, b]) => x >= l && x < r && y >= t && y < b);
  for (let y = 0; y < info.height; y += 2)
    for (let x = 0; x < info.width; x += 2) {
      if (inPhoto(x, y)) continue;
      const i = (y * info.width + x) * 3;
      counts[classify(data[i], data[i + 1], data[i + 2])]++;
    }
  const total = counts.reduce((a, b) => a + b, 0);
  const pct = counts.map((c) => ((c / total) * 100).toFixed(1));
  console.log(`${name}: white ${pct[0]} % · neutral ${pct[1]} % · brand ${pct[2]} %  (${total} sampled px, photos excluded)`);
  await ctx.close();
}
await browser.close();
