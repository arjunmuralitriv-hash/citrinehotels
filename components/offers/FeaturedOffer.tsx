"use client";
import { useEffect, useRef } from "react";
import Image from "@/components/Img";
import { openEnquiry } from "@/lib/enquiry";
import { getLenis, prefersReducedMotion } from "@/lib/motion";
import type { Offer } from "@/data/offers";
import { CloseIcon } from "../icons";

const SEEN = (id: string) => `citrine-featured-${id}`;
const DELAY = 20_000; // or sooner, once the visitor scrolls past the hero

/**
 * The homepage's featured package (user, 2026-12-03), as a quiet invitation rather than an ad: it waits until the visitor
 * has scrolled past the hero or spent 20 seconds on the page, never opens over a menu, the chat or another dialog, and
 * once closed it does not come back for that package. A native modal <dialog>, so focus, Esc and inertness come from the
 * platform; the hero's slideshow holds and Lenis rests while it is open.
 */
export function FeaturedOffer({ offer, place }: { offer: Offer; place?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = offer.featured?.featureImage ?? offer.image;

  useEffect(() => {
    const el = dialog.current;
    if (!el || localStorage.getItem(SEEN(offer.id))) return;
    let done = false;
    const busy = () => !!document.querySelector("dialog[open], :popover-open, .nav-stays[open], .nav-more[open]") || document.hidden;
    const show = () => {
      if (done || busy()) return;
      done = true;
      cleanup();
      getLenis()?.stop();
      el.showModal();
    };
    const onScroll = () => scrollY > innerHeight * 0.9 && show();
    // a visitor busy with a menu or the chat when the moment comes gets it on their next scroll instead
    const timer = window.setTimeout(() => (busy() ? addEventListener("scroll", onScroll, { passive: true }) : show()), DELAY);
    addEventListener("scroll", onScroll, { passive: true });
    const cleanup = () => {
      clearTimeout(timer);
      removeEventListener("scroll", onScroll);
    };
    return cleanup;
  }, [offer.id]);

  /** Fade out, then close; remembered, so this package does not open again. */
  const close = (then?: () => void) => {
    const el = dialog.current;
    if (!el?.open) return then?.();
    localStorage.setItem(SEEN(offer.id), "1");
    const finish = () => {
      delete el.dataset.closing;
      el.close();
      then?.();
    };
    if (prefersReducedMotion()) return finish();
    el.dataset.closing = "";
    window.setTimeout(finish, 280);
  };

  return (
    <dialog
      ref={dialog}
      className="featured-pop"
      aria-labelledby="featured-title"
      aria-describedby="featured-summary"
      onCancel={(e) => {
        e.preventDefault(); // Esc: ease out like the close button
        close();
      }}
      onClick={(e) => e.target === dialog.current && close()} // a click on the dimmed page outside the card
      onClose={() => getLenis()?.start()}
      data-lenis-prevent
    >
      <div className="featured-card">
        {photo && (
          <div className="featured-photo">
            <Image src={photo.src} alt={photo.alt} fill quality={85} sizes="(min-width: 768px) 520px, 100vw" className="object-cover" style={{ objectPosition: photo.position }} />
          </div>
        )}
        <div className="featured-body">
          <button type="button" className="icon-btn icon-btn-plain featured-close" aria-label="Close" autoFocus onClick={() => close()}>
            <CloseIcon />
          </button>
          <p className="eyebrow text-fg-muted">{offer.featured?.badge ?? "Featured package"}</p>
          <div className="grid gap-3">
            <h2 id="featured-title" className="balance font-display text-h2 text-fg-primary">
              {offer.title}
            </h2>
            {place && <p className="font-ui text-label text-fg-secondary">{place}</p>}
          </div>
          <p id="featured-summary" className="text-body-lg text-fg-secondary">
            {offer.summary}
          </p>
          {offer.includes.length > 0 && (
            <ul className="featured-includes" aria-label={`Included in ${offer.title}`}>
              {offer.includes.slice(0, 3).map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          )}
          <div className="featured-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => close(() => openEnquiry({ property: offer.property ?? "", notes: `${offer.kind === "offer" ? "Offer" : "Package"}: ${offer.title}` }))}
            >
              Enquire about this {offer.kind}
            </button>
            <a className="text-link" href="/offers" onClick={() => localStorage.setItem(SEEN(offer.id), "1")}>
              See all offers and packages <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
