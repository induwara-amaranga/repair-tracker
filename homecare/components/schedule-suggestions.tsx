"use client";

// AI schedule suggestions (guide 10.9.5): suggestSchedule → user ticks/edits → addTasks.
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Badge, Button, Card, CardHeader, Input, Notice } from "./ui";
import { AiLabel } from "./domain";
import { Icon } from "./icons";
import { ProWaitlist } from "./pro-waitlist";
import { suggestGuestSchedule, suggestSchedule } from "@/lib/actions/ai";
import type { GuestAppliance } from "@/lib/guest";
import { addTasks } from "@/lib/actions/home";

type Row = { title: string; intervalDays: number; instructions: string; performedBy: "owner" | "technician"; safetyNote: string | null; reason: string; keep: boolean };

type Props =
  | { applianceId: string; guest?: undefined; onGuestSave?: undefined }
  | { applianceId?: undefined; guest: GuestAppliance; onGuestSave: (tasks: { title: string; intervalDays: number }[]) => void }; // not signed in

export function ScheduleSuggestions({ applianceId, guest, onGuestSave }: Props) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "loading" | "ready" | "saved">("idle");
  const [rows, setRows] = useState<Row[]>([]);
  const [source, setSource] = useState<"cache" | "ai" | "templates">("ai");
  const [note, setNote] = useState<string | undefined>();
  const [limitHit, setLimitHit] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  async function suggest() {
    setState("loading");
    setError(null);
    const res = guest ? await suggestGuestSchedule(guest) : await suggestSchedule(applianceId);
    if ("error" in res) {
      setError(res.error);
      setState("idle");
      return;
    }
    setSource(res.source);
    setNote(res.note);
    setLimitHit(!!res.limit);
    setRows(res.tasks.map((t) => ({
      title: t.title, intervalDays: t.interval_days, instructions: t.instructions, performedBy: t.performed_by,
      safetyNote: t.safety_note, reason: t.reason, keep: t.performed_by === "owner" || res.tasks.length <= 4,
    })));
    setState("ready");
  }

  function save() {
    const kept = rows.filter((r) => r.keep);
    if (guest) {
      // Checked now: it can't be corrected after signing in
      if (kept.some((r) => !Number.isInteger(r.intervalDays) || r.intervalDays < 7 || r.intervalDays > 1095))
        return setError("Each task must repeat every 7 to 1095 days.");
      setError(null);
      return onGuestSave(kept.map((r) => ({ title: r.title, intervalDays: r.intervalDays })));
    }
    startSaving(async () => {
      const res = await addTasks({ applianceId, tasks: kept.map((r) => ({ title: r.title, intervalDays: r.intervalDays })) });
      if (res?.error) setError(res.error);
      else {
        setState("saved");
        router.refresh();
      }
    });
  }

  const kept = rows.filter((r) => r.keep).length;

  return (
    <Card>
      <CardHeader title="Maintenance schedule suggestions" description="Suggested for this model. You decide what to keep."
        action={(state === "idle" || state === "saved") && <Button onClick={suggest}><Icon name="sparkles" className="size-4" />Suggest a schedule</Button>} />
      <div className="p-5">
        {error && <div className="mb-4"><Notice tone="red">{error}</Notice></div>}
        {state === "idle" && <p className="text-sm text-slate-500">Get a free maintenance plan for this appliance. Nothing is saved until you choose.</p>}
        {state === "loading" && (
          <div className="space-y-3" aria-busy="true">
            {[0, 1, 2].map((i) => <div key={i} className="h-14 animate-pulse rounded-lg bg-slate-100" />)}
            <p className="text-sm text-slate-500">Thinking about the best schedule…</p>
          </div>
        )}
        {state === "saved" && (
          <div className="flex items-center gap-2 text-sm text-green-800"><Icon name="check" className="size-4" />{kept} tasks added to your maintenance plan.</div>
        )}
        {state === "ready" && (
          <>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {source === "templates" ? <Badge>Standard suggestions</Badge> : <AiLabel />}
              {source === "cache" && <span className="text-xs text-slate-500">Saved suggestion for this model</span>}
            </div>
            {note && <p className="mb-4 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">{note}</p>}
            {limitHit && <div className="mb-4"><ProWaitlist source="schedule" signedIn={!guest} /></div>}
            {!rows.length && <p className="text-sm text-slate-500">No suggestions for this type of appliance yet. Check the manual for its maintenance schedule.</p>}
            <ul className="space-y-3">
              {rows.map((r, i) => (
                <li key={i} className={`rounded-lg border p-4 ${r.keep ? "border-brand-200 bg-brand-50/30" : "border-slate-200 opacity-60"}`}>
                  <div className="flex items-start gap-3">
                    <input type="checkbox" checked={r.keep} className="mt-1 size-4 accent-brand-600"
                      onChange={(e) => setRows((x) => x.map((y, j) => (j === i ? { ...y, keep: e.target.checked } : y)))} aria-label={`Keep ${r.title}`} />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-slate-900">{r.title}</p>
                        <Badge tone={r.performedBy === "owner" ? "green" : "red"}>{r.performedBy === "owner" ? "You can do this" : "Technician"}</Badge>
                      </div>
                      {r.instructions && <p className="mt-1 text-sm text-slate-600">{r.instructions}</p>}
                      <p className="mt-1 text-xs text-slate-500">Why: {r.reason}</p>
                      {r.safetyNote && <p className="mt-2 rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-900">⚠ {r.safetyNote}</p>}
                    </div>
                    <label className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500">
                      Every
                      <Input type="number" min={7} max={1095} value={r.intervalDays} className="w-20 py-1"
                        onChange={(e) => setRows((x) => x.map((y, j) => (j === i ? { ...y, intervalDays: Number(e.target.value) } : y)))} />
                      days
                    </label>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-500">Your appliance manual takes priority over these suggestions.</p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setState("idle")}>Discard</Button>
              <Button onClick={save} disabled={!kept || saving}>{saving ? "Saving…" : `Save ${kept} task${kept === 1 ? "" : "s"}`}</Button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
