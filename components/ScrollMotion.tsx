"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getLenis, prefersReducedMotion, scrollLinked, t } from "@/lib/motion";

/**
 * Page-wide scroll motion (client: "Lenis on all elements"), mounted once in the root layout:
 * - Reveal: every content element below the fold that has no reveal of its own rises a few px and fades in, once, staggered
 *   with the others arriving in the same frame; headings rise out of a clip mask.
 * - Depth: photos drift within their clipped frames and section headings drift a few px, continuous with the Lenis scroll,
 *   through the one shared rAF in lib/motion.ts. The hero has its own (components/hero/Hero.tsx).
 * All of it runs through the Web Animations API, never classes or inline styles: the root layout hydrates before the page,
 * so anything written into the page's attributes here would not match its server HTML when the page hydrates. The server
 * HTML hides nothing (no JavaScript, reduced motion: all visible).
 */
const REVEAL = [
  "main section:not(#hero) :is(h2, h3, h4, p, li, a.btn, a.text-link, details, figure, table, address, form, .callout, .eyebrow)",
  "#site-footer :is(nav, .wrap > div)",
].join(", ");
// the property tour crossfades its own slides; a held reveal on a hidden slide would leave its text at opacity 0
const SKIP = "#hero, .site-header, .dock-wrap, .mbar, dialog, [popover], .feature-carousel, [data-reveal], .sr-only";
const DEPTH_IMG = "main section:not(#hero) :is(.tile-media, .card-media, .overflow-hidden) > img, main section:not(#hero) .overflow-hidden > span > img";
const DEPTH_HEAD = "main section:not(#hero) h2";

const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** A paused animation scrubbed by the scroll: p in [-1, 1] picks the moment between the two keyframes. */
function scrub(el: HTMLElement, from: Keyframe, to: Keyframe, at: (r: DOMRect, vh: number) => number) {
  const a = el.animate([from, to], { duration: 1000, fill: "both" });
  a.pause();
  const off = scrollLinked(el, (r, vh) => (a.currentTime = ((at(r, vh) + 1) / 2) * 1000), { hint: false, measure: el.parentElement });
  return () => (off(), a.cancel());
}

export function ScrollMotion() {
  const path = usePathname();
  useEffect(() => {
    if (prefersReducedMotion() || !getLenis()) return;
    const root = document.documentElement;
    const cleanups: (() => void)[] = [];
    const easing = token("--easing-emphasized") || "cubic-bezier(0.2, 0, 0, 1)";
    const duration = t("--duration-reveal") || 900;
    const unveil = t("--duration-unveil") || 1100;
    const rise = `translateY(${t("--motion-reveal-distance") || 24}px)`;

    // ---- reveal: outermost matches only, skipping anything with a reveal of its own
    const all = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter((el) => !el.closest(SKIP) && !el.querySelector("[data-reveal]"));
    const set = new Set(all);
    const targets = all.filter((el) => {
      for (let p = el.parentElement; p; p = p.parentElement) if (set.has(p)) return false;
      return el.getBoundingClientRect().top > innerHeight; // already on screen: leave as it is
    });
    const hidden = (el: Element): Keyframe => ({ opacity: 0, transform: rise, ...(el.matches("h2, h3") && { clipPath: "inset(0 0 100% 0)" }) });
    const shown = (el: Element): Keyframe => ({ opacity: 1, transform: "none", ...(el.matches("h2, h3") && { clipPath: "inset(0 0 -20% 0)" }) });
    const holds = new Map(targets.map((el) => [el, el.animate([hidden(el)], { duration: 0, fill: "forwards" })]));
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, k) => {
            const el = e.target as HTMLElement;
            io.unobserve(el);
            holds.get(el)?.cancel();
            holds.delete(el);
            el.animate([hidden(el), shown(el)], { duration: el.matches("h2, h3") ? unveil : duration, delay: Math.min(k, 6) * 80, easing, fill: "backwards" });
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    cleanups.push(() => {
      io.disconnect();
      holds.forEach((a) => a.cancel());
    });

    // ---- depth: photos drift up to 1.8 % of their height (the 1.04 scale leaves the room), headings 8 px
    root.classList.add("fx");
    cleanups.push(() => root.classList.remove("fx"));
    const centre = (r: DOMRect, vh: number, span: number) => Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / span));
    document.querySelectorAll<HTMLElement>(DEPTH_IMG).forEach((img) =>
      cleanups.push(scrub(img, { scale: "1.04", translate: "0 1.8%" }, { scale: "1.04", translate: "0 -1.8%" }, (r, vh) => centre(r, vh, vh / 2 + r.height / 2))),
    );
    document.querySelectorAll<HTMLElement>(DEPTH_HEAD).forEach((h) => {
      if (!h.closest(SKIP)) cleanups.push(scrub(h, { translate: "0 -8px" }, { translate: "0 8px" }, (r, vh) => centre(r, vh, vh / 2)));
    });
    return () => cleanups.forEach((c) => c());
  }, [path]);
  return null;
}
