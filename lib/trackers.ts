"use client";
import type { Consent } from "./consent";

/**
 * Analytics and marketing tags (user, 2026-12-05; Tag Manager 2026-12-21): GA4, Google Tag Manager, Microsoft Clarity and
 * the Meta Pixel. Each is OFF until its ID is set on Vercel (NEXT_PUBLIC_GA4_ID, NEXT_PUBLIC_GTM_ID, NEXT_PUBLIC_CLARITY_ID,
 * NEXT_PUBLIC_META_PIXEL_ID) AND the visitor has agreed to its group in the cookie banner: GA4, Tag Manager and Clarity
 * under Analytics, the Pixel under Marketing. Tags inside the Tag Manager container get Google's consent mode, so an
 * advertising tag there stays off without Marketing. IDs are checked against
 * their published formats before they go into a script URL.
 */
const id = (v: string | undefined, format: RegExp) => (v && format.test(v) ? v : undefined);
export const trackerIds = {
  ga4: id(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]{4,20}$/),
  gtm: id(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]{4,12}$/),
  clarity: id(process.env.NEXT_PUBLIC_CLARITY_ID, /^[a-z0-9]{6,20}$/),
  metaPixel: id(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d{6,20}$/),
};

type Fn = (...args: unknown[]) => void;
type Win = Window & { dataLayer?: unknown[]; gtag?: Fn; clarity?: Fn & { q?: unknown[] }; fbq?: Fn & { queue?: unknown[]; callMethod?: Fn; loaded?: boolean; version?: string; push?: Fn }; _fbq?: unknown };
const w = () => window as Win;

const script = (src: string) => {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

const adConsent = (on: boolean) => {
  const v = on ? "granted" : "denied";
  return { ad_storage: v, ad_user_data: v, ad_personalization: v };
};

/** Which tags are on this page now, so a withdrawn consent can reload the page without them. */
export const loaded = { ga4: false, gtm: false, clarity: false, metaPixel: false };

/** Loads the tags the visitor's choice and the configured IDs allow. Safe to call again on every change. */
export function applyTrackers(c: Consent) {
  const { ga4, gtm, clarity, metaPixel } = trackerIds;
  // the shared dataLayer and consent defaults, once, before GA4 or the Tag Manager container loads
  const google = () => {
    const win = w();
    if (win.gtag) return win;
    win.dataLayer = win.dataLayer || [];
    // gtag must push the arguments object itself
    win.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
    win.gtag("consent", "default", { analytics_storage: "granted", ...adConsent(c.marketing) });
    return win;
  };
  const googleOn = loaded.ga4 || loaded.gtm;
  if (ga4 && c.analytics && !loaded.ga4) {
    loaded.ga4 = true;
    const win = google();
    win.gtag!("js", new Date());
    win.gtag!("config", ga4);
    script(`https://www.googletagmanager.com/gtag/js?id=${ga4}`);
  }
  if (gtm && c.analytics && !loaded.gtm) {
    loaded.gtm = true;
    google().dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
    script(`https://www.googletagmanager.com/gtm.js?id=${gtm}`);
  }
  if (googleOn) w().gtag?.("consent", "update", adConsent(c.marketing));

  if (clarity && c.analytics && !loaded.clarity) {
    loaded.clarity = true;
    const win = w();
    const q: Fn & { q?: unknown[] } = (...a: unknown[]) => void (q.q = q.q || []).push(a);
    win.clarity = win.clarity || q;
    script(`https://www.clarity.ms/tag/${clarity}`);
    win.clarity("consent");
  }

  if (metaPixel && c.marketing && !loaded.metaPixel) {
    loaded.metaPixel = true;
    const win = w();
    if (!win.fbq) {
      const fbq: NonNullable<Win["fbq"]> = (...a: unknown[]) => (fbq.callMethod ? fbq.callMethod(...a) : fbq.queue!.push(a));
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];
      win.fbq = fbq;
      win._fbq = fbq;
    }
    script("https://connect.facebook.net/en_US/fbevents.js");
    win.fbq!("init", metaPixel);
    win.fbq!("track", "PageView");
  }
}

/** True when a tag on the page has lost its consent: the page must reload to drop it. */
export const needsReload = (c: Consent) => ((loaded.ga4 || loaded.gtm) && !c.analytics) || (loaded.clarity && !c.analytics) || (loaded.metaPixel && !c.marketing);

/** An enquiry was sent: a conversion for GA4, Tag Manager and the Pixel, if they are on. No personal data is sent with it. */
export function trackLead(kind: "stay" | "event") {
  w().gtag?.("event", "generate_lead", { enquiry_type: kind });
  if (loaded.gtm) w().dataLayer?.push({ event: "generate_lead", enquiry_type: kind }); // a Tag Manager trigger reads this
  w().fbq?.("track", "Lead", { content_category: kind });
}
