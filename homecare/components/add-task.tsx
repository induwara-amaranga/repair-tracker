"use client";

// Schedule a task by hand: a one-off job (e.g. technician visit) or a repeating one.
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button, Field, Input, Notice, Select } from "./ui";
import { Icon } from "./icons";
import { addDays, formatDate, todayIso } from "@/lib/format";
import { addTask } from "@/lib/actions/home";

const REPEATS = [
  { value: "once", label: "Once (no repeat)" },
  { value: "7", label: "Every week" },
  { value: "30", label: "Every month" },
  { value: "90", label: "Every 3 months" },
  { value: "180", label: "Every 6 months" },
  { value: "365", label: "Every year" },
  { value: "custom", label: "Custom…" },
];

type ApplianceOption = { id: string; nickname: string };

export function AddTaskButton({ appliances, applianceId, timeZone }: { appliances?: ApplianceOption[]; applianceId?: string; timeZone: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [appliance, setAppliance] = useState(applianceId ?? "");
  const [title, setTitle] = useState("");
  const [dueOn, setDueOn] = useState(() => todayIso(timeZone));
  const [repeat, setRepeat] = useState("once");
  const [customDays, setCustomDays] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const intervalDays = repeat === "once" ? null : Number(repeat === "custom" ? customDays : repeat);

  function reset() {
    setAppliance(applianceId ?? "");
    setTitle("");
    setDueOn(todayIso(timeZone));
    setRepeat("once");
    setCustomDays("");
    setError(null);
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (repeat === "custom" && !(intervalDays && intervalDays > 0)) return setError("Enter how many days between repeats.");
    start(async () => {
      const res = await addTask({ applianceId: appliance, title, dueOn, intervalDays });
      if (res?.error) return setError(res.error);
      setOpen(false);
      reset();
      router.refresh();
    });
  }

  return (
    <>
      <Button variant="secondary" onClick={() => { reset(); setOpen(true); }}>
        <Icon name="plus" className="size-4" />Add task
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="add-task-title">
          <div className="absolute inset-0 bg-slate-900/30" onClick={() => !pending && setOpen(false)} />
          <form onSubmit={save} className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <h2 id="add-task-title" className="text-lg font-semibold text-slate-900">Schedule a task</h2>
            <p className="mt-1 text-sm text-slate-500">A repair visit, service or any job you want reminding about.</p>
            {error && <div className="mt-4"><Notice tone="red">{error}</Notice></div>}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {!applianceId && (
                <div className="sm:col-span-2">
                  <Field label="Appliance">
                    <Select value={appliance} onChange={(e) => setAppliance(e.target.value)} required>
                      <option value="" disabled>Pick an appliance</option>
                      {appliances?.map((a) => <option key={a.id} value={a.id}>{a.nickname}</option>)}
                    </Select>
                  </Field>
                </div>
              )}
              <div className="sm:col-span-2">
                <Field label="Task">
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} required autoFocus
                    placeholder="e.g. Technician visit to fix the cooling" />
                </Field>
              </div>
              <Field label={intervalDays ? "First due on" : "Due on"}>
                <Input type="date" value={dueOn} onChange={(e) => setDueOn(e.target.value)} required />
              </Field>
              <Field label="Repeat">
                <Select value={repeat} onChange={(e) => setRepeat(e.target.value)}>
                  {REPEATS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
                </Select>
              </Field>
              {repeat === "custom" && (
                <div className="sm:col-span-2">
                  <Field label="Repeat every (days)">
                    <Input type="number" min={1} max={1095} value={customDays} onChange={(e) => setCustomDays(e.target.value)} placeholder="e.g. 45" required />
                  </Field>
                </div>
              )}
            </div>
            <p className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
              {!dueOn ? "Pick a date." : intervalDays
                ? <>Due {formatDate(dueOn)}, then every {intervalDays} day{intervalDays === 1 ? "" : "s"} after it&apos;s done (next would be {formatDate(addDays(dueOn, intervalDays))}).</>
                : <>Due {formatDate(dueOn)}. Removed from your list once you mark it done.</>}
              {" "}Email reminders start 3 days before, if they&apos;re on in Settings.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)} disabled={pending}>Cancel</Button>
              <Button type="submit" disabled={pending || !appliance || !title.trim() || !dueOn}>{pending ? "Saving…" : "Save task"}</Button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
