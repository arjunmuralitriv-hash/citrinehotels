/**
 * The visitor's cookie choices (data/legal.ts cookieSettings), kept in this browser with the time and version of the
 * choice. Opt-in (user, 2026-12-05: analytics, marketing and maps only after consent): until the visitor chooses in the
 * banner, everything but the strictly necessary stays off.
 */
export type Consent = { analytics: boolean; marketing: boolean; maps: boolean; prefs: boolean };
export type ConsentKey = keyof Consent;
export const CONSENT_KEY = "citrine-consent";
const EVENT = "citrine:consent";
/** Bump when the choices offered change, so every visitor is asked again. */
export const CONSENT_VERSION = 2;
export const noConsent: Consent = { analytics: false, marketing: false, maps: false, prefs: false };
export const allConsent: Consent = { analytics: true, marketing: true, maps: true, prefs: true };

/** The saved choice, or null if the visitor has not chosen yet (or chose under an older version). */
export function savedConsent(): Consent | null {
  try {
    const s = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
    if (!s || typeof s !== "object" || s.v !== CONSENT_VERSION) return null;
    return { analytics: s.analytics === true, marketing: s.marketing === true, maps: s.maps === true, prefs: s.prefs === true };
  } catch {
    return null;
  }
}

export const readConsent = (): Consent => savedConsent() ?? noConsent;

export function saveConsent(c: Consent) {
  localStorage.setItem(CONSENT_KEY, JSON.stringify({ ...c, v: CONSENT_VERSION, at: new Date().toISOString() }));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function onConsent(fn: () => void) {
  window.addEventListener(EVENT, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(EVENT, fn);
    window.removeEventListener("storage", fn);
  };
}
