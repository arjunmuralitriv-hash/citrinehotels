"use client";
import type { EnquiryData } from "./enquiry-validation";
import type { EventEnquiryData } from "./event-enquiry-validation";
import { useState } from "react";
import { basicMobile, type MobileCheck } from "./enquiry-validation";

/**
 * The mobile check a form uses: the quick shape check, then the country rules (lib/phone.ts, about 25 KB) once `load`
 * runs, on the form's first focus, so pages that never open a form never fetch them.
 */
/** The quick check, a loader for the country rules, and (once loaded) a formatter that groups a valid number for reading. */
export function useMobileCheck(): [MobileCheck, () => void, (v: string) => string] {
  const [phone, setPhone] = useState<typeof import("./phone") | null>(null);
  const load = () => {
    if (!phone) import("./phone").then(setPhone).catch(() => {});
  };
  return [phone?.isMobile ?? basicMobile, load, phone?.chunkMobile ?? ((v) => v)];
}

/** A short side-to-side shake for a field just found invalid; none under reduced motion. */
export function shake(el: Element) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.animate([0, -6, 5, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 360, easing: "ease-out" });
}

/** Shake every field marked invalid inside `root`, once the new errors are on screen. */
export const shakeInvalid = (root: HTMLElement | null) =>
  requestAnimationFrame(() => root?.querySelectorAll<HTMLElement>('[aria-invalid="true"], [data-invalid]').forEach(shake));

/** A room enquiry arrives as a note ("Room: Bulbul") the guest can see and edit; the form has no room field. */
export type EnquiryPrefill = Partial<Pick<EnquiryData, "property" | "checkIn" | "checkOut" | "adults" | "children" | "notes">>;

const OPEN = "citrine:enquire";

/** Open the "Plan your stay" sheet from anywhere (the sheet listens for this). */
export function openEnquiry(prefill: EnquiryPrefill = {}) {
  window.dispatchEvent(new CustomEvent<EnquiryPrefill>(OPEN, { detail: { property: activeProperty, ...prefill } }));
}
export function onOpenEnquiry(fn: (p: EnquiryPrefill) => void) {
  const h = (e: Event) => fn((e as CustomEvent<EnquiryPrefill>).detail);
  window.addEventListener(OPEN, h);
  return () => window.removeEventListener(OPEN, h);
}

/** The place showing in the hero, so "Plan your stay" opens with it chosen. */
let activeProperty = "";
export const setActiveProperty = (slug: string) => {
  activeProperty = slug;
};
export const getActiveProperty = () => activeProperty;

export type SubmitResult = { status: "sent" } | { status: "not-connected" } | { status: "failed" } | { status: "invalid"; errors: Record<string, string> };

/**
 * Sends an enquiry to the server (app/api/enquiry/route.ts), which checks the robot token (Cloudflare Turnstile) and the
 * fields again. The server emails it to the team ("sent"), or answers "not-connected" while no email key is set. The guest's
 * details go in the request body, never in a URL.
 */
export async function submitEnquiry(kind: "stay" | "event", data: EnquiryData | EventEnquiryData, token: string): Promise<SubmitResult> {
  const r = await fetch("/api/enquiry", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, data, token }) });
  const body = (await r.json().catch(() => null)) as SubmitResult | null;
  if (body?.status === "invalid" && body.errors && typeof body.errors === "object") return body;
  return r.ok && body && (body.status === "sent" || body.status === "not-connected") ? body : { status: "failed" };
}

const VENUE = "citrine:event-venue";
/** A venue card's "Enquire" chooses that venue in the event enquiry form on the page. */
export const chooseVenue = (slug: string) => window.dispatchEvent(new CustomEvent<string>(VENUE, { detail: slug }));
export function onChooseVenue(fn: (slug: string) => void) {
  const h = (e: Event) => fn((e as CustomEvent<string>).detail);
  window.addEventListener(VENUE, h);
  return () => window.removeEventListener(VENUE, h);
}
