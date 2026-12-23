"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState, startTransition } from "react";
import { Button, Card, Field, Input, Notice, Select, Textarea } from "@/components/ui";
import { Icon } from "@/components/icons";
import { todayIso } from "@/lib/format";
import { formDataWithCompressedImages } from "@/lib/compress";
import { createRepair } from "@/lib/actions/home";

type Opt = { id: string; name: string };

export function NewRepairForm({ appliances, suppliers, defaultAppliance, currency, timeZone }: {
  appliances: Opt[]; suppliers: Opt[]; defaultAppliance: string; currency: string; timeZone: string;
}) {
  const router = useRouter();
  const [state, action, pending] = useActionState(createRepair, null);
  const [who, setWho] = useState("self");
  const [fileName, setFileName] = useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = await formDataWithCompressedImages(e.currentTarget, ["receipts"]);
    startTransition(() => action(fd));
  }

  return (
    <Card className="max-w-2xl p-6">
      <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit}>
        {state?.error && <div className="sm:col-span-2"><Notice tone="red">{state.error}</Notice></div>}
        <Field label="Appliance">
          <Select name="appliance_id" defaultValue={defaultAppliance}>{appliances.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</Select>
        </Field>
        <Field label="Repaired on"><Input name="repaired_on" type="date" defaultValue={todayIso(timeZone)} max={todayIso(timeZone)} required /></Field>
        <div className="sm:col-span-2"><Field label="What was wrong?"><Textarea name="problem" required minLength={2} maxLength={500} placeholder="e.g. Motor hums but drum won't spin" /></Field></div>
        <Field label="Part replaced" hint="Describe the part, including its ratings"><Input name="part_description" maxLength={200} placeholder="e.g. 35 µF 450 VAC run capacitor" /></Field>
        <Field label="Bought from">
          <Select name="supplier_id" defaultValue=""><option value="">Not bought / other</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</Select>
        </Field>
        <Field label="Who fixed it?">
          <Select name="repaired_by" value={who} onChange={(e) => setWho(e.target.value)}>
            <option value="self">Myself</option><option value="technician">Technician</option><option value="service_center">Service centre</option><option value="other">Other</option>
          </Select>
        </Field>
        <Field label="Technician or centre name (optional)"><Input name="technician_name" maxLength={100} disabled={who === "self"} /></Field>
        <Field label={`Parts cost (${currency})`}><Input name="parts_cost_lkr" type="number" min={0} step="any" placeholder="0" /></Field>
        <Field label={`Labour cost (${currency})`}><Input name="labour_cost_lkr" type="number" min={0} step="any" placeholder="0" /></Field>
        <Field label="Part warranty until (optional)"><Input name="warranty_until" type="date" /></Field>
        <Field label="Outcome">
          <Select name="outcome" defaultValue="fixed"><option value="fixed">Fixed</option><option value="partially_fixed">Partly fixed</option><option value="not_fixed">Not fixed</option></Select>
        </Field>
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-slate-300 px-4 py-4 hover:border-brand-400">
            <Icon name="upload" className="size-5 text-slate-400" />
            <span className="text-sm text-slate-600">{fileName ?? "Attach a receipt or photo of the old part"}</span>
            <input name="receipts" type="file" accept="image/*,application/pdf" className="sr-only"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)} />
          </label>
        </div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <Button type="button" variant="secondary" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save repair"}</Button>
        </div>
      </form>
    </Card>
  );
}
