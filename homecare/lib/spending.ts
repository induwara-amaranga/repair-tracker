import { appliances, maintenanceLogs, repairs, tasks } from "./mock-data";

export type SpendItem = { applianceId: string; date: string; amount: number; kind: "repair" | "maintenance" };

/** All spending events (repairs + paid maintenance). */
export function spendItems(): SpendItem[] {
  const fromRepairs = repairs.map((r) => ({ applianceId: r.applianceId, date: r.repairedOn, amount: r.partsCostLkr + r.labourCostLkr, kind: "repair" as const }));
  const fromLogs = maintenanceLogs
    .filter((l) => l.costLkr > 0)
    .map((l) => ({ applianceId: tasks.find((t) => t.id === l.taskId)!.applianceId, date: l.doneOn, amount: l.costLkr, kind: "maintenance" as const }));
  return [...fromRepairs, ...fromLogs];
}

export function spendForYear(year: number) {
  return spendItems().filter((s) => s.date.startsWith(String(year)));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function byMonth(year: number) {
  const items = spendForYear(year);
  return MONTHS.map((label, i) => {
    const m = items.filter((s) => Number(s.date.slice(5, 7)) === i + 1);
    return { label, value: m.reduce((a, s) => a + s.amount, 0), detail: m.length ? `${m.length} item${m.length > 1 ? "s" : ""}` : undefined };
  });
}

export function byAppliance(year?: number) {
  const items = year ? spendForYear(year) : spendItems();
  return appliances
    .map((a) => {
      const mine = items.filter((s) => s.applianceId === a.id);
      const rep = mine.filter((s) => s.kind === "repair").reduce((x, s) => x + s.amount, 0);
      const mnt = mine.filter((s) => s.kind === "maintenance").reduce((x, s) => x + s.amount, 0);
      return { label: a.nickname, value: rep + mnt, detail: `Repairs LKR ${rep.toLocaleString()} · Maintenance LKR ${mnt.toLocaleString()}` };
    })
    .filter((d) => d.value > 0);
}

/** Repair cost in the last 24 months vs purchase price ("getting expensive" hint, guide Phase 3). */
export function repairCostRatio(applianceId: string, today: string) {
  const a = appliances.find((x) => x.id === applianceId)!;
  const cutoff = new Date(today);
  cutoff.setMonth(cutoff.getMonth() - 24);
  const cost = repairs
    .filter((r) => r.applianceId === applianceId && new Date(r.repairedOn) >= cutoff)
    .reduce((x, r) => x + r.partsCostLkr + r.labourCostLkr, 0);
  return { cost, ratio: cost / a.purchasePriceLkr };
}
