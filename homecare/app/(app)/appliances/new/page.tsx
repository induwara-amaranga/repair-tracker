"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Card, Field, Input, Notice, PageHeader, Select } from "@/components/ui";
import { Icon } from "@/components/icons";
import { applianceModels, categoryLabels } from "@/lib/mock-data";

export default function NewAppliancePage() {
  const router = useRouter();
  const [model, setModel] = useState("");
  const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const matches = model.length >= 2 ? applianceModels.filter((m) => norm(m.modelNumber).includes(norm(model))) : [];

  return (
    <>
      <PageHeader title="Add an appliance" description="The model number unlocks parts lookup and AI maintenance suggestions."
        back={{ href: "/appliances", label: "Appliances" }} />
      <Card className="max-w-2xl p-6">
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); router.push("/appliances/a3?new=1"); }}>
          <Field label="Type">
            <Select defaultValue="air_conditioner">
              {Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </Select>
          </Field>
          <Field label="Room"><Input placeholder="e.g. Kitchen" /></Field>
          <Field label="Brand"><Input placeholder="e.g. LG" /></Field>
          <div className="relative">
            <Field label="Model number" hint="Usually on the rating label at the back or inside the door.">
              <Input placeholder="e.g. T2108VSAM" value={model} onChange={(e) => setModel(e.target.value)} />
            </Field>
            {matches.length > 0 && (
              <ul className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                {matches.map((m) => (
                  <li key={m.id}>
                    <button type="button" onClick={() => setModel(m.modelNumber)} className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-slate-50">
                      <span>{m.brand} {m.modelNumber}</span><span className="text-xs text-brand-700">In catalogue</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Field label="Nickname"><Input placeholder="e.g. Bedroom AC" /></Field>
          <Field label="Serial number (optional)"><Input /></Field>
          <Field label="Purchase date"><Input type="date" /></Field>
          <Field label="Purchase price (LKR)"><Input type="number" min={0} placeholder="0" /></Field>
          <Field label="Warranty until"><Input type="date" /></Field>
          <div className="sm:col-span-2">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Photos</span>
            <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-slate-300 px-4 py-8 text-center hover:border-brand-400 hover:bg-brand-50/40">
              <Icon name="upload" className="size-6 text-slate-400" />
              <span className="mt-2 text-sm font-medium text-slate-700">Upload a photo of the rating label</span>
              <span className="text-xs text-slate-500">JPG or PNG, compressed before upload</span>
              <input type="file" accept="image/*" className="sr-only" multiple />
            </label>
          </div>
          <div className="sm:col-span-2"><Notice tone="blue" icon="sparkles">After saving, HomeCare can suggest a maintenance schedule for this model with AI. You choose which tasks to keep.</Notice></div>
          <div className="flex justify-end gap-2 sm:col-span-2">
            <Button type="button" variant="secondary" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit">Save appliance</Button>
          </div>
        </form>
      </Card>
    </>
  );
}
