/**
 * The WhatsApp chat's questions and the message they become (components/WhatsAppChat.tsx). Pure, so it is tested
 * (lib/whatsapp-chat.test.ts). The guest's answers travel only in the WhatsApp message the guest sends themselves
 * (wa.me prefill); nothing is stored. The guest's number reaches Citrine with the message, so the chat does not ask it.
 */
import { nights, nightsLabel, rangeLabel } from "./dates.ts";

export type Service = "stay" | "wedding" | "business" | "other";

export const services: { id: Service; title: string; hint: string }[] = [
  { id: "stay", title: "A stay", hint: "Dates, rooms and rates" },
  { id: "wedding", title: "A wedding or celebration", hint: "Venues, guests and dates" },
  { id: "business", title: "A meeting, conference or offsite", hint: "Groups, halls and rooms" },
  { id: "other", title: "Something else", hint: "Ask us anything" },
];

export const weddingOccasions = ["Wedding", "Reception", "Engagement", "Other celebration"];
export const businessOccasions = ["Meeting", "Conference", "Offsite", "Incentive trip", "Retreat"];

export type Answers = {
  /** A property slug, "" for any place, "suggest" (events: suggest a venue) or "elsewhere" (events: a place of their own). */
  place: string;
  from: string; // yyyy-mm-dd, optional
  to: string; // yyyy-mm-dd, optional
  adults: string;
  children: string;
  occasion: string;
  guests: string; // a band label, or "Not sure yet"
  company: string;
  name: string;
  note: string;
};
export const emptyAnswers = (place = ""): Answers => ({ place, from: "", to: "", adults: "2", children: "0", occasion: "", guests: "", company: "", name: "", note: "" });

/** What the page is about: which question set opens first, and what the button says. */
export type PageContext = { service?: Service; place?: string; label: string };
export function pageContext(path: string, isProperty: (slug: string) => boolean): PageContext {
  const stay = path.match(/^\/stays\/([^/]+)/)?.[1];
  if (stay && isProperty(stay)) return { service: "stay", place: stay, label: "Ask about this stay" };
  if (path.startsWith("/weddings-and-events/weddings")) return { service: "wedding", label: "Plan your wedding" };
  if (path.startsWith("/weddings-and-events/meetings")) return { service: "business", label: "Plan your event" };
  if (path.startsWith("/weddings-and-events")) return { label: "Plan your event" };
  return { label: "Chat with us" };
}

export type Errors = Partial<Record<keyof Answers, string>>;
export function validate(s: Service, a: Answers): Errors {
  const e: Errors = {};
  if (!a.name.trim()) e.name = "Tell us your name.";
  else if (a.name.trim().length > 80) e.name = "Use 80 characters or fewer.";
  if (a.from && a.to && a.to < a.from) e.to = s === "stay" ? "Check-out must be after check-in." : "The end date must be after the start.";
  if (s === "stay" && a.from && a.to && a.to === a.from) e.to = "Check-out must be after check-in.";
  if (s === "other" && !a.note.trim()) e.note = "Tell us what you would like to ask.";
  if (a.note.length > 600) e.note = "Use 600 characters or fewer.";
  return e;
}

const people = (n: string, one: string, many: string) => `${n} ${n === "1" ? one : many}`;

/** The first message, written for the guest; `placeName` turns a slug into "Name, Place". */
export function buildMessage(s: Service, a: Answers, placeName: (slug: string) => string | undefined, page: string): string {
  const where = (any: string) => (a.place === "suggest" ? "Please suggest a venue" : a.place === "elsewhere" ? "Somewhere of my own choosing" : (placeName(a.place) ?? any));
  const dates = a.from ? rangeLabel({ from: a.from, to: a.to }) + (s === "stay" && a.to ? ` (${nightsLabel(nights(a.from, a.to))})` : "") : "Not fixed yet";
  const lines: string[] = [];
  if (s === "stay") {
    lines.push("Hello Citrine, I'd like to plan a stay.", `Place: ${where("Any of your places")}`, `Dates: ${dates}`, `Guests: ${people(a.adults, "adult", "adults")}${a.children !== "0" ? `, ${people(a.children, "child", "children")}` : ""}`);
  } else if (s === "wedding") {
    lines.push(`Hello Citrine, I'm planning ${a.occasion ? `a ${a.occasion.toLowerCase()}` : "a wedding or celebration"}.`, `Date: ${dates}`, `Guests: ${a.guests || "Not sure yet"}`, `Venue: ${where("Not decided")}`);
  } else if (s === "business") {
    lines.push(`Hello Citrine, I'm planning ${a.occasion ? `a ${a.occasion.toLowerCase()}` : "a business event"}.`, `Dates: ${dates}`, `People: ${a.guests || "Not sure yet"}`, `Venue: ${where("Not decided")}`);
    if (a.company.trim()) lines.push(`Company: ${a.company.trim()}`);
  } else {
    lines.push("Hello Citrine, I have a question.");
  }
  if (a.note.trim()) lines.push(s === "other" ? a.note.trim() : `Note: ${a.note.trim()}`);
  lines.push(`Name: ${a.name.trim()}`, "", `(Sent from ${page})`);
  return lines.join("\n");
}
