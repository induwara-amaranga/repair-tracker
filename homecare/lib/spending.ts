import { money } from "./format";
import type { Appliance, Repair } from "./types";

export type SpendItem = { applianceId: string | null; date: string; amount: number; kind: "repair" | "maintenance" };
type Data = { appliances: Appliance[]; repairs: Repair[]; logs: { doneOn: string; cost: number; applianceId: string | null }[] };

/** All spending events (repairs + paid maintenance). */
export function spendItems(d: Data): SpendItem[] {
  const fromRepairs = d.repairs.map((r) => ({ applianceId: r.applianceId, date: r.repairedOn, amount: r.partsCost + r.labourCost, kind: "repair" as const }));
  const fromLogs = d.logs
    .filter((l) => l.cost > 0)
    .map((l) => ({ applianceId: l.applianceId, date: l.doneOn, amount: l.cost, kind: "maintenance" as const }));
  return [...fromRepairs, ...fromLogs];
}

export function spendForYear(d: Data, year: number) {
  return spendItems(d).filter((s) => s.date.startsWith(String(year)));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function byMonth(d: Data, year: number) {
  const items = spendForYear(d, year);
  return MONTHS.map((label, i) => {
    const m = items.filter((s) => Number(s.date.slice(5, 7)) === i + 1);
    return { label, value: m.reduce((a, s) => a + s.amount, 0), detail: m.length ? `${m.length} item${m.length > 1 ? "s" : ""}` : undefined };
  });
}

export function byAppliance(d: Data, currency: string, year?: number) {
  const items = year ? spendForYear(d, year) : spendItems(d);
  return d.appliances
    .map((a) => {
      const mine = items.filter((s) => s.applianceId === a.id);
      const rep = mine.filter((s) => s.kind === "repair").reduce((x, s) => x + s.amount, 0);
      const mnt = mine.filter((s) => s.kind === "maintenance").reduce((x, s) => x + s.amount, 0);
      return { label: a.nickname, value: rep + mnt, detail: `Repairs ${money(rep, currency)} · Maintenance ${money(mnt, currency)}` };
    })
    .filter((x) => x.value > 0);
}

/** Repair cost in the last 24 months vs purchase price ("getting expensive" hint, guide Phase 3). */
export function repairCostRatio(appliance: Appliance, repairs: Repair[], today: string) {
  const cutoff = new Date(today);
  cutoff.setMonth(cutoff.getMonth() - 24);
  const cost = repairs
    .filter((r) => r.applianceId === appliance.id && new Date(r.repairedOn) >= cutoff)
    .reduce((x, r) => x + r.partsCost + r.labourCost, 0);
  return { cost, ratio: appliance.purchasePrice ? cost / appliance.purchasePrice : 0 };
}
