"use client";

import { useState, useTransition } from "react";
import { Badge, Button, Card, CardHeader, Notice, StatTile } from "@/components/ui";
import { CompatibilityBadge } from "@/components/domain";
import { cn } from "@/lib/format";
import { moderate } from "@/lib/actions/market";
import type { MatchType } from "@/lib/types";

type Item = { id: string; title: string; meta: string; matchType?: MatchType };
type Queues = Record<"models" | "parts" | "compat" | "shops" | "ai", Item[]>;
const labels: Record<keyof Queues, string> = {
  models: "Appliance models", parts: "Parts", compat: "Compatibility claims", shops: "Shop verification", ai: "AI schedules",
};

type Stats = { spentToday: number; spent7: number; budget: number; calls7: number; thumbsUp: number | null; votes: number };

export function AdminQueues({ queues, stats }: { queues: Queues; stats: Stats }) {
  const [tab, setTab] = useState<keyof Queues>("models");
  const [done, setDone] = useState<Record<string, "approved" | "rejected">>({});
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const items = queues[tab];

  function decide(id: string, decision: "approve" | "reject") {
    setError(null);
    start(async () => {
      const res = await moderate({ queue: tab, id, decision });
      if (res?.error) setError(res.error);
      else setDone((d) => ({ ...d, [`${tab}:${id}`]: decision === "approve" ? "approved" : "rejected" }));
    });
  }

  return (
    <>
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile label="AI spend today" value={`USD ${stats.spentToday.toFixed(2)}`} icon="sparkles" sub={`Budget USD ${stats.budget.toFixed(2)} / day`} />
        <StatTile label="AI spend (7 days)" value={`USD ${stats.spent7.toFixed(2)}`} icon="wallet" sub="Check against the Console limit" />
        <StatTile label="AI calls (7 days)" value={String(stats.calls7)} icon="check" tone="teal" sub="Schedules + repair chat" />
        <StatTile label="Thumbs-up rate" value={stats.thumbsUp === null ? "—" : `${stats.thumbsUp}%`} icon="chat" sub={`${stats.votes} ratings, last 7 days`} />
      </div>
      {error && <div className="mb-4"><Notice tone="red">{error}</Notice></div>}

      <Card>
        <div className="flex gap-1 overflow-x-auto border-b border-slate-100 px-3 pt-3">
          {(Object.keys(labels) as (keyof Queues)[]).map((k) => {
            const left = queues[k].filter((i) => !done[`${k}:${i.id}`]).length;
            return (
              <button key={k} onClick={() => setTab(k)}
                className={cn("whitespace-nowrap rounded-t-lg border-b-2 px-3 py-2 text-sm font-medium", tab === k ? "border-brand-600 text-brand-800" : "border-transparent text-slate-500 hover:text-slate-800")}>
                {labels[k]} {left > 0 && <span className="ml-1 rounded-full bg-slate-100 px-1.5 text-xs text-slate-600">{left}</span>}
              </button>
            );
          })}
        </div>
        <CardHeader title={labels[tab]} description={tab === "shops" ? "Call the shop to confirm it exists before verifying. Rejecting removes the shop." : tab === "ai" ? "Keep a schedule to reuse it for every owner of that model, or delete it to generate a fresh one." : "Approve after checking evidence. Rejected items are hidden from users."} />
        {!items.length && <p className="px-5 py-8 text-center text-sm text-slate-500">Nothing waiting for review.</p>}
        <ul className="divide-y divide-slate-100">
          {items.map((i) => (
            <li key={i.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900">{i.title}</p>
                <p className="text-xs text-slate-500">{i.meta}</p>
                {i.matchType && <div className="mt-1.5"><CompatibilityBadge type={i.matchType} /></div>}
              </div>
              {done[`${tab}:${i.id}`] ? (
                <Badge tone={done[`${tab}:${i.id}`] === "approved" ? "green" : "red"}>{done[`${tab}:${i.id}`] === "approved" ? (tab === "ai" ? "Kept" : "Approved") : (tab === "ai" ? "Deleted" : "Rejected")}</Badge>
              ) : (
                <div className="flex gap-2">
                  <Button variant="secondary" className="py-1.5" disabled={pending} onClick={() => decide(i.id, "reject")}>{tab === "ai" ? "Delete" : "Reject"}</Button>
                  <Button className="py-1.5" disabled={pending} onClick={() => decide(i.id, "approve")}>{tab === "ai" ? "Mark reviewed" : tab === "shops" ? "Verify" : "Approve"}</Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
