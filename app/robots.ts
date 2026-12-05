import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

// Everyone, AI assistants included, may read the site; the sitemap lists every page (data/content.ts, from the CMS); the CMS editor at /studio is left out.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/studio" }, sitemap: `${siteUrl}/sitemap.xml` };
}
