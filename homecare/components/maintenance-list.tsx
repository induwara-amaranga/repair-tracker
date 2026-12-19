"use client";

import { useState } from "react";
import { Button, Field, Input } from "./ui";
import { DueBadge } from "./domain";
import { Icon } from "./icons";
import { addDays, cn } from "@/lib/format";
import { TODAY } from "@/lib/mock-data";
import type { MaintenanceTask } from "@/lib/types";

type Row = MaintenanceTask & { applianceName?: string };

function everyLabel(days: number) {
  if (days % 365 === 0) return `Every ${days / 365} year${days > 365 ? "s" : ""}`;
  if (days % 30 === 0) return days === 30 ? "Monthly" : `Every ${days / 30} months`;
  if (days % 7 === 0) return days === 7 ? "Weekly" : `Every ${days / 7} weeks`;
  return `Every ${days} days`;
}

export function MaintenanceList({ initial, showAppliance = true }: { initial: Row[]; showAppliance?: boolean }) {
  const [rows, setRows] = useState(() => [...initial].sort((a, b) => a.nextDueOn.localeCompare(b.nextDueOn)));
  const [doing, setDoing] = useState<Row | null>(null);
  const [doneOn, setDoneOn] = useState(TODAY);
  const [cost, setCost] = useState("");
  const [flash, setFlash] = useState<string | null>(null);

  function complete() {
    if (!doing) return;
    const next = addDays(doneOn, doing.intervalDays);
    setRows((r) => r.map((x) => (x.id === doing.id ? { ...x, nextDueOn: next } : x)).sort((a, b) => a.nextDueOn.localeCompare(b.nextDueOn)));
    setFlash(`"${doing.title}" done. Next due ${next}.`);
    setDoing(null); setCost("");
  }

  return (
    <>
      {flash && <div className="mx-5 mt-4 flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800"><Icon name="check" className="size-4" />{flash}</div>}
      <ul className="divide-y divide-slate-100">
        {rows.map((t) => (
          <li key={t.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900">{t.title}</p>
              <p className="truncate text-xs text-slate-500">
                {showAppliance && t.applianceName ? `${t.applianceName} · ` : ""}{everyLabel(t.intervalDays)}{t.assignedTo ? ` · ${t.assignedTo}` : ""}
              </p>
            </div>
            <DueBadge date={t.nextDueOn} />
            <Button variant="secondary" className="py-1.5" onClick={() => { setDoing(t); setDoneOn(TODAY); }}>
              <Icon name="check" className="size-4" />Mark done
            </Button>
          </li>
        ))}
      </ul>

      {doing && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="done-title">
          <div className="absolute inset-0 bg-slate-900/30" onClick={() => setDoing(null)} />
          <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 id="done-title" className="text-lg font-semibold text-slate-900">Mark as done</h2>
            <p className="mt-1 text-sm text-slate-500">{doing.title}{doing.applianceName ? ` · ${doing.applianceName}` : ""}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Done on"><Input type="date" value={doneOn} onChange={(e) => setDoneOn(e.target.value)} /></Field>
              <Field label="Cost (LKR)" hint="Leave empty if free"><Input type="number" min={0} value={cost} onChange={(e) => setCost(e.target.value)} placeholder="0" /></Field>
              <div className="sm:col-span-2"><Field label="Notes (optional)"><Input placeholder="e.g. Filters were very dusty" /></Field></div>
            </div>
            <p className={cn("mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600")}>Next due: <span className="font-medium text-slate-900">{addDays(doneOn, doing.intervalDays)}</span></p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDoing(null)}>Cancel</Button>
              <Button onClick={complete}>Save</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
