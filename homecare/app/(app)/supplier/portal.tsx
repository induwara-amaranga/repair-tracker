"use client";

import { startTransition, useActionState, useState, useTransition } from "react";
import { Badge, Button, Card, CardHeader, EmptyState, Field, Input, Notice, Options, Select, StatTile } from "@/components/ui";
import { Icon } from "@/components/icons";
import { LocationPickerLazy } from "@/components/location-picker-lazy";
import { shopTypeLabels } from "@/lib/categories";
import { cn, formatDate, updatedAgo } from "@/lib/format";
import { addListing, deleteListing, registerShop, respondToRequest, updateListing } from "@/lib/actions/market";
import type { Option } from "@/lib/locale";
import type { StockStatus, SupplierListing } from "@/lib/types";

// ---------------------------------------------------------------- registration
export function RegisterShop({ area, country, currency, mapStart, countries, currencies, countryCurrency }: {
  area: string; country: string; currency: string; mapStart: [number, number] | null;
  countries: Option[]; currencies: Option[]; countryCurrency: Record<string, string>;
}) {
  const [state, action, pending] = useActionState(registerShop, null);
  const [at, setAt] = useState<[number, number] | null>(null);
  const [money, setMoney] = useState(currency);

  // Not <form action>: React would clear the whole form when the server finds a mistake
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(() => action(fd));
  }

  return (
    <Card className="max-w-2xl p-6">
      <h2 className="font-semibold text-slate-900">Register your shop</h2>
      <p className="mt-1 text-sm text-slate-500">Customers see your shop on the map and can call or WhatsApp you directly. An admin verifies new shops by phone.</p>
      <form onSubmit={submit} className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2"><Field label="Shop name"><Input name="name" required maxLength={100} /></Field></div>
        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-slate-700">Shop type</span>
          <div className="flex flex-wrap gap-4">
            {Object.entries(shopTypeLabels).map(([k, v]) => (
              <label key={k} className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" name="types" value={k} className="size-4 accent-brand-600" />{v}
              </label>
            ))}
          </div>
        </div>
        <Field label="Phone"><Input name="phone" required maxLength={25} placeholder="+44 20 7946 0123" inputMode="tel" /></Field>
        <Field label="WhatsApp number (optional)" hint="With the country code"><Input name="whatsapp" maxLength={25} placeholder="+44 7700 900123" inputMode="tel" /></Field>
        <div className="sm:col-span-2"><Field label="Address"><Input name="address" required minLength={5} maxLength={200} /></Field></div>
        <Field label="Town or area"><Input name="area" defaultValue={area} required minLength={2} maxLength={120} /></Field>
        <Field label="Country">
          <Select name="country" defaultValue={country} required onChange={(e) => setMoney(countryCurrency[e.target.value] ?? money)}>
            <option value="">Choose…</option><Options items={countries} />
          </Select>
        </Field>
        <Field label="Currency of your prices"><Select name="currency" value={money} onChange={(e) => setMoney(e.target.value)}><Options items={currencies} /></Select></Field>
        <Field label="Opening hours"><Input name="opening_hours" placeholder="Mon–Sat 8:30–18:00" maxLength={100} /></Field>
        <div className="sm:col-span-2">
          <span className="mb-1 block text-sm font-medium text-slate-700">Location</span>
          <LocationPickerLazy value={at} start={mapStart} onChange={setAt} />
          <p className="mt-1 text-xs text-slate-500">{at ? "Drag the pin to your shop's entrance." : "Tap the map to place the pin. Each tap zooms in."}</p>
          <input type="hidden" name="lat" value={at?.[0] ?? ""} />
          <input type="hidden" name="lng" value={at?.[1] ?? ""} />
        </div>
        {state?.error && <div className="sm:col-span-2"><Notice tone="red">{state.error}</Notice></div>}
        {state?.ok && <div className="sm:col-span-2"><Notice tone="blue" icon="check">{state.ok}</Notice></div>}
        <div className="flex justify-end sm:col-span-2">
          <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Register shop"}</Button>
        </div>
      </form>
    </Card>
  );
}

