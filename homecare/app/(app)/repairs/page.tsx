import type { Metadata } from "next";
import { Badge, ButtonLink, Card, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/icons";
import { getHomeData, getSession } from "@/lib/data";
import { formatDate, money, todayIso } from "@/lib/format";

export const metadata: Metadata = { title: "Repairs" };

const who = { self: "Myself", technician: "Technician", service_center: "Service centre", other: "Other" };
const outcome = { fixed: { label: "Fixed", tone: "green" }, partially_fixed: { label: "Partly fixed", tone: "amber" }, not_fixed: { label: "Not fixed", tone: "red" } } as const;

export default async function RepairsPage() {
  const [{ home }, { repairs, appliances }] = await Promise.all([getSession(), getHomeData()]);
  const TODAY = todayIso(home.timeZone);
  const sorted = repairs;
  return (
    <>
      <PageHeader title="Repairs" description="Every repair becomes part of your home's history."
        action={<ButtonLink href="/repairs/new"><Icon name="plus" className="size-4" />Log a repair</ButtonLink>} />
      {!sorted.length && <Card><EmptyState icon="wrench" title="No repairs logged yet">When something is fixed, log it here to track costs and part warranties.</EmptyState></Card>}
      {!!sorted.length && <Card className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3">Date</th><th className="px-5 py-3">Appliance &amp; problem</th><th className="px-5 py-3">Part</th>
              <th className="px-5 py-3">Fixed by</th><th className="px-5 py-3">Outcome</th><th className="px-5 py-3 text-right">Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((r) => {
              const o = outcome[r.outcome];
              const underWarranty = r.warrantyUntil && r.warrantyUntil >= TODAY;
              return (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-5 py-3.5 text-slate-600">{formatDate(r.repairedOn)}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-900">{appliances.find((a) => a.id === r.applianceId)?.nickname ?? "Removed appliance"}</p>
                    <p className="text-slate-500">{r.problem}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-slate-700">{r.partDescription ?? "—"}</p>
                    {r.supplierName && <p className="text-xs text-slate-500">from {r.supplierName}</p>}
                    {underWarranty && <Badge tone="teal" className="mt-1">Part warranty to {formatDate(r.warrantyUntil!)}</Badge>}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{r.technicianName ?? who[r.repairedBy]}</td>
                  <td className="px-5 py-3.5"><Badge tone={o.tone}>{o.label}</Badge></td>
                  <td className="px-5 py-3.5 text-right">
                    <p className="font-medium tabular-nums text-slate-900">{money(r.partsCost + r.labourCost, home.currency)}</p>
                    <p className="text-xs tabular-nums text-slate-500">parts {r.partsCost.toLocaleString("en")} · labour {r.labourCost.toLocaleString("en")}</p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>}
    </>
  );
}
