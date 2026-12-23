import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, ButtonLink, Card, CardHeader, EmptyState, Notice, PageHeader } from "@/components/ui";
import { SafetyBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { MaintenanceList } from "@/components/maintenance-list";
import { ScheduleSuggestions } from "@/components/schedule-suggestions";
import { AddTaskButton } from "@/components/add-task";
import { getAppliance, getCatalogue, getHomeData, getSession } from "@/lib/data";
import { categoryLabel } from "@/lib/categories";
import { ageYears, formatDate, money, todayIso } from "@/lib/format";
import { repairCostRatio } from "@/lib/spending";

export default async function ApplianceDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ new?: string }> }) {
  const { id } = await params;
  const a = await getAppliance(id);
  if (!a) notFound();
  const [{ home }, { tasks, repairs }, cat, { new: isNew }] = await Promise.all([getSession(), getHomeData(), getCatalogue(), searchParams]);
  const { currency, timeZone } = home;
  const TODAY = todayIso(timeZone);

  const model = a.applianceModelId ? cat.applianceModels.find((m) => m.id === a.applianceModelId) : undefined;
  const myTasks = tasks.filter((t) => t.applianceId === a.id);
  const myRepairs = repairs.filter((r) => r.applianceId === a.id);
  const { cost, ratio } = repairCostRatio(a, repairs, TODAY);
  const warranty = a.warrantyUntil && a.warrantyUntil >= TODAY;
  const details: [string, string][] = [
    ["Brand", a.brand || "—"], ["Model number", a.modelNumber || "—"],
    ...(a.serialNumber ? [["Serial number", a.serialNumber] as [string, string]] : []),
    ["Purchased", a.purchaseDate ? `${formatDate(a.purchaseDate)} (${ageYears(a.purchaseDate, TODAY)} yrs)` : "—"],
    ["Purchase price", a.purchasePrice != null ? money(a.purchasePrice, currency) : "—"],
  ];

  return (
    <>
      <PageHeader title={a.nickname} description={[a.brand, a.modelNumber, categoryLabel(a.category), a.room].filter(Boolean).join(" · ")}
        back={{ href: "/appliances", label: "Appliances" }}
        action={<>
          <ButtonLink href={`/repairs/new?appliance=${a.id}`} variant="secondary"><Icon name="wrench" className="size-4" />Log repair</ButtonLink>
          <ButtonLink href={`/appliances/${a.id}/assistant`}><Icon name="sparkles" className="size-4" />Something&apos;s wrong?</ButtonLink>
        </>} />

      {isNew && (
        <div className="mb-6"><Notice tone="blue" icon="check">Appliance saved. Add a maintenance schedule below so Repair Tracker can remind you.</Notice></div>
      )}
      {ratio > 0.5 && (
        <div className="mb-6">
          <Notice tone="amber">
            <span className="font-medium">Getting expensive:</span> repairs in the last 24 months cost {money(cost, currency)}, which is {Math.round(ratio * 100)}% of the purchase price. Compare with the cost of a replacement before the next repair.
          </Notice>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader title="Maintenance" description={`${myTasks.length} scheduled task${myTasks.length === 1 ? "" : "s"}`}
              action={<AddTaskButton applianceId={a.id} timeZone={timeZone} />} />
            {myTasks.length ? <MaintenanceList currency={currency} timeZone={timeZone} initial={myTasks} showAppliance={false} /> : <EmptyState icon="calendar" title="No tasks yet">Add a task, or use the suggestions below to create a schedule.</EmptyState>}
          </Card>

          <ScheduleSuggestions applianceId={a.id} />

          <Card>
            <CardHeader title="Repair history" />
            {myRepairs.length ? (
              <ol className="relative space-y-5 px-5 py-5">
                {myRepairs.map((r) => (
                  <li key={r.id} className="relative pl-6">
                    <span className="absolute left-0 top-1.5 size-2.5 rounded-full bg-brand-500 ring-4 ring-brand-50" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-medium text-slate-900">{r.problem}</p>
                      <span className="text-sm tabular-nums text-slate-700">{money(r.partsCost + r.labourCost, currency)}</span>
                    </div>
                    {r.partDescription && <p className="text-sm text-slate-600">{r.partDescription}</p>}
                    <p className="mt-0.5 text-xs text-slate-500">{formatDate(r.repairedOn)} · {r.repairedBy === "self" ? "Fixed myself" : r.technicianName ?? "Technician"}{r.outcome !== "fixed" ? ` · ${r.outcome === "partially_fixed" ? "partly fixed" : "not fixed"}` : ""}</p>
                  </li>
                ))}
              </ol>
            ) : <EmptyState icon="wrench" title="No repairs logged" />}
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Details" />
            <dl className="divide-y divide-slate-100 text-sm">
              {details.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 px-5 py-2.5"><dt className="text-slate-500">{k}</dt><dd className="text-right font-medium text-slate-900">{v}</dd></div>
              ))}
              <div className="flex justify-between gap-3 px-5 py-2.5">
                <dt className="text-slate-500">Warranty</dt>
                <dd>{warranty ? <Badge tone="teal">Until {formatDate(a.warrantyUntil!)}</Badge> : <Badge>Expired / none</Badge>}</dd>
              </div>
            </dl>
            {a.notes && <p className="border-t border-slate-100 px-5 py-3 text-sm text-slate-600">{a.notes}</p>}
            {model?.manualUrl && (
              <a href={model.manualUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 border-t border-slate-100 px-5 py-3 text-sm font-medium text-brand-700 hover:underline">
                Manufacturer manual <Icon name="external" className="size-3.5" />
              </a>
            )}
          </Card>

          <Card>
            <CardHeader title="Known parts" description={model ? "From the Repair Tracker catalogue" : undefined} />
            {model && model.componentIds.length ? (
              <ul className="divide-y divide-slate-100">
                {model.componentIds.map((cid) => {
                  const c = cat.components.find((x) => x.id === cid);
                  if (!c) return null;
                  const level = cat.categories.find((x) => x.id === c.categoryId)?.safetyLevel;
                  return (
                    <li key={cid}>
                      <Link href={`/parts/components/${cid}`} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-900">{c.name}</p>
                          <p className="font-mono text-xs text-slate-500">{c.partNumber}</p>
                        </div>
                        {level && <SafetyBadge level={level} />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <EmptyState icon="search" title="Model not in the catalogue yet">
                <Link href="/requests" className="font-medium text-brand-700 hover:underline">Ask for help identifying a part</Link>
              </EmptyState>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
