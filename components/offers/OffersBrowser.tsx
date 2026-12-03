"use client";
import { useEffect, useRef, useState } from "react";
import type { Theme } from "@/data/offers";

const ANY = "any";
export type OfferFacet = { id: string; themes: Theme[] };

/**
 * One section's grid (offers or packages, kept apart: user, 2026-12-04), with an interest filter above it when its
 * entries carry interests. The filter lists only those they hold. The cards are server-rendered (OfferCard); a filter
 * only hides the others, so without JavaScript every card shows.
 */
export function OffersBrowser({ label, facets, themes, children }: { label: string; facets: OfferFacet[]; themes: Theme[]; children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme | typeof ANY>(ANY);
  const list = useRef<HTMLUListElement>(null);
  const shown = facets.filter((f) => theme === ANY || f.themes.includes(theme));

  useEffect(() => {
    list.current!.querySelectorAll<HTMLElement>(":scope > li").forEach((li, i) => (li.hidden = !shown.some((f) => f.id === facets[i]?.id)));
  });

  const tab = (text: React.ReactNode, pressed: boolean, onClick: () => void) => (
    <button type="button" className="tab" aria-pressed={pressed} onClick={onClick}>
      {text}
    </button>
  );

  return (
    <>
      {themes.length > 0 && (
        <ul className="tabs" aria-label={`Filter ${label} by interest`} data-no-overlap>
          <li>{tab(<>Any interest <span className="count">{facets.length}</span></>, theme === ANY, () => setTheme(ANY))}</li>
          {themes.map((t) => (
            <li key={t}>{tab(<>{t} <span className="count">{facets.filter((f) => f.themes.includes(t)).length}</span></>, theme === t, () => setTheme(t))}</li>
          ))}
        </ul>
      )}
      <p className="sr-only" aria-live="polite">
        {theme === ANY ? "" : `Showing ${shown.length} of ${facets.length} ${label}`}
      </p>
      <ul ref={list} className="offer-grid" data-no-overlap>
        {children}
      </ul>
    </>
  );
}
