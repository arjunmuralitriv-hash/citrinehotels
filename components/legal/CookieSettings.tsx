"use client";
import { useEffect, useState } from "react";
import { cookieSettings } from "@/data/legal";
import { readConsent, saveConsent, type Consent } from "@/lib/consent";

/** The switches on /cookie-settings: each change is saved at once (lib/consent.ts) and announced. */
export function CookieSettings() {
  const [c, setC] = useState<Consent | null>(null);
  const [saved, setSaved] = useState("");
  useEffect(() => setC(readConsent()), []);

  const set = (key: keyof Consent, on: boolean) => {
    const next = { ...(c ?? readConsent()), [key]: on };
    setC(next);
    saveConsent(next);
    setSaved(`Saved. ${cookieSettings.options.find((o) => o.key === key)?.title} is ${on ? "on" : "off"}.`);
  };

  return (
    <section className="cookie-settings" aria-label="Your choices">
      <ul data-no-overlap>
        {cookieSettings.options.map((o) => {
          const id = `consent-${o.key}`;
          const on = o.fixed ? true : c ? c[o.key as keyof Consent] : false;
          return (
            <li key={o.key}>
              <div className="grid gap-1">
                <label htmlFor={id} className="font-heading text-h4 text-fg-primary">
                  {o.title}
                </label>
                <p id={`${id}-text`} className="text-body text-fg-secondary">
                  {o.text}
                </p>
              </div>
              <input
                id={id}
                type="checkbox"
                role="switch"
                className="switch"
                checked={on}
                disabled={o.fixed || !c}
                aria-describedby={`${id}-text`}
                onChange={(e) => set(o.key as keyof Consent, e.target.checked)}
              />
            </li>
          );
        })}
      </ul>
      <p className="text-body-sm text-fg-muted" role="status">
        {saved}
      </p>
    </section>
  );
}
