/**
 * Event enquiry fields and their checks (copy/pages/weddings.md and meetings-and-events.md, "enquiry form fields").
 * One form, two paths: `kind` is a wedding or celebration, or a business event. Pure, so it runs on the server later.
 */

export type EventKind = "wedding" | "business";

export type EventEnquiryData = {
  kind: EventKind | "";
  occasion: string; // wedding: Wedding · Reception · Engagement · Other celebration; business: Meeting · Conference · …
  dateFrom: string; // yyyy-mm-dd
  dateTo: string; // optional: a single day leaves it empty
  flexible: string; // "yes" or ""
  guests: string; // a band label from data/events.ts guestBands, or "Not sure yet"
  rooms: string; // optional
  nights: string; // optional
  venue: string; // a property slug, "suggest", "elsewhere" or "country:<name>"
  place: string; // when venue is "elsewhere"
  ceremonies: string; // wedding
  company: string; // business
  layout: string; // business
  equipment: string; // business
  meals: string; // business
  transfers: string; // business: "" | "no" | "yes"
  transfersFrom: string; // business, when transfers is "yes"
  budget: string; // business, optional: the client's own figure per person
  name: string;
  mobile: string;
  email: string; // required for business (a work email), optional for a wedding
  notes: string;
};

export type EventEnquiryField = keyof EventEnquiryData;
export type EventEnquiryErrors = Partial<Record<EventEnquiryField, string>>;

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const optionalCount = (s: string, max: number) => s.trim() === "" || (Number.isInteger(Number(s)) && Number(s) >= 0 && Number(s) <= max);

export const emptyEventEnquiry = (kind: EventKind | "" = ""): EventEnquiryData => ({
  kind, occasion: "", dateFrom: "", dateTo: "", flexible: "", guests: "", rooms: "", nights: "", venue: "", place: "", ceremonies: "",
  company: "", layout: "", equipment: "", meals: "", transfers: "", transfersFrom: "", budget: "", name: "", mobile: "", email: "", notes: "",
});

/** `today` is the guest's local date (yyyy-mm-dd). */
export function validateEventEnquiry(d: EventEnquiryData, today: string): EventEnquiryErrors {
  const e: EventEnquiryErrors = {};
  const business = d.kind === "business";
  if (!d.kind) e.kind = "Choose what you're planning.";
  if (!d.occasion) e.occasion = business ? "Choose what you're planning." : "Choose the occasion.";
  if (!DATE.test(d.dateFrom)) e.dateFrom = "Choose the date, or the first day.";
  else if (d.dateFrom < today) e.dateFrom = "The date can't be in the past.";
  if (d.dateTo && (!DATE.test(d.dateTo) || (DATE.test(d.dateFrom) && d.dateTo < d.dateFrom))) e.dateTo = "The last day can't be before the first.";
  if (!d.guests) e.guests = business ? "Choose the number of attendees." : "Choose the number of guests.";
  if (!optionalCount(d.rooms, 2000)) e.rooms = "Enter a number of rooms, or leave it empty.";
  if (!optionalCount(d.nights, 60)) e.nights = "Enter a number of nights, or leave it empty.";
  if (d.venue === "elsewhere" && d.place.trim().length < 2) e.place = "Tell us the place you have in mind.";
  if (business && d.company.trim().length < 2) e.company = "Enter your company's name.";
  if (d.name.trim().length < 2) e.name = "Enter your name.";
  const digits = d.mobile.replace(/\D/g, "");
  if (!d.mobile.trim()) e.mobile = "Enter a mobile number so we can reply.";
  else if (!/^\+?[\d\s()-]+$/.test(d.mobile.trim()) || digits.length < 8 || digits.length > 15)
    e.mobile = "Enter a mobile number with its country code, for example +91 98765 43210.";
  if (business && !d.email.trim()) e.email = "Enter your work email.";
  else if (d.email.trim() && !EMAIL.test(d.email.trim())) e.email = "Enter an email address, for example name@company.com.";
  for (const f of ["ceremonies", "equipment", "meals", "transfersFrom", "budget", "place"] as const)
    if (d[f].length > 500) e[f] = "Keep this under 500 characters.";
  if (d.notes.length > 2000) e.notes = "Keep this under 2,000 characters.";
  return e;
}
