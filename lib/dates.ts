/**
 * Calendar logic for the date range picker, on plain yyyy-mm-dd strings (the form's values) in the guest's local time.
 * Pure, no dependency; lib/dates.test.ts covers it.
 */

export type Ymd = string; // yyyy-mm-dd

const pad = (n: number) => String(n).padStart(2, "0");
export const toYmd = (d: Date): Ymd => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
/** Local midnight; noon would also do, but the grid only ever compares strings. */
export const fromYmd = (s: Ymd) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const isYmd = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && toYmd(fromYmd(s)) === s;

export const addDays = (s: Ymd, n: number) => {
  const d = fromYmd(s);
  return toYmd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
};
/** Same day in another month, clamped to that month's last day (31 Jan + 1 month = 28/29 Feb). */
export const addMonths = (s: Ymd, n: number) => {
  const d = fromYmd(s);
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return toYmd(new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last)));
};
export const monthStart = (s: Ymd) => `${s.slice(0, 8)}01`;

/** Whole nights from one date to another (DST-proof: counts calendar days, not hours). */
export const nights = (from: Ymd, to: Ymd) => Math.round((Date.UTC(...ymdParts(to)) - Date.UTC(...ymdParts(from))) / 86_400_000);
const ymdParts = (s: Ymd): [number, number, number] => {
  const [y, m, d] = s.split("-").map(Number);
  return [y, m - 1, d];
};
export const nightsLabel = (n: number) => `${n} ${n === 1 ? "night" : "nights"}`;

/** The weeks of a month, Monday first; days outside the month are null. */
export function monthGrid(month: Ymd): (Ymd | null)[][] {
  const first = fromYmd(monthStart(month));
  const lead = (first.getDay() + 6) % 7; // Monday = 0
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const cells: (Ymd | null)[] = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => addDays(toYmd(first), i))];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

export const isPast = (day: Ymd, today: Ymd) => day < today;

export type Range = { from: Ymd; to: Ymd };
/**
 * The next range after a day is picked. A stay needs at least one night: a first pick sets check-in, a later day sets
 * check-out, and a day on or before check-in starts again. An event (`single`) may be one day: picking the same day
 * again keeps a single date.
 */
export function pick(r: Range, day: Ymd, single = false): Range {
  if (!r.from || r.to) return { from: day, to: "" };
  if (day > r.from) return { from: r.from, to: day };
  if (single && day === r.from) return r;
  return { from: day, to: "" };
}

/** Where a day sits in the range, for the grid's band. */
export function rangeState(day: Ymd, r: Range): "start" | "end" | "in" | "single" | undefined {
  if (!r.from) return undefined;
  if (!r.to) return day === r.from ? "single" : undefined;
  if (day === r.from) return "start";
  if (day === r.to) return "end";
  if (day > r.from && day < r.to) return "in";
}

// one formatter per option set: building one is costly, and a calendar labels hundreds of days as the page starts
const fmts = new Map<string, Intl.DateTimeFormat>();
const fmt = (opts: Intl.DateTimeFormatOptions) => {
  const k = JSON.stringify(opts);
  let f = fmts.get(k);
  if (!f) fmts.set(k, (f = new Intl.DateTimeFormat("en-IN", opts)));
  return f;
};
/** "Mon 1 Dec" (en-IN order, day name, no mm/dd/yyyy). */
export const shortDay = (s: Ymd) => {
  const d = fromYmd(s);
  return `${fmt({ weekday: "short" }).format(d)} ${d.getDate()} ${fmt({ month: "short" }).format(d)}`;
};
/** "Mon 1 Dec – Tue 2 Dec", or one day. */
export const rangeLabel = (r: Range) => (r.from ? (r.to ? `${shortDay(r.from)} – ${shortDay(r.to)}` : shortDay(r.from)) : "");
/** "Monday 1 December 2026", for screen readers. */
export const longDay = (s: Ymd) => {
  const d = fromYmd(s);
  return `${fmt({ weekday: "long" }).format(d)} ${d.getDate()} ${fmt({ month: "long" }).format(d)} ${d.getFullYear()}`;
};
export const monthLabel = (s: Ymd) => {
  const d = fromYmd(s);
  return `${fmt({ month: "long" }).format(d)} ${d.getFullYear()}`;
};
export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const weekdaysLong = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Keyboard moves in the grid: arrows by day and week, PageUp/PageDown by month, Home/End to the week's ends. */
export function moveFocus(day: Ymd, key: string, shift = false): Ymd | undefined {
  const dow = (fromYmd(day).getDay() + 6) % 7;
  switch (key) {
    case "ArrowLeft": return addDays(day, -1);
    case "ArrowRight": return addDays(day, 1);
    case "ArrowUp": return addDays(day, -7);
    case "ArrowDown": return addDays(day, 7);
    case "PageUp": return addMonths(day, shift ? -12 : -1);
    case "PageDown": return addMonths(day, shift ? 12 : 1);
    case "Home": return addDays(day, -dow);
    case "End": return addDays(day, 6 - dow);
  }
}
