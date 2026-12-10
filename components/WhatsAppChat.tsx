"use client";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { whatsappFor } from "@/config/contact";
import { placeGroups } from "@/data/properties";
import { useSite } from "./SiteData";
import { guestBands } from "@/data/events";
import { localDate } from "@/lib/enquiry-validation";
import { buildMessage, businessOccasions, emptyAnswers, pageContext, services, validate, weddingOccasions, type Answers, type Errors, type Service } from "@/lib/whatsapp-chat";
import { AlertIcon, WhatsAppIcon } from "./icons";
import { Listbox, type Options } from "./forms/Listbox";
import { DateRange } from "./forms/DateRange";

/** The popover's id: any button with popoverTarget={WHATSAPP_POPOVER} opens it (the phone bar's WhatsApp icon does). */
export const WHATSAPP_POPOVER = "whatsapp-chat";

/**
 * WhatsApp (user, 2026-12-03). The button starts as the WhatsApp mark, grows to show its label once the guest scrolls,
 * and fades out when the footer reaches the middle of the screen (the footer has its own contact links). It drops its
 * label, or steps away, rather than cover a link or button of the page. Its label and
 * first questions follow the page: a stay page asks about that stay, the weddings page about a wedding. The chat asks
 * which service, a few questions for it and a name, then opens WhatsApp with the message written: a stay on that
 * place's line, everything else on the main line. A native popover, so Esc and a click outside close it.
 * Phones: the phone bar's WhatsApp icon opens it (EnquiryDock).
 */
