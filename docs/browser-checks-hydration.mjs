// No hydration mismatch: loads each page in dev, without and with the review cookie (review mode), and fails on any
// console error that mentions hydration. Run against `next dev`, where React reports mismatches.
// Usage (Playwright available): node browser-checks-hydration.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3103";
const pages = ["/", "/our-team", "/stays/vanya-nelliampathi", "/weddings-and-events"];
let failed = 0;
const b = await chromium.launch({ channel: "chrome" });
for (const review of [false, true]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  if (review) await ctx.addCookies([{ name: "citrine-review", value: "1", url: base }]);
  for (const path of pages) {
    const p = await ctx.newPage();
    const errors = [];
    p.on("console", (m) => m.type() === "error" && /hydrat/i.test(m.text()) && errors.push(m.text().split("\n")[0]));
    p.on("pageerror", (e) => /hydrat/i.test(e.message) && errors.push(e.message.split("\n")[0]));
    await p.goto(base + path, { waitUntil: "networkidle" });
    await p.waitForTimeout(2500);
    const label = `${path}${review ? " (review mode)" : ""}`;
    if (errors.length) failed++;
    console.log(`${errors.length ? "FAIL" : "PASS"} ${label}: ${errors.length ? errors.join(" | ").slice(0, 300) : "no hydration error"}`);
    await p.close();
  }
  await ctx.close();
}
await b.close();
console.log(failed ? `\n${failed} hydration check(s) FAILED` : "\nall hydration checks passed");
process.exit(failed ? 1 : 0);
