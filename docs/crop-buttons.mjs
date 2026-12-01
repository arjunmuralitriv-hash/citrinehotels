// Crops of the primary button in the header and the enquiry dock (the phone bar on phones) and of the closing
// "Not sure yet?" card, at 1440 and 375. Usage (Playwright available): node crop-buttons.mjs <outDir> <prefix> [baseUrl]
import { chromium } from "playwright";
const [out, prefix, base = "http://localhost:3100"] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
const pad = 24;
const crop = async (p, sel, name) => {
  const el = p.locator(sel).first();
  if (!(await el.isVisible().catch(() => false))) return console.log(`${name}: not shown at this width`);
  await el.scrollIntoViewIfNeeded();
  await p.waitForTimeout(500);
  const r = await el.boundingBox();
  const vp = p.viewportSize();
  const clip = { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad) };
  clip.width = Math.min(vp.width - clip.x, r.width + 2 * pad);
  clip.height = Math.min(vp.height - clip.y, r.height + 2 * pad);
  await p.screenshot({ path: `${out}/${prefix}-${name}.png`, clip });
};
for (const [size, viewport] of [["1440", { width: 1440, height: 900 }], ["375", { width: 375, height: 812 }]]) {
  const p = await (await b.newContext({ viewport, reducedMotion: "reduce", deviceScaleFactor: 2 })).newPage();
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await p.waitForTimeout(1000);
  await crop(p, ".site-header > .wrap .btn-primary", `header-button-${size}`);
  await crop(p, ".dock .btn-primary", `dock-button-${size}`);
  if (size === "375") {
    await p.evaluate(() => scrollTo(0, 600));
    await p.waitForTimeout(800);
    await crop(p, ".mbar .btn-primary", `phone-bar-button-${size}`);
  }
  await p.evaluate(() => document.querySelector(".tile-ask").scrollIntoView({ block: "center" }));
  await p.waitForTimeout(800);
  await crop(p, ".tile-ask", `card-${size}`);
  await p.context().close();
}
await b.close();
