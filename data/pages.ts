/**
 * The local site index, built from data/ (data/content.ts). Tests and the CMS-less build use it; pages and components
 * get theirs from lib/cms (getSite) or, in the browser, from useSite(), so they follow the CMS.
 */
import { localContent, siteDataOf, siteOf } from "./content.ts";

export const localSite = siteOf(siteDataOf(localContent));
export const sitePages = localSite.sitePages;
export const pageExists = localSite.pageExists;
export const stayPageSlugs = localContent.stayPages.map((s) => s.slug);
export const comingSoonSlugs = localContent.comingSoon.map((s) => s.slug);
