"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge, Button, Card, Select } from "@/components/ui";
import { VerifiedBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { MapViewLazy } from "@/components/map-view-lazy";
import { shopTypeLabels as typeLabels } from "@/lib/categories";
import { directionsLink, distanceKm, waLink } from "@/lib/format";
import type { Supplier } from "@/lib/types";

export function SupplierDirectory({ suppliers, counts, centre }: { suppliers: Supplier[]; counts: Record<string, number>; centre: [number, number] }) {
  const [here, setHere] = useState<[number, number]>(centre);
  const [locError, setLocError] = useState<string | null>(null);
  const [type, setType] = useState("all");
  const [radius, setRadius] = useState(15);

  const rows = suppliers
    .map((s) => ({ s, km: distanceKm(here[0], here[1], s.lat, s.lng), count: counts[s.id] ?? 0 }))
    .filter((r) => r.km <= radius && (type === "all" || r.s.types.includes(type)))
    .sort((a, b) => a.km - b.km);

  function locate() {
    if (!navigator.geolocation) return setLocError("Your browser can't share its location.");
    navigator.geolocation.getCurrentPosition(
      (p) => { setLocError(null); setHere([p.coords.latitude, p.coords.longitude]); },
      () => setLocError("Location permission was refused. Showing shops near your district instead."),
    );
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Select value={type} onChange={(e) => setType(e.target.value)} className="w-auto" aria-label="Shop type">
          <option value="all">All shop types</option>
          {Object.entries(typeLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </Select>
        <Select value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-auto" aria-label="Distance">
          {[2, 5, 15, 30].map((r) => <option key={r} value={r}>Within {r} km</option>)}
        </Select>
        <Button variant="secondary" onClick={locate}><Icon name="map" className="size-4" />Use my location</Button>
        {locError && <span className="text-xs text-amber-700">{locError}</span>}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="h-fit p-2 lg:sticky lg:top-6 lg:col-span-3">
          <MapViewLazy center={here} pins={rows.map(({ s, km }) => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng, subtitle: `${km.toFixed(1)} km away`, href: `/suppliers/${s.id}` }))} className="h-[28rem]" />
        </Card>

        <div className="space-y-3 lg:col-span-2">
          {rows.map(({ s, km, count }) => (
            <Card key={s.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link href={`/suppliers/${s.id}`} className="font-medium text-slate-900 hover:underline">{s.name}</Link>
                  <p className="text-xs text-slate-500">{s.address}</p>
                </div>
                <span className="whitespace-nowrap text-sm font-medium tabular-nums text-slate-700">{km.toFixed(1)} km</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {s.verified && <VerifiedBadge />}
                {s.types.map((t) => <Badge key={t}>{typeLabels[t] ?? t}</Badge>)}
                <Badge tone="blue">{count} listed parts</Badge>
              </div>
              {s.openingHours && <p className="mt-2 text-xs text-slate-500">{s.openingHours}</p>}
              <div className="mt-3 flex gap-2">
                {s.whatsapp && <a href={waLink(s.whatsapp, "Hi, I found you on Repair Tracker.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700"><Icon name="chat" className="size-4" />WhatsApp</a>}
                <a href={`tel:${s.phone}`} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"><Icon name="phone" className="size-4" />Call</a>
                <a href={directionsLink(s.lat, s.lng)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Directions</a>
              </div>
            </Card>
          ))}
          {!rows.length && <Card className="p-6 text-center text-sm text-slate-500">{suppliers.length ? "No shops match. Try a larger distance." : "No shops have joined Repair Tracker yet."}</Card>}
        </div>
      </div>
    </>
  );
}
