// Header and mobile menu: on every page, each link in the main nav (desktop, the Stays panel and the mobile menu)
// answers 200, or is an anchor on the page. Usage: node browser-checks-nav.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3100";
const pages = ["/", "/our-team", "/weddings-and-events", "/weddings-and-events/weddings", "/weddings-and-events/meetings", "/stays/vanya-nelliampathi"];
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; if (!ok || process.env.VERBOSE) console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const seen = new Map();
for (const path of pages) {
  await p.goto(base + path, { waitUntil: "domcontentloaded" });
  const hrefs = await p.$$eval('header nav[aria-label="Main"] a, #site-menu nav a, .stays-panel a', (as) => as.map((a) => a.getAttribute("href")));
  check(hrefs.length > 0, `${path}: nav has links`);
  for (const h of hrefs) {
    if (h.startsWith("#")) { check(await p.locator(h).count() === 1, `${path}: ${h} is on the page`); continue; }
    if (!seen.has(h)) seen.set(h, (await fetch(new URL(h, base))).status);
    check(seen.get(h) === 200, `${path}: ${h} answers ${seen.get(h)}`);
  }
  const labels = await p.$$eval('#site-menu nav > ul > li > :first-child', (els) => els.map((e) => e.textContent.trim()));
  check(JSON.stringify(labels) === JSON.stringify(["Stays", "Weddings & Events", "Our Story", "Contact"]), `${path}: menu labels ${labels}`);
}
await b.close();
console.log(failed ? `\n${failed} nav check(s) FAILED` : `\nall nav checks passed (${seen.size} distinct pages linked)`);
process.exit(failed ? 1 : 0);
