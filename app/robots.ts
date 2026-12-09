import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

// AI search and assistant crawlers, named so the welcome is explicit (answer engines read robots.txt per agent).
const aiAgents = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot", // OpenAI
  "Claude-SearchBot", "Claude-User", "ClaudeBot", // Anthropic
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot", "Applebot-Extended", "Bingbot", "DuckAssistBot", "meta-externalagent", "MistralAI-User",
];
const closed = ["/studio", "/api/"];

/**
 * Everyone, search engines and AI assistants included, may read the site; the CMS editor and the API are left out. The
 * sitemap lists every page (data/content.ts, from the CMS) and /llms.txt summarises them. A Vercel preview deployment is
 * closed to every crawler, so only the production site is indexed.
 */
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview") return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: closed },
      { userAgent: aiAgents, allow: "/", disallow: closed },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
