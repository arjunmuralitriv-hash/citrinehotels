"use client";
import { useEffect, useState } from "react";
import { verifyLinks } from "@/data/verify";

type Entry = { id: string; status: string; claim: string; ask: string };
type Mark = { key: string; ids: string[]; x: number; y: number; w: number; h: number; el: Element };

const COOKIE = "citrine-review";

/**
 * Review mode (client, 2026-12-01: "mark any and all info that is not sure, or has any discrepancy"). Off for visitors:
 * it renders nothing and loads nothing unless the address has ?review=1 (kept for the visit in a session cookie;
 * ?review=0 ends it). Then it fetches the register (public/review/register.json) and draws, over every element carrying
 * data-verify, a neutral dashed outline and an ink "Verify V-03" tag whose hover note gives the register's status and
 * question, plus a panel listing the page's IDs. Everything is drawn in a fixed overlay, so the page's layout is untouched.
 */
export function ReviewMode() {
  const [on, setOn] = useState(false);
  const [register, setRegister] = useState<Record<string, Entry>>({});
  const [marks, setMarks] = useState<Mark[]>([]);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("review");
    if (q === "1") document.cookie = `${COOKIE}=1; path=/; SameSite=Lax`;
    if (q === "0") document.cookie = `${COOKIE}=; path=/; max-age=0; SameSite=Lax`;
    const active = q === "1" || (q !== "0" && document.cookie.split("; ").includes(`${COOKIE}=1`));
    if (!active) return;
    document.documentElement.classList.add("review-mode");
    fetch("/review/register.json")
      .then((r) => r.json())
      .then((rows: Entry[]) => setRegister(Object.fromEntries(rows.map((e) => [e.id, e]))))
      .catch(() => setRegister({}));
    const id = requestAnimationFrame(() => {
      // under 1280 px the open panel covers page content: start as the small pill
      setOpen(innerWidth >= 1280);
      setOn(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // follow the tagged elements every frame (the hero changes slides, the dock moves, sections reveal)
  useEffect(() => {
    if (!on) return;
    let raf = 0;
    const tick = () => {
      // tagged elements, plus links tagged by where they go; read only, never written (the page may not be hydrated yet)
      const tagged = new Map<Element, string[]>();
      document.querySelectorAll("[data-verify]").forEach((el) => tagged.set(el, el.getAttribute("data-verify")!.split(" ").filter(Boolean)));
      for (const [href, ids] of Object.entries(verifyLinks)) document.querySelectorAll(`a[href="${href}"]`).forEach((a) => tagged.set(a, [...new Set([...(tagged.get(a) ?? []), ...ids])]));
      const next: Mark[] = [];
      [...tagged].forEach(([el, ids], i) => {
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2 || getComputedStyle(el).visibility === "hidden") return;
        next.push({ key: `${i}`, ids, x: r.left, y: r.top, w: r.width, h: r.height, el });
      });
      setMarks((m) => (m.length === next.length && m.every((a, i) => a.x === next[i].x && a.y === next[i].y && a.w === next[i].w && a.ids.join() === next[i].ids.join()) ? m : next));
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [on]);

  if (!on) return null;
  const ids = [...new Set(marks.flatMap((m) => m.ids))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const note = (id: string) => {
    const e = register[id];
    return e ? `${id} · ${e.status}\n${e.claim}\n\nTo confirm: ${e.ask}` : id;
  };
  const go = (id: string) => {
    const m = marks.find((x) => x.ids.includes(id));
    m?.el.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  return (
    <div className="review-layer" aria-label="Review mode">
      {marks.map((m) => (
        <div key={m.key} className="review-mark" style={{ left: m.x - 3, top: m.y - 3, width: m.w + 6, height: m.h + 6 }}>
          <span className="review-tags">
            {m.ids.map((id) => (
              <span key={id} className="review-tag" title={note(id)} data-review-id={id}>
                Verify {id}
                <span className="review-note">
                  <strong>{register[id]?.status ?? ""}</strong> {register[id]?.claim ?? ""}
                  {register[id]?.ask && <em>To confirm: {register[id].ask}</em>}
                </span>
              </span>
            ))}
          </span>
        </div>
      ))}
      <section className="review-panel" data-lenis-prevent data-open={open || undefined} aria-label="Items to verify on this page">
        <button type="button" className="review-panel-head" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? `Review: ${ids.length} ${ids.length === 1 ? "item" : "items"} on this page` : `Review · ${ids.length}`}
        </button>
        {open && (
          <ul>
            {ids.map((id) => (
              <li key={id}>
                <button type="button" onClick={() => go(id)} title={note(id)}>
                  <span>{id}</span> {register[id]?.status ?? ""}
                </button>
              </li>
            ))}
          </ul>
        )}
        {open && <a href="?review=0">Leave review mode</a>}
      </section>
    </div>
  );
}
