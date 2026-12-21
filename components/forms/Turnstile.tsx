"use client";
import { useEffect, useRef } from "react";
import { TURNSTILE_ACTION } from "@/lib/turnstile";

type Api = {
  render: (el: HTMLElement, o: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Api;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
let loading: Promise<Api> | undefined;
const load = () =>
  (loading ??= new Promise<Api>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile")));
    s.onerror = () => {
      loading = undefined;
      reject(new Error("turnstile"));
    };
    document.head.appendChild(s);
  }));

/**
 * Cloudflare Turnstile, the robot check on an enquiry form (lib/turnstile.ts checks the token on the server). Usually
 * invisible: it shows a checkbox only when Cloudflare is unsure. Renders nothing until NEXT_PUBLIC_TURNSTILE_SITE_KEY is
 * set. A token works once, so `round` changes after every send and the widget fetches a new one.
 */
export function Turnstile({ onToken, round }: { onToken: (token: string) => void; round: number }) {
  const el = useRef<HTMLDivElement>(null);
  const id = useRef<string | undefined>(undefined);
  const cb = useRef(onToken);
  cb.current = onToken;

  useEffect(() => {
    if (!SITE_KEY || !el.current) return;
    let api: Api | undefined;
    let gone = false;
    load()
      .then((t) => {
        if (gone || !el.current) return;
        api = t;
        id.current = t.render(el.current, {
          sitekey: SITE_KEY,
          action: TURNSTILE_ACTION,
          size: "flexible",
          appearance: "interaction-only",
          callback: (token: string) => cb.current(token),
          "expired-callback": () => cb.current(""),
          "error-callback": () => cb.current(""),
        });
      })
      .catch(() => cb.current(""));
    return () => {
      gone = true;
      if (api && id.current) api.remove(id.current);
      id.current = undefined;
    };
  }, []);

  useEffect(() => {
    if (round && id.current) {
      cb.current("");
      window.turnstile?.reset(id.current);
    }
  }, [round]);

  return SITE_KEY ? <div ref={el} className="turnstile" /> : null;
}
