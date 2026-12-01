// Contrast of the white hero headline over every slide: with the copy hidden, take the pixels behind the headline's box
// (the photo plus the scrim) and report white's contrast against the brightest 5 %, at 1440 and 375.
// Exits non-zero if any slide is under 4.5:1. Usage (Playwright and sharp available): node hero-headline-contrast.mjs [baseUrl]
import { chromium } from "playwright";
import sharp from "sharp";
const base = process.argv[2] ?? "http://localhost:3100";
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const b = await chromium.launch({ channel: "chrome" });
let min = Infinity, worst = "";
for (const [size, viewport] of [["1440", { width: 1440, height: 900 }], ["375", { width: 375, height: 812 }]]) {
  const p = await (await b.newContext({ viewport, reducedMotion: "reduce" })).newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const slugs = await p.evaluate(() => [...document.querySelectorAll("[role=tab]")].map((t) => t.id.replace("hero-tab-", "")));
  const row = [];
  for (const slug of slugs) {
    await p.evaluate((s) => document.getElementById(`hero-tab-${s}`).click(), slug);
    await p.waitForTimeout(900);
    const box = await p.evaluate(() => { const r = document.querySelector(".hero-title").getBoundingClientRect(); return { x: Math.max(0, Math.round(r.x)), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) }; });
    const tag = await p.addStyleTag({ content: ".hero-copy, .hero-foot { visibility: hidden !important }" });
    const png = await p.screenshot({ clip: box });
    await tag.evaluate((s) => s.remove());
    const { data } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const L = [];
    for (let i = 0; i < data.length; i += 3) L.push(0.2126 * lin(data[i]) + 0.7152 * lin(data[i + 1]) + 0.0722 * lin(data[i + 2]));
    L.sort((a, c) => a - c);
    const ratio = 1.05 / (L[Math.floor(L.length * 0.95)] + 0.05);
    if (ratio < min) [min, worst] = [ratio, `${slug} at ${size}`];
    row.push(`${slug.split("-")[0]} ${ratio.toFixed(1)}`);
  }
  console.log(`${size}: ${row.join(", ")}`);
  await p.context().close();
}
await b.close();
console.log(`minimum ${min.toFixed(2)}:1 (${worst})`);
process.exit(min >= 4.5 ? 0 : 1);
