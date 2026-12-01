import { test } from "node:test";
import assert from "node:assert/strict";
import { BENTO_GAP, bentoLayout } from "./bento.ts";

const W = 1280;
const sample = (n: number) => Array.from({ length: n }, (_, k) => ({ ar: [1.78, 1.55, 1.5, 2.36, 2.37, 2.4, 2.36, 1.5, 1.5][k % 9], w: 1600 }));

test("bento keeps every tile once, in reading order, with the ask tile closing the last row", () => {
  for (let n = 1; n <= 14; n++)
    for (const mode of ["desktop", "tablet"] as const) {
      const L = bentoLayout(sample(n), W, mode);
      assert.deepEqual(L.rows.flatMap((r) => r.items), Array.from({ length: n }, (_, k) => k), `n=${n} ${mode}`);
      assert.ok(L.rows.at(-1)!.ask && L.rows.slice(0, -1).every((r) => !r.ask));
      assert.ok(L.askAr > 0 && isFinite(L.askAr));
    }
});

test("each full bento row fills the width at one shared height", () => {
  const items = sample(9);
  const L = bentoLayout(items, W);
  for (const r of L.rows) {
    const ars = r.items.map((i) => items[i].ar).concat(r.ask ? [L.askAr] : []);
    const h = (W - (ars.length - 1) * BENTO_GAP) / ars.reduce((a, b) => a + b, 0);
    const width = ars.reduce((a, ar) => a + ar * h, 0) + (ars.length - 1) * BENTO_GAP;
    assert.ok(Math.abs(width - W) < 0.5, `row ${r.items} is ${width}px`);
    assert.ok(h > 150, `row ${r.items} is only ${h}px tall`);
  }
});
