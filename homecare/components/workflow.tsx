// The main journey: AI suggestions → repair guide → maintenance schedule → parts nearby → expenses.
import Link from "next/link";
import { cn } from "@/lib/format";
import { Badge, ButtonLink } from "./ui";
import { Icon, type IconName } from "./icons";

type Step = { icon: IconName; title: string; short: string; text: string; href: string; action: string; free?: boolean; tab?: "repair" | "schedule" };

export const workflow: Step[] = [
  { icon: "sparkles", title: "Get AI suggestions", short: "AI suggestions", tab: "repair", free: true, href: "/ai?tab=repair", action: "Describe a problem",
    text: "Say what's wrong and see the most likely causes." },
  { icon: "wrench", title: "Follow the repair guide", short: "Repair guide", tab: "repair", free: true, href: "/ai?tab=repair", action: "Get repair help",
    text: "Safe checks you can do yourself, and when to call a technician." },
  { icon: "calendar", title: "Schedule future maintenance", short: "Schedule maintenance", tab: "schedule", free: true, href: "/ai?tab=schedule", action: "Get a schedule",
    text: "AI suggests the upkeep tasks. Pick the ones you want and set how often." },
  { icon: "map", title: "Find parts nearby", short: "Find parts nearby", href: "/parts", action: "Find parts",
    text: "Look up the part you need and the shops near you that sell it." },
  { icon: "wallet", title: "Log your expenses", short: "Log expenses", href: "/repairs/new", action: "Log a repair",
    text: "Record parts and labour, and see what each appliance really costs." },
];

/** Landing page section. */
export function WorkflowSection() {
  return (
    <section aria-labelledby="workflow-title" className="mx-auto max-w-6xl px-6 py-20">
      <Badge tone="violet"><Icon name="sparkles" className="size-3" />Free AI, no account needed</Badge>
      <h2 id="workflow-title" className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">From broken to fixed in five steps</h2>
      <p className="mt-2 max-w-2xl text-slate-600">
        Start with free AI help, then plan the upkeep, find the part and record what it cost.
      </p>
      <ol className="mt-10 grid gap-4 lg:grid-cols-5">
        {workflow.map((s, i) => (
          <li key={s.title} className="relative flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            {i < workflow.length - 1 && (
              <span className="absolute -bottom-4 left-1/2 z-10 grid size-7 -translate-x-1/2 rotate-90 place-items-center rounded-full border border-slate-200 bg-white text-brand-600 lg:-right-5.5 lg:bottom-auto lg:left-auto lg:top-7 lg:translate-x-0 lg:rotate-0">
                <Icon name="arrowRight" className="size-3.5" />
              </span>
            )}
            <div className="flex items-center gap-2">
              <span className="grid size-10 place-items-center rounded-lg bg-brand-600 text-white"><Icon name={s.icon} /></span>
              <span className="text-sm font-semibold text-slate-400">Step {i + 1}</span>
              {s.free && <Badge tone="green" className="ml-auto">Free AI</Badge>}
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-600">{s.text}</p>
            <Link href={s.href} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:text-brand-800">
              {s.action} <Icon name="arrowRight" className="size-3.5" />
            </Link>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <ButtonLink href="/ai?tab=repair" className="px-5 py-2.5">Try the free AI <Icon name="arrowRight" className="size-4" /></ButtonLink>
        <p className="text-sm text-slate-500">Daily limits apply. A free account lets you save results, find parts and log expenses.</p>
      </div>
    </section>
  );
}

/** Compact version on the AI page: the AI steps switch tabs, the rest are links. */
export function WorkflowStrip({ tab, onTab }: { tab: "repair" | "schedule"; onTab: (t: "repair" | "schedule") => void }) {
  return (
    <nav aria-label="Repair steps">
      <ol className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-2 text-sm">
        {workflow.map((s, i) => {
          const t = s.tab;
          const active = t === tab;
          const cls = cn("flex items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-1.5 font-medium",
            active ? "bg-brand-50 text-brand-800" : "text-slate-600 hover:bg-slate-50");
          const label = <>
            <span className={cn("grid size-5 place-items-center rounded-full text-xs", active ? "bg-brand-600 text-white" : "bg-slate-200 text-slate-700")}>{i + 1}</span>
            {s.short}
          </>;
          return (
            <li key={s.short} className="flex items-center gap-1">
              {i > 0 && <Icon name="arrowRight" className="hidden size-3.5 shrink-0 text-slate-300 lg:block" />}
              {t ? <button type="button" onClick={() => onTab(t)} aria-current={active ? "step" : undefined} className={cls}>{label}</button>
                : <Link href={s.href} className={cls}>{label}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
