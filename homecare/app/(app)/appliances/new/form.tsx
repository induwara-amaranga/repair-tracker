"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState, startTransition } from "react";
import { Button, Card, Field, Input, Notice, Select, Textarea } from "@/components/ui";
import { Icon } from "@/components/icons";
import { categoryLabels } from "@/lib/categories";
import { todayIso } from "@/lib/format";
import { formDataWithCompressedImages } from "@/lib/compress";
import { createAppliance } from "@/lib/actions/home";

type Model = { id: string; brand: string; modelNumber: string; category: string };
const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");

export function NewApplianceForm({ models, rooms, currency, timeZone }: { models: Model[]; rooms: string[]; currency: string; timeZone: string }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(createAppliance, null);
  const [model, setModel] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("air_conditioner");
  const [photoNames, setPhotoNames] = useState<string[]>([]);
  const [showMatches, setShowMatches] = useState(false);
  const matches = model.length >= 2 ? models.filter((m) => norm(m.brand + m.modelNumber).includes(norm(model)) || norm(m.modelNumber).includes(norm(model))).slice(0, 6) : [];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = await formDataWithCompressedImages(e.currentTarget, ["photos"]);
    startTransition(() => action(fd));
  }

  return (
    <Card className="max-w-2xl p-6">
      <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit}>
        {state?.error && <div className="sm:col-span-2"><Notice tone="red">{state.error}</Notice></div>}
        <Field label="Type">
          <Select name="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {Object.entries(categoryLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </Select>
        </Field>
        <Field label="Room">
          <Input name="room" placeholder="e.g. Kitchen" list="rooms" maxLength={60} />
          <datalist id="rooms">{rooms.map((r) => <option key={r} value={r} />)}</datalist>
        </Field>
        <Field label="Brand"><Input name="brand" placeholder="e.g. LG" maxLength={60} value={brand} onChange={(e) => setBrand(e.target.value)} /></Field>
        <div className="relative">
          <Field label="Model number" hint="Usually on the rating label at the back or inside the door.">
            <Input name="model_number" placeholder="e.g. T2108VSAM" maxLength={60} value={model} autoComplete="off"
              onChange={(e) => { setModel(e.target.value); setShowMatches(true); }} onBlur={() => setTimeout(() => setShowMatches(false), 150)} />
          </Field>
          {showMatches && matches.length > 0 && (
            <ul className="absolute top-[4.6rem] z-10 w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
              {matches.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => { setModel(m.modelNumber); setBrand(m.brand); setCategory(m.category); setShowMatches(false); }}
                    className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-slate-50">
                    <span>{m.brand} {m.modelNumber}</span><span className="text-xs text-brand-700">In catalogue</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Field label="Nickname"><Input name="nickname" placeholder="e.g. Bedroom AC" maxLength={80} /></Field>
        <Field label="Serial number (optional)"><Input name="serial_number" maxLength={80} /></Field>
        <Field label="Purchase date"><Input name="purchase_date" type="date" max={todayIso(timeZone)} /></Field>
        <Field label={`Purchase price (${currency})`}><Input name="purchase_price_lkr" type="number" min={0} step="any" placeholder="0" /></Field>
        <Field label="Warranty until"><Input name="warranty_until" type="date" /></Field>
        <div className="sm:col-span-2"><Field label="Notes (optional)"><Textarea name="notes" maxLength={1000} className="min-h-16" /></Field></div>
        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Photos</span>
          <label className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-slate-300 px-4 py-8 text-center hover:border-brand-400 hover:bg-brand-50/40">
            <Icon name="upload" className="size-6 text-slate-400" />
            <span className="mt-2 text-sm font-medium text-slate-700">{photoNames.length ? photoNames.join(", ") : "Upload a photo of the rating label"}</span>
            <span className="text-xs text-slate-500">JPG or PNG, up to 5 photos, compressed before upload</span>
            <input name="photos" type="file" accept="image/*" className="sr-only" multiple
              onChange={(e) => setPhotoNames([...(e.target.files ?? [])].map((f) => f.name))} />
          </label>
        </div>
        <div className="sm:col-span-2"><Notice tone="blue" icon="sparkles">After saving, Repair Tracker can suggest a maintenance schedule for this model. You choose which tasks to keep.</Notice></div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <Button type="button" variant="secondary" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save appliance"}</Button>
        </div>
      </form>
    </Card>
  );
}
