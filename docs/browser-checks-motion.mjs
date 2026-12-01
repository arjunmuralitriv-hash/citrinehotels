// Page-wide scroll motion (components/ScrollMotion.tsx): the server HTML hides nothing; with JavaScript off every content
// element is visible; while scrolling, every reveal completes and photos drift; reduced motion applies none of it; frame
// rate on the homepage scroll under a 4× CPU slowdown. Writes 4 screenshots per page while scrolling.
// Exits non-zero on failure. Usage (Playwright available): node browser-checks-motion.mjs <outDir> [baseUrl]
import { chromium } from "playwright";
const [out, base = "http://localhost:3100"] = process.argv.slice(2);
const PAGES = ["/", "/our-team", "/stays/vanya-nelliampathi"];
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const hiddenText = () =>
  [...document.querySelectorAll("main *, footer *")].filter((el) => {
    if (!el.childElementCount && !el.textContent.trim()) return false;
    // the phone bar is hidden until a scroll by design; the page carries the same actions
    if (el.closest(".sr-only, [aria-hidden=true], dialog, .hero-slide, .mbar")) return false;
    const cs = getComputedStyle(el);
    return cs.opacity === "0" || cs.visibility === "hidden";
  }).length;

for (const path of PAGES) {
  const html = await (await fetch(base + path)).text();
  // whole class tokens only (sr-only is a different class)
  const tokens = [...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/));
  check(!tokens.some((c) => c === "sr" || c === "sr-in" || c === "px"), `${path}: server HTML carries no reveal or depth class`);
}

const b = await chromium.launch({ channel: "chrome" });
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  for (const path of PAGES) {
    const p = await ctx.newPage();
    await p.goto(base + path, { waitUntil: "load" });
    check((await p.evaluate(hiddenText)) === 0, `${path}: with JavaScript off, no content element is hidden`);
    await p.close();
  }
  await ctx.close();
}

for (const path of PAGES) {
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto(base + path, { waitUntil: "networkidle" });
  await sleep(1500);
  const pending = await p.evaluate(() => document.querySelectorAll(".sr").length);
  await p.mouse.move(720, 450);
  const height = await p.evaluate(() => document.body.scrollHeight);
  let shot = 0;
  const marks = [0.2, 0.45, 0.7, 0.95].map((f) => f * height);
  let drift = false;
  for (let i = 0; i < 200; i++) {
    await p.mouse.wheel(0, 140);
    await sleep(90);
    const y = await p.evaluate(() => scrollY + innerHeight);
    if (!drift) drift = await p.evaluate(() => [...document.querySelectorAll("img.px")].some((im) => /px$/.test(im.style.translate) && im.style.translate !== "0 0px"));
    if (shot < 4 && y >= marks[shot]) await p.screenshot({ path: `${out}/${path === "/" ? "home" : path.split("/").pop()}-scroll-${++shot}.png` });
    if (y >= height - 2) break;
  }
  await sleep(1500);
  const left = await p.evaluate(() => document.querySelectorAll(".sr").length);
  check(pending > 0 && left === 0, `${path}: ${pending} elements revealed on the way down, ${left} left hidden`);
  check(drift, `${path}: photos drift with the scroll`);
  await p.context().close();
}

{
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })).newPage();
  for (const path of PAGES) {
    await p.goto(base + path, { waitUntil: "networkidle" });
    await sleep(800);
    const r = await p.evaluate(() => ({ sr: document.querySelectorAll(".sr").length, px: document.querySelectorAll("img.px").length }));
    check(r.sr === 0 && r.px === 0, `${path}: reduced motion applies no reveal or depth (${JSON.stringify(r)})`);
  }
  await p.context().close();
}

// frame rate: homepage, CPU 4× slowdown, a steady wheel scroll. Headless frame timing is noisy on a busy machine, so the
// motion is measured against a baseline (its classes stripped, translates frozen) in alternating runs, best of three each.
const fpsRun = async (off) => {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await sleep(1500);
  if (off)
    await p.evaluate(() => {
      document.querySelectorAll(".sr").forEach((e) => e.classList.remove("sr"));
      const freeze = (e) => Object.defineProperty(e.style, "translate", { set() {}, get() { return ""; } });
      document.querySelectorAll("img.px").forEach((e) => { e.classList.remove("px"); freeze(e); });
      document.querySelectorAll("main h2").forEach(freeze);
    });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await p.evaluate(() => { window.__f = []; const t = (x) => { window.__f.push(x); requestAnimationFrame(t); }; requestAnimationFrame(t); });
  await p.mouse.move(720, 450);
  for (let i = 0; i < 60; i++) { await p.mouse.wheel(0, 100); await sleep(50); }
  await sleep(1200);
  const f = await p.evaluate(() => window.__f);
  const d = f.slice(1).map((t, i) => t - f[i]);
  await ctx.close();
  return { fps: 1000 / (d.reduce((a, c) => a + c, 0) / d.length), long: d.filter((x) => x > 25).length / d.length };
};
const on = [], off = [];
for (let i = 0; i < 3; i++) { on.push(await fpsRun(false)); off.push(await fpsRun(true)); }
const best = (r) => r.reduce((a, c) => (c.fps > a.fps ? c : a));
const [bOn, bOff] = [best(on), best(off)];
console.log(`homepage scroll at 4× CPU slowdown (headless, not vsynced): motion on ${bOn.fps.toFixed(1)} fps (${(bOn.long * 100).toFixed(1)} % of frames over 25 ms), baseline ${bOff.fps.toFixed(1)} fps; runs on ${on.map((r) => r.fps.toFixed(0)).join("/")}, off ${off.map((r) => r.fps.toFixed(0)).join("/")}`);
check(bOn.fps >= 60 && bOn.fps >= 0.75 * bOff.fps, "frame rate stays above 60 fps and within 25 % of the baseline");
await b.close();
console.log(failed ? `\n${failed} motion check(s) FAILED` : "\nall motion checks passed");
process.exit(failed ? 1 : 0);
