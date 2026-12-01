// Our Team page checks and screenshots. Usage (Playwright installed elsewhere): node browser-checks-team.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
const URL = (process.argv[3] ?? "http://localhost:3100") + "/our-team";
const out = process.argv[2];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
const browser = await chromium.launch({ channel: "chrome" });
const watch = (p, tag) => {
  p.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(`${tag}: ${m.text()}`));
  p.on("pageerror", (e) => errors.push(`${tag} pageerror: ${e.message}`));
};

{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  watch(p, "desktop");
  await p.goto(URL, { waitUntil: "load" });
  await sleep(250);
  await p.screenshot({ path: `${out}/40-team-first-frame.png` });
  await sleep(2000);
  await p.screenshot({ path: `${out}/41-team.png` });
  await p.screenshot({ path: `${out}/42-team-full.png`, fullPage: true });
  console.log("header solid at top:", await p.evaluate(() => !document.querySelector(".site-header").classList.contains("is-overlay")));
  console.log("people:", await p.locator(".team-grid h3").allInnerTexts());
  console.log("bios rendered:", await p.locator(".team-grid li p.text-body-sm").count());
  // keyboard: the Our Story disclosure
  await p.locator(".nav-more summary").focus();
  await p.keyboard.press("Enter");
  await sleep(200);
  console.log("disclosure open:", await p.evaluate(() => document.querySelector(".nav-more").open), "| Our Team aria-current:", await p.locator('.nav-more a[href="/our-team"]').getAttribute("aria-current"));
  await p.screenshot({ path: `${out}/43-team-nav-disclosure.png` });
  await p.keyboard.press("Escape");
  console.log("closed by Esc:", await p.evaluate(() => !document.querySelector(".nav-more").open), "| focus on summary:", await p.evaluate(() => document.activeElement?.tagName));
  await p.getByRole("link", { name: "Plan your stay" }).first().click();
  await sleep(500);
  console.log("enquiry sheet opens on this page:", await p.evaluate(() => document.querySelector("dialog.sheet[aria-labelledby]").open));
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  watch(p, "mobile");
  await p.goto(URL, { waitUntil: "load" });
  await sleep(2000);
  await p.screenshot({ path: `${out}/44-team-mobile.png` });
  console.log("mobile overflow-x:", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await p.getByRole("link", { name: "Menu" }).click();
  await sleep(500);
  await p.screenshot({ path: `${out}/45-team-mobile-menu.png` });
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(URL, { waitUntil: "load" });
  console.log("no-js people visible:", await p.locator(".team-grid li").first().isVisible());
  await p.screenshot({ path: `${out}/46-team-no-js.png` });
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(URL.replace("/our-team", "/"), { waitUntil: "load" });
  await p.evaluate(() => document.getElementById("site-footer").scrollIntoView());
  console.log("footer links Our Team:", await p.locator('#site-footer a[href="/our-team"]').count());
  await ctx.close();
}
console.log("console errors/warnings:", errors.length ? errors.join("\n") : "none");
await browser.close();
