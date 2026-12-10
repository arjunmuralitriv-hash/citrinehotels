import { parsePhoneNumberFromString } from "libphonenumber-js/mobile";

/**
 * Real mobile numbers only, by each country's own numbering rules (mobile-only metadata, about 25 KB gzip).
 * No "+" means an Indian number. Loaded by the server always, and by the forms only once a guest starts typing.
 */
export const mobileE164 = (v: string) => {
  const p = parsePhoneNumberFromString(v, "IN");
  return p?.isValid() ? p.number : null;
};
export const isMobile = (v: string) => mobileE164(v) !== null;

/** Chunking (Miller's law): a valid number in its country's groups, "+91 98765 43210"; anything else as typed. */
export const chunkMobile = (v: string) => {
  const p = parsePhoneNumberFromString(v, "IN");
  return p?.isValid() ? p.formatInternational() : v;
};
