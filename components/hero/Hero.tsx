"use client";
/**
 * Concept 1 "Seven Landscapes" (research/hero-concepts.md), in the revised direction's look (prototypes/revised-direction.html):
 * the photo runs full-bleed under the glass header, the copy is centred, and the index is grouped by region.
 * The server HTML is the final, settled first place, so nothing depends on this script to be readable.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { vAttr } from "@/data/verify";
import Image from "@/components/Img";
import { animate, utils, type JSAnimation } from "animejs";
import { countryGroups } from "@/data/properties";
import { useSite } from "@/components/SiteData";
import { setActiveProperty } from "@/lib/enquiry";
import { ease, heroProgress, isCompact, onSmoothScroll, prefersReducedMotion, t } from "@/lib/motion";
import { PauseIcon, PlayIcon } from "../icons";

const PAUSE_KEY = "citrine-hero-paused";
const SIZES = "100vw";

/** Pause state: the visitor's Pause is remembered for the visit; choosing a place pauses without remembering. */
const paused = {
  value: null as boolean | null,
  listeners: new Set<() => void>(),
  get() {
    if (paused.value === null) paused.value = sessionStorage.getItem(PAUSE_KEY) === "1";
    return paused.value;
  },
  set(v: boolean, remember: boolean) {
    paused.value = v;
    if (remember) sessionStorage.setItem(PAUSE_KEY, v ? "1" : "0");
    paused.listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    paused.listeners.add(l);
    return () => paused.listeners.delete(l);
  },
};
const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (l: () => void) => {
  const mq = matchMedia(REDUCE);
  mq.addEventListener("change", l);
  return () => mq.removeEventListener("change", l);
};

/** Text that changes with the place: the old line leaves up, the new one rises 120 ms later (Concept 1). */
function SwapText({ swapKey, children, className, live }: { swapKey: string; children: React.ReactNode; className?: string; live: boolean }) {
  const [items, setItems] = useState([{ key: swapKey, node: children }]);
  const refs = useRef(new Map<string, HTMLElement>());
  if (items[items.length - 1].key !== swapKey) setItems((list) => [...list.slice(-1), { key: swapKey, node: children }]);

  useLayoutEffect(() => {
    if (items.length < 2) return;
    const [old, next] = items.map((i) => refs.current.get(i.key));
    const d = t("--motion-reveal-distance");
    if (old) animate(old, { opacity: [1, 0], y: [0, -d], duration: t("--duration-base"), ease: ease("exit") });
    if (next) {
      utils.set(next, { opacity: 0 });
      animate(next, {
        opacity: [0, 1],
        y: [d, 0],
        duration: t("--duration-slow"),
        ease: ease("emphasized"),
        delay: prefersReducedMotion() ? 0 : 120,
        onComplete: () => setItems((list) => list.slice(-1)),
      });
    }
  }, [items]);

  return (
    <div className={`hero-stack ${className ?? ""}`} aria-live={live ? "polite" : "off"}>
      {items.map((i, k) => (
        <span
          key={i.key}
          ref={(el) => {
            if (el) refs.current.set(i.key, el);
            else refs.current.delete(i.key);
          }}
          aria-hidden={k < items.length - 1 || undefined}
        >
          {i.node}
        </span>
      ))}
    </div>
  );
}

