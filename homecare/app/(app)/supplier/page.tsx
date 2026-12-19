"use client";

import { useState } from "react";
import { Badge, Button, Card, CardHeader, Input, PageHeader, StatTile } from "@/components/ui";
import { VerifiedBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { getComponent, listings, partRequests, suppliers, TODAY } from "@/lib/mock-data";
import { cn, updatedAgo } from "@/lib/format";
import type { StockStatus } from "@/lib/types";

const shop = suppliers[0]; // the signed-in shop owner's shop, in the demo
const options: { value: StockStatus; label: string; on: string }[] = [
  { value: "in_stock", label: "In stock", on: "bg-green-600 text-white border-green-600" },
  { value: "low_stock", label: "Low", on: "bg-amber-500 text-white border-amber-500" },
  { value: "out_of_stock", label: "Out", on: "bg-red-600 text-white border-red-600" },
];

export default function SupplierPortal() {
  const [rows, setRows] = useState(listings.filter((l) => l.supplierId === shop.id).map((l) => ({ ...l })));
  const openRequests = partRequests.filter((r) => r.status === "open" && r.district === shop.district);

  const update = (id: string, patch: Partial<(typeof rows)[number]>) =>
    setRows((r) => r.map((x) => (x.id === id ? { ...x, ...patch, updatedAt: TODAY } : x)));

  return (
    <>
      <PageHeader title="Supplier portal" description={`${shop.name} · ${shop.address}`} action={<VerifiedBadge />} />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile label="Listed parts" value={String(rows.length)} icon="store" tone="teal" />
        <StatTile label="Profile views (30 days)" value="128" icon="user" />
        <StatTile label="WhatsApp taps (30 days)" value="23" icon="chat" />
        <StatTile label="Open requests nearby" value={String(openRequests.length)} icon="inbox" tone="amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Stock and prices" description="One tap per row. Customers see when you last updated."
            action={<Button variant="secondary" className="py-1.5"><Icon name="plus" className="size-4" />Add part</Button>} />
          <ul className="divide-y divide-slate-100">
            {rows.map((l) => {
              const c = l.componentId ? getComponent(l.componentId) : null;
              return (
                <li key={l.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">{c?.name ?? l.freeText}</p>
                    <p className="text-xs text-slate-500">{updatedAgo(l.updatedAt)}</p>
                  </div>
                  <div className="flex overflow-hidden rounded-lg border border-slate-300" role="group" aria-label="Stock status">
                    {options.map((o) => (
                      <button key={o.value} onClick={() => update(l.id, { stockStatus: o.value })}
                        className={cn("border-l border-slate-300 px-2.5 py-1 text-xs font-medium first:border-l-0", l.stockStatus === o.value ? o.on : "bg-white text-slate-600 hover:bg-slate-50")}>
                        {o.label}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-1 text-xs text-slate-500">LKR
                    <Input type="number" className="w-24 py-1 text-right" value={l.priceLkr ?? ""} onChange={(e) => update(l.id, { priceLkr: Number(e.target.value) })} />
                  </label>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="h-fit">
          <CardHeader title="Requests in your district" />
          <ul className="divide-y divide-slate-100">
            {openRequests.map((r) => (
              <li key={r.id} className="px-5 py-4">
                <p className="text-sm font-medium text-slate-900">{r.description}</p>
                <div className="mt-1 flex items-center justify-between">
                  <Badge tone="amber">{r.responses.length} {r.responses.length === 1 ? "reply" : "replies"}</Badge>
                  <Button variant="secondary" className="px-2.5 py-1 text-xs">I have this</Button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
