// docs/site-rules.md "No overlap": runs docs/no-overlap.js on the pages that list places, at every width from a small phone to a
// wide desktop, first as the data stands and then with every list doubled and one long name (places a CMS adds later).
// Exits non-zero on any overlap. Usage (Playwright available): node docs/browser-checks-overlap.mjs [baseUrl]
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const base = process.argv[2] ?? "http://localhost:3100";
const script = readFileSync(new URL("./no-overlap.js", import.meta.url), "utf8");
const widths = [320, 390, 768, 1024, 1152, 1280, 1440, 1920];
let failed = 0;

const browser = await chromium.launch({ channel: "chrome" });
// every stay page: each is built from data a CMS will edit
for (const path of ["/", "/stays/vanya-nelliampathi", "/stays/lotus-desaru-beach-resort", "/stays/torres-de-selma-catalonia", "/stays/wave-water-front-resort-wayanad", "/stays/hondaafushi-island-resort", "/stays/filitheyo-island-resort", "/stays/medhufushi-island-resort", "/stays/canareef-resort-maldives", "/stays/neelagiri-heritage-calicut", "/stays/le-crown-hotel-vagamon", "/stays/mango-lantern-kollam", "/stays/amritha-heritage-thiruvananthapuram", "/stays/vishram-village-varkala", "/weddings-and-events", "/offers", "/holidays", "/our-team", "/our-team/prasad-manjali", "/our-team/anju", "/our-story", "/partner-with-us", "/contact", "/privacy", "/cookies", "/cookie-settings"]) {
  for (const width of widths) {
    for (const stress of [false, true]) {
      // reduced motion: every section shows at once, instead of fading in on scroll (hidden text cannot be checked)
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      await page.goto(base + path, { waitUntil: "load" });
      await page.addScriptTag({ content: script });
      // open the Stays menu so its list is laid out
      await page.evaluate(() => document.querySelectorAll(".stays-panel").forEach((p) => p.closest("details")?.setAttribute("open", "")));
      await page.waitForTimeout(400);
      const hits = await page.evaluate((s) => [...(s ? [] : window.noOffscreen()), ...window.noOverlap({ stress: s })], stress);
      const label = `${path} @ ${width}px${stress ? " (doubled, long name)" : ""}`;
      console.log(`${hits.length ? "FAIL" : "PASS"} ${label}${hits.length ? "\n  " + hits.join("\n  ") : ""}`);
      if (hits.length) failed++;
      await page.close();
    }
  }
}
await browser.close();
console.log(failed ? `\n${failed} overlap check(s) FAILED` : "\nno overlaps");
process.exit(failed ? 1 : 0);
