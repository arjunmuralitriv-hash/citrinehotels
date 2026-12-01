"use client";
import { useState } from "react";
import { PinIcon } from "../icons";

/**
 * The property on Google Maps, loaded only on request (like the video reviews): until the guest asks, nothing is fetched
 * from Google, so the page stays light and no third party sees the visit. The query is the property's own Google
 * listing (Vanya: "Vanya by Citrine", the link the user shared, 2026-12-02).
 */
export function StayMap({ query, name }: { query: string; name: string }) {
  const [shown, setShown] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
  return (
    <div className="stay-map">
      {shown ? (
        <iframe src={src} title={`Map: ${name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="stay-map-poster">
          <span className="stay-map-pin" aria-hidden="true">
            <PinIcon />
          </span>
          <p className="font-heading text-h4">{name}</p>
          <button type="button" className="btn btn-secondary" onClick={() => setShown(true)}>
            Show the map
          </button>
          <p className="text-body-sm text-white/70">Loads Google Maps.</p>
        </div>
      )}
    </div>
  );
}
