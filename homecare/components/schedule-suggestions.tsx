"use client";

// AI schedule suggestions (guide 10.9.5). The mock below stands in for the
// suggestScheduleAction server action that calls Claude Haiku 5.5.
import { useState } from "react";
import { Badge, Button, Card, CardHeader, Input } from "./ui";
import { AiLabel } from "./domain";
import { Icon } from "./icons";
import { scheduleSuggestions } from "@/lib/mock-ai";

export function ScheduleSuggestions({ category }: { category: string }) {
  const [state, setState] = useState<"idle" | "loading" | "ready" | "saved">("idle");
  const [rows, setRows] = useState(() => scheduleSuggestions(category).map((s) => ({ ...s, keep: true })));

  async function suggest() {
    setState("loading");
    await new Promise((r) => setTimeout(r, 1200));
    setState("ready");
  }

  return (
    <Card>
      <CardHeader title="AI maintenance schedule" description="Suggested for this model. You decide what to keep."
        action={state === "idle" && <Button onClick={suggest}><Icon name="sparkles" className="size-4" />Suggest a schedule</Button>} />
      <div className="p-5">
        {state === "idle" && <p className="text-sm text-slate-500">Get a maintenance plan tailored to this appliance and Sri Lankan conditions (humidity, dust, hard water). Nothing is saved until you choose.</p>}
        {state === "loading" && (
          <div className="space-y-3" aria-busy="true">
            {[0, 1, 2].map((i) => <div key={i} className="h-14 animate-pulse rounded-lg bg-slate-100" />)}
            <p className="text-sm text-slate-500">Thinking about the best schedule…</p>
          </div>
        )}
        {state === "saved" && (
          <div className="flex items-center gap-2 text-sm text-green-800"><Icon name="check" className="size-4" />{rows.filter((r) => r.keep).length} tasks added to your maintenance plan.</div>
        )}
        {state === "ready" && (
          <>
            <div className="mb-4"><AiLabel /></div>
            <ul className="space-y-3">
              {rows.map((r, i) => (
                <li key={r.title} className={`rounded-lg border p-4 ${r.keep ? "border-brand-200 bg-brand-50/30" : "border-slate-200 opacity-60"}`}>
                  <div className="flex items-start gap-3">
                    <input type="checkbox" checked={r.keep} className="mt-1 size-4 accent-brand-600"
                      onChange={(e) => setRows((x) => x.map((y, j) => (j === i ? { ...y, keep: e.target.checked } : y)))} aria-label={`Keep ${r.title}`} />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-slate-900">{r.title}</p>
                        <Badge tone={r.performedBy === "owner" ? "green" : "red"}>{r.performedBy === "owner" ? "You can do this" : "Technician"}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-slate-600">{r.instructions}</p>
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
              <Button onClick={() => setState("saved")} disabled={!rows.some((r) => r.keep)}>Save {rows.filter((r) => r.keep).length} tasks</Button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
