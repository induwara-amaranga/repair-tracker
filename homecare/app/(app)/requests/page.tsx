import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { getMyPartRequests, getSession } from "@/lib/data";
import { countryOptions } from "@/lib/locale";
import { RequestsView } from "./view";

export const metadata: Metadata = { title: "Part requests" };

export default async function RequestsPage() {
  const [{ home }, items] = await Promise.all([getSession(), getMyPartRequests()]);
  return (
    <>
      <PageHeader title="Part requests" description="Can't find a part? Post a request and shops in your country can answer." />
      <RequestsView items={items} area={[home.city, home.district].filter(Boolean).join(", ")} country={home.country ?? ""}
        countries={countryOptions()} hasPlace={!!home.location} />
    </>
  );
}
