// docs/site-rules.md "Colour and glass": every colour the browser actually paints in the interface is white, a neutral grey or ink.
// Reads the computed colour, background, border, outline, shadow and gradient colours of every element on both pages
// (photographs and the raster logo are content and are skipped), at 1440 and 375, plus hover on the actions.
// Exits non-zero on failure. Usage (Playwright available): node browser-checks-neutral.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3100";
let failed = 0;

const scan = (p) =>
  p.evaluate(() => {
    const props = ["color", "background-color", "border-top-color", "border-bottom-color", "border-left-color", "border-right-color", "outline-color", "box-shadow", "background-image", "text-decoration-color", "fill", "stroke"];
    const hits = new Map();
    for (const el of document.querySelectorAll("body *")) {
      if (el.closest("img, picture, .logo, svg filter")) continue;
      const cs = getComputedStyle(el);
      for (const prop of props) {
        const v = cs.getPropertyValue(prop);
        for (const m of v.matchAll(/rgba?\(([^)]+)\)|color\(srgb ([^)]+)\)/g)) {
          const parts = (m[1] ?? m[2]).split(/[\s,/]+/).filter(Boolean).map(Number);
          let [r, g, b, a = 1] = parts;
          if (m[2]) [r, g, b] = [r * 255, g * 255, b * 255];
          if (a === 0) continue;
          if (Math.max(r, g, b) - Math.min(r, g, b) > 3) {
            const key = `${prop}: ${m[0]}`;
            if (!hits.has(key)) hits.set(key, `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
          }
        }
      }
    }
    return [...hits].map(([k, el]) => `${k} on ${el}`);
  });

const browser = await chromium.launch({ channel: "chrome" });
for (const path of ["/", "/our-team", "/stays/vanya-nelliampathi"])
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const p = await (await browser.newContext({ viewport })).newPage();
    await p.goto(base + path, { waitUntil: "networkidle" });
    await p.waitForTimeout(800);
    const hits = await scan(p);
    // hover each kind of action once, so hover states are scanned too
    for (const sel of [".btn-primary", ".btn-secondary", ".icon-btn", ".text-link", ".nav-link", ".tab"]) {
      const el = p.locator(`${sel}:visible`).first();
      if (await el.count()) {
        await el.hover().catch(() => {});
        await p.waitForTimeout(250);
        hits.push(...(await scan(p)));
      }
    }
    const unique = [...new Set(hits)];
    if (unique.length) failed++;
    console.log(`${unique.length ? "FAIL" : "PASS"} ${path} at ${viewport.width}: ${unique.length ? unique.join(" | ") : "every painted UI colour is neutral"}`);
    await p.context().close();
  }
await browser.close();
console.log(failed ? `\n${failed} neutral-colour check(s) FAILED` : "\nall neutral-colour checks passed");
process.exit(failed ? 1 : 0);
