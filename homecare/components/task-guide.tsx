"use client";

// "What you'll need" for one task: tools, instruments, spare parts and who should do it.
// The first open asks the AI (then it's saved on the task); later opens are instant.
import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge, Button, Notice } from "./ui";
import { AiLabel } from "./domain";
import { Icon } from "./icons";
import { ProWaitlist } from "./pro-waitlist";
import { getTaskGuide, type TaskGuideResult } from "@/lib/actions/ai";

const WHO = {
  owner: { label: "You can do this", tone: "green" },
  technician: { label: "Technician", tone: "red" },
  service_center: { label: "Authorised service centre", tone: "red" },
} as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h4>
      {children}
    </div>
  );
}

const None = ({ children }: { children: React.ReactNode }) => <p className="text-sm text-slate-500">{children}</p>;

export function TaskGuidePanel({ taskId }: { taskId: string }) {
  const [res, setRes] = useState<TaskGuideResult | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    getTaskGuide(taskId).then((r) => live && setRes(r), () => live && setRes({ error: "Couldn't load this checklist. Please try again." }));
    return () => { live = false; };
  }, [taskId, attempt]);

  if (!res) {
    return (
      <div className="space-y-2" aria-busy="true">
        {[0, 1, 2].map((i) => <div key={i} className="h-10 animate-pulse rounded-lg bg-slate-100" />)}
        <p className="text-xs text-slate-500">Preparing the checklist for this task…</p>
      </div>
    );
  }
  if ("error" in res) {
    if (res.limit) return <div className="space-y-3"><Notice tone="amber">{res.error}</Notice><ProWaitlist source="task_guide" signedIn /></div>;
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Notice tone="amber">{res.error}</Notice>
        <Button variant="secondary" className="py-1.5" onClick={() => { setRes(null); setAttempt((n) => n + 1); }}>Try again</Button>
      </div>
    );
  }

  const g = res.guide;
  const who = WHO[g.who];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <AiLabel />
        <span className="text-xs text-slate-500">About {g.time_estimate}</span>
      </div>

      {g.safety_note && <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">⚠ {g.safety_note}</p>}

      <Section title="Who should do it">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={who.tone}>{who.label}</Badge>
          <span className="text-sm font-medium text-slate-900">{g.personnel}</span>
        </div>
        {res.underWarranty && (
          <p className="mt-2 rounded-md bg-blue-50 px-3 py-2 text-sm text-blue-900">
            This appliance is under warranty. Contact the brand&apos;s authorised service centre first: other repairs may void the warranty.
          </p>
        )}
        {g.personnel_tips.length > 0 && (
          <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm text-slate-600">
            {g.personnel_tips.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        )}
        {g.who !== "owner" && (
          <Link href="/suppliers" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline">
            Find shops and technicians nearby <Icon name="arrowRight" className="size-3.5" />
          </Link>
        )}
      </Section>

      <div className="grid gap-4 sm:grid-cols-2">
        <Section title="Tools and supplies">
          {g.tools.length ? (
            <ul className="space-y-1 text-sm text-slate-700">
              {g.tools.map((t, i) => (
                <li key={i} className="flex gap-2"><Icon name="wrench" className="mt-0.5 size-3.5 shrink-0 text-slate-400" />
                  <span>{t.name}{t.note && <span className="text-slate-500"> · {t.note}</span>}</span></li>
              ))}
            </ul>
          ) : <None>No special tools.</None>}
        </Section>

        <Section title="Instruments">
          {g.instruments.length ? (
            <ul className="space-y-1 text-sm text-slate-700">
              {g.instruments.map((t, i) => (
                <li key={i}>
                  <span className="font-medium">{t.name}</span>
                  {!t.owner_safe && <Badge tone="red" className="ml-1.5">Technician only</Badge>}
                  <span className="block text-xs text-slate-500">{t.purpose}</span>
                </li>
              ))}
            </ul>
          ) : <None>No measuring instruments needed.</None>}
        </Section>
      </div>

      <Section title="Spare parts">
        {g.parts.length ? (
          <>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {g.parts.map((p, i) => (
                <li key={i}>
                  <span className="font-medium">{p.name}</span>
                  <Badge tone={p.likely_needed ? "teal" : "slate"} className="ml-1.5">{p.likely_needed ? "Usually needed" : "Only if worn or faulty"}</Badge>
                  {p.spec && <span className="block text-xs text-slate-500">{p.spec}</span>}
                </li>
              ))}
            </ul>
            <Link href="/parts" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline">
              Search parts and prices <Icon name="arrowRight" className="size-3.5" />
            </Link>
          </>
        ) : <None>No spare parts expected.</None>}
      </Section>

      <p className="text-xs text-slate-500">General guidance. Your appliance manual and a qualified technician take priority.</p>
    </div>
  );
}
