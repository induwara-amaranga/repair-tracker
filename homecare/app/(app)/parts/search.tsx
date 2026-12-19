"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card, Field, Input, PageHeader, Select } from "@/components/ui";
import { SafetyBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { categoryLabel } from "@/lib/categories";
import { cn, specLabel } from "@/lib/format";
import type { ApplianceModel, Component, ComponentCategory } from "@/lib/types";

type Tab = "model" | "part" | "spec";
const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");

export function PartsSearch({ applianceModels, components, categories }: { applianceModels: ApplianceModel[]; components: Component[]; categories: ComponentCategory[] }) {
  const getComponent = (id: string) => components.find((c) => c.id === id);
  const getCategory = (id: string) => categories.find((c) => c.id === id);
  const [tab, setTab] = useState<Tab>("model");
  const [q, setQ] = useState("");
  const [uf, setUf] = useState("35");
  const [vac, setVac] = useState("450");

  const modelResults = useMemo(() => (q.length < 2 ? applianceModels : applianceModels.filter((m) => norm(m.brand + m.modelNumber).includes(norm(q)) || norm(m.modelNumber).includes(norm(q)))), [q, applianceModels]);
  const partResults = useMemo(() => (q.length < 2 ? components : components.filter((c) => norm((c.partNumber ?? "") + c.name).includes(norm(q)) || norm(c.partNumber ?? "").includes(norm(q)))), [q, components]);
  const specResults = components.filter((c) => c.categoryId === "run_capacitor" && Number(c.specs.capacitance_uf) === Number(uf) && Number(c.specs.voltage_vac) >= Number(vac));

  const tabs: { id: Tab; label: string }[] = [
    { id: "model", label: "Model number" }, { id: "part", label: "Part number" }, { id: "spec", label: "By specification" },
  ];

  return (
    <>
      <PageHeader title="Find parts" description="Look up your appliance, a part number or the ratings printed on the old part." />

      <Card className="p-5">
        <div className="mb-4 inline-flex rounded-lg bg-slate-100 p-1" role="tablist">
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
              className={cn("rounded-md px-3 py-1.5 text-sm font-medium transition", tab === t.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900")}>
              {t.label}
            </button>
          ))}
        </div>

        {tab !== "spec" ? (
          <div className="relative">
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input className="pl-9 py-2.5 text-base" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={tab === "model" ? "e.g. T2108VSAM or 'LG T2108'" : "e.g. 0CZZW1H004M or CBB65"} />
            <p className="mt-1.5 text-xs text-slate-500">Spaces and dashes don&apos;t matter: &quot;WF-T1000 TC&quot; and &quot;wft1000tc&quot; both match.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Part type"><Select defaultValue="run_capacitor"><option value="run_capacitor">Motor-run capacitor</option></Select></Field>
            <Field label="Capacitance (µF)"><Input type="number" value={uf} onChange={(e) => setUf(e.target.value)} /></Field>
            <Field label="Voltage (VAC), minimum"><Input type="number" value={vac} onChange={(e) => setVac(e.target.value)} /></Field>
          </div>
        )}
      </Card>

      <div className="mt-6">
        {tab === "model" && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modelResults.map((m) => (
              <Card key={m.id} className="p-5">
                <p className="text-xs text-slate-500">{categoryLabel(m.category)}</p>
                <p className="mt-0.5 font-semibold text-slate-900">{m.brand} {m.modelNumber}</p>
                <ul className="mt-3 space-y-1.5">
                  {!m.componentIds.length && <li className="px-2 text-sm text-slate-400">No parts listed yet</li>}
                  {m.componentIds.filter((cid) => getComponent(cid)).map((cid) => (
                    <li key={cid}>
                      <Link href={`/parts/components/${cid}`} className="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-slate-50">
                        <span className="truncate text-slate-700">{getComponent(cid)!.name}</span>
                        <Icon name="arrowRight" className="size-4 shrink-0 text-slate-400" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
            {!modelResults.length && <NoResult />}
          </div>
        )}

        {tab !== "model" && (
          <Card>
            <ul className="divide-y divide-slate-100">
              {(tab === "part" ? partResults : specResults).map((c) => (
                <li key={c.id}>
                  <Link href={`/parts/components/${c.id}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50">
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.partNumber && <><span className="font-mono">{c.partNumber}</span> · </>}{Object.entries(c.specs).map(([k, v]) => `${specLabel(k)}: ${v}`).join(" · ")}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {c.isGeneric && <span className="text-xs text-slate-500">Generic</span>}
                      {getCategory(c.categoryId) && <SafetyBadge level={getCategory(c.categoryId)!.safetyLevel} />}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            {!(tab === "part" ? partResults : specResults).length && <NoResult />}
          </Card>
        )}
      </div>
    </>
  );
}

function NoResult() {
  return (
    <div className="col-span-full px-6 py-10 text-center text-sm text-slate-500">
      Not in our catalogue yet. <Link href="/requests" className="font-medium text-brand-700 hover:underline">Post a part request</Link> and local shops can answer.
    </div>
  );
}
