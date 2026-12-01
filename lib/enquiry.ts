"use client";
import type { EnquiryData } from "./enquiry-validation";
import type { EventEnquiryData } from "./event-enquiry-validation";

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

export type SubmitResult = { status: "sent" } | { status: "not-connected" } | { status: "failed" };

/**
 * THE SUBMIT HANDLER. There is no backend yet, so nothing is sent and the form says so.
 *
 * To connect it: post `data` to a Route Handler or Server Action that validates again with
 * `validateEnquiry` (the trust boundary is the server), rate-limits, and forwards the enquiry
 * (email to the reservations desk, or a CRM). Return { status: "sent" } on success and
 * { status: "failed" } on any error. Never put the guest's details in a URL.
 */
export async function submitEnquiry(data: EnquiryData | EventEnquiryData): Promise<SubmitResult> {
  void data;
  return { status: "not-connected" };
}

const VENUE = "citrine:event-venue";
/** A venue card's "Enquire" chooses that venue in the event enquiry form on the page. */
export const chooseVenue = (slug: string) => window.dispatchEvent(new CustomEvent<string>(VENUE, { detail: slug }));
export function onChooseVenue(fn: (slug: string) => void) {
  const h = (e: Event) => fn((e as CustomEvent<string>).detail);
  window.addEventListener(VENUE, h);
  return () => window.removeEventListener(VENUE, h);
}