export function Hero() {
  // the places come from the CMS (useSite) and do not change while the page is open
  const { properties, pagePath, hero: copy } = useSite();
  const n = properties.length;
  const wrap = (i: number) => (i + n) % n;
  const groups = countryGroups(properties);
  // `target` is the place being faded in; `current` (caption, index, link) follows it at the crossfade's midpoint, so a
  // still frame never pairs one property's photo with another's name.
  const [target, setTarget] = useState(0);
  const [current, setCurrent] = useState(0);
  const shown = useRef(0);
  const [mounted, setMounted] = useState(() => new Set([0]));
  const userPaused = useSyncExternalStore(paused.subscribe, paused.get, () => false);
  const reduced = useSyncExternalStore(subscribeReduce, () => matchMedia(REDUCE).matches, () => false);
  const [announce, setAnnounce] = useState(false);

  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const copyBox = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLDivElement>(null);
    const list = useRef<HTMLUListElement>(null);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // When the names don't all fit, the row scrolls and its edges fade (globals.css), so a cut-off name reads as "more".
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.toggleAttribute("data-overflow", el.scrollWidth > el.clientWidth + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Mutable state the timers read without re-rendering.
  const live = useRef({ current: 0, prev: 0, how: "manual" as "auto" | "manual", started: false, z: 1 });
  const holds = useRef(new Set<string>()); // "hover" | "focus" | "scroll"
  const fill = useRef<JSAnimation | null>(null);

  const p = properties[current];

  const syncRun = useCallback(() => {
    if (!fill.current) return;
    const running = !prefersReducedMotion() && !paused.get() && holds.current.size === 0 && live.current.started;
    if (running) fill.current.play();
    else fill.current.pause();
  }, []);
  const hold = useCallback(
    (k: string, on: boolean) => {
      if (on) holds.current.add(k);
      else holds.current.delete(k);
      syncRun();
    },
    [syncRun],
  );

  const go = useCallback((i: number, how: "auto" | "manual" = "manual") => {
    i = wrap(i);
    if (i === live.current.current && how === "manual") return; // choosing the active place does nothing
    live.current.prev = live.current.current;
    live.current.current = i;
    live.current.how = how;
    setAnnounce(how === "manual");
    // choosing a place stops the cycle; the button then offers Play (DESIGN.md §5.1)
    if (how === "manual") paused.set(true, false);
    setMounted((m) => (m.has(i) && m.has(wrap(i + 1)) ? m : new Set([...m, i, wrap(i + 1)])));
    setTarget(i);
  }, []);

  /** The active rule's fill is the timer: anime.js pauses it with the tab hidden, and it holds its place when paused. */
  const startFill = useCallback(
    (i: number) => {
      fill.current?.pause();
      const el = tabs.current[i]?.querySelector<HTMLElement>(".place-fill");
      if (!el || prefersReducedMotion()) return;
      fill.current = animate(el, {
        scaleX: [0, 1],
        duration: t(isCompact() ? "--duration-dwell-mobile" : "--duration-dwell"),
        ease: "linear",
        autoplay: false,
        onComplete: () => go(live.current.current + 1, "auto"),
      });
      syncRun();
    },
    [go, syncRun],
  );

  // Setup: reduced motion, the remembered Pause, entrance, scroll.
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const unsubscribe = paused.subscribe(syncRun);
    setActiveProperty(properties[0].slug);

    const sectionEl = section.current!;
    const copyEl = copyBox.current!;
    const cleanups: (() => void)[] = [];

    // ---- scroll, from Lenis's own scroll event (and native scroll under reduced motion): the photo drifts down at 12 % of
    // the scroll (parallax) and the copy lifts and fades over the first half of the hero. Transform and opacity only.
    const parallax = t("--hero-parallax") || 0.12;
    const onScroll = () => {
      const p = heroProgress();
      if (!reduce && media.current) {
        media.current.style.transform = p ? `translate3d(0, ${(p * sectionEl.offsetHeight * parallax).toFixed(1)}px, 0)` : "";
        const k = Math.min(1, p * 2);
        copyEl.style.opacity = k ? String(1 - k) : "";
        copyEl.style.transform = k ? `translateY(${(-40 * k).toFixed(1)}px)` : "";
      }
      copyEl.inert = p > 0.45;
      hold("scroll", p > 0.6);
    };
    cleanups.push(onSmoothScroll(onScroll));
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    cleanups.push(() => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    });
    onScroll();

    // ---- pause holds: the pointer over the place names, keyboard focus inside the hero. Not the Play/Pause button:
    // clicking Play leaves the pointer on it and focus in it, and that must not hold the slideshow it just started.
    const listEl = list.current!;
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && hold("hover", true);
    const leave = () => hold("hover", false);
    const focusIn = (e: FocusEvent) => {
      const el = e.target as Element;
      hold("focus", el.matches(":focus-visible") && !el.closest(".pause-btn"));
    };
    const focusOut = (e: FocusEvent) => !sectionEl.contains(e.relatedTarget as Node) && hold("focus", false);
    listEl.addEventListener("pointerenter", enter);
    listEl.addEventListener("pointerleave", leave);
    sectionEl.addEventListener("focusin", focusIn);
    sectionEl.addEventListener("focusout", focusOut);
    cleanups.push(() => {
      listEl.removeEventListener("pointerenter", enter);
      listEl.removeEventListener("pointerleave", leave);
      sectionEl.removeEventListener("focusin", focusIn);
      sectionEl.removeEventListener("focusout", focusOut);
    });

    // ---- hold while a dialog (the enquiry sheet, the mobile menu) is open, so the place behind it can't change
    const dialogs = new MutationObserver(() => hold("dialog", !!document.querySelector("dialog[open]")));
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    cleanups.push(() => dialogs.disconnect());

    // ---- swipe on the photo (phones), pointer events only
    let sx: number | null = null;
    const down = (e: PointerEvent) => {
      if (!(e.target as Element).closest(".places, button, a")) sx = e.clientX;
    };
    const up = (e: PointerEvent) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) > 50 && isCompact()) go(live.current.current + (dx < 0 ? 1 : -1));
    };
    sectionEl.addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    cleanups.push(() => {
      sectionEl.removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
    });

    // ---- the entrance runs in CSS from first paint (globals.css); the cycle starts once it has settled
    const startCycle = window.setTimeout(() => {
      if (reduce) return;
      live.current.started = true;
      setMounted((m) => new Set([...m, 1]));
      startFill(0);
    }, 1300);

    return () => {
      document.documentElement.style.removeProperty("--nav-veil");
      clearTimeout(startCycle);
      unsubscribe();
      fill.current?.pause();
      cleanups.forEach((c) => c());
    };
  }, [go, hold, startFill, syncRun]);

  // A place change, part 1: crossfade the photo; at the fade's midpoint (once the image has decoded) the caption follows.
  useEffect(() => {
    const { prev, how } = live.current;
    const slides = media.current!;
    const slide = slides.querySelector<HTMLElement>(`[data-slide="${target}"]`);
    if (!slide || prev === target) return;
    const reduce = prefersReducedMotion();
    let alive = true;
    let half = 0;
    const img = slide.querySelector("img");
    Promise.race([img?.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]).then(() => {
      if (!alive) return;
      const duration = t(how === "auto" ? "--duration-crossfade" : "--duration-crossfade-manual");
      slide.style.zIndex = String(++live.current.z);
      animate(slide, {
        opacity: [0, 1],
        duration,
        ease: ease("crossfade"),
        onComplete: () => slides.querySelectorAll<HTMLElement>("[data-slide]").forEach((s) => s !== slide && (s.style.opacity = "0")),
      });
      if (!reduce) {
        const dwell = t(isCompact() ? "--duration-dwell-mobile" : "--duration-dwell");
        // opens on the full frame and drifts slowly in (user, 2026-12-02: starting zoomed in hid too much of each photo)
        animate(slide, { scale: [1, t("--hero-drift-scale")], duration: dwell + t("--duration-crossfade"), ease: "linear" });
      }
      half = window.setTimeout(() => alive && setCurrent(target), reduce ? 0 : duration / 2);
    });
    return () => {
      alive = false;
      clearTimeout(half);
    };
  }, [target]);

  // Part 2, when the caption changes: the enquiry prefill, the header veil, the dwell and the chip follow it.
  useEffect(() => {
    const prev = shown.current;
    shown.current = current;
    setActiveProperty(properties[current].slug);
    // The frosted header's white veil follows the photo under it (measured per photo; at least 30 %).
    document.documentElement.style.setProperty("--nav-veil", String(Math.max(0.3, properties[current].image?.navVeil ?? 0.5)));
    if (prev === current) return;
    const prevFill = tabs.current[prev]?.querySelector<HTMLElement>(".place-fill");
    if (prevFill) animate(prevFill, { scaleX: 0, duration: t("--duration-fast"), ease: ease("standard") });
    if (live.current.started) startFill(current);
    // phones always scroll the row; desktops only when the names don't all fit
    if (list.current && (isCompact() || list.current.scrollWidth > list.current.clientWidth)) {
      const li = tabs.current[current]?.parentElement;
      // from the rects (the groups are display: contents, so offsetLeft isn't relative to the list); scrolls the row only
      if (li) {
        const row = list.current, r = li.getBoundingClientRect(), lr = row.getBoundingClientRect();
        row.scrollTo({ left: row.scrollLeft + r.left - lr.left - (lr.width - r.width) / 2, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    }
  }, [current, startFill]);

  const onKey = (e: React.KeyboardEvent) => {
    const steps: Record<string, number | "first" | "last"> = { ArrowRight: 1, ArrowLeft: -1, Home: "first", End: "last" };
    const step = steps[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const i = step === "first" ? 0 : step === "last" ? n - 1 : wrap(live.current.current + step);
    go(i);
    tabs.current[i]?.focus();
  };

  // Play means play now: it also lets go of any hover or focus hold, which the button press itself may have set
  const togglePause = () => {
    if (paused.get()) ["hover", "focus"].forEach((k) => holds.current.delete(k));
    paused.set(!paused.get(), true);
  };

  return (
    <section id="hero" ref={section} className="hero on-photo" aria-label="Our places">
      {/* Own stacking context: the slides' climbing z-index stays inside it, under the scrim and the copy. */}
      <div ref={media} className="hero-media isolate" id="hero-panel" role="tabpanel" aria-labelledby={`hero-tab-${p.slug}`}>
        {properties.map((place, i) =>
          mounted.has(i) ? (
            <div key={place.slug} data-slide={i} className="hero-slide" style={{ ...(i === 0 ? {} : { opacity: 0 }), "--shade-extra": place.image?.heroShade ?? 0 } as React.CSSProperties}>
              {place.image && <Image src={place.image.src} alt="" aria-hidden fill sizes={SIZES} quality={85} className="hero-backdrop" />}
              {place.image ? (
                <Image
                  src={place.image.src}
                  alt={place.image.alt}
                  fill
                  sizes={SIZES}
                  quality={85}
                  preload={i === 0}
                  fetchPriority={i === 0 ? "high" : undefined}
                  style={{ "--pos": place.image.position, "--pos-m": place.image.positionMobile, filter: place.image.grade } as React.CSSProperties}
                />
              ) : (
                // No photograph supplied yet: a plain panel, so the place line and display line still read.
                <div className="absolute inset-0 bg-surface-inverse" />
              )}
            </div>
          ) : null,
        )}
      </div>
      <div className="hero-scrim" />

      <div ref={copyBox} className="hero-copy">
        <h1 className="sr-only">{copy.h1}</h1>
        {/* one sentence per line ("Many destinations." / "One feeling of belonging."), so the break is always the copy's own */}
        <p className="hero-title">
          {copy.headline.split(/(?<=\.)\s+/).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <SwapText swapKey={p.slug} live={announce} className="hero-place">
          {/* each dot stays with the word before it, so a wrapped line never starts with one */}
          <span {...vAttr(`property:${p.slug}`)}>{`${p.name} · ${p.placeLine} · ${p.heroFact}`}</span>
        </SwapText>
        <SwapText swapKey={p.slug} live={false} className="hero-sub">
          {pagePath(p) ? (
            <a className="text-link hero-explore" href={pagePath(p)}>
              Explore {p.name} <span aria-hidden="true">→</span>
            </a>
          ) : (
            <span />
          )}
        </SwapText>
      </div>

      <div ref={index} className="hero-foot">
        <div className="wrap">
          {!reduced && (
            <button type="button" className="pause-btn glass glass-dark" aria-label={userPaused ? "Play the slideshow" : "Pause the slideshow"} onClick={togglePause}>
              {userPaused ? <PlayIcon /> : <PauseIcon />}
              <span className="hidden lg:inline" aria-hidden="true">
                {userPaused ? "Play" : "Pause"}
              </span>
            </button>
          )}
          {/* Grouped country → region: labels, rules and names share one line across groups (subgrid, globals.css). */}
          <ul ref={list} className="places" role="tablist" data-lenis-prevent data-no-overlap aria-label="Choose a place" onKeyDown={onKey} style={{ "--count": n } as React.CSSProperties}>
            {groups.map((g, gi) => (
              <li key={g.label} className="place-group" role="presentation" style={{ "--span": g.properties.length } as React.CSSProperties}>
                <span className="group-label" aria-hidden="true" style={{ "--i": gi } as React.CSSProperties}>
                  {g.label}
                </span>
                <ul className="group-items" role="presentation">
                  {g.properties.map((place) => {
                    const i = properties.indexOf(place);
                    const label = place.short ?? place.place;
                    return (
                      <li key={place.slug} role="presentation" style={{ "--i": i } as React.CSSProperties}>
                        <button
                          ref={(el) => {
                            tabs.current[i] = el;
                          }}
                          type="button"
                          role="tab"
                          id={`hero-tab-${place.slug}`}
                          className="place"
                          aria-label={`${place.name}, ${place.place}`}
                          aria-selected={i === current}
                          aria-controls="hero-panel"
                          tabIndex={i === current ? 0 : -1}
                          onClick={() => go(i)}
                        >
                          <span className="place-rule" aria-hidden="true">
                            <span className="place-fill" />
                          </span>
                          {label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
