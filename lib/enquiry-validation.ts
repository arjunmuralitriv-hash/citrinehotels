/** Enquiry fields and their checks. Pure, so it runs in the browser now and on the server later. */

export type EnquiryData = {
  property: string;
  checkIn: string; // yyyy-mm-dd
  checkOut: string;
  adults: string;
  children: string;
  name: string;
  mobile: string;
  notes: string;
};

export type EnquiryField = keyof EnquiryData;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** `today` is the guest's local date (yyyy-mm-dd), passed in so the check is testable. */
export function validateEnquiry(d: EnquiryData, today: string): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!DATE.test(d.checkIn)) e.checkIn = "Choose a check-in date.";
  else if (d.checkIn < today) e.checkIn = "Check-in can't be in the past.";
  if (!DATE.test(d.checkOut)) e.checkOut = "Choose a check-out date.";
  else if (DATE.test(d.checkIn) && d.checkOut <= d.checkIn) e.checkOut = "Check-out must be after check-in.";
  const adults = Number(d.adults), children = Number(d.children || 0);
  if (!Number.isInteger(adults) || !Number.isInteger(children) || adults < 1 || children < 0 || adults + children > 20)
    e.adults = "Enter the number of guests: at least 1 adult, and 20 guests at most.";
  if (d.name.trim().length < 2) e.name = "Enter your name.";
  const digits = d.mobile.replace(/\D/g, "");
  if (!d.mobile.trim()) e.mobile = "Enter a mobile number so we can reply.";
  else if (!/^\+?[\d\s()-]+$/.test(d.mobile.trim()) || digits.length < 8 || digits.length > 15)
    e.mobile = "Enter a mobile number with its country code, for example +91 98765 43210.";
  if (d.notes.length > 1000) e.notes = "Keep special requirements under 1,000 characters.";
  return e;
}

/** Local yyyy-mm-dd, offset by `days`. */
export function localDate(days = 0, from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
