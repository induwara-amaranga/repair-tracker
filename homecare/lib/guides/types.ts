/** Text fields may contain [1] style references to `sources`. */
export type Guide = {
  slug: string;
  kind: "fix" | "care" | "know";
  /** Appliance category for the AI assistant link. */
  category?: string;
  /** Short name for cards and links. */
  short: string;
  /** Page heading. */
  title: string;
  /** Title and description in search results. */
  seoTitle: string;
  description: string;
  updated: string; // ISO date of the last real review
  /** Direct answer, shown first. */
  answer: string;
  /** Stop and get help if... */
  danger?: string[];
  causes?: { name: string; why: string; who: "you" | "technician" }[];
  checks?: { title: string; text: string }[];
  /** Extra sections, in order, after the checks. */
  sections?: { heading: string; paragraphs?: string[]; list?: string[]; table?: { head: string[]; rows: string[][] } }[];
  parts?: { name: string; match: string }[];
  technician?: string[];
  faq?: { q: string; a: string }[];
  sources: { name: string; url: string }[];
  related: string[];
};
