// Footer screenshots at 1440, 900 and 375. Usage: node footer-shots.mjs <outDir> <prefix> [baseUrl]
import { chromium } from "playwright";
const [out, prefix, base = "http://localhost:3102"] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
for (const width of [1440, 900, 375]) {
  const p = await (await b.newContext({ viewport: { width, height: 900 } })).newPage();
  await p.goto(base + "/our-team", { waitUntil: "networkidle" });
  await p.addStyleTag({ content: ".sr{opacity:1!important;transform:none!important;clip-path:none!important} .site-header,.mbar{visibility:hidden!important}" });
  const f = p.locator("footer").last();
  await f.scrollIntoViewIfNeeded();
  await new Promise((r) => setTimeout(r, 600));
  await f.screenshot({ path: `${out}/${prefix}-${width}.png` });
}
await b.close();
