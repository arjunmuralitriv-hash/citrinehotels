import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { getSite } from "@/lib/cms";

/** Every page that exists (data/content.ts sitePagesOf, from the CMS), so crawlers and AI search can find them all. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return (await getSite()).sitePages.map((p) => ({ url: `${siteUrl}${p === "/" ? "/" : p}` }));
}
