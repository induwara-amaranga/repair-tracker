import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { getMyPartRequests, getSession } from "@/lib/data";
import { RequestsView } from "./view";

export const metadata: Metadata = { title: "Part requests" };

export default async function RequestsPage() {
  const [{ home, profile }, items] = await Promise.all([getSession(), getMyPartRequests()]);
  return (
    <>
      <PageHeader title="Part requests" description="Can't find a part? Post a request and shops in your district can answer." />
      <RequestsView items={items} district={home.district || profile.district || "Kandy"} />
    </>
  );
}
