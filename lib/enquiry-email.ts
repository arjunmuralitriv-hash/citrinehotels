import type { EnquiryData } from "./enquiry-validation";
import type { EventEnquiryData } from "./event-enquiry-validation";

/**
 * Website enquiries by email (user, 2026-12-08: to crs@ and samson@citrinehotels.com), sent through Resend's API with
 * fetch, no SDK. With no RESEND_API_KEY nothing is sent and the route answers "not-connected", as before (.env.example).
 * Plain text only, so nothing a guest types can become markup; each value is cut to a sane length.
 */
/** Every enquiry goes to reservations, with Samson in CC (user, 2026-12-21). ENQUIRY_TO and ENQUIRY_CC override each. */
export const defaultRecipients = { to: ["crs@citrinehotels.com"], cc: ["samson@citrinehotels.com"] };

export type Mail = { subject: string; text: string; replyTo?: string };
type Names = (slug: string) => string | undefined;

const clip = (v: unknown, max = 500) => String(v ?? "").replace(/\s+$/g, "").slice(0, max);
const line = (v: unknown) => clip(v, 200).replace(/[\r\n]+/g, " ").trim();
const rows = (pairs: [string, unknown][]) =>
  pairs
    .map(([k, v]) => [k, line(v)] as const)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
const notes = (v: unknown) => (clip(v, 4000).trim() ? `\n\nNotes (written by the guest):\n${clip(v, 4000).trim()}` : "");

export function stayMail(d: EnquiryData, names: Names): Mail {
  const place = d.property ? (names(d.property) ?? d.property) : "Any of our places";
  return {
    subject: `Stay enquiry: ${line(place)}, ${line(d.checkIn)} to ${line(d.checkOut)} (${line(d.name)})`,
    text: `${rows([["Place", place], ["Check-in", d.checkIn], ["Check-out", d.checkOut], ["Adults", d.adults], ["Children", d.children], ["Name", d.name], ["Mobile", d.mobile]])}${notes(d.notes)}\n\nSent from the enquiry form on citrinehotels.com.`,
  };
}

export function eventMail(d: EventEnquiryData, names: Names): Mail {
  const venue =
    d.venue === "suggest" ? "Citrine to suggest" : d.venue === "elsewhere" ? `Elsewhere: ${line(d.place)}` : d.venue.startsWith("country:") ? `Anywhere in ${d.venue.slice(8)}` : (names(d.venue) ?? d.venue);
  const what = d.kind === "business" ? "Event enquiry" : "Wedding enquiry";
  const dates = d.dateTo ? `${line(d.dateFrom)} to ${line(d.dateTo)}` : line(d.dateFrom);
  return {
    subject: `${what}: ${line(d.occasion)}, ${dates} (${line(d.company || d.name)})`,
    text: `${rows([
      ["Occasion", d.occasion],
      ["Dates", dates],
      ["Dates flexible", d.flexible === "yes" ? "Yes" : ""],
      ["Guests", d.guests],
      ["Rooms", d.rooms],
      ["Nights", d.nights],
      ["Venue", venue],
      ["Ceremonies", d.ceremonies],
      ["Company", d.company],
      ["Layout", d.layout],
      ["Equipment", d.equipment],
      ["Meals", d.meals],
      ["Transfers", d.transfers === "yes" ? `Yes, from ${line(d.transfersFrom)}` : d.transfers === "no" ? "No" : ""],
      ["Budget per person", d.budget],
      ["Name", d.name],
      ["Mobile", d.mobile],
      ["Email", d.email],
    ])}${notes(d.notes)}\n\nSent from the events enquiry form on citrinehotels.com.`,
    // the team can answer by replying, when the guest gave an email
    ...(d.email.trim() && { replyTo: line(d.email) }),
  };
}

const RESEND = "https://api.resend.com/emails";

/** Sends one email; false if it could not be sent (the form then offers phone and WhatsApp). */
export async function sendMail(m: Mail, env: { key?: string; from?: string; to?: string; cc?: string }, post: typeof fetch = fetch): Promise<boolean> {
  if (!env.key || !env.from) return false;
  const list = (v: string | undefined, fallback: string[]) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : fallback);
  const to = list(env.to, defaultRecipients.to);
  const cc = list(env.cc, defaultRecipients.cc);
  try {
    const r = await post(RESEND, {
      method: "POST",
      headers: { authorization: `Bearer ${env.key}`, "content-type": "application/json" },
      body: JSON.stringify({ from: env.from, to, ...(cc.length && { cc }), subject: m.subject, text: m.text, ...(m.replyTo && { reply_to: m.replyTo }) }),
      signal: AbortSignal.timeout(10000),
    });
    return r.ok;
  } catch {
    return false;
  }
}
