"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/format";
import { buildCalendar, firstDue } from "@/lib/ics";
import { everyLabel, intervalChoices, scheduleAppliances } from "@/lib/schedule-tasks";
import { Icon } from "./icons";
import { Badge, Button, ButtonLink, Input, Select } from "./ui";

const noop = () => () => {};
const localToday = () => new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const showDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Pick appliances, adjust how often, then print or add to a calendar. Everything stays in the browser. */
export function ScheduleBuilder() {
  const [picked, setPicked] = useState<string[]>(["air_conditioner", "washing_machine", "refrigerator"]);
  const [skipped, setSkipped] = useState<Set<string>>(new Set());
  const [every, setEvery] = useState<Record<string, number>>({});
  const [chosenStart, setStart] = useState("");
  const today = useSyncExternalStore(noop, localToday, () => ""); // unknown while the page is prerendered
  const start = chosenStart || today;

  const rows = scheduleAppliances.filter((a) => picked.includes(a.key)).flatMap((a) => a.tasks.map((t) => {
    const id = `${a.key}:${t.title}`;
    const days = every[id] ?? t.days;
    return { ...t, id, appliance: a.name, days, due: start && firstDue(start, days) };
  }));
  const chosen = rows.filter((r) => !skipped.has(r.id));
  const byDue = [...chosen].sort((a, b) => a.due.localeCompare(b.due));

  const toggle = (key: string) => setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]));
  const skip = (id: string) => setSkipped((s) => {
    const next = new Set(s);
    if (!next.delete(id)) next.add(id);
    return next;
  });

  function download() {
    const text = buildCalendar(byDue.map((r) => ({
      title: `${r.appliance}: ${r.title}`, date: r.due, everyDays: r.days,
      note: `${r.how}${r.who === "technician" ? " Book a technician for this one." : ""} Your appliance's manual comes first.`,
    })), new Date());
    const url = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "appliance-maintenance.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7 print:border-0 print:p-0 print:shadow-none">
      <div className="print:hidden">
        <fieldset>
          <legend className="font-semibold text-slate-900">1. Choose your appliances</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {scheduleAppliances.map((a) => {
              const on = picked.includes(a.key);
              return (
                <label key={a.key} className={cn("flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-600",
                  on ? "border-brand-600 bg-brand-50 text-brand-800" : "border-slate-300 text-slate-700 hover:bg-slate-50")}>
                  <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(a.key)} />
                  {on && <Icon name="check" className="size-4" />}{a.name}
                </label>
              );
            })}
          </div>
        </fieldset>
        <label className="mt-6 block max-w-xs">
          <span className="font-semibold text-slate-900">2. Start counting from</span>
          <Input type="date" className="mt-2" value={start} onChange={(e) => setStart(e.target.value)} />
        </label>
        <h2 className="mt-6 font-semibold text-slate-900">3. Adjust the tasks</h2>
        {rows.length === 0 && <p className="mt-2 text-slate-600">Choose at least one appliance to see its tasks.</p>}
        <ul className="mt-3 divide-y divide-slate-100">
          {rows.map((r) => (
            <li key={r.id} className={cn("flex flex-col gap-3 py-3 sm:flex-row sm:items-center", skipped.has(r.id) && "opacity-55")}>
              <label className="flex flex-1 cursor-pointer items-start gap-3">
                <input type="checkbox" className="mt-1 size-4 accent-brand-600" checked={!skipped.has(r.id)} onChange={() => skip(r.id)} />
                <span>
                  <span className="font-medium text-slate-900">{r.title}</span>{" "}
                  {r.who === "technician" && <Badge tone="amber">Technician</Badge>}
                  <span className="block text-sm text-slate-600">{r.appliance}. {r.how}</span>
                </span>
              </label>
              <Select aria-label={`How often: ${r.title}, ${r.appliance}`} className="sm:w-44" value={r.days}
                onChange={(e) => setEvery({ ...every, [r.id]: Number(e.target.value) })}>
                {intervalChoices.map((d) => <option key={d} value={d}>{everyLabel(d)}</option>)}
              </Select>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button onClick={download} disabled={!chosen.length || !start}><Icon name="calendar" className="size-4" />Add to calendar</Button>
          <Button variant="secondary" onClick={() => window.print()} disabled={!chosen.length}>Print</Button>
          <p className="text-sm text-slate-500" role="status">{chosen.length} task{chosen.length === 1 ? "" : "s"} selected</p>
        </div>
        <p className="mt-3 text-sm text-slate-500">The calendar file works with Google Calendar, Apple Calendar and Outlook. Nothing you choose here leaves your browser.</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-50 p-4">
          <p className="text-sm text-slate-700">Want email reminders, repair history and costs in one place?</p>
          <ButtonLink href="/login" variant="secondary">Create a free account</ButtonLink>
        </div>
      </div>

      <div className="hidden print:block">
        <p className="text-xl font-semibold">Appliance maintenance schedule</p>
        <table className="mt-4 w-full border-collapse text-left text-sm">
          <thead><tr>{["First due", "Appliance", "Task", "How often", "Done"].map((h) => <th key={h} className="border border-slate-400 p-2">{h}</th>)}</tr></thead>
          <tbody>
            {byDue.map((r) => (
              <tr key={r.id} className="break-inside-avoid">
                <td className="whitespace-nowrap border border-slate-400 p-2">{r.due && showDate(r.due)}</td>
                <td className="border border-slate-400 p-2">{r.appliance}</td>
                <td className="border border-slate-400 p-2">{r.title}{r.who === "technician" && " (technician)"}</td>
                <td className="border border-slate-400 p-2">{everyLabel(r.days)}</td>
                <td className="w-16 border border-slate-400 p-2" />
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs">General guidance. Your appliance&apos;s manual comes first. repairtracker.southsft.com/maintenance-schedule</p>
      </div>
    </div>
  );
}
