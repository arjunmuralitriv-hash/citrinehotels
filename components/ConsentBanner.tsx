"use client";
import { useEffect, useRef, useState } from "react";
import { allConsent, noConsent, onConsent, readConsent, saveConsent, savedConsent } from "@/lib/consent";
import { applyTrackers, needsReload } from "@/lib/trackers";

/**
 * The cookie banner (user, 2026-12-05) and the switch that loads the tags it allows (lib/trackers.ts). Shown until the
 * visitor chooses; "Accept all" and "Reject all" are equally easy, "Choose" opens Cookie settings. It is a manual
 * popover, so it sits above the page without moving it, and the featured-offer popup waits while it is open. While it is
 * up, the WhatsApp button and the phone bar step aside (globals.css), so nothing overlaps it.
 */
export function ConsentBanner() {
  const pop = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const c = readConsent();
      if (needsReload(c)) return location.reload();
      applyTrackers(c);
      const ask = savedConsent() === null && location.pathname !== "/cookie-settings";
      setOpen(ask);
    };
    sync();
    return onConsent(sync);
  }, []);

  useEffect(() => {
    const el = pop.current;
    if (!el) return;
    if (open && !el.matches(":popover-open")) el.showPopover();
    if (!open && el.matches(":popover-open")) el.hidePopover();
    document.documentElement.toggleAttribute("data-consent-open", open);
    // keep keyboard focus clear of the banner (WCAG 2.2 Focus Not Obscured): scrolling into view leaves its height free
    document.documentElement.style.setProperty("--consent-h", open ? `${el.offsetHeight + 24}px` : "0px");
  }, [open]);

  return (
    <div ref={pop} popover="manual" className="consent glass" role="region" aria-labelledby="consent-banner-title">
      <div className="grid gap-2">
        <p id="consent-banner-title" className="font-heading text-h5 text-fg-primary">
          Cookies on this website
        </p>
        <p className="text-body-sm text-fg-secondary">
          We use cookies to see how the site is used and to show you our places in ads elsewhere, and Google Maps on stay pages. Nothing loads until you choose.{" "}
          <a className="underline underline-offset-2" href="/cookies">
            Cookie Policy
          </a>
        </p>
      </div>
      <div className="consent-actions">
        <button type="button" className="btn btn-primary" onClick={() => saveConsent(allConsent)}>
          Accept all
        </button>
        <button type="button" className="btn btn-primary" onClick={() => saveConsent(noConsent)}>
          Reject all
        </button>
        <a className="btn btn-secondary" href="/cookie-settings">
          Choose
        </a>
      </div>
    </div>
  );
}
