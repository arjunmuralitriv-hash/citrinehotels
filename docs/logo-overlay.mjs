// Logo checks at 2× DPR, desktop (1440) and phone (375) header sizes: before (the PNG's own tagline), after (live Tinos),
// and a difference overlay of the two, plus header crops. Measures the tagline's ink edges in both and fails if any edge
// or the baseline differs by more than 1 CSS px. Usage (Playwright and sharp available): node logo-overlay.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
import sharp from "sharp";
const [out, base = "http://localhost:3100"] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
let failed = 0;
const OLD = ".site-header .logo-tagline{visibility:hidden}.site-header .logo-art{height:100%!important}";
const band = async (png) => {
  const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let l = 1e9, r = -1, t = 1e9, bo = -1;
  const y0 = Math.round(info.height * (73 / 89)); // below the wordmark: the tagline band
  for (let y = y0; y < info.height; y++) for (let x = 0; x < info.width; x++) { const i = (y * info.width + x) * 3; if (data[i] < 128 && data[i + 1] < 128 && data[i + 2] < 128) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); bo = Math.max(bo, y); } }
  return { l: l / 2, r: (r + 1) / 2, top: t / 2, baseline: (bo + 1) / 2 }; // CSS px (2× DPR)
};
for (const [name, viewport] of [["1440", { width: 1440, height: 900 }], ["375", { width: 375, height: 812 }]]) {
  const p = await (await b.newContext({ viewport, deviceScaleFactor: 2 })).newPage();
  await p.goto(base + "/our-team", { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const logo = p.locator(".site-header > .wrap .logo");
  const after = await logo.screenshot({ path: `${out}/after-logo-${name}.png` });
  await p.screenshot({ path: `${out}/after-header-${name}.png`, clip: { x: 0, y: 0, width: viewport.width, height: 72 } });
  const style = await p.addStyleTag({ content: OLD });
  await p.waitForTimeout(100);
  const before = await logo.screenshot({ path: `${out}/before-logo-${name}.png` });
  await p.screenshot({ path: `${out}/before-header-${name}.png`, clip: { x: 0, y: 0, width: viewport.width, height: 72 } });
  await style.evaluate((s) => s.remove());
  await sharp(before).composite([{ input: after, blend: "difference" }]).toFile(`${out}/overlay-difference-${name}.png`);
  await sharp(before).composite([{ input: await sharp(after).ensureAlpha(0.5).png().toBuffer(), blend: "over" }]).toFile(`${out}/overlay-50-${name}.png`);
  const o = await band(before), n = await band(after);
  const d = Object.fromEntries(Object.keys(o).map((k) => [k, +(n[k] - o[k]).toFixed(2)]));
  const ok = Object.values(d).every((v) => Math.abs(v) <= 1);
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: tagline offsets new − PNG (CSS px) ${JSON.stringify(d)}`);
  await p.context().close();
}
await b.close();
process.exit(failed ? 1 : 0);
