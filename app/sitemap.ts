import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { getPageDates, getSite } from "@/lib/cms";

/**
 * Every page that exists (data/content.ts sitePagesOf, from the CMS), so crawlers and AI search can find them all, each
 * with the date its CMS content was last published; pages built from code alone carry no date rather than a guessed one.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ sitePages }, dates] = await Promise.all([getSite(), getPageDates()]);
  return sitePages.map((p) => ({ url: `${siteUrl}${p === "/" ? "/" : p}`, ...(dates[p] && { lastModified: dates[p] }) }));
}
