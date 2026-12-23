import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink, Card, CardHeader, EmptyState, PageHeader, StatTile } from "@/components/ui";
import { DueBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { ColumnChart } from "@/components/charts";
import { getHomeData, getSession } from "@/lib/data";
import { daysFromToday, formatDate, money, todayIso } from "@/lib/format";
import { byMonth, spendForYear } from "@/lib/spending";

export const metadata: Metadata = { title: "Dashboard" };

function greeting(timeZone: string) {
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone }).format(new Date()));
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

export default async function Dashboard() {
  const [{ displayName, home }, data] = await Promise.all([getSession(), getHomeData()]);
  const { appliances, tasks, repairs } = data;
  const TODAY = todayIso(home.timeZone);
  const getAppliance = (id: string | null) => appliances.find((a) => a.id === id);
  const year = Number(TODAY.slice(0, 4));
  const sorted = [...tasks].sort((a, b) => a.nextDueOn.localeCompare(b.nextDueOn));
  const overdue = sorted.filter((t) => daysFromToday(t.nextDueOn, TODAY) < 0);
  const dueSoon = sorted.filter((t) => daysFromToday(t.nextDueOn, TODAY) >= 0 && daysFromToday(t.nextDueOn, TODAY) <= 7);
  const spent = spendForYear(data, year).reduce((a, s) => a + s.amount, 0);
  const underWarranty = appliances.filter((a) => a.warrantyUntil && a.warrantyUntil >= TODAY).length;
  const recent = repairs.slice(0, 3);
  const upcoming = sorted.filter((t) => daysFromToday(t.nextDueOn, TODAY) <= 30);

  return (
    <>
      <PageHeader
        title={`${greeting(home.timeZone)}, ${displayName.split(" ")[0]}`}
        description={`${formatDate(TODAY)} · Here's what needs attention at home.`}
        action={<>
          <ButtonLink href="/repairs/new" variant="secondary"><Icon name="wrench" className="size-4" />Log a repair</ButtonLink>
          <ButtonLink href="/appliances/new"><Icon name="plus" className="size-4" />Add appliance</ButtonLink>
        </>}
      />

      {appliances.length === 0 && (
        <Card className="mb-6 p-6">
          <h2 className="font-semibold text-slate-900">Welcome to Repair Tracker</h2>
          <p className="mt-1 text-sm text-slate-600">Start by adding the appliances in your home. Each one gets a maintenance schedule, a repair history and parts lookup.</p>
          <p className="mt-2 text-sm text-slate-600">Amounts are in {home.currency} and dates follow {home.timeZone.replace(/_/g, " ")} time. <Link href="/settings" className="font-medium text-brand-700 hover:underline">Change this in Settings</Link>.</p>
          <ButtonLink href="/appliances/new" className="mt-4"><Icon name="plus" className="size-4" />Add your first appliance</ButtonLink>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile label="Overdue tasks" value={String(overdue.length)} icon="alert" tone={overdue.length ? "red" : "slate"} sub={overdue.length ? "Needs doing now" : "All caught up"} />
        <StatTile label="Due this week" value={String(dueSoon.length)} icon="calendar" tone="amber" sub="Next 7 days" />
        <StatTile label={`Spent in ${year}`} value={money(spent, home.currency)} icon="wallet" tone="teal" sub="Repairs + maintenance" />
        <StatTile label="Appliances" value={String(appliances.length)} icon="appliance" sub={`${underWarranty} under warranty`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader title="Upcoming maintenance" description="Overdue and due in the next 30 days"
            action={<Link href="/maintenance" className="text-sm font-medium text-brand-700 hover:underline">View all</Link>} />
          {upcoming.length ? (
            <ul className="divide-y divide-slate-100">
              {upcoming.map((t) => {
                const a = getAppliance(t.applianceId);
                return (
                  <li key={t.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">{t.title}</p>
                      <p className="truncate text-xs text-slate-500">{[a?.nickname, a?.room].filter(Boolean).join(" · ")}</p>
                    </div>
                    <DueBadge date={t.nextDueOn} today={TODAY} />
                  </li>
                );
              })}
            </ul>
          ) : <EmptyState icon="calendar" title="Nothing due in the next 30 days" />}
        </Card>

        <Card className="p-5 lg:col-span-2">
          <ColumnChart title={`Spending per month, ${year}`} data={byMonth(data, year)} currency={home.currency} />
          <Link href="/expenses" className="mt-4 inline-block text-sm font-medium text-brand-700 hover:underline">See expenses</Link>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Recent repairs" action={<Link href="/repairs" className="text-sm font-medium text-brand-700 hover:underline">View all</Link>} />
          {recent.length ? (
            <ul className="divide-y divide-slate-100">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900">{r.problem}</p>
                    <p className="truncate text-xs text-slate-500">{getAppliance(r.applianceId)?.nickname ?? "Removed appliance"} · {formatDate(r.repairedOn)}</p>
                  </div>
                  <span className="text-sm tabular-nums text-slate-700">{money(r.partsCost + r.labourCost, home.currency)}</span>
                </li>
              ))}
            </ul>
          ) : <EmptyState icon="wrench" title="No repairs logged yet" />}
        </Card>

        <Card className="overflow-hidden border-0">
          <div className="h-full bg-gradient-to-br from-brand-600 to-brand-700 p-6 text-white">
            <Icon name="sparkles" />
            <h2 className="mt-3 text-lg font-semibold">Something not working?</h2>
            <p className="mt-1 text-sm text-brand-100">Describe the problem and the AI assistant suggests likely causes, safe checks and when to call a technician.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <ButtonLink href="/ai" variant="secondary">Open the AI assistant</ButtonLink>
              <ButtonLink href="/parts" variant="ghost" className="text-white hover:bg-white/10">Find a part</ButtonLink>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
