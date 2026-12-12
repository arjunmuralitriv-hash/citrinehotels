"use client";
import { useEffect, useState } from "react";
import { onConsent, readConsent, saveConsent } from "@/lib/consent";

/**
 * The property on Google Maps (user, 2026-12-02: "Use google itself"), from its own Google listing (`googleMapsCid`, user
 * 2026-12-05), so Google's place card shows its name, rating and directions. Opt-in (user, 2026-12-05):
 * the frame loads once the visitor allows Google Maps, in the banner, in Cookie settings or with the button here.
 */
export function StayMap({ cid, query, name }: { cid?: string; query?: string; name: string }) {
  const [maps, setMaps] = useState<boolean | null>(null);
  useEffect(() => {
    const read = () => setMaps(readConsent().maps);
    read();
    return onConsent(read);
  }, []);
  // the listing's cid opens that exact place; a text query is the fallback
  const src = cid ? `https://www.google.com/maps?cid=${cid}&output=embed` : `https://www.google.com/maps?q=${encodeURIComponent(query ?? name)}&z=13&output=embed`;
  const listing = cid ? `https://www.google.com/maps?cid=${cid}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query ?? name)}`;
  return (
    <div className="stay-map">
      {maps && <iframe src={src} title={`Map: ${name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}
      {maps === false && (
        <div className="stay-map-off">
          <p className="text-body text-fg-secondary">The map comes from Google, which may set cookies. It shows once you allow it.</p>
          <button type="button" className="btn btn-secondary" onClick={() => saveConsent({ ...readConsent(), maps: true })}>
            Show Google Maps
          </button>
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
