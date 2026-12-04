"use client";
import { useEffect, useState } from "react";
import { onConsent, readConsent } from "@/lib/consent";

/**
 * The property on Google Maps (user, 2026-12-02: "Use google itself", always shown, no button). The query is the
 * property's own Google listing (Vanya: "Vanya by Citrine"), so Google's place card shows its name, rating and
 * directions. The frame is added after the visitor's Cookie settings are read; with Google Maps switched off there, a
 * link to the listing stands in its place.
 */
export function StayMap({ query, name }: { query: string; name: string }) {
  const [maps, setMaps] = useState<boolean | null>(null);
  useEffect(() => {
    const read = () => setMaps(readConsent().maps);
    read();
    return onConsent(read);
  }, []);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`;
  const listing = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  return (
    <div className="stay-map">
      {maps && <iframe src={src} title={`Map: ${name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}
      {maps === false && (
        <div className="stay-map-off">
          <p className="text-body text-fg-secondary">Google Maps is switched off in your cookie settings.</p>
          <a className="text-link" href={listing} target="_blank" rel="noopener noreferrer">
            Open {name} in Google Maps <span aria-hidden="true">→</span>
          </a>
          <a className="text-link" href="/cookie-settings">
            Cookie settings <span aria-hidden="true">→</span>
          </a>
        </div>
      )}
    </div>
  );
}
