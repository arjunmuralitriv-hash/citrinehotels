// Client: never two "Plan your stay" on screen at once; on the event pages the same holds for each page's primary
// ("Plan your event", "Plan your wedding", "Send your brief" as a primary button). On each page, at 1440 and 375, at the top, mid-page and lower down
// (the enquiry bar docked on desktop), count visible buttons/links reading "Plan your stay" inside the viewport.
// Fails if any position shows more than one. Usage (Playwright available): node browser-checks-one-plan.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3100";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
const count = (p) =>
  p.evaluate(() =>
    [...document.querySelectorAll("a, button")].filter((el) => {
      const t = el.textContent.trim();
      const primary = ["Plan your stay", "Plan your event", "Plan your wedding"].includes(t) || (t === "Send your brief" && el.classList.contains("btn-primary"));
      if (!primary || el.closest("dialog:not([open])")) return false;
      const cs = getComputedStyle(el), r = el.getBoundingClientRect();
      return cs.visibility === "visible" && +cs.opacity > 0.1 && r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight;
    }).length,
  );
const b = await chromium.launch({ channel: "chrome" });
for (const path of ["/", "/our-team", "/stays/vanya-nelliampathi", "/weddings-and-events", "/weddings-and-events/weddings", "/weddings-and-events/meetings"])
  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 812 }]) {
    const p = await (await b.newContext({ viewport })).newPage();
    await p.goto(base + path, { waitUntil: "networkidle" });
    await sleep(1200);
    const height = await p.evaluate(() => document.body.scrollHeight - innerHeight);
    const counts = [];
    for (const [label, y] of [["top", 0], ["mid-page", height * 0.45], ["lower", height * 0.75]]) {
      await p.evaluate((v) => scrollTo(0, v), y);
      await sleep(700);
      counts.push(`${label} ${await count(p)}`);
    }
    const over = counts.some((c) => +c.split(" ").pop() > 1);
    if (over) failed++;
    console.log(`${over ? "FAIL" : "PASS"} ${path} at ${viewport.width}: ${counts.join(", ")}`);
    await p.context().close();
  }
await b.close();
console.log(failed ? `\n${failed} one-plan check(s) FAILED` : "\nnever more than one \"Plan your stay\" on screen");
process.exit(failed ? 1 : 0);
