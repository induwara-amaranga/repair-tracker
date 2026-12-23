import type { MetadataRoute } from "next";
import { PROTECTED } from "@/lib/routes";
import { SITE_URL } from "@/lib/seo";

// Search and AI crawlers are all welcome on public pages. /login stays crawlable so they can see its noindex tag.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: [...PROTECTED.flatMap((p) => [`${p}$`, `${p}/`, `${p}?`]), "/api/", "/auth/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
