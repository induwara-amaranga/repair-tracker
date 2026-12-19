import type { Metadata } from "next";
import { Card, PageHeader, StatTile } from "@/components/ui";
import { BarList, ColumnChart } from "@/components/charts";
import { TODAY } from "@/lib/mock-data";
import { lkr } from "@/lib/format";
import { byAppliance, byMonth, spendForYear } from "@/lib/spending";

export const metadata: Metadata = { title: "Expenses" };

export default function ExpensesPage() {
  const year = Number(TODAY.slice(0, 4));
  const items = spendForYear(year);
  const lastYear = spendForYear(year - 1).reduce((a, s) => a + s.amount, 0);
  const total = items.reduce((a, s) => a + s.amount, 0);
  const repairsTotal = items.filter((s) => s.kind === "repair").reduce((a, s) => a + s.amount, 0);
  const maintTotal = total - repairsTotal;
  const change = lastYear ? Math.round(((total - lastYear) / lastYear) * 100) : 0;

  return (
    <>
      <PageHeader title="Expenses" description={`Repairs and paid maintenance in ${year}`} />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label={`Total ${year}`} value={lkr(total)} icon="wallet" tone="teal"
          sub={lastYear ? `${change >= 0 ? "+" : ""}${change}% vs ${year - 1} (${lkr(lastYear)})` : undefined} />
        <StatTile label="Repairs" value={lkr(repairsTotal)} icon="wrench" sub={`${items.filter((s) => s.kind === "repair").length} repairs`} />
        <StatTile label="Maintenance" value={lkr(maintTotal)} icon="calendar" sub="Paid services and supplies" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-5"><ColumnChart title="Spending per month" data={byMonth(year)} height={220} /></Card>
        <Card className="p-5"><BarList title="Spending per appliance (all time)" data={byAppliance()} /></Card>
      </div>
    </>
  );
}
