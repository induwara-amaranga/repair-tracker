"use client";

import { useState } from "react";
import { Button, Card, Field, Input, Notice, Select } from "@/components/ui";
import { RepairAssistant } from "@/components/repair-assistant";
import { ScheduleSuggestions } from "@/components/schedule-suggestions";
import { SignInToSave } from "@/components/guest-save";
import { WorkflowStrip } from "@/components/workflow";
import { categoryLabel, categoryLabels } from "@/lib/categories";
import { GuestAppliance, type PendingResult } from "@/lib/guest";
import { AiTabs, SafetyNotice, type Tab } from "./tabs";

/** The AI assistant without an account: type in an appliance, get answers, sign in only to save. */
export function GuestAssistant({ enabled, initialTab, initialCategory }: { enabled: boolean; initialTab: Tab; initialCategory: string }) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [appliance, setAppliance] = useState<GuestAppliance | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<PendingResult | null>(null);

  function start(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = GuestAppliance.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) return setError(parsed.error.issues[0].message);
    setError(null);
    setAppliance(parsed.data);
  }

  const name = appliance ? categoryLabel(appliance.category) : "";
  return (
    <div className="space-y-4">
      <WorkflowStrip tab={tab} onTab={setTab} />
      <AiTabs tab={tab} onChange={setTab} />
      {!appliance ? (
        <Card className="p-5">
          <h2 className="font-semibold text-slate-900">Which appliance is it?</h2>
          <p className="mt-1 text-sm text-slate-500">No account needed. The brand and model help, but you can leave them empty.</p>
          <form onSubmit={start} className="mt-4 grid gap-4 sm:grid-cols-3">
            {error && <div className="sm:col-span-3"><Notice tone="red">{error}</Notice></div>}
            <Field label="Type">
              <Select name="category" defaultValue={initialCategory}>
                {Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </Select>
            </Field>
            <Field label="Brand (optional)"><Input name="brand" placeholder="e.g. LG" maxLength={40} /></Field>
            <Field label="Model number (optional)"><Input name="modelNumber" placeholder="e.g. T2108VSAM" maxLength={40} /></Field>
            <div className="sm:col-span-3"><Button type="submit">Continue</Button></div>
          </form>
        </Card>
      ) : (
        <>
          <p className="text-sm text-slate-600">
            For <span className="font-medium text-slate-900">{[name, appliance.brand, appliance.modelNumber].filter(Boolean).join(" · ")}</span>{" "}
            <button type="button" onClick={() => setAppliance(null)} className="font-medium text-brand-700 underline">Change</button>
          </p>
          {/* Both stay mounted, so switching tabs doesn't lose an unsaved result */}
          <div hidden={tab !== "schedule"}>
            <ScheduleSuggestions guest={appliance}
              onGuestSave={(tasks) => setSaving({ kind: "schedule", appliance, tasks, at: Date.now() })} />
          </div>
          <div hidden={tab !== "repair"}>
            <RepairAssistant guest={appliance} applianceName={name} category={appliance.category} enabled={enabled}
              onGuestSave={(token, title) => setSaving({ kind: "chat", appliance, token, title, at: Date.now() })}
              className="h-[calc(100vh-20rem)] min-h-[460px]" />
          </div>
        </>
      )}
      <SafetyNotice />
      {saving && <SignInToSave result={saving} onClose={() => setSaving(null)} />}
    </div>
  );
}
