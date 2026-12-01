import { chromium } from "playwright";
const [out, base] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
for (const width of [1440, 900, 375]) {
  const p = await (await b.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 })).newPage();
  await p.goto(base + "/stays/vanya-nelliampathi", { waitUntil: "networkidle" });
  const s = p.locator("section:has(#rooms-title)");
  await s.scrollIntoViewIfNeeded();
  for (let y = 0; y < 6000; y += 300) { await p.mouse.wheel(0, 300); await new Promise(r => setTimeout(r, 80)); }
  await new Promise(r => setTimeout(r, 1200));
  // for the capture only: every reveal shown, the sticky header and dock out of the way
  await p.addStyleTag({ content: ".sr{opacity:1!important;transform:none!important;clip-path:none!important} .site-header,.mbar{visibility:hidden!important} img.px{translate:none!important}" });
  await new Promise(r => setTimeout(r, 300));
  await s.screenshot({ path: `${out}/vanya-rooms-${width}.png` });
  console.log(width, await p.evaluate(() => [...document.querySelectorAll(".room-photo")].map(e => Math.round(e.getBoundingClientRect().width)).join(",")));
}
await b.close();
