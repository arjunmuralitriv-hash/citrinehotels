"use client";
/**
 * The logo opener on the first homepage load of a visit. It shows only while <html data-intro> is set, which the head
 * script in app/layout.tsx sets before first paint (home page, motion allowed, not yet shown this visit). The hero renders
 * underneath as normal (its CSS entrance waits, paused, and runs as the opener lifts); without JS it never shows.
 */
import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { LogoFull } from "@/components/Logo";
import { ease } from "@/lib/motion";

const ENDS = ["pointerdown", "keydown", "wheel", "touchstart"] as const;

export function LogoOpener() {
  const box = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-intro")) return setDone(true);
    const el = box.current!;
    const logo = el.querySelector<HTMLElement>(".logo")!;
    // a slow phone that hydrates late has already held the white long enough: go straight to the hand-over
    const late = performance.now() > 2000;
    const reveal = late ? null : animate(logo, { opacity: [0, 1], scale: [0.96, 1], filter: ["blur(8px)", "blur(0px)"], duration: 1000, ease: ease("emphasized") });
    let left = false;
    const leave = (fast: boolean) => {
      if (left) return;
      left = true;
      clearTimeout(hold);
      ENDS.forEach((e) => removeEventListener(e, skip));
      reveal?.pause();
      el.style.display = "grid"; // stays up while it fades, with data-intro gone so the hero's entrance runs beneath it
      el.style.pointerEvents = "none";
      root.removeAttribute("data-intro");
      const duration = fast ? 400 : 700;
      animate(logo, { scale: 1.02, opacity: 0, duration, ease: ease("exit") });
      animate(el, { opacity: 0, duration, ease: ease("standard"), onComplete: () => setDone(true) });
    };
    const skip = () => leave(true);
    const hold = window.setTimeout(() => leave(false), late ? 0 : 1500);
    ENDS.forEach((e) => addEventListener(e, skip, { passive: true }));
    return () => {
      clearTimeout(hold);
      ENDS.forEach((e) => removeEventListener(e, skip));
    };
  }, []);

  if (done) return null;
  return (
    <div ref={box} className="intro" aria-hidden="true">
      <LogoFull sizes="(min-width: 1024px) 260px, 200px" />
    </div>
  );
}
