"use client";

import { useState } from "react";
import { Badge, Button, Card, CardHeader, Field, Input, PageHeader, Select, Textarea } from "@/components/ui";
import { Icon } from "@/components/icons";
import { getSupplier, partRequests } from "@/lib/mock-data";
import { formatDate, lkr, waLink } from "@/lib/format";
import type { PartRequest } from "@/lib/types";

const status = { open: { label: "Open", tone: "amber" }, found: { label: "Found", tone: "green" }, closed: { label: "Closed", tone: "slate" } } as const;

export default function RequestsPage() {
  const [items, setItems] = useState<PartRequest[]>(partRequests);
  const [desc, setDesc] = useState("");

  function post(e: React.FormEvent) {
    e.preventDefault();
    if (!desc.trim()) return;
    setItems((x) => [{ id: `new-${x.length}`, description: desc.trim(), district: "Kandy", status: "open", createdAt: "2026-12-19", responses: [] }, ...x]);
    setDesc("");
  }

  return (
    <>
      <PageHeader title="Part requests" description="Can't find a part? Post a request and shops in your district can answer." />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="h-fit">
          <CardHeader title="New request" />
          <form onSubmit={post} className="space-y-4 p-5">
            <Field label="What do you need?" hint="Include brand, model and any numbers on the old part.">
              <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="e.g. Door gasket for Samsung RT28K3082S8 freezer" />
            </Field>
            <Field label="District"><Select defaultValue="Kandy"><option>Kandy</option><option>Colombo</option><option>Gampaha</option></Select></Field>
            <Field label="Photo (optional)"><Input type="file" accept="image/*" className="py-1.5" /></Field>
            <Button type="submit" className="w-full">Post request</Button>
          </form>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          {items.map((r) => (
            <Card key={r.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-slate-900">{r.description}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{r.district} · posted {formatDate(r.createdAt)}</p>
                </div>
                <Badge tone={status[r.status].tone}>{status[r.status].label}</Badge>
              </div>
              {r.responses.length ? (
                <ul className="mt-4 space-y-2">
                  {r.responses.map((resp, i) => {
                    const s = getSupplier(resp.supplierId)!;
                    return (
                      <li key={i} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2.5">
                        <div>
                          <p className="text-sm font-medium text-slate-900">{s.name}</p>
                          <p className="text-xs text-slate-600">{resp.message}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          {resp.priceLkr && <span className="text-sm font-semibold tabular-nums">{lkr(resp.priceLkr)}</span>}
                          <a href={waLink(s.whatsapp, `Hi, about my HomeCare request: ${r.description}`)} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-green-700"><Icon name="chat" className="size-3.5" />Reply</a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : <p className="mt-4 text-sm text-slate-500">No replies yet. Shops in {r.district} have been notified.</p>}
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
