"use client";
import { trackLead } from "@/lib/trackers";
import { useEffect, useId, useRef, useState } from "react";
import { placeGroups, type Property } from "@/data/properties";
import { Turnstile } from "../forms/Turnstile";
import { useSite } from "../SiteData";
import { contact, mailHref, telHref, whatsappHref } from "@/config/contact";
import { shake, shakeInvalid, submitEnquiry, useMobileCheck, type EnquiryPrefill, type SubmitResult } from "@/lib/enquiry";
import { localDate, validateEnquiry, type EnquiryData, type EnquiryErrors, type EnquiryField } from "@/lib/enquiry-validation";
import { AlertIcon, WhatsAppIcon, InfoIcon, PhoneIcon } from "../icons";
import { Listbox, type Options } from "../forms/Listbox";
import { DateRange } from "../forms/DateRange";
import { Guests } from "../forms/Guests";
import { useHydrated } from "../forms/popover";

const count = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => String(from + i));
const LABELS: Record<EnquiryField, string> = {
  property: "Property",
  checkIn: "Check-in",
  checkOut: "Check-out",
  adults: "Guests",
  children: "Children",
  name: "Name",
  mobile: "Mobile number",
  notes: "Anything we should know? (optional)",
};

/** "Any of our places", then every property grouped country, then region ("India · Kerala"), from the data. */
export const placeOptions = (properties: Property[]): Options => [
  { value: "", label: "Any of our places" },
  ...placeGroups(properties).map((g) => ({ label: `${g.country} · ${g.region}`, options: g.properties.map((p) => ({ value: p.slug, label: `${p.name}, ${p.place}` })) })),
];

