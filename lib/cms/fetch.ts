import { createClient } from "@sanity/client";
import { localContent, sitePagesOf, type Content } from "../../data/content.ts";
import { apiHost, apiVersion, cmsConfigured, dataset, projectId, readToken } from "./env.ts";
import { toContent, type RawContent } from "./normalize.ts";

// Published documents only (drafts never reach the site), fresh from the API rather than its CDN: Next caches the
// result itself (lib/cms/index.ts) until a publish revalidates it.
const client = cmsConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published", token: readToken, ...(apiHost && { apiHost, useProjectHostname: false }) })
  : null;

const query = `{
  "home": *[_id == "homePage"][0],
  "properties": *[_type == "property"] | order(order asc, name asc),
  "team": *[_type == "teamMember"] | order(order asc, name asc),
  "offers": *[_type == "offer"] | order(order asc, title asc),
  "faqs": *[_type == "faq"] | order(order asc),
  "infoPages": *[_type == "infoPage"],
  "articles": *[_type == "article"] | order(date desc),
  "jobs": *[_type == "job"] | order(deadline asc)
}`;

/** Every piece of editable content, from Sanity when a project is set, else from data/. */
export async function fetchContent(): Promise<Content> {
  if (!client) return localContent;
  return toContent(await client.fetch<RawContent>(query), { projectId, dataset });
}

const pagesQuery = `{
  "team": *[_type == "teamMember"]{ "slug": slug.current },
  "stayPages": *[_type == "property" && defined(page)]{ "slug": slug.current },
  "comingSoon": *[_type == "property" && defined(comingSoon) && !defined(page)]{ "slug": slug.current },
  "offers": *[_type == "offer"]{ live },
  "infoPages": *[_type == "infoPage"]{ "path": "/" + slug.current },
  "articles": *[_type == "article"]{ "slug": slug.current }
}`;

const datesQuery = `{
  "home": *[_id == "homePage" || _type == "faq"]._updatedAt,
  "properties": *[_type == "property"]{ "slug": slug.current, _updatedAt },
  "team": *[_type == "teamMember"]{ "slug": slug.current, _updatedAt },
  "offers": *[_type == "offer"]._updatedAt,
  "infoPages": *[_type == "infoPage"]{ "slug": slug.current, _updatedAt },
  "articles": *[_type == "article"]{ "slug": slug.current, _updatedAt }
}`;
type Dated = { slug: string; _updatedAt: string };
const latest = (xs: string[]) => xs.reduce((a, b) => (b > a ? b : a), "") || undefined;

/** When each CMS-built page last changed (its documents' last publish), for the sitemap; none without a project. */
export async function fetchPageDates(): Promise<Record<string, string | undefined>> {
  if (!client) return {};
  const r = await client.fetch<{ home: string[]; properties: Dated[]; team: Dated[]; offers: string[]; infoPages: Dated[]; articles: Dated[] }>(datesQuery);
  return {
    "/": latest(r.home),
    "/offers": latest(r.offers),
    "/our-team": latest(r.team.map((d) => d._updatedAt)),
    ...Object.fromEntries([
      ...r.properties.map((d) => [`/stays/${d.slug}`, d._updatedAt]),
      ...r.team.map((d) => [`/our-team/${d.slug}`, d._updatedAt]),
      ...r.infoPages.map((d) => [`/${d.slug}`, d._updatedAt]),
      ...r.articles.map((d) => [`/journal/${d.slug}`, d._updatedAt]),
    ]),
  };
}

/** Just the list of pages that exist (data/content.ts sitePagesOf), for the proxy: one small query. */
export async function fetchSitePages(): Promise<string[]> {
  if (!client) return sitePagesOf(localContent);
  return sitePagesOf(await client.fetch(pagesQuery));
}
