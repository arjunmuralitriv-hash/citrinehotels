"use client";
import { createContext, useContext, useMemo } from "react";
import { siteOf, type Site, type SiteData } from "@/data/content";

const Ctx = createContext<SiteData | null>(null);

/** Hands the CMS's properties, venues and page list (data/content.ts SiteData) to client components (app/(site)/layout.tsx). */
export function SiteDataProvider({ data, children }: { data: SiteData; children: React.ReactNode }) {
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>;
}

/** The site's lists and lookups in a client component: the same as getSite() on the server. */
export function useSite(): Site {
  const d = useContext(Ctx);
  if (!d) throw new Error("useSite() outside SiteDataProvider");
  return useMemo(() => siteOf(d), [d]);
}