/** The guests fields with JavaScript off: two native selects. */
export function GuestsFallback({ id, adults, kids, onAdults, onKids }: { id: string; adults: string; kids: string; onAdults: (v: string) => void; onKids: (v: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <select id={id} name="adults" aria-label="Adults" className="field-input" value={adults} onChange={(e) => onAdults(e.target.value)}>
        {count(1, 20).map((n) => (
          <option key={n} value={n}>
            {n === "1" ? "1 adult" : `${n} adults`}
          </option>
        ))}
      </select>
      <select name="children" aria-label="Children" className="field-input" value={kids} onChange={(e) => onKids(e.target.value)}>
        {count(0, 19).map((n) => (
          <option key={n} value={n}>
            {n === "1" ? "1 child" : `${n} children`}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * The enquiry form used by the sheet and by the "Plan your stay" section (DESIGN.md §9.3, §9.8).
 * Validates on blur and on submit; the submit goes to `submitEnquiry` in lib/enquiry.ts, which is not connected yet.
 */
/** `whatsapp={false}` where the copy offers Call only, until the client confirms the number takes WhatsApp. */
export function EnquiryForm({ prefill, layout = "sheet", whatsapp = true }: { prefill?: EnquiryPrefill; layout?: "sheet" | "inline"; whatsapp?: boolean }) {
  const { properties } = useSite();
  const id = useId();
  const hydrated = useHydrated();
  const [data, setData] = useState<EnquiryData>({ property: "", checkIn: "", checkOut: "", adults: "2", children: "0", name: "", mobile: "", notes: "" });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [ready, setReady] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const resultBox = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [mobileCheck, loadMobileCheck, chunkMobile] = useMobileCheck();

  // Dates default to tonight → tomorrow in the guest's own time zone, so they are set on the client.
  useEffect(() => {
    setData((d) => ({
      ...d,
      property: prefill?.property ?? d.property,
      adults: prefill?.adults ?? d.adults,
      children: prefill?.children ?? d.children,
      notes: prefill?.notes ?? d.notes,
      checkIn: prefill?.checkIn || d.checkIn || localDate(0),
      checkOut: prefill?.checkOut || d.checkOut || localDate(1),
    }));
    setReady(true);
  }, [prefill]);

  const fid = (f: EnquiryField) => `${id}-${f}`;
  const check = (next: EnquiryData, f: EnquiryField) => setErrors((e) => ({ ...e, [f]: validateEnquiry(next, localDate(0), mobileCheck)[f] }));
  const set = (f: EnquiryField) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...data, [f]: e.target.value };
    setData(next);
    setResult(null);
    if (errors[f]) check(next, f); // clear an error as soon as it is fixed; new errors wait for blur
    if (f === "checkIn" && errors.checkOut) check(next, "checkOut");
  };
  const blur = (f: EnquiryField) => (e: React.FocusEvent<HTMLElement>) => {
    // a valid number is shown back in its groups ("+91 98765 43210"), easier to check at a glance than ten digits in a row
    const next = f === "mobile" ? { ...data, mobile: chunkMobile(data.mobile) } : data;
    if (next !== data) setData(next);
    check(next, f);
    if (validateEnquiry(next, localDate(0), mobileCheck)[f]) shake(e.currentTarget);
  };
  /** For the house controls, which hand back values rather than change events. */
  const setValues = (v: Partial<EnquiryData>) => {
    setData((d) => {
      const next = { ...d, ...v };
      setErrors((e) => {
        const found = validateEnquiry(next, localDate(0), mobileCheck);
        const out = { ...e };
        for (const f of Object.keys(v) as EnquiryField[]) if (e[f] || (f === "children" && e.adults)) out[f === "children" ? "adults" : f] = found[f === "children" ? "adults" : f];
        return out;
      });
      return next;
    });
    setResult(null);
  };
  const setValue = (f: EnquiryField, value: string) => setValues({ [f]: value });
  const pickErrors = (fs: EnquiryField[]) => {
    const found = validateEnquiry(data, localDate(0), mobileCheck);
    return Object.fromEntries(fs.filter((f) => found[f] && data.checkIn).map((f) => [f, found[f]]));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateEnquiry(data, localDate(0), mobileCheck);
    setErrors(found);
    if (Object.keys(found).length) {
      setShowSummary(true);
      requestAnimationFrame(() => summary.current?.focus());
      shakeInvalid(form.current);
      return;
    }
    setShowSummary(false);
    setBusy(true);
    const r = await submitEnquiry("stay", data, token).catch((): SubmitResult => ({ status: "failed" }));
    setRound((n) => n + 1);
    setBusy(false);
    if (r.status === "invalid") {
      // the server's fuller checks (country rules for the number) found something the quick check let through
      setErrors(r.errors as EnquiryErrors);
      setShowSummary(true);
      requestAnimationFrame(() => summary.current?.focus());
      shakeInvalid(form.current);
      return;
    }
    setResult(r);
    if (r.status === "sent") trackLead("stay");
    requestAnimationFrame(() => resultBox.current?.focus());
  }

  const describedBy = (f: EnquiryField) => (errors[f] ? `${fid(f)}-error` : undefined);
  const fieldProps = (f: EnquiryField) => ({
    id: fid(f),
    name: f,
    value: data[f],
    onChange: set(f),
    onBlur: blur(f),
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": describedBy(f),
    className: "field-input",
  });
  const label = (f: EnquiryField) => (
    <label className="field-label" htmlFor={fid(f)} id={`${fid(f)}-label`}>
      {LABELS[f]}
    </label>
  );
  const error = (f: EnquiryField) =>
    errors[f] ? (
      <p className="field-error" id={`${fid(f)}-error`}>
        <AlertIcon />
        <span>{errors[f]}</span>
      </p>
    ) : null;
  const errorList = (Object.keys(errors) as EnquiryField[]).filter((f) => errors[f]);
  const two = layout === "inline" ? "md:grid-cols-2" : "sm:grid-cols-2";

  return (
    <form ref={form} noValidate onSubmit={onSubmit} onFocus={loadMobileCheck} className="grid gap-5" aria-describedby={`${id}-note`}>
      {showSummary && errorList.length > 0 && (
        <div ref={summary} tabIndex={-1} className="alert alert-error" role="alert">
          <p className="font-ui text-label">Please check {errorList.length === 1 ? "one field" : `${errorList.length} fields`}:</p>
          <ul className="grid gap-1">
            {errorList.map((f) => (
              <li key={f}>
                <a
                  href={`#${fid(f)}`}
                  onClick={(e) => {
                    // move focus to the field itself (works inside the sheet, where smooth scroll is stopped)
                    e.preventDefault();
                    (document.getElementById(fid(f)) ?? document.getElementById(fid("checkIn")))?.focus();
                  }}
                >
                  {LABELS[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="field">
        {label("property")}
        <Listbox id={fid("property")} labelId={`${fid("property")}-label`} name="property" value={data.property} options={placeOptions(properties)} onChange={(v) => setValue("property", v)} />
      </div>
      <div className="field">
        <span className="field-label" id={`${id}-when`}>
          When
        </span>
        <DateRange
          id={fid("checkIn")}
          labelId={`${id}-when`}
          min={hydrated ? localDate(0) : ""}
          value={{ from: data.checkIn, to: data.checkOut }}
          onChange={(r) => setValues({ checkIn: r.from, checkOut: r.to })}
          onClose={() => setErrors((e) => ({ ...e, checkIn: undefined, checkOut: undefined, ...pickErrors(["checkIn", "checkOut"]) }))}
          names={["checkIn", "checkOut"]}
          invalid={!!(errors.checkIn || errors.checkOut)}
          describedBy={errors.checkIn ? `${fid("checkIn")}-error` : errors.checkOut ? `${fid("checkOut")}-error` : undefined}
          placeholder="Check-in – check-out"
          fallback={
            <div className={`grid gap-5 ${two}`}>
              <div className="field">
                {label("checkIn")}
                <input type="date" min={ready ? localDate(0) : undefined} {...fieldProps("checkIn")} />
              </div>
              <div className="field">
                {label("checkOut")}
                <input type="date" min={data.checkIn || undefined} {...fieldProps("checkOut")} />
              </div>
            </div>
          }
        />
        {error("checkIn")}
        {error("checkOut")}
      </div>
      <div className="field">
        {label("adults")}
        <Guests
          id={fid("adults")}
          labelId={`${fid("adults")}-label`}
          adults={data.adults}
          kids={data.children}
          onChange={(v) => setValues(v)}
          names={["adults", "children"]}
          invalid={!!errors.adults}
          describedBy={errors.adults ? `${fid("adults")}-error` : undefined}
          fallback={<GuestsFallback id={fid("adults")} adults={data.adults} kids={data.children} onAdults={(v) => setValue("adults", v)} onKids={(v) => setValue("children", v)} />}
        />
        {error("adults")}
      </div>
      <div className={`grid gap-5 ${two}`}>
        <div className="field">
          {label("name")}
          <input type="text" autoComplete="name" required {...fieldProps("name")} />
          {error("name")}
        </div>
        <div className="field">
          {label("mobile")}
          <input type="tel" autoComplete="tel" inputMode="tel" required {...fieldProps("mobile")} />
          {error("mobile")}
        </div>
      </div>
      <div className="field">
        {label("notes")}
        <textarea rows={3} {...fieldProps("notes")} />
        {error("notes")}
      </div>

      <p id={`${id}-note`} className="text-body-sm text-fg-muted">
        {/* the client's wording (2026-12-05) */}
        Submitting an enquiry does not confirm a reservation or incur any charges. Our team will get in touch by phone or WhatsApp to assist you. How we use your details: <a className="text-link" href="/privacy">Privacy Policy</a>.
      </p>

      {result && (
        <div ref={resultBox} tabIndex={-1} role="status" className={`alert ${result.status === "failed" ? "alert-error" : "alert-info"}`}>
          {result.status === "sent" && <p className="font-ui text-label">Enquiry sent. We will reply {contact.replyTime}.</p>}
          {result.status !== "sent" && (
            <>
              <p className="flex items-start gap-2 font-ui text-label">
                <InfoIcon className="mt-px size-4 flex-none" />
                {result.status === "not-connected"
                  ? "This form is not connected yet, so your enquiry has not been sent."
                  : "Your enquiry could not be sent."}
              </p>
              <p>
                To plan your stay now, call <a href={telHref(contact.tollFree)}>{contact.tollFree.label}</a> (toll free)
                {whatsapp && (
                  <>
                    , WhatsApp{" "}
                    <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                      {contact.whatsapp.label}
                    </a>
                  </>
                )}
                , or email <a href={mailHref}>{contact.email}</a>.
              </p>
            </>
          )}
        </div>
      )}

      <noscript>
        <p className="alert alert-info">
          This form needs JavaScript. Call {contact.tollFree.label} (toll free) or email {contact.email} to plan your stay.
        </p>
      </noscript>

      <Turnstile onToken={setToken} round={round} />

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn btn-primary" disabled={!ready} aria-busy={busy || undefined}>
          {busy ? "Sending…" : "Send enquiry"}
        </button>
        {whatsapp && (
          <a className="btn btn-secondary" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp
          </a>
        )}
        <a className="btn btn-secondary" href={telHref(contact.tollFree)}>
          <PhoneIcon /> Call
          <span className="sr-only"> {contact.tollFree.label}, toll free</span>
        </a>
      </div>
    </form>
  );
}