export function WhatsAppChat() {
  const path = usePathname();
  const { properties, findProperty } = useSite();
  const placeName = (slug: string) => {
    const p = findProperty(slug);
    return p && `${p.name}, ${p.place}`;
  };
  const ctx = pageContext(path, (s) => Boolean(findProperty(s)));
  const [phase, setPhase] = useState<"icon" | "full" | "hidden">("icon");
  const [service, setService] = useState<Service | null>(ctx.service ?? null);
  const [a, setA] = useState<Answers>(emptyAnswers(ctx.place));
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState("");
  const [today, setToday] = useState("");
  const pop = useRef<HTMLDivElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => setToday(localDate(0)), []);

  // icon → label after a little scroll → gone once the footer is half way up the screen. It never covers a link or button
  // of the page (user, 2026-12-11): over one it drops its label, and if even the round icon would cover it, it steps away.
  useEffect(() => {
    let nearFooter = false;
    let frame = 0;
    // a control of the page under the button's corner, sampled across the given width from its fixed right edge
    const covers = (width: number) => {
      const b = fab.current;
      if (!b) return false;
      const r = b.getBoundingClientRect();
      for (let x = r.right - 4; x > r.right - width; x -= 20)
        for (const y of [r.top + 6, r.top + r.height / 2, r.bottom - 6]) {
          const under = document.elementsFromPoint(x, y).find((e) => !b.contains(e));
          if (under?.closest("a, button, input, select, textarea, summary, label, [role=tab]")) return true;
        }
      return false;
    };
    const update = () => {
      frame = 0;
      if (nearFooter) return setPhase("hidden");
      const full = 76 + (fab.current?.querySelector(".wa-fab-label")?.scrollWidth ?? 160); // icon, gap and padding around the label
      setPhase(covers(56) ? "hidden" : scrollY > 160 && !covers(full) ? "full" : "icon");
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const footer = document.getElementById("site-footer");
    const io = footer && new IntersectionObserver(([e]) => ((nearFooter = e.isIntersecting || e.boundingClientRect.top < 0), update()), { rootMargin: "0px 0px -50% 0px" });
    if (footer) io!.observe(footer);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    update();
    return () => {
      io?.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, [path]);

  // each time it opens, start from what this page is about (the name typed earlier is kept)
  useEffect(() => {
    const el = pop.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      if ((e as ToggleEvent).newState !== "open") return;
      setToday(localDate(0));
      setService(ctx.service ?? null);
      setA((old) => ({ ...emptyAnswers(ctx.place), name: old.name }));
      setErrors({});
      setSent("");
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, [ctx.service, ctx.place]);

  const set = (k: keyof Answers) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setA((x) => ({ ...x, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const fid = (k: string) => `${id}-${k}`;
  const field = (k: keyof Answers) => ({ id: fid(k), name: k, value: a[k], onChange: set(k), className: "field-input", "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${fid(k)}-error` : undefined });
  const label = (k: string, text: string) => (
    <label className="field-label" htmlFor={fid(k)} id={`${fid(k)}-label`}>
      {text}
    </label>
  );
  const error = (k: keyof Answers) =>
    errors[k] && (
      <p className="field-error" id={`${fid(k)}-error`}>
        <AlertIcon />
        <span>{errors[k]}</span>
      </p>
    );
  // the house dropdown, as in the enquiry form: its list is drawn in the site's own type, not the browser's
  const pick = (k: keyof Answers, options: Options) => <Listbox id={fid(k)} labelId={`${fid(k)}-label`} name={k} value={a[k]} options={options} onChange={(v) => setA((x) => ({ ...x, [k]: v }))} />;
  const places = (events: boolean) =>
    pick("place", [
      { value: "", label: events ? "Not decided" : "Any of our places" },
      ...(events ? [{ value: "suggest", label: "Please suggest a venue" }] : []),
      ...placeGroups(properties).map((g) => ({ label: g.label, options: g.properties.map((p) => ({ value: p.slug, label: p.name })) })),
      ...(events ? [{ value: "elsewhere", label: "Somewhere of my own choosing" }] : []),
    ]);
  // the house date picker, as in the enquiry forms: a stay needs a check-out; an event may be one day. It needs today (the
  // guest's own date, known only in the browser) to draw its first month, so until then the plain date fields stand in.
  const dates = (text: string, single: boolean, placeholder: string) => {
    const fallback = (
      <div className="wa-two">
        <input type="date" aria-label={single ? "From" : "Check-in"} min={today || undefined} {...field("from")} />
        <input type="date" aria-label={single ? "To" : "Check-out"} min={a.from || today || undefined} {...field("to")} />
      </div>
    );
    return (
      <div className="field">
        <span className="field-label" id={`${fid("from")}-label`}>
          {text}
        </span>
        {today ? (
          <DateRange
            id={fid("from")}
            labelId={`${fid("from")}-label`}
            single={single}
            min={today}
            value={{ from: a.from, to: a.to }}
            onChange={(r) => {
              setA((x) => ({ ...x, from: r.from, to: r.to }));
              if (errors.to) setErrors((x) => ({ ...x, to: undefined }));
            }}
            names={["from", "to"]}
            placeholder={placeholder}
            invalid={!!errors.to}
            describedBy={errors.to ? `${fid("to")}-error` : undefined}
            fallback={fallback}
          />
        ) : (
          fallback
        )}
        {error("to")}
      </div>
    );
  };
  const count = (k: "adults" | "children", text: string, from: number) => (
    <div className="field">
      {label(k, text)}
      {pick(k, Array.from({ length: 21 - from }, (_, i) => ({ value: String(from + i), label: String(from + i) })))}
    </div>
  );
  const choice = (k: "occasion" | "guests", text: string, options: string[]) => (
    <div className="field">
      {label(k, text)}
      {pick(k, [{ value: "", label: "Not sure yet" }, ...options.map((o) => ({ value: o, label: o }))])}
    </div>
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!service) return;
    const found = validate(service, a);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(fid(first))?.focus();
    const text = buildMessage(service, a, placeName, `citrinehotels.com${path}`);
    const url = whatsappFor(service === "stay" ? a.place || undefined : undefined, text);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(url);
  }

  const title = sent ? "Your message is ready" : service ? services.find((s) => s.id === service)!.title : "How can we help?";

  return (
    <>
      <button ref={fab} type="button" className="wa-fab btn btn-primary" data-phase={phase} popoverTarget={WHATSAPP_POPOVER} aria-label={`${ctx.label} on WhatsApp`} tabIndex={phase === "hidden" ? -1 : undefined}>
        <WhatsAppIcon />
        <span className="wa-fab-label" aria-hidden>
          {ctx.label}
        </span>
      </button>
      <div ref={pop} id={WHATSAPP_POPOVER} popover="auto" className="wa-pop glass" role="dialog" aria-labelledby="wa-title" data-lenis-prevent>
        <div className="wa-head">
          {service && !sent && (
            <button type="button" className="text-link wa-back" onClick={() => setService(null)}>
              ← All services
            </button>
          )}
          <h2 id="wa-title" className="font-heading text-h4 text-fg-primary">
            {title}
          </h2>
          <p className="text-fg-secondary">
            {sent ? "WhatsApp has opened in a new tab with your message written. Send it there and we'll reply on WhatsApp." : service ? "A few details, and WhatsApp opens with your message written." : "Choose one, answer a few questions, and WhatsApp opens with your message written."}
          </p>
          <button type="button" className="icon-btn icon-btn-plain wa-close" popoverTarget={WHATSAPP_POPOVER} popoverTargetAction="hide" aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden focusable={false}>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {sent ? (
          <div className="wa-body">
            <a className="btn btn-primary wa-send" href={sent} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Open WhatsApp again
            </a>
            <button type="button" className="text-link justify-self-start" onClick={() => setSent("")}>
              Change my answers
            </button>
          </div>
        ) : !service ? (
          <div className="wa-list" data-no-overlap>
            {services.map((s) => (
              <button key={s.id} type="button" className={`wa-row${s.id === ctx.service ? " wa-row-here" : ""}`} onClick={() => setService(s.id)}>
                <span>
                  {s.title}
                  <small>{s.hint}</small>
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable={false}>
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>
        ) : (
          <form className="wa-body" noValidate onSubmit={onSubmit}>
            {service === "stay" && (
              <>
                <div className="field">
                  {label("place", "Where would you like to stay?")}
                  {places(false)}
                </div>
                {dates("When", false, "Check-in – check-out")}
                <div className="wa-two">
                  {count("adults", "Adults", 1)}
                  {count("children", "Children", 0)}
                </div>
              </>
            )}
            {service === "wedding" && (
              <>
                {choice("occasion", "What are you celebrating?", weddingOccasions)}
                {dates("When", true, "Choose a date, or a range")}
                {choice("guests", "How many guests?", guestBands.map((b) => b.label))}
                <div className="field">
                  {label("place", "Where?")}
                  {places(true)}
                </div>
              </>
            )}
            {service === "business" && (
              <>
                {choice("occasion", "What kind of event?", businessOccasions)}
                {dates("When", true, "Choose a date, or a range")}
                {choice("guests", "How many people?", guestBands.map((b) => b.label))}
                <div className="field">
                  {label("place", "Where?")}
                  {places(true)}
                </div>
                <div className="field">
                  {label("company", "Company (optional)")}
                  <input type="text" autoComplete="organization" maxLength={120} {...field("company")} />
                </div>
              </>
            )}
            <div className="field">
              {label("name", "Your name")}
              <input type="text" autoComplete="name" required maxLength={80} {...field("name")} />
              {error("name")}
            </div>
            <div className="field">
              {label("note", service === "other" ? "Your question" : "Anything else? (optional)")}
              <textarea rows={service === "other" ? 4 : 2} maxLength={600} required={service === "other"} {...field("note")} />
              {error("note")}
            </div>
            <button type="submit" className="btn btn-primary wa-send">
              <WhatsAppIcon /> Continue on WhatsApp
            </button>
          </form>
        )}
      </div>
    </>
  );
}
