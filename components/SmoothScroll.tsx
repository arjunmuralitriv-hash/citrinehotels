"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { getLenis, prefersReducedMotion, setLenis, t } from "@/lib/motion";

/**
 * The one Lenis instance (DESIGN.md §5.1): lerp 0.1, wheel multiplier 1, native touch.
 * Not created under reduced motion. In-page links scroll with it and then move focus to the target.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: t("--scroll-lerp") || 0.1,
      wheelMultiplier: t("--scroll-wheel-multiplier") || 1,
      syncTouch: false,
    });
    setLenis(lenis);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      const offset = -parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop || "0");
      lenis.scrollTo(target, {
        offset,
        onComplete: () => {
          if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
          history.replaceState(null, "", `#${id}`);
        },
      });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      getLenis()?.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
