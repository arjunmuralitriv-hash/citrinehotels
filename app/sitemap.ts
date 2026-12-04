import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { sitePages } from "@/data/pages";

/** Every page that exists (data/pages.ts), so crawlers and AI search can find them all. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map((p) => ({ url: `${siteUrl}${p === "/" ? "/" : p}` }));
}
