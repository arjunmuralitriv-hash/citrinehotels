"use client";
import { useEffect, useRef, useState } from "react";
import Image from "@/components/Img";
import { galleryFilters, type GalleryPhoto } from "@/data/gallery";
import { getLenis } from "@/lib/motion";
import { ChevronIcon, CloseIcon } from "../icons";

const FIRST = 9;
/** A neutral placeholder while each photo loads (the site has no per-photo blur data yet). */
const BLUR = "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='3'%3E%3Crect width='4' height='3' fill='%23ECECEC'/%3E%3C/svg%3E";

/**
 * A property's gallery: category chips (All and each category that has photos, with counts), justified rows that keep
 * every photo's own ratio, the first nine then "View all n photos", and a full-screen lightbox. The lightbox is a modal
 * <dialog> (focus trapped, Escape closes, focus returns to the photo), steps with the arrow keys, swipe and buttons,
 * preloads its neighbours and shows a thumbnail strip on desktop. ?photo=n or #gallery-n opens it at photo n (1-based,
 * in the All order); while it is open the address carries #gallery-n so it can be shared.
 */
export function Gallery({ photos, title = "Gallery" }: { photos: GalleryPhoto[]; title?: string }) {
  const filters = galleryFilters(photos);
  const [category, setCategory] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null); // index in `list`
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const swipe = useRef<number | null>(null);

  const list = category === "All" ? photos : photos.filter((p) => p.category === category);
  const shown = expanded ? list : list.slice(0, FIRST);
  const allIndex = (p: GalleryPhoto) => photos.indexOf(p) + 1;

  const show = (i: number, from?: HTMLElement | null) => {
    opener.current = from ?? null;
    setOpen(i);
    getLenis()?.stop();
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length));

  // keep the address shareable while open
  useEffect(() => {
    if (open === null || !list[open]) return;
    history.replaceState(null, "", `${location.pathname}${location.search.replace(/[?&]photo=\d+/, "").replace(/^&/, "?")}#gallery-${allIndex(list[open])}`);
  });

  // ?photo=n or #gallery-n opens the lightbox at that photo, in the All order
  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get("photo") ?? location.hash.match(/^#gallery-(\d+)$/)?.[1]);
    if (!Number.isInteger(n) || n < 1 || n > photos.length) return;
    const id = requestAnimationFrame(() => {
      setOpen(n - 1);
      getLenis()?.stop();
      dialog.current?.showModal();
    });
    return () => cancelAnimationFrame(id);
  }, [photos.length]);

  const onClose = () => {
    setOpen(null);
    getLenis()?.start();
    history.replaceState(null, "", location.pathname + location.search.replace(/[?&]photo=\d+/, "").replace(/^&/, "?"));
    opener.current?.focus();
  };

  const current = open === null ? undefined : list[open];
  const near = open === null ? [] : [list[(open + 1) % list.length], list[(open - 1 + list.length) % list.length]].filter((p) => p && p !== current);

  return (
    <section id="gallery" className="section border-t border-line-subtle" aria-labelledby="gallery-title">
      <div className="wrap grid gap-8">
        <h2 id="gallery-title" className="font-heading text-h2 text-fg-primary">
          {title}
        </h2>
        {filters.length > 1 && (
          <div className="gallery-chips" role="group" aria-label="Filter photos by category">
            {[{ category: "All", count: photos.length }, ...filters].map((f) => (
              <button
                key={f.category}
                type="button"
                className="gallery-chip"
                aria-pressed={category === f.category}
                onClick={() => {
                  setCategory(f.category);
                  setExpanded(false);
                }}
              >
                {f.category} <span className="gallery-count">{f.count}</span>
              </button>
            ))}
          </div>
        )}
        <ul className="gallery-grid">
          {shown.map((p, i) => (
            <li key={p.src} style={{ flexGrow: p.width / p.height, flexBasis: `${(p.width / p.height) * 220}px` }}>
              <button type="button" className="gallery-item" style={{ aspectRatio: `${p.width} / ${p.height}` }} onClick={(e) => show(i, e.currentTarget)} aria-haspopup="dialog">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} />
              </button>
            </li>
          ))}
        </ul>
        {list.length > shown.length && (
          <button type="button" className="text-link justify-self-start" onClick={() => setExpanded(true)}>
            View all {list.length} photos
          </button>
        )}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`${title}${current ? `: ${current.alt}` : ""}`}
        onClose={onClose}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          else if (e.key === "ArrowLeft") step(-1);
          else return;
          e.preventDefault();
        }}
        data-lenis-prevent
      >
        {current && (
          <div className="lightbox-body">
            <p className="lightbox-counter" aria-live="polite">
              {open! + 1} / {list.length}
            </p>
            <form method="dialog" className="lightbox-close">
              <button className="icon-btn" aria-label="Close gallery">
                <CloseIcon />
              </button>
            </form>
            <figure
              className="lightbox-figure"
              onPointerDown={(e) => (swipe.current = e.clientX)}
              onPointerUp={(e) => {
                const dx = swipe.current === null ? 0 : e.clientX - swipe.current;
                swipe.current = null;
                if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              }}
            >
              <div className="lightbox-photo" style={{ aspectRatio: `${current.width} / ${current.height}` }}>
                <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" quality={85} className="object-contain" draggable={false} />
              </div>
              <figcaption className="lightbox-caption">
                <span className="lightbox-category">{current.category}</span> {current.alt}
              </figcaption>
            </figure>
            {list.length > 1 && (
              <>
                <button type="button" className="icon-btn lightbox-prev" aria-label="Previous photo" onClick={() => step(-1)}>
                  <ChevronIcon />
                </button>
                <button type="button" className="icon-btn lightbox-next" aria-label="Next photo" onClick={() => step(1)}>
                  <ChevronIcon />
                </button>
                <ul className="lightbox-strip" aria-label="All photos">
                  {list.map((p, i) => (
                    <li key={p.src}>
                      <button type="button" aria-label={`Photo ${i + 1}: ${p.alt}`} aria-current={i === open || undefined} onClick={() => setOpen(i)}>
                        <Image src={p.src} alt="" width={96} height={Math.round((96 * p.height) / p.width)} sizes="96px" className="object-cover" />
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {/* the neighbours load now, so the next step is instant */}
            <div hidden>
              {near.map((p) => (
                <Image key={p!.src} src={p!.src} alt="" fill sizes="100vw" quality={85} loading="eager" />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
