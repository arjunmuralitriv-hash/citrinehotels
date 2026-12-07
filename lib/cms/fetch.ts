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

/** Just the list of pages that exist (data/content.ts sitePagesOf), for the proxy: one small query. */
export async function fetchSitePages(): Promise<string[]> {
  if (!client) return sitePagesOf(localContent);
  return sitePagesOf(await client.fetch(pagesQuery));
}
