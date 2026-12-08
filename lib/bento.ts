/**
 * The properties bento: justified rows, ported from prototypes/revised-direction.render.js (reference-direction.md §3.8).
 * Every tile keeps its own photo's aspect ratio, so each photo shows whole; a row's tiles share one height and fill the
 * width exactly. Rows are chosen by a small optimal partition (reading order kept) so each row's height lands near a
 * target. The closing "Not sure yet?" tile has no photo, so its ratio is free: it closes the last row.
 */
export type BentoItem = { ar: number; /** source pixel width, so a small file never gets a row to itself */ w?: number };
export type BentoRow = { items: number[]; ask?: boolean };
export type BentoLayout = { rows: BentoRow[]; askAr: number };

export const BENTO_GAP = 24;
const MODES = {
  desktop: { target: 320, min: 210, maxPerRow: 3, askMin: 300, askMaxShare: 0.5 },
  tablet: { target: 250, min: 200, maxPerRow: 2, askMin: 260, askMaxShare: 0.6 },
};

export function bentoLayout(list: BentoItem[], width: number, mode: keyof typeof MODES = "desktop"): BentoLayout {
  const M = MODES[mode];
  const N = list.length;
  const ars = list.map((x) => x.ar);
  const rowH = (sum: number, m: number) => (width - (m - 1) * BENTO_GAP) / sum;
  const sumAr = (i: number, j: number) => ars.slice(i, j).reduce((a, b) => a + b, 0);
  // A photo shown wider than its own pixels on a 1× screen is penalised.
  const enlarge = (i: number, j: number, h: number) => {
    let pen = 0;
    for (let k = i; k < j; k++) {
      const w = list[k].w;
      if (!w) continue;
      const f = (h * ars[k]) / w;
      if (f > 0.85) pen += ((f - 0.85) * 1000) ** 2;
    }
    return pen;
  };
  const cost = (i: number, j: number) => {
    const h = rowH(sumAr(i, j), j - i);
    return (h - M.target) ** 2 + (h < M.min ? 1e6 + (M.min - h) * 1e4 : 0) + enlarge(i, j, h);
  };
  // The last row also holds the ask tile, which takes whatever width is left at the target height (within limits).
  const lastRow = (i: number, j: number) => {
    const sum = sumAr(i, j);
    const m = j - i + 1;
    let h = M.target;
    let askW = width - (m - 1) * BENTO_GAP - h * sum;
    if (askW < M.askMin) {
      askW = M.askMin;
      h = (width - (m - 1) * BENTO_GAP - askW) / sum;
    }
    const over = Math.max(0, askW - M.askMaxShare * width);
    return { h, askW, c: (h - M.target) ** 2 + over * over + (h < M.min ? 1e6 : 0) + enlarge(i, j, h) };
  };
  const best = new Array<number>(N + 1).fill(Infinity);
  const from = new Array<number>(N + 1).fill(-1);
  best[0] = 0;
  for (let j = 1; j <= N; j++)
    for (let i = Math.max(0, j - M.maxPerRow); i < j; i++) {
      const c = best[i] + cost(i, j);
      if (c < best[j]) [best[j], from[j]] = [c, i];
    }
  let end = { total: Infinity, i: N, h: M.target * 0.6, askW: width };
  for (let i = Math.max(0, N - (M.maxPerRow - 1)); i <= N; i++) {
    if (!isFinite(best[i])) continue;
    const L = i === N ? { h: M.target * 0.6, askW: width, c: (M.target * 0.4) ** 2 } : lastRow(i, N);
    if (best[i] + L.c < end.total) end = { total: best[i] + L.c, i, h: L.h, askW: L.askW };
  }
  const rows: BentoRow[] = [];
  for (let j = end.i; j > 0; j = from[j]) rows.unshift({ items: range(from[j], j) });
  rows.push({ items: range(end.i, N), ask: true });
  return { rows, askAr: end.askW / end.h };
}

const range = (a: number, b: number) => Array.from({ length: b - a }, (_, k) => a + k);

/** Width of a tile as a share of its row; a 0.5 px trim keeps rounding from wrapping the row, and flex-grow gives it back. */
export const tileFlex = (ar: number, sum: number, m: number) =>
  `${ar.toFixed(4)} 1 calc((100% - ${(m - 1) * BENTO_GAP}px) * ${(ar / sum).toFixed(6)} - .5px)`;

export type TileStyle = { flex: string; ar: number; wide: boolean; short: boolean; /** the tile's width in px at the layout width, for the photo's sizes hint */ px?: number };

/** Per-tile flex, ratio and size flags for a layout (the ask tile last); used by the server render and the client filter. */
export function bentoStyles(list: BentoItem[], width: number, mode: keyof typeof MODES = "desktop"): { tiles: TileStyle[]; ask: TileStyle } {
  const L = bentoLayout(list, width, mode);
  const tiles: TileStyle[] = new Array(list.length);
  let ask: TileStyle = { flex: "1 1 100%", ar: L.askAr, wide: false, short: false };
  for (const row of L.rows) {
    const ars = row.items.map((i) => list[i].ar);
    const m = ars.length + (row.ask ? 1 : 0);
    const sum = ars.reduce((a, b) => a + b, 0) + (row.ask ? L.askAr : 0);
    const h = (width - (m - 1) * BENTO_GAP) / sum;
    row.items.forEach((i, k) => (tiles[i] = { flex: tileFlex(ars[k], sum, m), ar: ars[k], wide: h * ars[k] >= 560, short: h < 270, px: Math.ceil(h * ars[k]) }));
    if (row.ask) ask = { flex: tileFlex(L.askAr, sum, m), ar: L.askAr, wide: false, short: false };
  }
  return { tiles, ask };
}

/** The bento's layout width and mode at a viewport width (phones and tablets stack, in CSS). */
export const bentoMode = (vw: number) => (vw > 1100 ? "desktop" : "tablet") as keyof typeof MODES;
