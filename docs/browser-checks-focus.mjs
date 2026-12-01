// WCAG 2.2 Focus Not Obscured: tab through the page below the hero and measure how much of each focused element sits under
// the glass header plus the docked enquiry bar at the top. Usage (Playwright available): node browser-checks-focus.mjs [baseUrl/]
import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome" });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto(process.argv[2] ?? "http://localhost:3100/", { waitUntil: "load" });
await p.evaluate(() => window.scrollTo(0, document.getElementById("stays").offsetTop - 300));
await new Promise((r) => setTimeout(r, 1500));
await p.locator("#places-title").click(); // start the tab order in the properties section
let worst = 0, n = 0, worstEl = "";
for (let i = 0; i < 80; i++) {
  await p.keyboard.press("Tab");
  await new Promise((r) => setTimeout(r, 150));
  const r = await p.evaluate(() => {
    const wrap = document.querySelector(".dock-wrap"), header = document.querySelector(".site-header"), a = document.activeElement;
    if (!wrap?.classList.contains("is-docked") || wrap.contains(a) || header.contains(a) || a === document.body) return null;
    const cover = Math.max(header.getBoundingClientRect().bottom, wrap.querySelector(".dock").getBoundingClientRect().bottom);
    const ar = a.getBoundingClientRect();
    return { share: Math.max(0, Math.min(ar.bottom, cover) - ar.top) / ar.height, el: a.tagName + " " + (a.textContent ?? "").trim().slice(0, 30) };
  });
  if (r) { n++; if (r.share > worst) [worst, worstEl] = [r.share, r.el]; }
}
console.log(`focus checks with the bar docked: ${n}, worst share of a focused element under the header and bar: ${(worst * 100).toFixed(0)}%${worst ? ` (${worstEl})` : ""}`);
await b.close();
process.exit(n && worst === 0 ? 0 : 1);
