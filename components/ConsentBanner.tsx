"use client";
import { useEffect, useRef, useState } from "react";
import { allConsent, CONSENT_KEY, CONSENT_VERSION, noConsent, onConsent, readConsent, saveConsent, savedConsent } from "@/lib/consent";
import { applyTrackers, needsReload } from "@/lib/trackers";

/**
 * The cookie banner (user, 2026-12-05) and the switch that loads the tags it allows (lib/trackers.ts). Shown until the
 * visitor chooses; "Accept all" and "Reject all" are equally easy, "Choose" opens Cookie settings. It is a manual
 * popover, so it sits above the page without moving it, and the featured-offer popup waits while it is open. While it is
 * up, the WhatsApp button and the phone bar step aside (globals.css), so nothing overlaps it.
 */
/**
 * Opens the banner while the HTML is still being read, so it paints with the page instead of after the JavaScript (it
 * was the largest thing on a phone screen, so a late banner made a slow LCP). The same test as savedConsent(), in a line.
 */
const early = `(function(){try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_KEY)})||"null");if((!s||s.v!==${CONSENT_VERSION})&&location.pathname!=="/cookie-settings")document.currentScript.previousElementSibling.showPopover()}catch(e){}})()`;

export function ConsentBanner() {
  const pop = useRef<HTMLDivElement>(null);
  // null until the first check: the banner may already be open (early), so nothing is hidden before React has looked
  const [open, setOpen] = useState<boolean | null>(null);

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
    if (!el || open === null) return;
    if (open && !el.matches(":popover-open")) el.showPopover();
    if (!open && el.matches(":popover-open")) el.hidePopover();
    document.documentElement.toggleAttribute("data-consent-open", open);
    // keep keyboard focus clear of the banner (WCAG 2.2 Focus Not Obscured): scrolling into view leaves its height free
    document.documentElement.style.setProperty("--consent-h", open ? `${el.offsetHeight + 24}px` : "0px");
  }, [open]);

  return (
    <>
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
    <script dangerouslySetInnerHTML={{ __html: early }} />
    </>
  );
}
