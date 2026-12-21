/**
 * The site's content rules (docs/site-rules.md) as checks the Studio runs on every text field (sanity/schema.ts withRules), so an
 * editor sees the problem before publishing. Pure functions: lib/cms.test.ts runs today's content through them.
 *   errors (block publishing): a role line, booking language; on brand-level text, a count of places
 *   warnings: a price anywhere but offers and packages; a state named in brand-level text (a warning, as a proper name
 *   such as "South Kerala Hoteliers Forum" is a fact)
 */
export type Mode = "default" | "offer" | "brand";

const price = /₹|\bRs\.?\s?\d|\bINR\b|\bUSD\b|\bMYR\b|\$\s?\d|€\s?\d|£\s?\d|\bRM\s?\d|\bper night\b|\bper person\b|\btariff\b/i;
const role = /\b(managed|operated|run) by\b/i;
// "Book now" is the enquiry button's label (review meeting, 2026-12-18); availability and reservation promises stay out (no booking engine)
const booking = /\b(check availability|reserve now|instant booking|confirmed instantly)\b/i;
const count = /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d+)\s+(properties|hotels|resorts|places|destinations|stays)\b/i;
const state = /\bKerala\b/;

/** The first rule a text breaks, as the editor reads it; undefined when it keeps them all. */
export function textError(v: unknown, mode: Mode): string | undefined {
  if (typeof v !== "string") return undefined;
  if (role.test(v)) return 'No role lines: never "managed by", "operated by" or "run by".';
  if (booking.test(v)) return 'No booking language: there is no booking engine, so use "Enquire" or "Book now", which opens the enquiry.';
  if (mode === "brand" && count.test(v)) return "Don't write how many places there are: the site counts them itself, and the number changes.";
  return undefined;
}

export function textWarning(v: unknown, mode: Mode): string | undefined {
  if (typeof v !== "string") return undefined;
  if (mode !== "offer" && price.test(v)) return "No prices outside offers and packages: rates are confirmed by enquiry.";
  if (mode === "brand" && state.test(v)) return "Brand-level text names no state (the group may grow beyond it): places belong to their properties. Fine in a proper name.";
  return undefined;
}

/** Longest a name or heading may be before it crowds its card (the overlap checks use names this long). */
export const maxLength: Record<string, number> = { name: 60, title: 90, heading: 90, h1: 120, label: 80, cta: 60, badge: 32 };
