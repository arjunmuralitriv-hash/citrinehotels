// docs/site-rules.md "Colour and glass": the interface is white, neutral greys and ink; the logo and the photographs are the colour.
// Fails if any colour literal in app/ or components/ (CSS, TSX, inline SVG) is tinted beyond neutral.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(css|tsx?|svg)$/.test(f) && !/\.test\.ts$/.test(f) ? [p] : [];
  });

/** Channel spread (max − min) of a colour, 0–255; a neutral grey is 0. */
function spread(c: string): number | null {
  let m = c.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((x) => x + x).join("");
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    return Math.max(r, g, b) - Math.min(r, g, b);
  }
  m = c.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (m) {
    const v = m.slice(1, 4).map(Number);
    return Math.max(...v) - Math.min(...v);
  }
  if (/^hsla?\(/i.test(c)) return Number(c.match(/^hsla?\(\s*[\d.]+[deg]*[\s,]+([\d.]+)%/i)?.[1] ?? 0) > 0 ? 255 : 0;
  return null;
}

const COLOUR = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/gi;

test("no tinted colour in app/ or components/", () => {
  const hits: string[] = [];
  // app/icon.svg is the logo's butterfly (design-system/logo/butterfly.svg): logo colour, not interface colour
  for (const f of [...files("app"), ...files("components")].filter((f) => !/[\\/]icon\.svg$/.test(f))) {
    const src = readFileSync(f, "utf8");
    for (const m of src.matchAll(COLOUR)) {
      const c = m[0];
      // "rgb(var(--glass-ink) / …)" and the like are built from the neutral tokens checked here too
      if (/var\(/.test(c)) continue;
      // hex-looking strings that are not colours: ids, hashes in URLs (#main, #plan-your-stay)
      if (c.startsWith("#") && !/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c)) continue;
      // the one exception: the error red on form fields (user, 2026-12-10: "the red colors" for invalid entries)
      if (c.toUpperCase() === "#B42318") continue;
      const s = spread(c);
      if (s !== null && s > 2) hits.push(`${f}: ${c}`);
    }
  }
  assert.deepEqual(hits, [], `tinted colours:\n${hits.join("\n")}`);
});

test("the site's neutral token overrides cover every coloured ramp the design system defines", () => {
  const tokens = readFileSync("design-system/tokens.css", "utf8");
  const css = readFileSync("app/globals.css", "utf8");
  const coloured = [...tokens.matchAll(/--(color-[a-z]+-\d+):\s*(#[0-9a-f]{6})/gi)].filter(([, , hex]) => spread(hex)! > 2).map(([, name]) => name);
  const grey = (n: string) => css.match(new RegExp(`--${n}:\\s*(#[0-9a-f]{6})`, "i"))?.[1];
  const missing = coloured.filter((n) => spread(grey(n) ?? "#FF0000") !== 0);
  assert.deepEqual(missing, [], `coloured design-system tokens not overridden with a grey: ${missing.join(", ")}`);
});
