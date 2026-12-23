import type { Metadata } from "next";

/** The one address search engines and emails should use, whatever host served the request. */
export const SITE_URL = "https://repairtracker.southsft.com";
export const SITE_NAME = "Repair Tracker";
/** Public contact address, shown on About, Privacy and Terms once it is filled in. */
export const CONTACT_EMAIL: string = "";

const baseOpenGraph = {
  type: "website" as const, siteName: SITE_NAME, locale: "en_US",
  images: [{ url: "/social.png", width: 1200, height: 630, alt: "Repair Tracker: free AI appliance repair help and maintenance tracking" }],
};

/** Metadata for a public page. `title` is the full search title; `path` becomes the canonical address. */
export function pageMeta({ title, description, path, article }: { title: string; description: string; path: string; article?: { modified: string } }): Metadata {
  return {
    title: { absolute: title }, description,
    alternates: { canonical: path },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { ...baseOpenGraph, title, description, url: path, ...(article ? { type: "article", modifiedTime: article.modified } : {}) },
    twitter: { card: "summary_large_image", title, description, images: ["/social.png"] },
  };
}

/** Pages behind sign-in, and forms: keep out of search results. */
export const noIndex: Metadata["robots"] = { index: false, follow: false };
