"use client";
import { useEffect, useRef, useState } from "react";
import { animate } from "animejs";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { WHATSAPP_POPOVER } from "../WhatsAppChat";
import { openEnquiry } from "@/lib/enquiry";
import { localDate } from "@/lib/enquiry-validation";
import { ease, isCompact, onSmoothScroll, t } from "@/lib/motion";
import { WhatsAppIcon, PhoneIcon } from "../icons";
import { GuestsFallback, placeOptions } from "./EnquiryForm";
import { useSite } from "../SiteData";
import { Listbox } from "../forms/Listbox";
import { DateRange } from "../forms/DateRange";
import { Guests } from "../forms/Guests";
import { useHydrated } from "../forms/popover";

/** The dock hides the date inputs' calendar icons to fit, so a click on the date opens the picker instead. */
const showPicker = (e: React.MouseEvent<HTMLInputElement>) => {
  try {
    e.currentTarget.showPicker();
  } catch {
    // not supported, or not allowed here: the field stays editable by keyboard
  }
};

/** Slide a fixed bar in from below, or away; hidden bars are also inert and visibility: hidden (DESIGN.md §5.1 step 5). */
function slide(el: HTMLElement | null, show: boolean) {
  if (!el) return;
  el.inert = !show;
  if (show) el.classList.add("is-shown");
  animate(
    el,
    show
      ? { y: ["100%", "0%"], opacity: [0, 1], duration: t("--duration-slow"), ease: ease("emphasized") }
      : { y: ["0%", "100%"], opacity: [1, 0], duration: t("--duration-base"), ease: ease("exit"), onComplete: () => el.inert && el.classList.remove("is-shown") },
  );
}

/**
 * The enquiry bar (desktop): a glass bar that overlaps the hero's lower edge, then docks under the header and follows it
 * as it hides and returns (prototypes/revised-direction.html). Rendered straight after the hero.
 * The bottom bar (phones, after 40 px) steps aside while the full "Plan your stay" form or the footer is on screen.
 */
export function EnquiryDock() {
  const { properties } = useSite();
  const wrap = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const bar = useRef<HTMLDivElement>(null);
  const [property, setProperty] = useState("");
  const [dates, setDates] = useState({ checkIn: "", checkOut: "" });
  const [guests, setGuests] = useState({ adults: "2", children: "0" });

  // Dates default to tonight → tomorrow in the guest's own time zone, so they are set on the client, after hydration.
  useEffect(() => {
    const id = requestAnimationFrame(() => setDates((d) => (d.checkIn ? d : { checkIn: localDate(0), checkOut: localDate(1) })));
    return () => cancelAnimationFrame(id);
  }, []);

  // Desktop: docked once the bar meets the header (geometry, since Lenis reports its eased value).
  useEffect(() => {
    let docked = false;
    const update = () => {
      const el = wrap.current;
      const header = document.querySelector<HTMLElement>(".site-header");
      if (!el || !header) return;
      // against the sticky offset, not the header, which may have eased out of view
      const d = !isCompact() && el.getBoundingClientRect().top <= header.offsetHeight + 1;
      if (d === docked) return;
      docked = d;
      el.classList.toggle("is-docked", d);
      document.documentElement.classList.toggle("has-dock-top", d);
    };
    // no measuring on mount (a forced layout while the page is still settling): at the top it can't be docked, and a
    // restored scroll position fires a scroll event that runs the check
    const off = onSmoothScroll(update);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      off();
      document.documentElement.classList.remove("has-dock-top");
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    let barShown = false;
    const covered = new Set<Element>();
    const update = () => {
      const b = covered.size === 0 && isCompact() && scrollY > (t("--enquiry-dock-after-mobile") || 40);
      if (b !== barShown) {
        barShown = b;
        slide(bar.current, b);
      }
      document.documentElement.classList.toggle("has-dock", b);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? covered.add(e.target) : covered.delete(e.target)));
      update();
    });
    ["plan-your-stay", "site-footer"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    if (bar.current) bar.current.inert = true;
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      io.disconnect();
      document.documentElement.classList.remove("has-dock");
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const call = `Call ${contact.tollFree.label} (toll free)`;
  return (
    <>
      <div ref={wrap} className="dock-wrap" data-plan>
        <div className="wrap">
          <form
            className="dock glass"
            aria-label="Plan your stay"
            onSubmit={(e) => {
              e.preventDefault();
              openEnquiry({ property, ...dates, ...guests });
            }}
          >
            <div className="dock-field">
              <label className="field-label" htmlFor="dock-property" id="dock-property-label">
                Where
              </label>
              <Listbox id="dock-property" labelId="dock-property-label" value={property} onChange={setProperty} options={placeOptions(properties)} />
            </div>
            <div className="dock-field">
              <span className="field-label" id="dock-when">
                When
              </span>
              <DateRange
                id="dock-dates"
                labelId="dock-when"
                min={hydrated ? localDate(0) : ""}
                value={{ from: dates.checkIn, to: dates.checkOut }}
                onChange={(r) => setDates({ checkIn: r.from, checkOut: r.to })}
                fallback={
                  <div className="flex items-center gap-1">
                    <input type="date" aria-label="Check-in" onClick={showPicker} value={dates.checkIn} min={dates.checkIn ? localDate(0) : undefined} onChange={(e) => setDates((d) => ({ ...d, checkIn: e.target.value }))} />
                    <span aria-hidden="true">–</span>
                    <input type="date" aria-label="Check-out" onClick={showPicker} value={dates.checkOut} min={dates.checkIn || undefined} onChange={(e) => setDates((d) => ({ ...d, checkOut: e.target.value }))} />
                  </div>
                }
              />
            </div>
            <div className="dock-field">
              <span className="field-label" id="dock-guests-label">
                Guests
              </span>
              <Guests
                id="dock-guests"
                labelId="dock-guests-label"
                adults={guests.adults}
                kids={guests.children}
                onChange={setGuests}
                fallback={<GuestsFallback id="dock-guests" adults={guests.adults} kids={guests.children} onAdults={(v) => setGuests((g) => ({ ...g, adults: v }))} onKids={(v) => setGuests((g) => ({ ...g, children: v }))} />}
              />
            </div>
            <div className="dock-actions">
              <button type="submit" className="btn btn-primary">
                Plan your stay
              </button>
            </div>
          </form>
          <p className="dock-alt">
            A dedicated Citrine representative will reply {contact.replyTime} with the available options and corresponding prices.
            <span>
              Or{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>{" "}
              · <a href={telHref(contact.tollFree)}>{call}</a>
            </span>
          </p>
        </div>
      </div>

      <div ref={bar} className="mbar glass" role="region" aria-label="Plan your stay">
        <button type="button" className="btn btn-primary" onClick={() => openEnquiry()}>
          Plan your stay
        </button>
        <button type="button" className="icon-btn" popoverTarget={WHATSAPP_POPOVER} aria-label="Chat with us on WhatsApp">
          <WhatsAppIcon />
        </button>
        <a className="icon-btn" href={telHref(contact.tollFree)} aria-label={call}>
          <PhoneIcon />
        </a>
      </div>
    </>
  );
}
