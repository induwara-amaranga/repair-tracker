import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, ButtonLink, Card, CardHeader, EmptyState, Notice, PageHeader } from "@/components/ui";
import { SafetyBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { MaintenanceList } from "@/components/maintenance-list";
import { ScheduleSuggestions } from "@/components/schedule-suggestions";
import { appliances, categoryLabels, getAppliance, getCategory, getComponent, getModel, repairs, tasks, TODAY } from "@/lib/mock-data";
import { ageYears, formatDate, lkr } from "@/lib/format";
import { repairCostRatio } from "@/lib/spending";

export function generateStaticParams() {
  return appliances.map((a) => ({ id: a.id }));
}

export default async function ApplianceDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = getAppliance(id);
  if (!a) notFound();

  const model = getModel(a.applianceModelId);
  const myTasks = tasks.filter((t) => t.applianceId === a.id);
  const myRepairs = repairs.filter((r) => r.applianceId === a.id).sort((x, y) => y.repairedOn.localeCompare(x.repairedOn));
  const { cost, ratio } = repairCostRatio(a.id, TODAY);
  const warranty = a.warrantyUntil && a.warrantyUntil >= TODAY;

  return (
    <>
      <PageHeader title={a.nickname} description={`${a.brand} ${a.modelNumber} · ${categoryLabels[a.category]} · ${a.room}`}
        back={{ href: "/appliances", label: "Appliances" }}
        action={<>
          <ButtonLink href={`/repairs/new?appliance=${a.id}`} variant="secondary"><Icon name="wrench" className="size-4" />Log repair</ButtonLink>
          <ButtonLink href={`/appliances/${a.id}/assistant`}><Icon name="sparkles" className="size-4" />Something&apos;s wrong?</ButtonLink>
        </>} />

      {ratio > 0.5 && (
        <div className="mb-6">
          <Notice tone="amber">
            <span className="font-medium">Getting expensive:</span> repairs in the last 24 months cost {lkr(cost)}, which is {Math.round(ratio * 100)}% of the purchase price. Compare with the cost of a replacement before the next repair.
          </Notice>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader title="Maintenance" description={`${myTasks.length} recurring tasks`} />
            {myTasks.length ? <MaintenanceList initial={myTasks} showAppliance={false} /> : <EmptyState icon="calendar" title="No tasks yet">Use the AI suggestions below to create a schedule.</EmptyState>}
          </Card>

          <ScheduleSuggestions category={a.category} />

          <Card>
            <CardHeader title="Repair history" />
            {myRepairs.length ? (
              <ol className="relative space-y-5 px-5 py-5">
                {myRepairs.map((r) => (
                  <li key={r.id} className="relative pl-6">
                    <span className="absolute left-0 top-1.5 size-2.5 rounded-full bg-brand-500 ring-4 ring-brand-50" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-medium text-slate-900">{r.problem}</p>
                      <span className="text-sm tabular-nums text-slate-700">{lkr(r.partsCostLkr + r.labourCostLkr)}</span>
                    </div>
                    <p className="text-sm text-slate-600">{r.partDescription}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{formatDate(r.repairedOn)} · {r.repairedBy === "self" ? "Fixed myself" : r.technicianName}{r.outcome !== "fixed" ? " · partially fixed" : ""}</p>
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
              {[
                ["Brand", a.brand], ["Model number", a.modelNumber], ["Purchased", `${formatDate(a.purchaseDate)} (${ageYears(a.purchaseDate)} yrs)`],
                ["Purchase price", lkr(a.purchasePriceLkr)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 px-5 py-2.5"><dt className="text-slate-500">{k}</dt><dd className="text-right font-medium text-slate-900">{v}</dd></div>
              ))}
              <div className="flex justify-between gap-3 px-5 py-2.5">
                <dt className="text-slate-500">Warranty</dt>
                <dd>{warranty ? <Badge tone="teal">Until {formatDate(a.warrantyUntil!)}</Badge> : <Badge>Expired / none</Badge>}</dd>
              </div>
            </dl>
            {model?.manualUrl && (
              <a href={model.manualUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 border-t border-slate-100 px-5 py-3 text-sm font-medium text-brand-700 hover:underline">
                Manufacturer manual <Icon name="external" className="size-3.5" />
              </a>
            )}
          </Card>

          <Card>
            <CardHeader title="Known parts" description={model ? "From the HomeCare catalogue" : undefined} />
            {model ? (
              <ul className="divide-y divide-slate-100">
                {model.componentIds.map((cid) => {
                  const c = getComponent(cid)!;
                  return (
                    <li key={cid}>
                      <Link href={`/parts/components/${cid}`} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-slate-50">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-900">{c.name}</p>
                          <p className="font-mono text-xs text-slate-500">{c.partNumber}</p>
                        </div>
                        <SafetyBadge level={getCategory(c.categoryId)!.safetyLevel} />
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
