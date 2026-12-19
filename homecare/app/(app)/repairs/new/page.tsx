"use client";

import { useRouter } from "next/navigation";
import { Button, Card, Field, Input, PageHeader, Select, Textarea } from "@/components/ui";
import { Icon } from "@/components/icons";
import { appliances, suppliers, TODAY } from "@/lib/mock-data";

export default function NewRepairPage() {
  const router = useRouter();
  return (
    <>
      <PageHeader title="Log a repair" description="Record what broke, what was replaced and what it cost." back={{ href: "/repairs", label: "Repairs" }} />
      <Card className="max-w-2xl p-6">
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); router.push("/repairs"); }}>
          <Field label="Appliance">
            <Select defaultValue="a1">{appliances.map((a) => <option key={a.id} value={a.id}>{a.nickname}</option>)}</Select>
          </Field>
          <Field label="Repaired on"><Input type="date" defaultValue={TODAY} /></Field>
          <div className="sm:col-span-2"><Field label="What was wrong?"><Textarea placeholder="e.g. Motor hums but drum won't spin" /></Field></div>
          <Field label="Part replaced" hint="Search the catalogue or type a description"><Input placeholder="e.g. 35 µF 450 VAC run capacitor" /></Field>
          <Field label="Bought from">
            <Select defaultValue=""><option value="">Not bought / other</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select>
          </Field>
          <Field label="Who fixed it?">
            <Select defaultValue="self"><option value="self">Myself</option><option value="technician">Technician</option><option value="service_center">Service centre</option><option value="other">Other</option></Select>
          </Field>
          <Field label="Technician name (optional)"><Input /></Field>
          <Field label="Parts cost (LKR)"><Input type="number" min={0} placeholder="0" /></Field>
          <Field label="Labour cost (LKR)"><Input type="number" min={0} placeholder="0" /></Field>
          <Field label="Part warranty until (optional)"><Input type="date" /></Field>
          <Field label="Outcome">
            <Select defaultValue="fixed"><option value="fixed">Fixed</option><option value="partially_fixed">Partly fixed</option><option value="not_fixed">Not fixed</option></Select>
          </Field>
          <div className="sm:col-span-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-slate-300 px-4 py-4 hover:border-brand-400">
              <Icon name="upload" className="size-5 text-slate-400" />
              <span className="text-sm text-slate-600">Attach a receipt or photo of the old part</span>
              <input type="file" accept="image/*,application/pdf" className="sr-only" />
            </label>
          </div>
          <div className="flex justify-end gap-2 sm:col-span-2">
            <Button type="button" variant="secondary" onClick={() => router.back()}>Cancel</Button>
            <Button type="submit">Save repair</Button>
          </div>
        </form>
      </Card>
    </>
  );
}
