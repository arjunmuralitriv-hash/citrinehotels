"use client";
import { useEffect, useRef, useState } from "react";
import { countryGroups, type Property } from "@/data/properties";
import { useSite } from "@/components/SiteData";
import { bentoMode, bentoStyles, type TileStyle } from "@/lib/bento";
import { Listbox } from "@/components/forms/Listbox";

// "Where" (country, with its region where it has one) leads and "Landscape" refines; both only list what the data holds.
const ANY = "any";

/** Applies a layout's flex, ratio and size flags to a tile already in the page. */
function applyTile(li: HTMLElement, s: TileStyle) {
  li.style.flex = s.flex;
  li.style.aspectRatio = s.ar.toFixed(4);
  li.classList.toggle("tile-wide", s.wide);
  li.classList.toggle("tile-short", s.short);
}

/**
 * The filters and the bento (server-rendered with the desktop layout). A filter, or the window crossing into the tablet
 * layout, re-partitions the visible tiles into justified rows; phones stack in CSS. Without JavaScript every tile shows.
 */
export function PlacesFilter({ heading, children }: { heading: React.ReactNode; children: React.ReactNode }) {
  const { properties } = useSite();
  const groups = countryGroups(properties);
  const whereOf = (p: Property) => groups.find((g) => g.properties.includes(p))!.label;
  const kinds = [...new Set(properties.map((p) => p.group))];
  const [where, setWhere] = useState(ANY);
  const [kind, setKind] = useState(ANY);
  const list = useRef<HTMLUListElement>(null);
  const touched = useRef(false); // the tiles have been laid out in the browser at least once
  const inWhere = (label: string) => where === ANY || label === where;
  const hasKind = (k: string) => properties.some((p) => p.group === k && inWhere(whereOf(p)));
  const activeKind = kind !== ANY && hasKind(kind) ? kind : ANY;
  const shown = properties.filter((p) => inWhere(whereOf(p)) && (activeKind === ANY || p.group === activeKind));
  const all = where === ANY && activeKind === ANY;

  useEffect(() => {
    const ul = list.current!;
    const relayout = () => {
      touched.current = true;
      const width = ul.clientWidth || 1280; // measured before any change below, so it never forces a second layout
      const tiles = [...ul.querySelectorAll<HTMLElement>(":scope > li[data-slug]")];
      const visible = tiles.filter((li) => shown.some((p) => p.slug === li.dataset.slug));
      tiles.forEach((li) => (li.hidden = !visible.includes(li)));
      const items = visible.map((li) => ({ ar: Number(li.dataset.ar), w: Number(li.dataset.w) || undefined }));
      const { tiles: styles, ask } = bentoStyles(items, width, bentoMode(innerWidth));
      visible.forEach((li, k) => applyTile(li, styles[k]));
      const askLi = ul.querySelector<HTMLElement>(":scope > li[data-ask]");
      if (askLi) askLi.style.flex = ask.flex;
    };
    // the server's layout already fits a desktop screen with nothing filtered: leave it, no measuring on load
    if (touched.current || !all || bentoMode(innerWidth) !== "desktop") relayout();
    let mode = bentoMode(innerWidth);
    const resize = () => {
      if (bentoMode(innerWidth) === mode) return; // within a mode the shares are percentages and scale
      mode = bentoMode(innerWidth);
      relayout();
    };
    addEventListener("resize", resize);
    return () => removeEventListener("resize", resize);
  });

  const tab = (label: React.ReactNode, pressed: boolean, onClick: () => void) => (
    <button type="button" className="tab" aria-pressed={pressed} onClick={onClick}>
      {label}
    </button>
  );

  return (
    <>
      <div className="section-head" data-no-overlap>
        {heading}
        <div className="filters">
          <ul className="tabs" aria-label="Filter by place" data-no-overlap>
            <li>{tab(<>All places <span className="count">{properties.length}</span></>, where === ANY, () => setWhere(ANY))}</li>
            {groups.map((g) => (
              <li key={g.label}>
                {tab(<>{g.label} <span className="count">{g.properties.length}</span></>, where === g.label, () => setWhere(g.label))}
              </li>
            ))}
          </ul>
          {/* one row of choices (Hick's law): landscape is a single menu listing only what the chosen place has */}
          <span id="places-kind-label" className="sr-only">
            Landscape
          </span>
          <Listbox id="places-kind" labelId="places-kind-label" className="kind-pick" value={activeKind} onChange={setKind} options={[{ value: ANY, label: "Any landscape" }, ...kinds.filter(hasKind).map((k) => ({ value: k, label: k }))]} />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {all ? "" : `Showing ${shown.length} ${shown.length === 1 ? "place" : "places"}`}
      </p>
      <ul ref={list} className="bento" data-no-overlap>
        {children}
      </ul>
    </>
  );
}
