import { chromium } from "playwright";
const out = process.argv[2];
const b = await chromium.launch({ channel: "chrome" });
for (const [size, viewport] of [["1440", { width: 1440, height: 900 }], ["375", { width: 375, height: 812 }]]) {
  const p = await (await b.newContext({ viewport, reducedMotion: "reduce" })).newPage();
  await p.goto("http://localhost:3102/stays/vanya-nelliampathi", { waitUntil: "networkidle" });
  for (let y = 0; y < (await p.evaluate(() => document.body.scrollHeight)); y += 600) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(100); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
  await p.screenshot({ path: `${out}/vanya-hero-${size}.png` });
  await p.screenshot({ path: `${out}/vanya-full-${size}.png`, fullPage: true });
  await p.context().close();
}
await b.close();
