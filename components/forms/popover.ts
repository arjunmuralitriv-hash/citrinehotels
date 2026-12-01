"use client";
import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type RefObject } from "react";

const noop = () => () => {};
/** False in the server HTML and while hydrating, true after: the native controls stay as the no-JavaScript fallback. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

const phone = "(max-width: 767px)";
/** Phones get the calendar as a bottom sheet. */
export const useIsPhone = () =>
  useSyncExternalStore(
    (cb) => {
      const m = matchMedia(phone);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(phone).matches,
    () => false,
  );

/**
 * A house popover in the top layer (the Popover API, popover="manual"), so it is never clipped by the dock or the enquiry
 * sheet and sits above a modal <dialog>. It follows its trigger every frame while open (the dock moves as it docks),
 * flips above when there is no room below, and closes on a pointer down outside or on Escape (focus back to the trigger).
 */
export function usePopover(open: boolean, close: (refocus: boolean) => void, trigger: RefObject<HTMLElement | null>, pop: RefObject<HTMLElement | null>, gap = 8) {
  useLayoutEffect(() => {
    const el = pop.current;
    if (!el) return;
    if (!open) {
      if (el.matches(":popover-open")) el.hidePopover();
      return;
    }
    if (!el.matches(":popover-open")) el.showPopover();
    let raf = 0;
    const place = () => {
      const t = trigger.current?.getBoundingClientRect();
      if (t) {
        const h = el.offsetHeight, w = el.offsetWidth;
        const below = innerHeight - t.bottom - gap - 12;
        const up = h > below && t.top - gap - 12 > below;
        el.style.setProperty("--pop-y", `${up ? Math.max(12, t.top - gap - h) : t.bottom + gap}px`);
        el.style.setProperty("--pop-x", `${Math.max(12, Math.min(t.left, innerWidth - w - 12))}px`);
        el.style.setProperty("--pop-w", `${t.width}px`);
      }
      raf = requestAnimationFrame(place);
    };
    place();
    return () => cancelAnimationFrame(raf);
  }, [open, trigger, pop, gap]);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const n = e.target as Node;
      if (!pop.current?.contains(n) && !trigger.current?.contains(n)) close(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation(); // inside the enquiry sheet, Escape closes the popover, not the sheet
      close(true);
    };
    document.addEventListener("pointerdown", down, true);
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("keydown", key, true);
    };
  }, [open, close, trigger, pop]);
}

/** The popover's open state, with a close that can hand focus back to the trigger. */
export function usePopoverState(trigger: RefObject<HTMLElement | null>) {
  const [open, setOpen] = useState(false);
  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  };
  return { open, setOpen, close };
}
