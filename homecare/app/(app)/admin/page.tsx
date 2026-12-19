import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { getAdminData } from "@/lib/data";
import { AdminQueues } from "./queues";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  const { queues, stats } = await getAdminData(); // redirects non-admins
  return (
    <>
      <PageHeader title="Admin" description="Moderate the catalogue, verify shops and review AI output. Add catalogue data in bulk with the Supabase Table Editor (guide 11.4)." />
      <AdminQueues queues={queues} stats={stats} />
    </>
  );
}
