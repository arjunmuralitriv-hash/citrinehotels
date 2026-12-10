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
