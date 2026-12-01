// Regression check for the hero stacking defect: after two auto-advances and after a manual switch, the headline,
// a place tab and the Pause button must be the topmost elements at their own positions, and the scrim must sit over
// the photo. Exits non-zero on failure. Usage (Playwright available): node browser-checks-hero-stacking.mjs [baseUrl]
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:3100";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;

const topmost = (p) =>
  p.evaluate(() => {
    const hit = (el) => {
      const r = el.getBoundingClientRect();
      const x = r.left + Math.min(r.width / 2, 40), y = r.top + r.height / 2;
      const top = document.elementFromPoint(x, y);
      return { ok: !!top && (el === top || el.contains(top)), got: top ? top.tagName + "." + (top.className || "") : "none" };
    };
    const tab = document.querySelector('[role=tab][aria-selected=true]');
    const pause = document.querySelector(".pause-btn");
    const h = document.querySelector(".hero-title").getBoundingClientRect();
    // a patch of photo above the copy, clear of the text: only the scrim may be on top there
    // (the scrim ignores the pointer, and elementFromPoint skips such elements, so let it take hits for this probe)
    const scrimEl = document.querySelector(".hero-scrim");
    scrimEl.style.pointerEvents = "auto";
    const photoTop = document.elementFromPoint(innerWidth * 0.75, Math.max(h.top - 120, 140));
    scrimEl.style.pointerEvents = "";
    return {
      place: tab?.textContent,
      headline: hit(document.querySelector(".hero-title")),
      tab: tab ? hit(tab) : { ok: false, got: "no tab" },
      pause: pause ? hit(pause) : { ok: true, got: "(no pause button)" },
      scrim: { ok: !!photoTop?.classList.contains("hero-scrim"), got: photoTop ? photoTop.tagName + "." + photoTop.className : "none" },
    };
  });

function report(label, r) {
  for (const k of ["headline", "tab", "pause", "scrim"]) {
    if (!r[k].ok) failed++;
    console.log(`${r[k].ok ? "PASS" : "FAIL"} ${label} · ${r.place} · ${k} on top${r[k].ok ? "" : ` (got ${r[k].got})`}`);
  }
}

const browser = await chromium.launch({ channel: "chrome" });
for (const [size, vp, dwell] of [["desktop", { width: 1440, height: 900 }, 7000], ["mobile", { width: 390, height: 844, isMobile: true, hasTouch: true }, 6000]]) {
  const { isMobile, hasTouch, ...viewport } = vp;
  const ctx = await browser.newContext({ viewport, isMobile, hasTouch });
  const p = await ctx.newPage();
  await p.goto(base + "/", { waitUntil: "load" });
  await sleep(1500);
  report(`${size} at load`, await topmost(p));
  await sleep(1300 + 2 * dwell + 800 - 1500); // the cycle starts at 1.3 s; two dwells plus the crossfade
  report(`${size} after two advances`, await topmost(p));
  const other = p.getByRole("tab", { name: "Munnar" });
  await other.scrollIntoViewIfNeeded();
  await other.click();
  await sleep(1200);
  report(`${size} after a manual switch`, await topmost(p));
  await p.getByRole("tab", { name: "Calicut" }).click(); // the palest photo
  await sleep(1200);
  report(`${size} on the palest photo`, await topmost(p));
  await ctx.close();
}
await browser.close();
console.log(failed ? `\n${failed} stacking check(s) FAILED` : "\nall stacking checks passed");
process.exit(failed ? 1 : 0);
