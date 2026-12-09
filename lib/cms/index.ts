import { cacheLife, cacheTag } from "next/cache";
import { siteDataOf, siteOf } from "@/data/content";
import { fetchContent, fetchPageDates } from "./fetch";
import { openJobs } from "@/data/jobs";

/** The tag every CMS read carries; app/api/revalidate expires it when the team publishes. */
export const CMS_TAG = "cms";

/**
 * All editable content (data/content.ts Content), from Sanity or, without a project, from data/. Cached in the static
 * shell until a publish revalidates it (app/api/revalidate), so pages stay static and fast.
 */
export async function getContent() {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  return fetchContent();
}

/** The content plus its page index and lookups (pageExists, pagePath, findProperty, countries). */
export async function getSite() {
  const c = await getContent();
  return { ...c, ...siteOf(siteDataOf(c)) };
}
export type ServerSite = Awaited<ReturnType<typeof getSite>>;

/** Each CMS page's last publish date (lib/cms/fetch.ts fetchPageDates), cached like the content. */
export async function getPageDates() {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("max");
  return fetchPageDates();
}

/** The open positions (data/jobs.ts openJobs): cached like the content, but for an hour at most, so a job leaves the page soon after its deadline even with no publish. */
export async function getOpenJobs() {
  "use cache";
  cacheTag(CMS_TAG);
  cacheLife("hours");
  return openJobs((await getContent()).jobs);
}
