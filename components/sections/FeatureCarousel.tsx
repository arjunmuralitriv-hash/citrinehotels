"use client";
import Image from "@/components/Img";
import { useEffect, useRef, useState } from "react";
import type { FeatureEntry } from "@/data/home";
import { useSite } from "../SiteData";
import { vAttr } from "@/data/verify";
import { prefersReducedMotion } from "@/lib/motion";
import { EnquireLink } from "../enquiry/EnquireLink";
import { PauseIcon, PlayIcon } from "../icons";

/** Seconds each property stays (user, 2026-12-01: "timed … 30 seconds, then the next property comes in"). */
const SECONDS = 30;
const Arrow = () => <span aria-hidden="true">→</span>;
const Step = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable={false}>
    <path d={back ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
  </svg>
);

/**
 * "One place, up close", for every property in turn. All slides share one grid cell, so the tallest sets the height and
 * nothing below jumps. The active segment's fill is a CSS animation; its end moves to the next property, so the bar and
 * the timer can never drift apart, and pausing is just its play state. WCAG 2.2.2: a pause button, and it also holds
 * while hovered, focused, off screen or in a hidden tab; reduced motion starts paused. Photos load as they come up.
 */
export function FeatureCarousel({ entries: all }: { entries: FeatureEntry[] }) {
  const { properties, pagePath } = useSite();
  // a featured place taken out of the CMS drops out here too
  const entries = all.filter((e) => properties.some((p) => p.slug === e.slug));
  const [i, setI] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [held, setHeld] = useState(false); // hover or focus inside
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const root = useRef<HTMLDivElement>(null);
  const n = entries.length;

  useEffect(() => {
    if (prefersReducedMotion()) setUserPaused(true);
    const el = root.current!;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden), { threshold: 0.25 });
    io.observe(el);
    const vis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().top < innerHeight);
    document.addEventListener("visibilitychange", vis);
    return () => (io.disconnect(), document.removeEventListener("visibilitychange", vis));
  }, []);

  // the photo of the one on screen and the next one, so the crossfade never shows an empty frame
  useEffect(() => setSeen((s) => (s.has(i) && s.has((i + 1) % n) ? s : new Set([...s, i, (i + 1) % n]))), [i, n]);

  const go = (k: number) => setI(((k % n) + n) % n);
  const running = visible && !held && !userPaused;
  const e = entries[i];

  return (
    <div
      ref={root}
      className="feature-carousel"
      role="group"
      data-running={running || undefined}
      // keyboard focus holds it (a mouse click on Next or Play must not)
      onFocus={(ev) => ev.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(ev) => !ev.currentTarget.contains(ev.relatedTarget as Node) && setHeld(false)}
      aria-roledescription="carousel"
      aria-label="One place, up close"
    >
      <div className="feature-slides" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
        {entries.map((f, k) => {
          const p = properties.find((x) => x.slug === f.slug)!;
          const on = k === i;
          return (
            <div
              key={f.slug}
              className="feature-slide grid items-start gap-10 lg:grid-cols-12 lg:gap-8"
              data-on={on || undefined}
              aria-hidden={!on}
              inert={!on}
              role="group"
              aria-roledescription="slide"
              aria-label={`${k + 1} of ${n}: ${p.name}`}
            >
              <div className="lg:col-span-7">
                <div className="relative aspect-3/2 overflow-hidden rounded-md bg-surface-subtle">
                  {seen.has(k) && (
                    <Image src={f.image.src} alt={f.image.alt} fill sizes="(min-width: 1280px) 800px, (min-width: 1024px) 58vw, 100vw" className="object-cover" style={{ objectPosition: f.image.position }} />
                  )}
                </div>
              </div>
              <div className="grid gap-6 lg:col-span-5">
                <p className="eyebrow text-fg-muted">{f.heading}</p>
                <h3 className="balance font-heading text-h2 text-fg-primary">{f.title}</h3>
                <div className="grid gap-4 text-body text-fg-secondary">
                  {f.paragraphs.map((t, j) => (
                    <p key={t} {...vAttr(f.verify?.[j] ?? "")}>
                      {t}
                    </p>
                  ))}
                </div>
                {f.thingsToDo.length > 0 && (
                  <div className="grid gap-3">
                    <h4 className="font-ui text-label text-fg-primary">Things to do</h4>
                    <ul className="flex flex-wrap gap-2" {...vAttr(f.verifyThings ?? "")}>
                      {f.thingsToDo.map((x) => (
                        <li key={x} className="rounded-full border border-line-subtle px-3 py-1 font-ui text-label text-fg-primary">
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-4">
                  <EnquireLink property={p.slug} className="btn btn-primary">
                    {f.cta}
                  </EnquireLink>
                  {pagePath(p) && (
                    <a className="text-link" href={pagePath(p)}>
                      Explore {p.name} <Arrow />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="feature-controls">
        <ol className="feature-segments">
          {entries.map((f, k) => (
            <li key={f.slug}>
              <button
                type="button"
                className="feature-seg"
                aria-label={`Show ${properties.find((x) => x.slug === f.slug)!.name}`}
                aria-current={k === i || undefined}
                data-done={k < i || undefined}
                onClick={() => go(k)}
              >
                {/* keyed by the slide, so the fill restarts from zero on every change */}
                {k === i && <span key={i} className="feature-fill" onAnimationEnd={() => go(i + 1)} style={{ animationDuration: `${SECONDS}s` }} />}
              </button>
            </li>
          ))}
        </ol>
        <p className="feature-count" aria-live={running ? "off" : "polite"}>
          <span className="sr-only">Showing </span>
          {String(i + 1).padStart(2, "0")} <span className="text-fg-muted">/ {String(n).padStart(2, "0")}</span>
          <span className="sr-only">: {properties.find((x) => x.slug === e.slug)!.name}</span>
        </p>
        <div className="flex items-center gap-1">
          <button type="button" className="icon-btn icon-btn-plain" aria-label="Previous property" onClick={() => go(i - 1)}>
            <Step back />
          </button>
          <button type="button" className="icon-btn icon-btn-plain feature-pause" aria-label={userPaused ? "Play the property tour" : "Pause the property tour"} aria-pressed={userPaused} onClick={() => setUserPaused((v) => !v)}>
            {userPaused ? <PlayIcon /> : <PauseIcon />}
          </button>
          <button type="button" className="icon-btn icon-btn-plain" aria-label="Next property" onClick={() => go(i + 1)}>
            <Step />
          </button>
        </div>
      </div>
    </div>
  );
}
