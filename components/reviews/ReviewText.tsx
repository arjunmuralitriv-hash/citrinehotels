"use client";
import { useEffect, useRef, useState } from "react";

/** A review's text exactly as Google returns it, clamped to five lines with "More" when it runs longer. */
export function ReviewText({ text }: { text: string }) {
  const p = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [long, setLong] = useState(false);
  // measured whenever the paragraph resizes (fonts, viewport), so "More" shows only when text is actually cut
  useEffect(() => {
    const el = p.current;
    if (!el || open) return;
    const ro = new ResizeObserver(() => setLong(el.scrollHeight > el.clientHeight + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, text]);
  return (
    <div className="grid justify-items-start gap-2">
      <p ref={p} className={`review-text${open ? "" : " is-clamped"}`}>
        {text}
      </p>
      {(long || open) && (
        <button type="button" className="dp-clear" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Less" : "More"}
        </button>
      )}
    </div>
  );
}
