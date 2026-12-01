"use client";
import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * The property on a map of our own (user, 2026-12-02: "make the map look much better", always shown, no button).
 * MapLibre with OpenFreeMap's quiet grey "positron" style (no key, commercial use allowed; attribution kept), a
 * graphite pin that pulses, and a glass card with the address and directions (which open the property's Google
 * listing). The map library loads only as the map nears the screen, then the camera glides in from the wider hills.
 * The page scrolls over it; zooming needs Ctrl/⌘ + scroll or two fingers (cooperative gestures), so it never traps
 * the scroll. Reduced motion: no glide.
 */
const STYLE = "https://tiles.openfreemap.org/styles/positron";

export function StayMap({ name, address, lat, lng, directions }: { name: string; address: string; lat: number; lng: number; directions?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("maplibre-gl").Map | undefined;
    let gone = false;
    const io = new IntersectionObserver(
      async ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const { Map, Marker, NavigationControl } = await import("maplibre-gl");
        if (gone || !canvas.current) return;
        const still = prefersReducedMotion();
        map = new Map({
          container: canvas.current,
          style: STYLE,
          center: [lng, lat],
          zoom: still ? 12.6 : 8.2,
          // the camera settles tilted, so the hills read in depth
          pitch: still ? 40 : 0,
          bearing: still ? -12 : 0,
          maxPitch: 60,
          cooperativeGestures: true,
          attributionControl: { compact: true },
          fadeDuration: 0,
        });
        map.addControl(new NavigationControl({ showCompass: false }), "bottom-right");
        const pin = document.createElement("div");
        pin.className = "map-pin";
        pin.innerHTML = '<span class="map-pin-pulse"></span><span class="map-pin-dot"></span>';
        new Marker({ element: pin }).setLngLat([lng, lat]).addTo(map);
        map.once("load", () => {
          box.current?.setAttribute("data-ready", "");
          if (!still) map?.flyTo({ center: [lng, lat], zoom: 12.6, pitch: 40, bearing: -12, duration: 3600, curve: 1.2, essential: true });
        });
      },
      { rootMargin: "400px 0px" },
    );
    if (box.current) io.observe(box.current);
    return () => {
      gone = true;
      io.disconnect();
      map?.remove();
    };
  }, [lat, lng]);

  return (
    <div ref={box} className="stay-map">
      {/* inline size: MapLibre's own (unlayered) CSS sets position: relative, which beats the site's layered rules */}
      <div ref={canvas} className="stay-map-canvas" style={{ position: "absolute", inset: 0 }} role="region" aria-label={`Map showing ${name}`} />
      <div className="stay-map-card glass">
        <p className="eyebrow text-fg-muted">Find us</p>
        <p className="font-heading text-h4 text-fg-primary">{name}</p>
        <address className="not-italic text-body-sm text-fg-secondary">{address}</address>
        {directions && (
          <a className="text-link justify-self-start" href={directions} target="_blank" rel="noopener noreferrer">
            Get directions <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </div>
  );
}
