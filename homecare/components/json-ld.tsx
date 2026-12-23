import { SITE_URL } from "@/lib/seo";

/** Structured data for search engines. `<` is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** The path to a page, shown in search results. Home is added first. */
export const breadcrumbs = (...trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "" }, ...trail].map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: SITE_URL + x.path })),
});
export const Breadcrumbs = ({ name, path }: { name: string; path: string }) => (
  <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbs({ name, path }) }} />
);
