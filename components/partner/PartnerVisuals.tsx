"use client";
import { useEffect } from "react";

/** The style options for Prasad M to choose from (review meeting, 2026-12-18): ?visuals=a, b or c. A is the default. */
export const VISUAL_OPTIONS = ["a", "b", "c"] as const;

/**
 * Draws the Partner with us line art as it comes into view (.draw-art gains .is-drawn; the strokes trace in CSS), and
 * applies ?visuals= for the review: the choice lives on <html data-visuals>, so the server-rendered page stays one file.
 * Without JavaScript, or with reduced motion, the drawings show complete.
 */
export function PartnerVisuals() {
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("visuals");
    const root = document.documentElement;
    if (q && (VISUAL_OPTIONS as readonly string[]).includes(q)) root.dataset.visuals = q;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-drawn");
          io.unobserve(e.target);
        }),
      { threshold: 0.35 },
    );
    root.classList.add("art-ready");
    document.querySelectorAll(".draw-art").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("art-ready");
      delete root.dataset.visuals;
    };
  }, []);
  return null;
}
