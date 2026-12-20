"use client";
import { readConsent } from "@/lib/consent";
import { useEffect, useRef, useState } from "react";
import Image from "@/components/Img";
import { openEnquiry } from "@/lib/enquiry";
import { getLenis, prefersReducedMotion } from "@/lib/motion";
import { nextFeatured, type Offer } from "@/data/offers";
import { CloseIcon } from "../icons";
import { OfferPrice } from "./OfferPrice";

// every visit gets the popup again, even after closing it last time; closed, it rests for the rest of this visit (user,
// 2026-12-04). sessionStorage ends with the browser tab, so a new visit starts fresh.
const CLOSED = "citrine-featured-closed";
// which featured package the last visit showed, so the next visit shows the one after it
const TURN = "citrine-featured-turn";
const DELAY = 20_000; // or sooner, once the visitor scrolls past the hero

/**
 * The homepage's featured package (user, 2026-12-03), as a quiet invitation rather than an ad: it waits until the visitor
 * has scrolled past the hero or spent 20 seconds on the page, and never opens over a menu, the chat or another dialog.
 * It comes back on every visit, and with several featured packages each visit shows the next one in turn. A native
 * modal <dialog>, so focus, Esc and inertness come from the platform; the hero's slideshow holds and Lenis rests while
 * it is open.
 */
export function FeaturedOffer({ items }: { items: { offer: Offer; place?: string }[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [turn, setTurn] = useState(0);
  const { offer, place } = items[turn] ?? items[0];
  const photo = offer.featured?.featureImage ?? offer.image;
  const badge = offer.featured?.badge ?? "Featured package";

  useEffect(() => {
    const el = dialog.current;
    if (!el || sessionStorage.getItem(CLOSED)) return;
    const prefs = readConsent().prefs; // Cookie settings: without "Preferences", always the first offer
    const stored = prefs ? localStorage.getItem(TURN) : null;
    const next = nextFeatured(stored === null ? null : Number(stored), items.length);
    setTurn(next);
    let done = false;
    const busy = () => !!document.querySelector("dialog[open], :popover-open, .nav-stays[open], .nav-more[open]") || document.hidden;
    const show = () => {
      if (done || busy()) return;
      done = true;
      cleanup();
      if (prefs) localStorage.setItem(TURN, String(next)); // counted once it is actually seen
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
  }, [items.length]);

  /** Fade out, then close; remembered, so this package does not open again. */
  const close = (then?: () => void) => {
    const el = dialog.current;
    if (!el?.open) return then?.();
    sessionStorage.setItem(CLOSED, "1");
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
        <button type="button" className="icon-btn icon-btn-plain featured-close" aria-label="Close" autoFocus onClick={() => close()}>
          <CloseIcon />
        </button>
        {photo && (
          // the whole photo at its own shape, as on the cards (user, 2026-12-20); a tall one is capped and shown whole inside
          <div className="featured-photo" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
            <Image src={photo.src} alt={photo.alt} fill quality={85} sizes="(min-width: 768px) 520px, 100vw" className="object-contain" />
          </div>
        )}
        <div className="featured-body">
          {/* not when the title already says it ("Nelliampathi Deal of the Day" under "Deal of the Day") */}
          {!offer.title.toLowerCase().includes(badge.toLowerCase()) && <p className="font-ui text-label text-fg-secondary">{badge}</p>}
          <div className="grid gap-3">
            <h2 id="featured-title" className="balance font-display text-h2 text-fg-primary">
              {offer.title}
            </h2>
            {place && <p className="font-ui text-label text-fg-secondary">{place}</p>}
          </div>
          <OfferPrice price={offer.price} />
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
            <a className="text-link" href="/offers" onClick={() => sessionStorage.setItem(CLOSED, "1")}>
              See all offers and packages <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
