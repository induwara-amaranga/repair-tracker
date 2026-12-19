"use client";

import { useState } from "react";
import { Card, Notice } from "@/components/ui";
import { Icon } from "@/components/icons";
import { ScheduleSuggestions } from "@/components/schedule-suggestions";
import { RepairAssistant } from "@/components/repair-assistant";
import { categoryLabel } from "@/lib/categories";
import { cn } from "@/lib/format";

type A = { id: string; nickname: string; category: string; brand: string; modelNumber: string };

type Tab = "schedule" | "repair";

const tabs: { id: Tab; label: string; icon: "calendar" | "wrench"; hint: string }[] = [
  { id: "schedule", label: "Maintenance schedule", icon: "calendar", hint: "Suggested tasks and how often to do them" },
  { id: "repair", label: "Repair help", icon: "wrench", hint: "Describe a problem and get safe first checks" },
];

export function AiAssistant({ appliances, chatsLeft, enabled }: { appliances: A[]; chatsLeft: number; enabled: boolean }) {
  const [applianceId, setApplianceId] = useState(appliances[0].id);
  const [tab, setTab] = useState<Tab>("schedule");
  const a = appliances.find((x) => x.id === applianceId) ?? appliances[0];

  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        {/* Appliance picker */}
        <Card className="h-fit p-2 lg:sticky lg:top-6">
          <p className="px-3 pt-2 pb-1 text-xs font-medium uppercase tracking-wide text-slate-500">Your appliances</p>
          <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
            {appliances.map((x) => {
              const active = x.id === applianceId;
              return (
                <li key={x.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setApplianceId(x.id)}
                    aria-pressed={active}
                    className={cn(
                      "w-full rounded-lg px-3 py-2 text-left transition-colors",
                      active ? "bg-brand-50 text-brand-800 ring-1 ring-brand-200" : "hover:bg-slate-50",
                    )}
                  >
                    <span className="block text-sm font-medium">{x.nickname}</span>
                    <span className="block text-xs text-slate-500">
                      {[categoryLabel(x.category), x.brand].filter(Boolean).join(" · ")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>

        <div className="min-w-0 space-y-4">
          {/* Tabs */}
          <div role="tablist" aria-label="AI tools" className="grid gap-2 sm:grid-cols-2">
            {tabs.map((t) => {
              const active = t.id === tab;
              return (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                    active ? "border-brand-200 bg-white shadow-xs ring-1 ring-brand-200" : "border-slate-200 bg-white/60 hover:bg-white",
                  )}
                >
                  <span className={cn("mt-0.5 rounded-lg p-1.5", active ? "bg-brand-100 text-brand-700" : "bg-slate-100 text-slate-500")}>
                    <Icon name={t.icon} className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900">{t.label}</span>
                    <span className="block text-xs text-slate-500">{t.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-slate-600">
            For <span className="font-medium text-slate-900">{a.nickname}</span>{a.brand || a.modelNumber ? ` · ${[a.brand, a.modelNumber].filter(Boolean).join(" ")}` : ""}
          </p>

          {tab === "schedule" ? (
            <ScheduleSuggestions key={a.id} applianceId={a.id} />
          ) : (
            <RepairAssistant
              key={a.id}
              applianceId={a.id}
              chatsLeft={chatsLeft}
              enabled={enabled}
              applianceName={a.nickname}
              category={a.category}
              className="h-[calc(100vh-20rem)] min-h-[460px]"
            />
          )}

          <Notice tone="blue" icon="sparkles">
            AI answers are suggestions. For anything with mains power, gas or refrigerant, call a qualified technician.
          </Notice>
        </div>
      </div>
    </>
  );
}
