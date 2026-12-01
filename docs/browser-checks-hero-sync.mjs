// The hero's caption, index and link must change with the photo: a still frame may never pair one property's photo with
// another's name. With images slowed down (slow network), switch places by click and by the auto-advance, and sample every
// 40 ms which slide dominates the frame (the topmost slide at ≥ 60 % opacity, else the one under it) against the selected
// tab and the place line. Exits non-zero on any mismatch. Usage (Playwright available): node browser-checks-hero-sync.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3100";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;

const sample = (p) =>
  p.evaluate(() => {
    const slides = [...document.querySelectorAll("[data-slide]")].map((s) => ({ i: +s.dataset.slide, z: +(s.style.zIndex || 0), o: +getComputedStyle(s).opacity }));
    slides.sort((a, b) => b.z - a.z);
    const visible = slides.filter((s) => s.o > 0);
    const shown = visible[0] && (visible[0].o >= 0.6 || visible.length === 1) ? visible[0].i : visible[1]?.i ?? visible[0]?.i;
    const midFade = visible[0] && visible[0].o > 0.05 && visible[0].o < 0.95; // a dissolve: both photos on screen
    const tab = [...document.querySelectorAll("[role=tab]")].findIndex((t) => t.getAttribute("aria-selected") === "true");
    const caption = document.querySelector(".hero-place span:last-child")?.textContent ?? "";
    return { shown, midFade, tab, caption };
  });

const browser = await chromium.launch({ channel: "chrome" });
for (const [size, viewport] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport });
  const p = await ctx.newPage();
  const names = await (async () => {
    await p.goto(base + "/", { waitUntil: "load" });
    return p.evaluate(() => [...document.querySelectorAll("[role=tab]")].map((t) => t.getAttribute("aria-label").split(",")[0]));
  })();
  // slow images only, so each photo arrives late (the case the client caught)
  await p.route(/\/_next\/image/, async (route) => { await sleep(1200); await route.continue(); });
  await p.goto(base + "/", { waitUntil: "load" });
  await sleep(1500);
  let bad = 0, samples = 0;
  const watch = async (ms) => {
    for (let t = 0; t < ms; t += 40) {
      const s = await sample(p);
      samples++;
      if (!s.midFade && s.shown !== undefined && (s.tab !== s.shown || !s.caption.startsWith(names[s.shown]))) {
        bad++;
        if (bad <= 3) console.log(`  ${size}: photo ${names[s.shown]} shown with tab ${names[s.tab]} and caption "${s.caption.slice(0, 40)}"`);
      }
      await sleep(40);
    }
  };
  for (const name of ["Munnar", "Kollam", "Varkala"]) {
    await p.getByRole("tab", { name }).click();
    await watch(3000);
  }
  await p.getByRole("button", { name: /Play the slideshow/ }).click(); // the auto-advance, once
  await watch(9000);
  if (bad) failed++;
  console.log(`${bad ? "FAIL" : "PASS"} ${size}: ${samples} frames sampled, ${bad} paired a photo with another property's name`);
  await ctx.close();
}
await browser.close();
console.log(failed ? "\nhero sync check FAILED" : "\nall hero sync checks passed");
process.exit(failed ? 1 : 0);
