"use client";
import { trackLead } from "@/lib/trackers";
import { useEffect, useId, useRef, useState } from "react";
import { businessOccasions, finderVenues, guestBands, weddingOccasions } from "@/data/events";
import { Turnstile } from "../forms/Turnstile";
import { useSite } from "../SiteData";
import { contact, mailHref, telHref } from "@/config/contact";
import { onChooseVenue, shake, shakeInvalid, submitEnquiry, useMobileCheck, type SubmitResult } from "@/lib/enquiry";
import { localDate } from "@/lib/enquiry-validation";
import { emptyEventEnquiry, validateEventEnquiry, type EventEnquiryData, type EventEnquiryErrors, type EventEnquiryField, type EventKind } from "@/lib/event-enquiry-validation";
import { AlertIcon, InfoIcon, PhoneIcon } from "../icons";
import { Listbox, type Options } from "../forms/Listbox";
import { DateRange } from "../forms/DateRange";
import { useHydrated } from "../forms/popover";

const opts = (xs: string[]): Options => xs.map((x) => ({ value: x, label: x }));
const OCCASIONS: Record<EventKind, string[]> = {
  wedding: ["Wedding", "Reception", "Engagement", "Other celebration"],
  business: ["Meeting", "Conference", "Offsite or retreat", "Incentive trip", "Other"],
};
const LAYOUTS = ["Theatre", "Classroom", "Boardroom", "U-shape", "Cabaret", "Banquet", "Not sure"];
const GUESTS = [...guestBands.map((b) => b.label), "Not sure yet"];

const LABELS: Record<EventEnquiryField, string> = {
  kind: "What are you planning?",
  occasion: "Occasion",
  dateFrom: "Date, or dates",
  dateTo: "Last day",
  flexible: "My dates are flexible",
  guests: "Number of guests",
  rooms: "Rooms needed (optional)",
  nights: "Nights (optional)",
  venue: "Venue",
  place: "The place you have in mind",
  ceremonies: "Ceremonies and their timings (optional)",
  company: "Company",
  layout: "Meeting layout",
  equipment: "Equipment needed (optional)",
  meals: "Meals (optional)",
  transfers: "Transfers needed?",
  transfersFrom: "Transfers from where?",
  budget: "Budget per person (optional)",
  name: "Your name",
  mobile: "Mobile number",
  email: "Email (optional)",
  notes: "Anything else (optional)",
};

/**
 * The event enquiry, one form for both paths (copy/pages/weddings-and-events.md): on the hub the first question chooses a
 * wedding or a business event and shows that path's fields; the child pages fix the path. Enquiry only, no prices.
 * Submits through lib/enquiry.ts, which is not connected yet.
 */
