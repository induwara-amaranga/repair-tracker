import type { Metadata } from "next";
import { getCatalogue } from "@/lib/data";
import { PartsSearch } from "./search";

export const metadata: Metadata = { title: "Find parts" };

export default async function PartsPage() {
  const { applianceModels, components, categories } = await getCatalogue();
  return <PartsSearch applianceModels={applianceModels} components={components} categories={categories} />;
}
