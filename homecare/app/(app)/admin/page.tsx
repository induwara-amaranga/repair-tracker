import type { Metadata } from "next";
import { Card, CardHeader, PageHeader } from "@/components/ui";
import { formatDate } from "@/lib/format";
import { getAdminData } from "@/lib/data";
import { AdminQueues } from "./queues";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminPage() {
  const { queues, stats, waitlist } = await getAdminData(); // redirects non-admins
  return (
    <>
      <PageHeader title="Admin" description="Moderate the catalogue, verify shops and review AI output. Add catalogue data in bulk with the Supabase Table Editor (guide 11.4)." />
      <AdminQueues queues={queues} stats={stats} />
      <Card className="mt-6">
        <CardHeader title={`Pro waitlist (${waitlist.total})`} description="People who asked to hear about a paid plan. Newest first, up to 50." />
        {waitlist.latest.length ? (
          <ul className="divide-y divide-slate-100 px-5">
            {waitlist.latest.map((w) => (
              <li key={w.email} className="flex flex-wrap justify-between gap-2 py-2.5 text-sm">
                <span className="text-slate-900">{w.email}</span>
                <span className="text-slate-500">{w.source.replace("_", " ")} · {formatDate(w.joinedOn)}</span>
              </li>
            ))}
          </ul>
        ) : <p className="p-5 text-sm text-slate-500">Nobody has joined yet.</p>}
      </Card>
    </>
  );
}
