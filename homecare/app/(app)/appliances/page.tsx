import Link from "next/link";
import type { Metadata } from "next";
import { Badge, ButtonLink, Card, EmptyState, PageHeader } from "@/components/ui";
import { DueBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { getHomeData, getSession } from "@/lib/data";
import { categoryLabel } from "@/lib/categories";
import { ageYears, todayIso } from "@/lib/format";

export const metadata: Metadata = { title: "Appliances" };

export default async function AppliancesPage() {
  const [{ home }, { appliances, tasks }] = await Promise.all([getSession(), getHomeData()]);
  const TODAY = todayIso(home.timeZone);
  const rooms = [...new Set(appliances.map((a) => a.room).filter(Boolean))];
  return (
    <>
      <PageHeader title="Appliances"
        description={`${appliances.length} appliance${appliances.length === 1 ? "" : "s"}${rooms.length ? ` in ${rooms.length} room${rooms.length === 1 ? "" : "s"}` : ""}`}
        action={<ButtonLink href="/appliances/new"><Icon name="plus" className="size-4" />Add appliance</ButtonLink>} />

      {!appliances.length && (
        <Card><EmptyState icon="appliance" title="No appliances yet">Add your fridge, washing machine, AC and more to get started.</EmptyState></Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {appliances.map((a) => {
          const next = tasks.filter((t) => t.applianceId === a.id).sort((x, y) => x.nextDueOn.localeCompare(y.nextDueOn))[0];
          const warranty = a.warrantyUntil && a.warrantyUntil >= TODAY;
          return (
            <Link key={a.id} href={`/appliances/${a.id}`} className="group">
              <Card className="h-full p-5 transition group-hover:border-brand-300 group-hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-slate-100 text-slate-600 group-hover:bg-brand-50 group-hover:text-brand-700">
                    <Icon name="appliance" />
                  </span>
                  {warranty ? <Badge tone="teal">Under warranty</Badge> : a.purchaseDate ? <Badge>{ageYears(a.purchaseDate, TODAY)} yrs old</Badge> : null}
                </div>
                <p className="mt-4 font-semibold text-slate-900">{a.nickname}</p>
                <p className="text-sm text-slate-500">{[a.brand, a.modelNumber].filter(Boolean).join(" · ") || "No model number"}</p>
                <p className="mt-0.5 text-xs text-slate-400">{[categoryLabel(a.category), a.room].filter(Boolean).join(" · ")}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                  {next ? (<><span className="truncate pr-2 text-slate-600">{next.title}</span><DueBadge date={next.nextDueOn} today={TODAY} /></>)
                    : <span className="text-slate-400">No maintenance scheduled</span>}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </>
  );
}
