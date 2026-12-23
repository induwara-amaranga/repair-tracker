import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/seo";

/** Last real change to the text of each page. Update it with the page: search engines ignore dates that are always "today". */
const UPDATED = {
  "": "2026-12-23", "/ai": "2026-12-23", "/maintenance-schedule": "2026-12-23", "/appliance-maintenance-log": "2026-12-23",
  "/about": "2026-12-23", "/privacy": "2026-12-23", "/terms": "2026-12-23",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.entries(UPDATED).map(([path, lastModified]) => ({ url: SITE_URL + path, lastModified })),
    { url: `${SITE_URL}/guides`, lastModified: guides.map((g) => g.updated).sort().at(-1) },
    ...guides.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}`, lastModified: g.updated })),
  ];
}
