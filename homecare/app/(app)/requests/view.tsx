"use client";

import { useActionState, useEffect, useRef, useTransition, startTransition } from "react";
import { Badge, Button, Card, CardHeader, EmptyState, Field, Input, Notice, Options, Select, Textarea } from "@/components/ui";
import Link from "next/link";
import { Icon } from "@/components/icons";
import type { Option } from "@/lib/locale";
import { formatDate, money, waLink } from "@/lib/format";
import { formDataWithCompressedImages } from "@/lib/compress";
import { createPartRequest, setPartRequestStatus } from "@/lib/actions/market";
import type { PartRequest } from "@/lib/types";

const status = { open: { label: "Open", tone: "amber" }, found: { label: "Found", tone: "green" }, closed: { label: "Closed", tone: "slate" } } as const;

export function RequestsView({ items, area, country, countries, hasPlace }: {
  items: PartRequest[]; area: string; country: string; countries: Option[]; hasPlace: boolean;
}) {
  const [state, action, pending] = useActionState(createPartRequest, null);
  const [updating, startUpdate] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => { if (state?.ok) formRef.current?.reset(); }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = await formDataWithCompressedImages(e.currentTarget, ["photo"]);
    startTransition(() => action(fd));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="h-fit">
        <CardHeader title="New request" />
        <form ref={formRef} onSubmit={submit} className="space-y-4 p-5">
          {state?.error && <Notice tone="red">{state.error}</Notice>}
          {state?.ok && <Notice tone="blue" icon="check">{state.ok}</Notice>}
          <Field label="What do you need?" hint="Include brand, model and any numbers on the old part.">
            <Textarea name="description" required minLength={5} maxLength={500} placeholder="e.g. Door gasket for Samsung RT28K3082S8 freezer" />
          </Field>
          <Field label="Town or area"><Input name="area" defaultValue={area} required minLength={2} maxLength={120} placeholder="e.g. Leeds" /></Field>
          <Field label="Country">
            <Select name="country" defaultValue={country} required><option value="">Choose…</option><Options items={countries} /></Select>
          </Field>
          <Field label="Photo (optional)"><Input name="photo" type="file" accept="image/*" className="py-1.5" /></Field>
          <p className="text-xs text-slate-500">
            {hasPlace ? "Shops see how far away you are, to about 11 km. They don't see your address." : <>Nearby shops find you faster if you <Link href="/settings" className="font-medium text-brand-700 hover:underline">set your place on the map</Link>.</>}
          </p>
          <Button type="submit" className="w-full" disabled={pending}>{pending ? "Posting…" : "Post request"}</Button>
        </form>
      </Card>

      <div className="space-y-4 lg:col-span-2">
        {!items.length && <Card><EmptyState icon="inbox" title="No requests yet">Your requests and shop replies will appear here.</EmptyState></Card>}
        {items.map((r) => (
          <Card key={r.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-slate-900">{r.description}</p>
                <p className="mt-0.5 text-xs text-slate-500">{r.area} · posted {formatDate(r.createdAt)}</p>
              </div>
              <Badge tone={status[r.status].tone}>{status[r.status].label}</Badge>
            </div>
            {r.responses.length ? (
              <ul className="mt-4 space-y-2">
                {r.responses.map((resp, i) => (
                  <li key={i} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2.5">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{resp.supplierName}</p>
                      <p className="text-xs text-slate-600">{resp.message}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {resp.price != null && <span className="text-sm font-semibold tabular-nums">{money(resp.price, resp.currency)}</span>}
                      {!resp.whatsapp && resp.phone && (
                        <a href={`tel:${resp.phone}`} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"><Icon name="phone" className="size-3.5" />Call</a>
                      )}
                      {resp.whatsapp && (
                        <a href={waLink(resp.whatsapp, `Hi, about my Repair Tracker request: ${r.description}`)} target="_blank" rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-green-700"><Icon name="chat" className="size-3.5" />Reply</a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-4 text-sm text-slate-500">No replies yet. Shops in your country can see this request.</p>}
            {r.status === "open" && (
              <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                <Button variant="secondary" className="py-1 text-xs" disabled={updating} onClick={() => startUpdate(async () => { await setPartRequestStatus(r.id, "found"); })}>I found it</Button>
                <Button variant="ghost" className="py-1 text-xs" disabled={updating} onClick={() => startUpdate(async () => { await setPartRequestStatus(r.id, "closed"); })}>Close</Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