// ---------------------------------------------------------------- portal
type Listing = SupplierListing & { name: string; partNumber: string | null };
type Req = { id: string; description: string; createdAt: string; replies: number; answered: boolean; area: string; distance: string | null };
type Comp = { id: string; name: string; partNumber: string | null };

const options: { value: StockStatus; label: string; on: string }[] = [
  { value: "in_stock", label: "In stock", on: "bg-green-600 text-white border-green-600" },
  { value: "low_stock", label: "Low", on: "bg-amber-500 text-white border-amber-500" },
  { value: "out_of_stock", label: "Out", on: "bg-red-600 text-white border-red-600" },
];

export function SupplierPortal({ listings, requests, components, currency, today }: {
  listings: Listing[]; requests: Req[]; components: Comp[]; currency: string; today: string;
}) {
  const [rows, setRows] = useState(listings);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [, start] = useTransition();
  // Server refresh after add/remove
  const [prevListings, setPrevListings] = useState(listings);
  if (prevListings !== listings) {
    setPrevListings(listings);
    setRows(listings);
  }

  function patch(id: string, p: { stockStatus?: StockStatus; price?: number | null }) {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, ...p } : x)));
    start(async () => {
      const res = await updateListing({ id, ...p });
      if (res?.error) setError(res.error);
      else if (res.updatedAt) setRows((r) => r.map((x) => (x.id === id ? { ...x, updatedAt: res.updatedAt! } : x)));
    });
  }

  function remove(id: string) {
    if (!confirm("Remove this part from your listings?")) return;
    setRows((r) => r.filter((x) => x.id !== id));
    start(async () => { const res = await deleteListing(id); if (res?.error) setError(res.error); });
  }

  const inStock = rows.filter((r) => r.stockStatus === "in_stock").length;
  const open = requests.filter((r) => !r.answered).length;

  return (
    <>
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile label="Listed parts" value={String(rows.length)} icon="store" tone="teal" />
        <StatTile label="In stock" value={String(inStock)} icon="check" />
        <StatTile label="Requests to answer" value={String(open)} icon="inbox" tone="amber" sub="In your country" />
        <StatTile label="Replies sent" value={String(requests.filter((r) => r.answered).length)} icon="chat" />
      </div>
      {error && <div className="mb-4"><Notice tone="red">{error}</Notice></div>}

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Stock and prices" description="One tap per row. Customers see when you last updated."
            action={<Button variant="secondary" className="py-1.5" onClick={() => setAdding((x) => !x)}><Icon name="plus" className="size-4" />Add part</Button>} />
          {adding && <AddListing currency={currency} components={components} onDone={() => setAdding(false)} />}
          {!rows.length && !adding && <EmptyState icon="store" title="No parts listed yet">Add the parts you usually stock so customers can find you.</EmptyState>}
          <ul className="divide-y divide-slate-100">
            {rows.map((l) => (
              <li key={l.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-900">{l.name}</p>
                  <p className="text-xs text-slate-500">{l.partNumber ? `${l.partNumber} · ` : ""}{updatedAgo(l.updatedAt, today)}</p>
                </div>
                <div className="flex overflow-hidden rounded-lg border border-slate-300" role="group" aria-label="Stock status">
                  {options.map((o) => (
                    <button key={o.value} onClick={() => patch(l.id, { stockStatus: o.value })}
                      className={cn("border-l border-slate-300 px-2.5 py-1 text-xs font-medium first:border-l-0", l.stockStatus === o.value ? o.on : "bg-white text-slate-600 hover:bg-slate-50")}>
                      {o.label}
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-1 text-xs text-slate-500">{currency}
                  <Input type="number" min={0} step="any" className="w-28 py-1 text-right" defaultValue={l.price ?? ""}
                    onBlur={(e) => { const v = e.target.value === "" ? null : Number(e.target.value); if (v !== l.price) patch(l.id, { price: v }); }} />
                </label>
                <button onClick={() => remove(l.id)} className="rounded p-1 text-slate-300 hover:bg-slate-100 hover:text-slate-600" aria-label="Remove listing"><Icon name="x" className="size-4" /></button>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="h-fit">
          <CardHeader title="Requests in your country" description="Nearest first" />
          {!requests.length && <p className="px-5 py-6 text-sm text-slate-500">No open requests right now.</p>}
          <ul className="divide-y divide-slate-100">
            {requests.map((r) => <RequestRow key={r.id} r={r} currency={currency} />)}
          </ul>
        </Card>
      </div>
    </>
  );
}

function AddListing({ components, currency, onDone }: { components: Comp[]; currency: string; onDone: () => void }) {
  const [componentId, setComponentId] = useState("");
  const [freeText, setFreeText] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState<StockStatus>("in_stock");
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function save() {
    start(async () => {
      const res = await addListing({ componentId: componentId || null, freeText: freeText.trim() || null, price: price === "" ? null : Number(price), stockStatus: stock });
      if (res?.error) setError(res.error);
      else onDone();
    });
  }

  return (
    <div className="grid gap-4 border-b border-slate-100 bg-slate-50/60 px-5 py-4 sm:grid-cols-2">
      {error && <div className="sm:col-span-2"><Notice tone="red">{error}</Notice></div>}
      <Field label="Catalogue part">
        <Select value={componentId} onChange={(e) => setComponentId(e.target.value)}>
          <option value="">Not in the catalogue</option>
          {components.map((c) => <option key={c.id} value={c.id}>{c.name}{c.partNumber ? ` (${c.partNumber})` : ""}</option>)}
        </Select>
      </Field>
      <Field label="Or describe it"><Input value={freeText} disabled={!!componentId} maxLength={200} onChange={(e) => setFreeText(e.target.value)} placeholder="e.g. Ceiling fan capacitors 2.5–4 µF" /></Field>
      <Field label={`Price (${currency})`}><Input type="number" min={0} step="any" value={price} onChange={(e) => setPrice(e.target.value)} /></Field>
      <Field label="Stock">
        <Select value={stock} onChange={(e) => setStock(e.target.value as StockStatus)}>
          <option value="in_stock">In stock</option><option value="low_stock">Low stock</option><option value="call_to_confirm">Call to confirm</option>
        </Select>
      </Field>
      <div className="flex justify-end gap-2 sm:col-span-2">
        <Button variant="secondary" onClick={onDone}>Cancel</Button>
        <Button onClick={save} disabled={pending || (!componentId && !freeText.trim())}>{pending ? "Saving…" : "Add part"}</Button>
      </div>
    </div>
  );
}

function RequestRow({ r, currency }: { r: Req; currency: string }) {
  const [open, setOpen] = useState(false);
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(r.answered);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  function send() {
    start(async () => {
      const res = await respondToRequest({ requestId: r.id, price: price === "" ? null : Number(price), message });
      if (res?.error) setError(res.error);
      else { setSent(true); setOpen(false); }
    });
  }

  return (
    <li className="px-5 py-4">
      <p className="text-sm font-medium text-slate-900">{r.description}</p>
      <p className="text-xs text-slate-500">{r.area}{r.distance && ` · ${r.distance}`} · posted {formatDate(r.createdAt)}</p>
      <div className="mt-2 flex items-center justify-between">
        <Badge tone="amber">{r.replies} {r.replies === 1 ? "reply" : "replies"}</Badge>
        {sent ? <Badge tone="green">You replied</Badge>
          : <Button variant="secondary" className="px-2.5 py-1 text-xs" onClick={() => setOpen((x) => !x)}>I have this</Button>}
      </div>
      {open && !sent && (
        <div className="mt-3 space-y-2">
          {error && <Notice tone="red">{error}</Notice>}
          <Input type="number" min={0} step="any" placeholder={`Price (${currency}, optional)`} value={price} onChange={(e) => setPrice(e.target.value)} />
          <Input placeholder="e.g. In stock, can deliver" maxLength={300} value={message} onChange={(e) => setMessage(e.target.value)} />
          <Button className="w-full py-1.5" onClick={send} disabled={pending || message.trim().length < 2}>{pending ? "Sending…" : "Send reply"}</Button>
        </div>
      )}
    </li>
  );
}
