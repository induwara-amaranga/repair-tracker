"use client";

import { Notice } from "@/components/ui";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/format";

export type Tab = "schedule" | "repair";

const tabs: { id: Tab; label: string; icon: "calendar" | "wrench"; hint: string }[] = [
  { id: "repair", label: "Repair help", icon: "wrench", hint: "Free: describe a problem and get safe first checks" },
  { id: "schedule", label: "Maintenance schedule", icon: "calendar", hint: "Free: suggested tasks and how often to do them" },
];

export function AiTabs({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <div role="tablist" aria-label="AI tools" className="grid gap-2 sm:grid-cols-2">
      {tabs.map((t) => {
        const active = t.id === tab;
        return (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(t.id)}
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
  );
}

export function SafetyNotice() {
  return (
    <Notice tone="blue" icon="sparkles">
      AI answers are suggestions. For anything with mains power, gas or refrigerant, call a qualified technician.
    </Notice>
  );
}
