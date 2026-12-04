/**
 * The visitor's Cookie settings (data/legal.ts cookieSettings), kept in this browser only. Defaults follow the user's
 * design (maps always shown, 2026-12-02); see legal/compliance-gaps.md on opt-in for EU visitors.
 */
export type Consent = { prefs: boolean; maps: boolean };
const KEY = "citrine-consent";
const EVENT = "citrine:consent";
export const defaultConsent: Consent = { prefs: true, maps: true };

export function readConsent(): Consent {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return { ...defaultConsent, ...(saved && typeof saved === "object" ? { prefs: saved.prefs !== false, maps: saved.maps !== false } : {}) };
  } catch {
    return defaultConsent;
  }
}

/** Saves the choice with its time and version (the record of consent this browser keeps), and tells open pages. */
export function saveConsent(c: Consent) {
  localStorage.setItem(KEY, JSON.stringify({ ...c, v: 1, at: new Date().toISOString() }));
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
