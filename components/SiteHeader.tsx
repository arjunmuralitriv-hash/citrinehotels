"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { shownNavFor } from "@/data/home";
import { useSite } from "./SiteData";
import { contact, telHref } from "@/config/contact";
import { openEnquiry } from "@/lib/enquiry";
import { countryGroups } from "@/data/properties";
import { getLenis, onSmoothScroll, prefersReducedMotion } from "@/lib/motion";
import { LogoFull } from "./Logo";
import { ChevronIcon, CloseIcon, MenuIcon } from "./icons";

/**
 * One even, colourless frosted glass bar (prototypes/revised-direction.html): over the hero photo its white veil is the
 * active photo's measured --nav-veil (set by the hero), past it 86 % white glass. Past the hero it hides on the way down
 * and returns on any scroll up; the docked enquiry bar follows it. Without JavaScript it is the 86 % bar, the menu link
 * jumps to the footer links and "Plan your stay" to the form.
 */
/** `plan` replaces "Plan your stay" with a page's own primary action (the event pages' "Plan your event"), as a plain link. */
export function SiteHeader({ plan }: { plan?: { label: string; href: string } } = {}) {
  const shownNav = shownNavFor(useSite());
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const current = (href: string) => (path === href ? ("page" as const) : undefined);

  // One "Plan your stay" on screen at a time (client): while an in-page one ([data-plan]: the enquiry dock, a page's own) is
  // in view, the header's collapses and the phone bar's steps aside. Hidden buttons are inert, so they can't be tabbed to.
  useEffect(() => {
    const root = document.documentElement;
    const seen = new Set<Element>();
    const sync = () => {
      const elsewhere = seen.size > 0;
      root.classList.toggle("plan-elsewhere", elsewhere);
      document.querySelectorAll<HTMLElement>(".header-plan, .mbar .btn-primary").forEach((b) => (b.inert = elsewhere));
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      sync();
    });
    document.querySelectorAll("[data-plan]").forEach((el) => io.observe(el));
    sync();
    return () => {
      io.disconnect();
      root.classList.remove("plan-elsewhere");
    };
  }, [path]);

  useEffect(() => {
    // Geometry, not scroll maths: Lenis reports its eased value, so read where the hero actually is. Runs on load too,
    // so a link straight to an anchor arrives with the right bar.
    const root = document.documentElement;
    let lastY = scrollY;
    const update = () => {
      const hero = document.getElementById("hero");
      // Eases out on the way down once a third of the hero has scrolled by (the copy has gone and the place index is
      // near the top); returns on any scroll up.
      const hideFrom = hero ? hero.getBoundingClientRect().top + scrollY + hero.offsetHeight / 3 : 120;
      const header = document.querySelector<HTMLElement>(".site-header")!;
      setSolid(!hero || hero.getBoundingClientRect().bottom <= header.offsetHeight);
      const y = scrollY;
      // a dead zone: Lenis's eased scroll steps back by sub-pixels, which flipped the header (and the docked bar under it)
      const dy = y - lastY;
      if (y <= hideFrom) root.classList.remove("header-hidden");
      else if (!prefersReducedMotion() && Math.abs(dy) > 8) {
        if (dy < 0) root.classList.remove("header-hidden");
        else if (!header.contains(document.activeElement)) root.classList.add("header-hidden");
      }
      if (y <= hideFrom || Math.abs(dy) > 8) lastY = y;
    };
    update();
    const off = onSmoothScroll(update);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      off();
      root.classList.remove("header-hidden");
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const openMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    getLenis()?.stop();
    menu.current?.showModal();
    setMenuOpen(true);
  };
  const onMenuClose = () => {
    getLenis()?.start();
    setMenuOpen(false);
  };
  const enquire = (e: React.MouseEvent) => {
    e.preventDefault();
    menu.current?.close();
    openEnquiry();
  };

  return (
    <header className={`site-header${solid ? " is-solid" : ""}`} onFocus={() => document.documentElement.classList.remove("header-hidden")}>
      <a href="#main" className="sr-only-focusable btn btn-primary btn-sm absolute left-4 top-4 z-10">
        Skip to content
      </a>
      <div className="wrap relative flex h-full items-center gap-8">
        <Link href="/" className="flex flex-none items-center" aria-label="Citrine Hotels and Resorts, home">
          <LogoFull />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden min-[1400px]:block" data-no-overlap>
          <ul className="flex gap-6 min-[1680px]:gap-8">
            {shownNav.map((l) => (
              <li key={l.label} className="relative flex items-center gap-2">
                {l.label === "Stays" ? (
                  <StaysMenu />
                ) : (
                  l.href && (
                    <a className="nav-link" href={l.href} aria-current={current(l.href)}>
                      {l.label}
                    </a>
                  )
                )}
                {l.label !== "Stays" && l.children.length > 0 && <NavMore label={l.label} hasPage={!!l.href} items={l.children} current={current} />}
              </li>
            ))}
          </ul>
        </nav>
        <a className="header-tel hidden min-[1680px]:inline" href={telHref(contact.tollFree)}>
          {contact.tollFree.label}
        </a>
        <Link href={plan?.href ?? "/#plan-your-stay"} onClick={plan ? undefined : enquire} className="btn btn-primary header-plan hidden lg:ml-auto lg:inline-flex min-[1400px]:ml-0">
          {plan?.label ?? "Book now"}
        </Link>
        <a
          href="#site-footer"
          onClick={openMenu}
          className="menu-btn icon-btn icon-btn-plain ml-auto lg:ml-2 min-[1400px]:hidden"
          aria-label="Menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
        >
          <MenuIcon />
        </a>
      </div>

      <dialog id="site-menu" ref={menu} className="sheet" aria-label="Menu" onClose={onMenuClose} data-lenis-prevent>
        <div className="flex min-h-full flex-col gap-8 p-6">
          <div className="flex items-start justify-between gap-4">
            <LogoFull alt="Citrine Hotels and Resorts" />
            <form method="dialog">
              <button className="icon-btn icon-btn-plain" aria-label="Close menu">
                <CloseIcon />
              </button>
            </form>
          </div>
          <nav aria-label="Main">
            <ul className="grid gap-2">
              {shownNav.map((l) => (
                <li key={l.label}>
                  {l.href ? (
                    <a className="block py-2 font-heading text-h4 text-fg-primary no-underline aria-[current=page]:underline" href={l.href} aria-current={current(l.href)} onClick={() => menu.current?.close()}>
                      {l.label}
                    </a>
                  ) : (
                    <p className="py-2 font-heading text-h4 text-fg-primary">{l.label}</p>
                  )}
                  {l.label === "Stays" ? (
                    <MobileStays close={() => menu.current?.close()} current={current} />
                  ) : l.children.length > 0 && (
                    <ul className="mb-2 grid border-l-2 border-line-subtle pl-4">
                      {l.children.map((c) => (
                        <li key={c.href}>
                          <a className="block py-2 font-ui text-body-lg font-medium text-fg-secondary no-underline aria-[current=page]:underline" href={c.href} aria-current={current(c.href)} onClick={() => menu.current?.close()}>
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3">
            {plan ? (
              <a className="btn btn-primary w-full" href={plan.href} onClick={() => menu.current?.close()}>
                {plan.label}
              </a>
            ) : (
              <button type="button" className="btn btn-primary w-full" onClick={enquire}>
                Book now
              </button>
            )}
            <a className="btn btn-secondary w-full" href={telHref(contact.tollFree)}>
              Call {contact.tollFree.label} (toll free, {contact.tollFreeHours.label})
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}

/**
 * A header menu under a label ("About", "Testimonials"): a native <details>, so it opens without JavaScript; each has its
 * own close handling (useMenuClose). A label with a page of its own keeps its link and opens the menu from a chevron.
 */
function NavMore({ label, hasPage, items, current }: { label: string; hasPage: boolean; items: { label: string; href: string }[]; current: (href: string) => "page" | undefined }) {
  const d = useRef<HTMLDetailsElement>(null);
  useMenuClose(d);
  return (
    <details ref={d} className={hasPage ? "nav-more -mr-2" : "nav-more"}>
      {hasPage ? (
        <summary className="menu-btn grid size-11 cursor-pointer list-none place-items-center rounded-full hover:bg-black/5" aria-label={`More in ${label}`}>
          <ChevronIcon className="size-4" />
        </summary>
      ) : (
        // no page of its own: the label opens its menu
        <summary className="nav-link flex cursor-pointer list-none items-center gap-1.5">
          {label} <ChevronIcon className="size-3" />
        </summary>
      )}
      <ul className="absolute right-0 top-full z-10 mt-4 max-h-[70vh] min-w-64 overflow-y-auto rounded-md border p-2" data-lenis-prevent data-no-overlap>
        {items.map((c) => (
          <li key={c.href}>
            <a className="block rounded-md px-4 py-3 font-ui text-ui text-fg-primary no-underline hover:bg-black/5 aria-[current=page]:underline" href={c.href} aria-current={current(c.href)}>
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

/**
 * The mobile menu's Stays: every property under a small label per country, from the data (user, 2026-12-08: "Kerala,
 * Maldives, Malaysia, Spain"). A country whose several places share one region is labelled by the region ("Kerala");
 * otherwise by the country, so a lone place reads "Malaysia", not its state.
 */
function MobileStays({ close, current }: { close: () => void; current: (href: string) => "page" | undefined }) {
  const { properties, pagePath } = useSite();
  return (
    <div className="mb-2 grid gap-4 border-l-2 border-line-subtle pl-4" data-no-overlap>
      {countryGroups(properties).map((g) => {
        const regions = new Set(g.properties.map((p) => p.region));
        const label = regions.size === 1 && g.properties.length > 1 ? g.properties[0].region : g.country;
        return (
          <section key={g.country} aria-label={label}>
            <p className="eyebrow pt-2 text-fg-muted">{label}</p>
            <ul className="grid">
              {g.properties.map((p) => {
                const href = pagePath(p);
                return (
                  <li key={p.slug}>
                    {href ? (
                      <a className="block py-2 font-ui text-body-lg font-medium text-fg-secondary no-underline aria-[current=page]:underline" href={href} aria-current={current(href)} onClick={close}>
                        {p.name}
                      </a>
                    ) : (
                      <span className="block py-2 font-ui text-body-lg font-medium text-fg-secondary">{p.name}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

/**
 * Stays: a panel of every property, country → region → property, from the data. A native <details>, so it opens without
 * JavaScript; closes on Escape and on a click or focus outside it.
 */
function StaysMenu() {
  const { properties, pagePath, pageExists } = useSite();
  const d = useRef<HTMLDetailsElement>(null);
  useMenuClose(d);
  return (
    <details ref={d} className="nav-stays">
      <summary className="nav-link flex cursor-pointer list-none items-center gap-1.5">
        Stays <ChevronIcon className="size-3" />
      </summary>
      <div className="stays-panel" data-lenis-prevent>
        <div className="wrap stays-grid" data-no-overlap>
          {/* Country, then the region where it has one ("Kerala"); each place sits on its own line under the name, so rows
              line up however long a name is. The place line is always the place (for the Maldives, the island, not the atoll; user, 2026-12-04). */}
          {countryGroups(properties).map((g, i) => {
            const oneRegion = g.label !== g.country;
            return (
              <section key={g.country} style={{ "--i": i } as React.CSSProperties}>
                <p className="eyebrow mb-3.5 text-fg-muted">{g.country}</p>
                {oneRegion && <p className="stays-region">{g.properties[0].region}</p>}
                <ul>
                  {g.properties.map((p) => (
                    <li key={p.slug}>
                      {pagePath(p) ? <a href={pagePath(p)}>{p.name}</a> : p.name}
                      <span>{p.short ?? p.place}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          {pageExists("/stays") && (
            <div className="self-end">
              <Link className="text-link" href="/stays">
                All stays <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </details>
  );
}

/**
 * A header menu (<details>) closes on Escape, on a click or focus outside it, and on its own label, easing out first:
 * data-closing fades the panel (globals.css), then it closes once the fade is done. Browsers cannot yet animate a
 * <details> closing on their own, so the delay lives here. Reduced motion closes at once.
 */
function useMenuClose(ref: React.RefObject<HTMLDetailsElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const close = (focus = false) => {
      if (!el.open || el.dataset.closing) return;
      const done = () => {
        delete el.dataset.closing;
        el.open = false;
        if (focus) el.querySelector("summary")?.focus();
      };
      if (prefersReducedMotion()) return done();
      el.dataset.closing = "";
      timer = window.setTimeout(done, 320); // the longest closing transition (globals.css, the Stays pane rolling up)
    };
    const outside = (e: Event) => !el.contains(e.target as Node) && close();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const label = (e: Event) => {
      if (!el.open) return;
      e.preventDefault(); // the native toggle would close it at once
      close();
    };
    // the page's Lenis scroll rests while a menu is open, so the page does not slide on behind it
    const toggle = () => (el.open ? getLenis()?.stop() : getLenis()?.start());
    el.addEventListener("toggle", toggle);
    const summary = el.querySelector("summary");
    summary?.addEventListener("click", label);
    document.addEventListener("click", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", esc);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("toggle", toggle);
      if (el.open) getLenis()?.start();
      summary?.removeEventListener("click", label);
      document.removeEventListener("click", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [ref]);
}
