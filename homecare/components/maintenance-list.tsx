"use client";

import { useState, useTransition } from "react";
import { Button, Field, Input, Notice } from "./ui";
import { DueBadge } from "./domain";
import { Icon } from "./icons";
import { addDays, formatDate, todayIso } from "@/lib/format";
import { completeTask, deleteTask } from "@/lib/actions/home";
import { TaskGuidePanel } from "./task-guide";
import type { MaintenanceTask } from "@/lib/types";

type Row = MaintenanceTask & { applianceName?: string };

function everyLabel(days: number | null) {
  if (!days) return "One-off";
  if (days % 365 === 0) return `Every ${days / 365} year${days > 365 ? "s" : ""}`;
  if (days % 30 === 0) return days === 30 ? "Monthly" : `Every ${days / 30} months`;
  if (days % 7 === 0) return days === 7 ? "Weekly" : `Every ${days / 7} weeks`;
  return `Every ${days} days`;
}

const sortRows = (r: Row[]) => [...r].sort((a, b) => a.nextDueOn.localeCompare(b.nextDueOn));

export function MaintenanceList({ initial, currency, timeZone, showAppliance = true }: {
  initial: Row[]; currency: string; timeZone: string; showAppliance?: boolean;
}) {
  const [rows, setRows] = useState(() => sortRows(initial));
  const [doing, setDoing] = useState<Row | null>(null);
  const [doneOn, setDoneOn] = useState(() => todayIso(timeZone));
  const [cost, setCost] = useState("");
  const [notes, setNotes] = useState("");
  const [flash, setFlash] = useState<string | null>(null);
  const [openGuide, setOpenGuide] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  // Pick up server refreshes (e.g. new tasks saved from suggestions)
  const [prevInitial, setPrevInitial] = useState(initial);
  if (prevInitial !== initial) {
    setPrevInitial(initial);
    setRows(sortRows(initial));
  }

  function complete() {
    if (!doing) return;
    const task = doing;
    setError(null);
    start(async () => {
      const res = await completeTask({ taskId: task.id, doneOn, cost: Number(cost || 0), notes: notes.trim() || undefined });
      if (res.error) return setError(res.error);
      const next = res.nextDueOn;
      if (next) {
        setRows((r) => sortRows(r.map((x) => (x.id === task.id ? { ...x, nextDueOn: next } : x))));
        setFlash(`"${task.title}" done. Next due ${formatDate(next)}.`);
      } else {
        setRows((r) => r.filter((x) => x.id !== task.id)); // one-off: closed
        setFlash(`"${task.title}" done.`);
      }
      setDoing(null);
      setCost("");
      setNotes("");
    });
  }

  function remove(task: Row) {
    if (!confirm(`Remove "${task.title}" from your schedule?`)) return;
    start(async () => {
      const res = await deleteTask(task.id);
      if (res?.error) setFlash(res.error);
      else setRows((r) => r.filter((x) => x.id !== task.id));
    });
  }

  if (!rows.length) return <p className="px-5 py-8 text-center text-sm text-slate-500">No tasks yet. Add one, or open an appliance to get a suggested schedule.</p>;

  return (
    <>
      {flash && <div className="mx-5 mt-4 flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800"><Icon name="check" className="size-4" />{flash}</div>}
      <ul className="divide-y divide-slate-100">
        {rows.map((t) => (
          <li key={t.id} className="group flex flex-wrap items-center gap-3 px-5 py-3.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900">{t.title}</p>
              <p className="truncate text-xs text-slate-500">
                {showAppliance && t.applianceName ? `${t.applianceName} · ` : ""}{everyLabel(t.intervalDays)}
              </p>
            </div>
            <DueBadge date={t.nextDueOn} today={todayIso(timeZone)} />
            <Button variant="secondary" className="py-1.5" aria-expanded={openGuide === t.id}
              onClick={() => setOpenGuide((g) => (g === t.id ? null : t.id))}>
              <Icon name="wrench" className="size-4" />{openGuide === t.id ? "Hide" : "What you'll need"}
            </Button>
            <Button variant="secondary" className="py-1.5" onClick={() => { setDoing(t); setDoneOn(todayIso(timeZone)); setError(null); }}>
              <Icon name="check" className="size-4" />Mark done
            </Button>
            <button onClick={() => remove(t)} disabled={pending} className="rounded p-1 text-slate-300 hover:bg-slate-100 hover:text-slate-600" aria-label={`Remove ${t.title}`} title="Remove task">
              <Icon name="x" className="size-4" />
            </button>
            {openGuide === t.id && (
              <div className="basis-full rounded-lg border border-slate-200 bg-slate-50/60 p-4">
                <TaskGuidePanel taskId={t.id} />
              </div>
            )}
          </li>
        ))}
      </ul>

      {doing && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="done-title">
          <div className="absolute inset-0 bg-slate-900/30" onClick={() => !pending && setDoing(null)} />
          <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 id="done-title" className="text-lg font-semibold text-slate-900">Mark as done</h2>
            <p className="mt-1 text-sm text-slate-500">{doing.title}{doing.applianceName ? ` · ${doing.applianceName}` : ""}</p>
            {error && <div className="mt-4"><Notice tone="red">{error}</Notice></div>}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Done on"><Input type="date" value={doneOn} max={todayIso(timeZone)} onChange={(e) => setDoneOn(e.target.value)} /></Field>
              <Field label={`Cost (${currency})`} hint="Leave empty if free"><Input type="number" min={0} step="any" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="0" /></Field>
              <div className="sm:col-span-2"><Field label="Notes (optional)"><Input value={notes} maxLength={500} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Filters were very dusty" /></Field></div>
            </div>
            <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">{doing.intervalDays
              ? <>Next due: <span className="font-medium text-slate-900">{doneOn ? formatDate(addDays(doneOn, doing.intervalDays)) : "—"}</span></>
              : "One-off task: it will be removed from your list."}</p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDoing(null)} disabled={pending}>Cancel</Button>
              <Button onClick={complete} disabled={pending || !doneOn}>{pending ? "Saving…" : "Save"}</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
