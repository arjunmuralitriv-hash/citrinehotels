// Review mode (components/ReviewMode.tsx). Off: on the homepage and Vanya's page there is no marker or panel, the
// register is never requested, and the HTML carries no register text (statuses, questions). On (?review=1): every
// visible tagged element gets a marker, the panel lists exactly the page's IDs (including every Vanya ID in
// data/verify.ts), each tag's note carries the register's status, the choice survives navigation and ?review=0 ends
// it. Writes the Vanya page in review mode at 1440 to <outDir>.
// Usage (Playwright available): node browser-checks-review.mjs <outDir> [baseUrl] [repoRoot]
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
const [out, base = "http://localhost:3100", root = process.cwd()] = process.argv.slice(2);
const { verifyIds, verifyLinks } = await import(pathToFileURL(`${root}/data/verify.ts`).href);
const register = JSON.parse(readFileSync(`${root}/public/review/register.json`, "utf8"));
let failed = 0;
const check = (ok, msg) => { if (!ok) failed++; console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const VANYA = "/stays/vanya-nelliampathi";

const b = await chromium.launch({ channel: "chrome" });
{
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  let fetched = false;
  p.on("request", (r) => r.url().includes("/review/register.json") && (fetched = true));
  for (const path of ["/", VANYA]) {
    await p.goto(base + path, { waitUntil: "networkidle" });
    await sleep(800);
    check((await p.locator(".review-layer, .review-mark, .review-panel").count()) === 0, `off, ${path}: no marker or panel`);
    const html = await (await fetch(base + path)).text();
    check(!/UNCONFIRMED|DISCREPANCY|OLD SITE ONLY|To confirm:/.test(html), `off, ${path}: no register text in the HTML`);
    check((await p.locator("[data-verify]").count()) > 0, `off, ${path}: items carry their IDs (data-verify) for review mode`);
  }
  check(!fetched, "off: the register is never requested");
  await p.context().close();
}

{
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto(base + VANYA + "?review=1", { waitUntil: "networkidle" });
  await sleep(1500);
  // tagged elements, and links tagged by where they go (verifyLinks: review mode reads them, never writes an attribute)
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width >= 2 && r.height >= 2 && getComputedStyle(el).visibility !== "hidden"; };
  const domIds = await p.evaluate(([links, vis]) => {
    const visible = new Function(`return ${vis}`)();
    const seen = new Set();
    document.querySelectorAll("[data-verify]").forEach((el) => visible(el) && el.getAttribute("data-verify").split(" ").forEach((id) => seen.add(id)));
    for (const [href, ids] of Object.entries(links)) document.querySelectorAll(`a[href="${href}"]`).forEach((a) => visible(a) && ids.forEach((id) => seen.add(id)));
    return [...seen].sort();
  }, [verifyLinks, visible.toString()]);
  const panelIds = (await p.locator(".review-panel li button > span").allTextContents()).sort();
  check(JSON.stringify(panelIds) === JSON.stringify(domIds), `on, Vanya: the panel lists the page's ${panelIds.length} IDs`);
  check((await p.locator(".review-panel-head").textContent()).includes(`${domIds.length} items`), `on, Vanya: the panel counts ${domIds.length} items`);
  const vanyaIds = [...new Set(Object.entries(verifyIds).filter(([k]) => k.startsWith("vanya-nelliampathi:")).flatMap(([, v]) => v))];
  const missing = vanyaIds.filter((id) => !panelIds.includes(id));
  check(missing.length === 0, `on, Vanya: every Vanya ID in the data has a marker${missing.length ? ` (missing ${missing.join(", ")})` : ""}`);
  const marks = await p.locator(".review-mark").count();
  const tagged = await p.evaluate(([links, vis]) => {
    const visible = new Function(`return ${vis}`)();
    const els = new Set([...document.querySelectorAll("[data-verify]")]);
    for (const href of Object.keys(links)) document.querySelectorAll(`a[href="${href}"]`).forEach((a) => els.add(a));
    return [...els].filter(visible).length;
  }, [verifyLinks, visible.toString()]);
  check(marks === tagged, `on, Vanya: ${marks} markers for ${tagged} tagged elements`);
  const id = panelIds[0];
  const note = await p.locator(`.review-tag[data-review-id="${id}"]`).first().getAttribute("title");
  check(note.includes(register.find((r) => r.id === id).status), `on, Vanya: ${id}'s note gives its status`);
  await p.locator(".review-panel li button").first().click();
  await sleep(900);
  await p.evaluate(() => scrollTo(0, 0));
  await sleep(600);
  await p.screenshot({ path: `${out}/vanya-review-1440.png` });
  await p.locator(`.review-panel li button`, { hasText: "V-03" }).click();
  await sleep(1200);
  await p.screenshot({ path: `${out}/vanya-review-rooms-1440.png` });
  // under 1280 px the panel starts as a small pill that covers no page text, and opens on a click
  await p.setViewportSize({ width: 900, height: 900 });
  await p.goto(base + VANYA, { waitUntil: "networkidle" });
  await sleep(1200);
  const pill = p.locator(".review-panel-head");
  check((await pill.textContent()).trim() === `Review · ${domIds.length}` && (await p.locator(".review-panel li").count()) === 0, `on, 900: the panel is the pill "Review · ${domIds.length}"`);
  const box = await p.locator(".review-panel").boundingBox();
  check(box.width < 160 && box.height < 50, `on, 900: the pill is small (${Math.round(box.width)}×${Math.round(box.height)})`);
  await pill.click();
  check((await p.locator(".review-panel li").count()) === domIds.length, "on, 900: a click opens the list");
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.goto(base + "/", { waitUntil: "networkidle" });
  await sleep(1200);
  check((await p.locator(".review-panel").count()) === 1, "on: review mode stays on across pages for the visit");
  await p.goto(base + "/?review=0", { waitUntil: "networkidle" });
  await sleep(800);
  check((await p.locator(".review-panel").count()) === 0, "?review=0 ends it");
  await p.context().close();
}
await b.close();
console.log(failed ? `\n${failed} review check(s) FAILED` : "\nall review checks passed");
process.exit(failed ? 1 : 0);
