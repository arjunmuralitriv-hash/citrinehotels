"use client";
import { usePathname } from "next/navigation";
import { whatsappFor } from "@/config/contact";
import { placeGroups } from "@/data/properties";
import { ChatIcon } from "./icons";

/** The popover's id: any button with popoverTarget={WHATSAPP_POPOVER} opens it (the phone bar's chat icon does). */
export const WHATSAPP_POPOVER = "whatsapp-chat";

/**
 * WhatsApp, routed by property (client, 2026-12-01; numbers in config/contact.ts): the guest picks the place and WhatsApp
 * opens on that place's line with the first message written. A native popover, so Esc and a click outside close it.
 * Desktop: a pill at the bottom right. Phones: the phone bar's chat icon opens it (EnquiryDock). On a stay page that
 * place comes first.
 */
export function WhatsAppChat() {
  const path = usePathname();
  const here = path.match(/^\/stays\/([^/]+)/)?.[1];
  const groups = placeGroups();
  const all = groups.flatMap((g) => g.properties);
  const current = all.find((p) => p.slug === here);
  const msg = (name?: string) => (name ? `Hello Citrine, I'd like to know about ${name}.` : "Hello Citrine, I'm planning a stay and would like some help.");
  const row = "wa-row";

  return (
    <>
      <button type="button" className="wa-fab btn btn-primary" popoverTarget={WHATSAPP_POPOVER} aria-label="Chat with us on WhatsApp">
        <ChatIcon />
        WhatsApp
      </button>
      <div id={WHATSAPP_POPOVER} popover="auto" className="wa-pop glass" role="dialog" aria-labelledby="wa-title" data-lenis-prevent>
        <div className="wa-head">
          <h2 id="wa-title" className="font-heading text-h4 text-fg-primary">
            Chat with us on WhatsApp
          </h2>
          <p className="text-fg-secondary">Which place is it about? We&apos;ll open the chat with the right team.</p>
          <button type="button" className="icon-btn icon-btn-plain wa-close" popoverTarget={WHATSAPP_POPOVER} popoverTargetAction="hide" aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden focusable={false}>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="wa-list" data-no-overlap>
          {current && (
            <a className={`${row} wa-row-here`} href={whatsappFor(current.slug, msg(current.name))} target="_blank" rel="noopener noreferrer">
              <span>
                {current.name}
                <small>This place</small>
              </span>
              <Out />
            </a>
          )}
          {groups.map((g) => (
            <div key={g.label} className="wa-group">
              <p className="wa-group-label">{g.label}</p>
              {g.properties
                .filter((p) => p.slug !== current?.slug)
                .map((p) => (
                  <a key={p.slug} className={row} href={whatsappFor(p.slug, msg(p.name))} target="_blank" rel="noopener noreferrer">
                    <span>
                      {p.name}
                      <small>{p.place}</small>
                    </span>
                    <Out />
                  </a>
                ))}
            </div>
          ))}
          <a className={`${row} wa-row-any`} href={whatsappFor(undefined, msg())} target="_blank" rel="noopener noreferrer">
            <span>
              Not sure yet
              <small>Help me choose</small>
            </span>
            <Out />
          </a>
        </div>
      </div>
    </>
  );
}

const Out = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable={false}>
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);
