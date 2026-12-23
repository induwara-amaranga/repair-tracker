import Link from "next/link";
import { ScheduleBuilder } from "@/components/schedule-builder";
import { Breadcrumbs } from "@/components/json-ld";
import { PublicPage } from "@/components/site-chrome";
import { everyLabel, scheduleAppliances } from "@/lib/schedule-tasks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free Appliance Maintenance Schedule Generator",
  description: "Choose your appliances and get a maintenance schedule in seconds: AC, washing machine, fridge, water pump, fan and more. Print it or add it to your calendar. No sign-up.",
  path: "/maintenance-schedule",
});

export default function SchedulePage() {
  return (
    <PublicPage>
      <Breadcrumbs name="Maintenance schedule generator" path="/maintenance-schedule" />
      <div className="mx-auto max-w-4xl px-6 pb-20 pt-8 print:p-0">
        <div className="print:hidden">
          <h1 className="text-3xl font-semibold tracking-tight text-balance text-slate-900 sm:text-4xl">Free appliance maintenance schedule generator</h1>
          <p className="mb-8 mt-3 text-lg text-slate-600">Pick your appliances, change how often each task repeats, then print the schedule or add it to your calendar. No sign-up.</p>
        </div>
        <ScheduleBuilder />
        <section className="mt-16 print:hidden">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">How often should you maintain each appliance?</h2>
          <p className="mt-2 text-slate-600">These are general starting points. Your manual comes first, and heavy use, dust, hard water, pets or sea air can mean more often.</p>
          {scheduleAppliances.map((a) => (
            <div key={a.key} className="mt-8">
              <h3 className="font-semibold text-slate-900">{a.name}</h3>
              <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50"><tr><th scope="col" className="px-4 py-2 font-semibold">Task</th><th scope="col" className="w-36 px-4 py-2 font-semibold">How often</th><th scope="col" className="w-28 px-4 py-2 font-semibold">Who</th></tr></thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {a.tasks.map((t) => <tr key={t.title}><td className="px-4 py-2">{t.title}</td><td className="px-4 py-2">{everyLabel(t.days)}</td><td className="px-4 py-2">{t.who === "you" ? "You" : "Technician"}</td></tr>)}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="mt-8 text-slate-600">Already did a job? Keep a record with the <Link href="/appliance-maintenance-log" className="text-brand-700 underline">free printable maintenance log</Link>. For a schedule written for your exact model, ask the <Link href="/ai?tab=schedule" className="text-brand-700 underline">free AI assistant</Link>.</p>
        </section>
      </div>
    </PublicPage>
  );
}
