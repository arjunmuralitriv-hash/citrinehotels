"use client";
import { useEffect, useRef } from "react";
import Image from "@/components/Img";
import type { SiteImage } from "@/data/properties";
import type { StayPage, TravelIcon } from "@/data/stays";
import { travelIcons } from "@/lib/travel-icons";
import { prefersReducedMotion, scrollLinked } from "@/lib/motion";

function Icon({ k }: { k: TravelIcon }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {travelIcons[k].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/**
 * "Before you travel" on a stay page: the arrival as a route of stops joined by a dotted line, each with its key fact as a
 * glass chip, then "Good to know" as a grid. As the route scrolls in (Lenis-driven, lib/motion scrollLinked) the line draws
 * and the stops arrive one by one; transforms and opacity only, nothing hidden before the script runs, and still under
 * reduced motion.
 */
export function BeforeYouTravel({ data, photo }: { data: StayPage["beforeYouTravel"]; photo?: SiteImage }) {
  const route = useRef<HTMLDivElement>(null);
  // the vertical route's line ends at the last stop's icon, whatever the height of that stop's text
  useEffect(() => {
    const el = route.current;
    if (!el) return;
    const last = el.querySelector<HTMLElement>(".route-stop:last-child")!;
    const fit = () => el.style.setProperty("--route-end", `${el.offsetHeight - last.offsetTop - 24}px`);
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const el = route.current;
    if (!el || prefersReducedMotion()) return;
    const line = el.querySelector<HTMLElement>(".route-line > span")!;
    const stops = [...el.querySelectorAll<HTMLElement>(".route-stop")];
    const across = () => matchMedia("(min-width: 1024px)").matches;
    const off = scrollLinked(el, (r, vh) => {
      // 0 when the route's top reaches 85 % of the viewport, 1 when its bottom reaches 70 %
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / Math.max(1, r.height + vh * 0.15)));
      line.style.transform = across() ? `translateX(${(p - 1) * 100}%)` : `translateY(${(p - 1) * 100}%)`;
      stops.forEach((s, i) => {
        const q = Math.min(1, Math.max(0, p * stops.length - i + 0.4));
        s.style.opacity = `${q}`;
        s.style.translate = `0 ${(1 - q) * 16}px`;
      });
    });
    return () => {
      off();
      line.style.transform = "";
      stops.forEach((s) => ((s.style.opacity = ""), (s.style.translate = "")));
    };
  }, []);

  return (
    <div className="callout travel">
      <div className="travel-head">
        <div className="grid content-start gap-3">
          <h2 id="before-title" className="font-heading text-h2">
            {data.heading}
          </h2>
          <p className="text-body-lg text-white/80">{data.intro}</p>
        </div>
        {photo && (
          <figure className="travel-photo">
            <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="(min-width: 1024px) 560px, 100vw" style={{ objectPosition: photo.position }} />
          </figure>
        )}
      </div>

      {data.route && (
        <div className="grid gap-8">
          <div className="grid gap-2">
            <h3 className="font-heading text-h3">{data.route.heading}</h3>
            {data.route.intro && <p className="text-body text-white/75">{data.route.intro}</p>}
          </div>
          <div ref={route} className="route" style={{ "--stops": data.route.stops.length } as React.CSSProperties}>
            <div className="route-line" aria-hidden="true">
              <span />
            </div>
            <ol className="route-stops">
            {data.route.stops.map((s) => (
              <li key={s.title} className="route-stop">
                <span className="route-icon">
                  <Icon k={s.icon} />
                </span>
                <div className="grid content-start gap-2">
                  <h4 className="font-ui text-body-lg font-semibold">{s.title}</h4>
                  <p className="text-body text-white/80">{s.text}</p>
                  <span className="travel-chip">{s.chip}</span>
                </div>
              </li>
            ))}
            </ol>
          </div>
        </div>
      )}

      <div className="travel-tips">
        <h3 className="font-heading text-h3">{data.tips.heading}</h3>
        <ul>
          {data.tips.items.map((t) => (
            <li key={t.title}>
              <span className="travel-tip-icon">
                <Icon k={t.icon} />
              </span>
              <div className="grid gap-1">
                <h4 className="font-ui text-body font-semibold">{t.title}</h4>
                <p className="text-body-sm text-white/75">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
