import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

// Everyone, AI assistants included, may read the site; the sitemap lists every page (data/pages.ts).
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