export function EventEnquiryForm({ kind: fixed }: { kind?: EventKind }) {
  const site = useSite();
  const { countries } = site;
  const id = useId();
  const [data, setData] = useState<EventEnquiryData>(() => emptyEventEnquiry(fixed ?? ""));
  const [errors, setErrors] = useState<EventEnquiryErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const summary = useRef<HTMLDivElement>(null);
  const resultBox = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [mobileCheck, loadMobileCheck, chunkMobile] = useMobileCheck();
  const kind = data.kind;
  const business = kind === "business";
  // the guest's own date, read only in the browser (a prerender may not read the clock)
  const today = useHydrated() ? localDate(0) : "";

  useEffect(() => onChooseVenue((venue) => setData((d) => ({ ...d, venue }))), []);

  const fid = (f: EventEnquiryField) => `${id}-${f}`;
  const setValues = (v: Partial<EventEnquiryData>) => {
    setData((d) => {
      const next = { ...d, ...v };
      setErrors((e) => {
        const found = validateEventEnquiry(next, today, mobileCheck);
        const out = { ...e };
        for (const f of Object.keys(v) as EventEnquiryField[]) if (e[f]) out[f] = found[f];
        return out;
      });
      return next;
    });
    setResult(null);
  };
  const check = (f: EventEnquiryField, el?: Element | null) => {
    const err = validateEventEnquiry(data, today, mobileCheck)[f];
    setErrors((e) => ({ ...e, [f]: err }));
    if (err && el) shake(el);
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const all = validateEventEnquiry(data, localDate(0), mobileCheck);
    // until the kind is chosen only that field is on screen, so only it is listed
    const found: EventEnquiryErrors = data.kind ? all : { kind: all.kind };
    setErrors(found);
    if (Object.keys(found).length) {
      setShowSummary(true);
      requestAnimationFrame(() => summary.current?.focus());
      shakeInvalid(form.current);
      return;
    }
    setShowSummary(false);
    setBusy(true);
    const r = await submitEnquiry("event", data, token).catch((): SubmitResult => ({ status: "failed" }));
    setRound((n) => n + 1);
    setBusy(false);
    if (r.status === "invalid") {
      // the server's fuller checks (country rules for the number, a mail domain that exists) found something
      setErrors(r.errors as EventEnquiryErrors);
      setShowSummary(true);
      requestAnimationFrame(() => summary.current?.focus());
      shakeInvalid(form.current);
      return;
    }
    setResult(r);
    if (r.status === "sent") trackLead("event");
    requestAnimationFrame(() => resultBox.current?.focus());
  }

  const described = (f: EventEnquiryField) => (errors[f] ? `${fid(f)}-error` : undefined);
  const labelEl = (f: EventEnquiryField, text = LABELS[f]) => (
    <label className="field-label" htmlFor={fid(f)} id={`${fid(f)}-label`}>
      {text}
    </label>
  );
  const errorEl = (f: EventEnquiryField) =>
    errors[f] ? (
      <p className="field-error" id={`${fid(f)}-error`}>
        <AlertIcon />
        <span>{errors[f]}</span>
      </p>
    ) : null;
  const text = (f: EventEnquiryField, props: React.InputHTMLAttributes<HTMLInputElement> = {}, label?: string) => (
    <div className="field">
      {labelEl(f, label)}
      <input
        id={fid(f)}
        name={f}
        className="field-input"
        value={data[f]}
        onChange={(e) => setValues({ [f]: e.target.value })}
        onBlur={(e) => {
          // a valid number is shown back in its groups ("+91 98765 43210")
          if (f === "mobile" && chunkMobile(data.mobile) !== data.mobile) setValues({ mobile: chunkMobile(data.mobile) });
          check(f, e.currentTarget);
        }}
        aria-invalid={errors[f] ? true : undefined}
        aria-describedby={described(f)}
        {...props}
      />
      {errorEl(f)}
    </div>
  );
  const area = (f: EventEnquiryField) => (
    <div className="field">
      {labelEl(f)}
      <textarea id={fid(f)} name={f} rows={3} className="field-input" value={data[f]} onChange={(e) => setValues({ [f]: e.target.value })} onBlur={(e) => check(f, e.currentTarget)} aria-invalid={errors[f] ? true : undefined} aria-describedby={described(f)} />
      {errorEl(f)}
    </div>
  );
  const select = (f: EventEnquiryField, options: Options, placeholder = "Choose one", label?: string) => (
    <div className="field">
      {labelEl(f, label)}
      <Listbox
        id={fid(f)}
        labelId={`${fid(f)}-label`}
        name={f}
        value={data[f]}
        options={[{ value: "", label: placeholder }, ...options]}
        placeholder={placeholder}
        onChange={(v) => setValues({ [f]: v })}
        onClose={() => check(f)}
        invalid={!!errors[f]}
        describedBy={described(f)}
      />
      {errorEl(f)}
    </div>
  );

  const venues = finderVenues(site, business ? businessOccasions : kind === "wedding" ? weddingOccasions : undefined).map(({ property: p }) => ({ value: p.slug, label: `${p.name}, ${p.place}` }));
  const venueOptions: Options = [
    { value: "suggest", label: "Suggest one for me" },
    { label: "Featured venues", options: venues },
    ...(business ? [{ label: "Somewhere in a country", options: countries.map((c) => ({ value: `country:${c}`, label: `Anywhere in ${c}` })) }] : []),
    { value: "elsewhere", label: "I have a place in mind" },
  ];
  const errorList = (Object.keys(errors) as EventEnquiryField[]).filter((f) => errors[f]);
  const two = "grid gap-5 md:grid-cols-2";

  return (
    <form ref={form} noValidate method="post" onSubmit={onSubmit} onFocus={loadMobileCheck} className="grid gap-5" aria-describedby={`${id}-note`}>
      {showSummary && errorList.length > 0 && (
        <div ref={summary} tabIndex={-1} className="alert alert-error" role="alert">
          <p className="font-ui text-label">Please check {errorList.length === 1 ? "one field" : `${errorList.length} fields`}:</p>
          <ul className="grid gap-1">
            {errorList.map((f) => (
              <li key={f}>
                <a
                  href={`#${fid(f)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(fid(f === "dateTo" ? "dateFrom" : f))?.focus();
                  }}
                >
                  {LABELS[f].replace(" (optional)", "")}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!fixed &&
        select(
          "kind",
          [
            { value: "wedding", label: "A wedding or celebration" },
            { value: "business", label: "A meeting, conference, offsite or incentive trip" },
          ],
          "Choose one",
        )}

      {kind && (
        <>
          {business && text("company", { autoComplete: "organization" })}
          <div className={two}>
            {select("occasion", opts(OCCASIONS[kind]), "Choose one", business ? "What you're planning" : "Occasion")}
            {select("guests", opts(GUESTS), "Choose a range", business ? "Number of attendees" : "Number of guests")}
          </div>
          <div className="field">
            <span className="field-label" id={`${fid("dateFrom")}-label`}>
              {LABELS.dateFrom}
            </span>
            <DateRange
              id={fid("dateFrom")}
              labelId={`${fid("dateFrom")}-label`}
              single
              min={today}
              value={{ from: data.dateFrom, to: data.dateTo }}
              onChange={(r) => setValues({ dateFrom: r.from, dateTo: r.to })}
              onClose={() => data.dateFrom && check("dateFrom")}
              names={["dateFrom", "dateTo"]}
              placeholder="Choose a date, or a range"
              invalid={!!(errors.dateFrom || errors.dateTo)}
              describedBy={described("dateFrom") ?? described("dateTo")}
              fallback={
                <div className={two}>
                  <input type="date" id={fid("dateFrom")} name="dateFrom" aria-label="Date, or first day" className="field-input" min={today || undefined} value={data.dateFrom} onChange={(e) => setValues({ dateFrom: e.target.value })} />
                  <input type="date" name="dateTo" aria-label="Last day (optional)" className="field-input" min={data.dateFrom || today || undefined} value={data.dateTo} onChange={(e) => setValues({ dateTo: e.target.value })} />
                </div>
              }
            />
            {errorEl("dateFrom")}
            {errorEl("dateTo")}
            <label className="flex items-center gap-3 font-ui text-ui text-fg-secondary">
              <input type="checkbox" name="flexible" value="yes" className="size-4 accent-[var(--text-primary)]" checked={data.flexible === "yes"} onChange={(e) => setValues({ flexible: e.target.checked ? "yes" : "" })} />
              {LABELS.flexible}
            </label>
          </div>
          {kind === "wedding" && area("ceremonies")}
          <div className={two}>
            {text("rooms", { type: "number", inputMode: "numeric", min: 0 })}
            {text("nights", { type: "number", inputMode: "numeric", min: 0 })}
          </div>
          {select("venue", venueOptions, "Choose a venue", business ? "Where" : "Venue")}
          {data.venue === "elsewhere" && text("place")}
          {business && (
            <>
              {select("layout", opts(LAYOUTS))}
              <div className={two}>
                {text("equipment")}
                {text("meals")}
              </div>
              <div className={two}>
                {select("transfers", [
                  { value: "no", label: "No" },
                  { value: "yes", label: "Yes" },
                ])}
                {data.transfers === "yes" && text("transfersFrom", { placeholder: "Airport, station or ferry terminal" })}
              </div>
              {text("budget")}
            </>
          )}
          <div className={two}>
            {text("name", { autoComplete: "name", required: true })}
            {text("mobile", { type: "tel", autoComplete: "tel", inputMode: "tel", required: true })}
          </div>
          {text("email", { type: "email", autoComplete: "email", required: business }, business ? "Work email" : undefined)}
          {area("notes")}
        </>
      )}

      <p id={`${id}-note`} className="text-body-sm text-fg-muted">
        Nothing is booked or charged. A person at Citrine replies with ideas and a proposal. How we use your details: <a className="text-link" href="/privacy">Privacy Policy</a>.
      </p>

      {result && (
        <div ref={resultBox} tabIndex={-1} role="status" className={`alert ${result.status === "failed" ? "alert-error" : "alert-info"}`}>
          {result.status === "sent" ? (
            <p className="font-ui text-label">Enquiry sent. We will reply {contact.replyTime}.</p>
          ) : (
            <>
              <p className="flex items-start gap-2 font-ui text-label">
                <InfoIcon className="mt-px size-4 flex-none" />
                {result.status === "not-connected" ? "This form is not connected yet, so your enquiry has not been sent." : "Your enquiry could not be sent."}
              </p>
              <p>
                To plan your event now, call <a href={telHref(contact.mobiles[0])}>{contact.mobiles[0].label}</a> or {contact.tollFree.label} (toll free in India), or email{" "}
                <a href={mailHref}>{contact.email}</a>.
              </p>
            </>
          )}
        </div>
      )}

      <noscript>
        <p className="alert alert-info">
          This form needs JavaScript. Call {contact.tollFree.label} (toll free in India) or email {contact.email} to plan your event.
        </p>
      </noscript>

      <Turnstile onToken={setToken} round={round} />

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={busy} aria-busy={busy || undefined}>
          {busy ? "Sending…" : "Send enquiry"}
        </button>
        <a className="btn btn-secondary" href={telHref(contact.tollFree)}>
          <PhoneIcon /> Call
          <span className="sr-only"> {contact.tollFree.label}, toll free</span>
        </a>
      </div>
    </form>
  );
}
