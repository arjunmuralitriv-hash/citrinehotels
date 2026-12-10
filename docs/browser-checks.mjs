// Browser checks and screenshots for the Citrine homepage. Usage: node browser-checks.mjs <outDir> [baseUrl/]
import { chromium } from "playwright";
const URL = process.argv[3] ?? "http://localhost:3100/";
const out = process.argv[2];
const log = (...a) => console.log(...a);
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
const watch = (page, tag) => {
  page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(`${tag} ${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`${tag} pageerror: ${e.message}`));
  page.on("response", (r) => r.status() >= 400 && errors.push(`${tag} ${r.status()} ${r.url()}`));
};
const shot = (page, name) => page.screenshot({ path: `${out}/${name}.png` });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const eyebrow = (page) => page.evaluate(() => document.querySelector(".hero-place span:last-child")?.textContent);
const selected = (page) => page.evaluate(() => document.querySelector('[role=tab][aria-selected=true]')?.textContent);
const scrollToId = async (page, sel, extra = 0) => {
  await page.evaluate(([s, e]) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 88 + e); }, [sel, extra]);
  await sleep(1400);
};

// ---------- desktop 1440 × 900 ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  watch(page, "desktop");
  await page.goto(URL, { waitUntil: "load" });
  await sleep(250);
  await shot(page, "01-hero-first-frame");
  await sleep(2800);
  await shot(page, "02-hero-settled");
  log("t≈3s eyebrow:", await eyebrow(page), "| selected:", await selected(page));
  await sleep(8000);
  log("t≈11s eyebrow:", await eyebrow(page), "| selected:", await selected(page), "(expect one auto-advance)");
  // Look at the page after an advance, not only before one: the stacking defect only showed from the first advance.
  await shot(page, "02b-hero-after-advance");

  // keyboard: switcher and Pause
  await page.locator('[role=tab][aria-selected=true]').focus();
  await page.keyboard.press("ArrowRight");
  await sleep(900);
  log("ArrowRight →", await selected(page), "| focused:", await page.evaluate(() => document.activeElement?.textContent), "| eyebrow:", await eyebrow(page));
  log("pause label after manual choice:", await page.locator(".pause-btn").getAttribute("aria-label"));
  await page.keyboard.press("End");
  await sleep(300);
  log("End →", await selected(page));
  await page.keyboard.press("Home");
  await sleep(1200);
  log("Home →", await selected(page));
  await page.locator(".pause-btn").focus();
  await page.keyboard.press("Enter");
  log("after Enter on Pause:", await page.locator(".pause-btn").getAttribute("aria-label"));
  await page.keyboard.press("Enter");
  log("after second Enter:", await page.locator(".pause-btn").getAttribute("aria-label"));
  await page.locator("body").click({ position: { x: 5, y: 300 } }).catch(() => {});

  // scroll hand-off with real wheel input (Lenis)
  await page.mouse.move(720, 450);
  for (let i = 0; i < 2; i++) { await page.mouse.wheel(0, 100); await sleep(120); }
  await sleep(900);
  const st = await page.evaluate(() => ({ y: scrollY, solid: document.querySelector(".site-header").classList.contains("is-solid"), photo: document.querySelector(".hero-media").style.transform, copy: getComputedStyle(document.querySelector(".hero-copy")).opacity }));
  log("mid-scroll:", JSON.stringify(st));
  await shot(page, "03-hero-mid-scroll");
  for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 120); await sleep(120); }
  await sleep(1200);
  log("after half hero:", JSON.stringify(await page.evaluate(() => ({ y: scrollY, photo: document.querySelector(".hero-media").style.transform, docked: document.querySelector(".dock-wrap").classList.contains("is-docked"), headerHidden: document.documentElement.classList.contains("header-hidden") }))));
  await shot(page, "04-hero-scrolled-with-dock");

  const sections = [["#intro-title", "05-intro", -200], ["#stays", "06-places"], ["#ways-title", "08-ways-to-stay", -100], ["#feature-title", "09-one-place-up-close", -300], ["#proof-title", "10-proof", -100], ["#plan-your-stay", "11-plan-your-stay"], ["#journal-title", "12-journal", -100], ["#site-footer", "13-footer"]];
  for (const [sel, name, extra] of sections) {
    await scrollToId(page, sel, extra ?? 0);
    await shot(page, name);
  }
  log("dock at footer still docked:", await page.evaluate(() => document.querySelector(".dock-wrap").classList.contains("is-docked")));

  // filter
  await scrollToId(page, "#stays");
  await page.locator("#places-kind").click();
  await page.getByRole("option", { name: "Hills", exact: true }).click();
  await sleep(300);
  log("Hills filter visible tiles:", await page.evaluate(() => [...document.querySelectorAll(".bento > li[data-slug]")].filter((l) => getComputedStyle(l).display !== "none").length));
  await shot(page, "06b-places-filtered");
  await page.locator("#places-kind").click();
  await page.getByRole("option", { name: "Any landscape", exact: true }).click();

  // enquiry sheet from the nav
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(800);
  await page.locator(".dock").getByRole("button", { name: "Plan your stay" }).click(); // the header hides its own while the dock shows
  await sleep(600);
  log("sheet open:", await page.evaluate(() => document.querySelector("dialog.sheet[aria-labelledby]")?.open), "| property prefilled:", await page.locator("dialog[open] select[name=property]").inputValue());
  await shot(page, "14-enquiry-sheet");
  await page.locator("dialog[open]").getByRole("button", { name: "Send enquiry" }).click();
  await sleep(400);
  log("summary focused:", await page.evaluate(() => document.activeElement?.getAttribute("role")), "| errors:", await page.locator("dialog[open] .field-error").count());
  await shot(page, "15-enquiry-errors");
  await page.locator("dialog[open] input[name=name]").fill("Test Guest");
  await page.locator("dialog[open] input[name=mobile]").fill("+91 98765 43210");
  await page.locator("dialog[open]").getByRole("button", { name: "Send enquiry" }).click();
  await sleep(600);
  log("result:", await page.locator("dialog[open] [role=status]").innerText().catch(() => "none"));
  await shot(page, "16-enquiry-not-connected");
  await page.keyboard.press("Escape");
  await sleep(300);
  log("sheet closed by Esc:", await page.evaluate(() => !document.querySelector("dialog.sheet[aria-labelledby]").open));
  await ctx.close();
}

// ---------- phone 390 × 844 ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  watch(page, "mobile");
  await page.goto(URL, { waitUntil: "load" });
  await sleep(3000);
  await shot(page, "20-mobile-hero");
  log("mobile overflow-x:", await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await page.getByRole("link", { name: "Menu" }).click();
  await sleep(500);
  log("menu open:", await page.evaluate(() => document.getElementById("site-menu").open));
  await shot(page, "21-mobile-menu");
  await page.keyboard.press("Escape");
  await sleep(300);
  await page.evaluate(() => window.scrollTo(0, 120));
  await sleep(1200);
  log("mobile bar shown:", await page.evaluate(() => document.querySelector(".mbar").classList.contains("is-shown")), "| solid:", await page.evaluate(() => document.querySelector(".site-header").classList.contains("is-solid")));
  await shot(page, "22-mobile-scrolled-bar");
  await page.locator(".mbar").getByRole("button", { name: "Plan your stay" }).click();
  await sleep(600);
  await shot(page, "23-mobile-enquiry-sheet");
  await page.keyboard.press("Escape");
  await page.evaluate(() => document.querySelector("#stays").scrollIntoView());
  await sleep(1000);
  await shot(page, "24-mobile-places");
  await ctx.close();
}

// ---------- reduced motion ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  watch(page, "reduced");
  await page.goto(URL, { waitUntil: "load" });
  await sleep(300);
  await shot(page, "30-reduced-motion-first-frame");
  const s1 = await selected(page);
  await sleep(8000);
  log("reduced: pause button present:", await page.locator(".pause-btn").count(), "| still on", s1, "→", await selected(page), "| lenis:", await page.evaluate(() => document.documentElement.classList.contains("lenis")));
  await page.getByRole("tab", { name: "Munnar" }).click();
  await sleep(500);
  log("reduced: switched to", await eyebrow(page));
  await ctx.close();
}

// ---------- JavaScript disabled ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "load" });
  await sleep(300);
  await shot(page, "31-no-js-hero");
  log("no-js: display line visible:", await page.locator(".hero-title").isVisible(), "| place line opacity:", await page.evaluate(() => getComputedStyle(document.querySelector(".hero-place")).opacity));
  await page.evaluate(() => document.querySelector("#plan-your-stay").scrollIntoView());
  await shot(page, "32-no-js-plan-your-stay");
  await ctx.close();
}

log("\nconsole errors/warnings:", errors.length ? "\n" + errors.join("\n") : "none");
await browser.close();
