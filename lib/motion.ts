"use client";
/**
 * Motion helpers (DESIGN.md §5.1). Durations, easings and distances are read from tokens.css at runtime,
 * so its reduced-motion overrides reach JavaScript too.
 */
import type Lenis from "lenis";
import { cubicBezier } from "animejs";

const root = () => document.documentElement;

/**
 * A numeric token, e.g. t("--duration-reveal") → 900. Durations come back in ms whatever the unit:
 * the production CSS minifier rewrites "7000ms" as "7s".
 */
export function t(name: string) {
  const v = getComputedStyle(root()).getPropertyValue(name).trim();
  const n = parseFloat(v) || 0;
  return /\ds$/.test(v) ? n * 1000 : n;
}

/** An easing token as an anime.js easing, e.g. ease("emphasized"). */
export function ease(name: "standard" | "flutter" | "emphasized" | "crossfade" | "exit") {
  const v = getComputedStyle(root()).getPropertyValue(`--easing-${name}`).match(/-?[\d.]+/g)?.map(Number) ?? [0.2, 0, 0, 1];
  return cubicBezier(v[0], v[1], v[2], v[3]);
}

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isCompact = () => matchMedia("(max-width: 1023px)").matches;

/** The one Lenis instance (created by <SmoothScroll />; null under reduced motion). */
let lenis: Lenis | null = null;
const scrollListeners = new Set<() => void>();

export function setLenis(instance: Lenis | null) {
  lenis = instance;
  lenis?.on("scroll", () => scrollListeners.forEach((fn) => fn()));
}
export const getLenis = () => lenis;

/**
 * Scrubbed animation hook: runs on Lenis's own scroll event, which is in step with the smoothed position.
 * anime.js onScroll reads Lenis one frame late (prototypes/README.md), so scrubs never use it.
 */
export function onSmoothScroll(fn: () => void) {
  scrollListeners.add(fn);
  return () => {
    scrollListeners.delete(fn);
  };
}

/** Hero scroll progress: 0 at the top, 1 once the scroll has travelled the hero's own height. */
export function heroProgress() {
  const hero = document.getElementById("hero");
  if (!hero) return 1;
  return Math.min(1, Math.max(0, scrollY / Math.max(1, hero.offsetHeight)));
}

/**
 * Scroll-linked effects for many elements through one rAF, fed by Lenis's scroll event (never anime.js onScroll, which
 * reads Lenis a frame late). An IntersectionObserver keeps only elements near the viewport active, and will-change is
 * set only while active. `update` receives the element's rect and the viewport height; transforms and opacity only.
 */
const linked = new Map<Element, (r: DOMRect, vh: number) => void>();
const measured = new Map<Element, Element>();
const hinted = new WeakSet<Element>();
const active = new Set<Element>();
let linkedIO: IntersectionObserver | null = null;
let frame = 0;
const runLinked = () => {
  frame = 0;
  const vh = innerHeight;
  active.forEach((el) => linked.get(el)?.((measured.get(el) ?? el).getBoundingClientRect(), vh));
};
// Lenis fires inside its own frame: run now, as a new rAF would apply the drift a frame late and judder against the page
const runNow = () => {
  cancelAnimationFrame(frame);
  runLinked();
};
const scheduleLinked = () => {
  frame ||= requestAnimationFrame(runLinked);
};
let unhook: (() => void) | null = null;

/** `hint: false` leaves the element's attributes alone (no will-change), for elements another tree may still hydrate.
 * `measure`: the element whose rect is passed, for an element that moves itself (its own rect would feed back: shimmer). */
export function scrollLinked(el: HTMLElement, update: (r: DOMRect, vh: number) => void, { hint = true, measure }: { hint?: boolean; measure?: Element | null } = {}) {
  if (hint) hinted.add(el);
  if (measure) measured.set(el, measure);
  if (!linkedIO) {
    linkedIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const t = e.target as HTMLElement;
          if (e.isIntersecting) active.add(t);
          else active.delete(t);
          if (hinted.has(t)) t.style.willChange = e.isIntersecting ? "translate" : "";
        }),
      { rootMargin: "25% 0px" },
    );
    const off = onSmoothScroll(runNow);
    addEventListener("resize", scheduleLinked);
    unhook = () => {
      off();
      removeEventListener("resize", scheduleLinked);
    };
  }
  linked.set(el, update);
  linkedIO.observe(el);
  scheduleLinked();
  return () => {
    linked.delete(el);
    measured.delete(el);
    active.delete(el);
    linkedIO?.unobserve(el);
    el.style.willChange = "";
    if (!linked.size) {
      linkedIO?.disconnect();
      linkedIO = null;
      unhook?.();
      unhook = null;
    }
  };
}
