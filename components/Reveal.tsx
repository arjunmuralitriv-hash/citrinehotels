"use client";
import { useEffect, useRef } from "react";
import { animate, stagger, utils } from "animejs";
import { ease, prefersReducedMotion, t } from "@/lib/motion";

/**
 * Reveal R (research/homepage-flow.md): the group's [data-reveal] children rise 24 px and fade in once,
 * when 15 % of the group is visible. Content is only hidden by this script, never by CSS, so it can't stay invisible.
 */
export function Reveal({ children, className, stagger: gap = "--stagger-base" }: { children: React.ReactNode; className?: string; stagger?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const items = el.querySelectorAll("[data-reveal]");
    // the observer's first report says whether the group starts on screen (left as it is) or below (hidden until 15 % shows),
    // so nothing here measures the page while it is still laying out
    let first = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (first) {
          first = false;
          if (e.boundingClientRect.top < (e.rootBounds?.height ?? innerHeight)) return io.disconnect();
          utils.set(items, { opacity: 0 });
          return;
        }
        if (!e.isIntersecting) return;
        io.disconnect();
        animate(items, { opacity: [0, 1], y: [t("--motion-reveal-distance"), 0], duration: t("--duration-reveal"), ease: ease("emphasized"), delay: stagger(t(gap)) });
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      utils.set(items, { opacity: 1, y: 0 });
    };
  }, [gap]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
