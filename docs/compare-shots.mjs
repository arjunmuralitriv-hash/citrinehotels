// Usage: node compare-shots.mjs <outDir> <prefix> [base]
// Homepage hero, index, properties, About and footer, plus Our Team, at 1440 and 375, reduced motion so every section is settled.
import { chromium } from "playwright";
const [out, prefix, base = "http://localhost:3102"] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
const sel = { about: "#intro-title, .intro", bento: "#stays, .places-section", footer: "footer" };
for (const [size, viewport] of [["1440", { width: 1440, height: 900 }], ["375", { width: 375, height: 812 }]]) {
  const p = await (await b.newContext({ viewport, reducedMotion: "reduce" })).newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${out}/${prefix}-home-hero-${size}.png` });
  await p.evaluate(() => scrollTo(0, Math.max(0, (document.querySelector(".places, [role=tablist]")?.getBoundingClientRect().bottom ?? 0) + scrollY - innerHeight + 40)));
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}/${prefix}-home-index-${size}.png` });
  for (const [name, q] of Object.entries(sel)) {
    const el = p.locator(q).first();
    await el.scrollIntoViewIfNeeded();
    await p.evaluate((q) => { const e = document.querySelector(q.split(",")[0]) ?? document.querySelector(q.split(",")[1]); const s = e.closest("section") ?? e; scrollTo(0, s.getBoundingClientRect().top + scrollY - (innerWidth > 1023 ? 200 : 90)); }, q);
    for (let y = 0; y < 3; y++) { await p.mouse.wheel(0, 1); await p.waitForTimeout(200); }
    await p.waitForTimeout(600);
    await p.screenshot({ path: `${out}/${prefix}-home-${name}-${size}.png` });
  }
  await p.goto(base + "/our-team", { waitUntil: "networkidle" });
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${out}/${prefix}-team-${size}.png`, fullPage: true });
  await p.context().close();
}
await b.close();
