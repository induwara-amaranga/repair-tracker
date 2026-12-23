"use client";

import { useState } from "react";
import { Card } from "@/components/ui";
import { ScheduleSuggestions } from "@/components/schedule-suggestions";
import { RepairAssistant } from "@/components/repair-assistant";
import { categoryLabel } from "@/lib/categories";
import { WorkflowStrip } from "@/components/workflow";
import { cn } from "@/lib/format";
import { AiTabs, SafetyNotice, type Tab } from "./tabs";

type A = { id: string; nickname: string; category: string; brand: string; modelNumber: string };

export function AiAssistant({ appliances, chatsLeft, enabled, initialTab }: { appliances: A[]; chatsLeft: number; enabled: boolean; initialTab: Tab }) {
  const [applianceId, setApplianceId] = useState(appliances[0].id);
  const [tab, setTab] = useState<Tab>(initialTab);
  const a = appliances.find((x) => x.id === applianceId) ?? appliances[0];

  return (
    <>
      <div className="mb-6"><WorkflowStrip tab={tab} onTab={setTab} /></div>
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
          <AiTabs tab={tab} onChange={setTab} />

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

          <SafetyNotice />
        </div>
      </div>
    </>
  );
}
