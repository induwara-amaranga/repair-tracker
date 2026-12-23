"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge, Button, Card, Select } from "@/components/ui";
import { VerifiedBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { MapViewLazy } from "@/components/map-view-lazy";
import { shopTypeLabels as typeLabels } from "@/lib/categories";
import { directionsLink, distanceKm, formatDistance, toKm, waLink } from "@/lib/format";
import type { Supplier } from "@/lib/types";

const ZOOM: Record<number, number> = { 5: 12, 15: 11, 50: 9, 150: 7 };

export function SupplierDirectory({ suppliers, counts, centre, guessed, miles }: {
  suppliers: Supplier[]; counts: Record<string, number>;
  /** Null when we don't know where the user is: then every shop is listed. */
  centre: [number, number] | null; guessed: boolean; miles: boolean;
}) {
  const [shared, setShared] = useState<[number, number] | null>(null);
  const here = shared ?? centre;
  const [locError, setLocError] = useState<string | null>(null);
  const [type, setType] = useState("all");
  const [radius, setRadius] = useState(15);

  const rows = suppliers
    .map((s) => ({ s, km: here ? distanceKm(here[0], here[1], s.lat, s.lng) : null, count: counts[s.id] ?? 0 }))
    .filter((r) => (r.km === null || r.km <= toKm(radius, miles)) && (type === "all" || r.s.types.includes(type)))
    .sort((a, b) => (a.km ?? 0) - (b.km ?? 0));
  const far = (km: number | null) => (km === null ? "" : formatDistance(km, miles));

  function locate() {
    if (!navigator.geolocation) return setLocError("Your browser can't share its location.");
    navigator.geolocation.getCurrentPosition(
      (p) => { setLocError(null); setShared([p.coords.latitude, p.coords.longitude]); },
      () => setLocError("Your location isn't available. Set your place in Settings instead."),
    );
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Select value={type} onChange={(e) => setType(e.target.value)} className="w-auto" aria-label="Shop type">
          <option value="all">All shop types</option>
          {Object.entries(typeLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </Select>
        {here && (
          <Select value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-auto" aria-label="Distance">
            {[5, 15, 50, 150].map((r) => <option key={r} value={r}>Within {r} {miles ? "mi" : "km"}</option>)}
          </Select>
        )}
        <Button variant="secondary" onClick={locate}><Icon name="map" className="size-4" />Use my location</Button>
        {locError ? <span className="text-xs text-amber-700">{locError}</span> : !shared && guessed && (
          <span className="text-xs text-slate-500">
            {centre ? "Using a rough guess of where you are." : "We don't know where you are yet, so all shops are listed."}{" "}
            <Link href="/settings" className="font-medium text-brand-700 hover:underline">Set your place</Link>
          </span>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="h-fit p-2 lg:sticky lg:top-6 lg:col-span-3">
          {/* Leaflet reads its position once, so a new place or distance needs a new map */}
          <MapViewLazy key={`${here}-${radius}`} center={here ?? [20, 10]} you={here} zoom={here ? ZOOM[radius] : 1} pins={rows.map(({ s, km }) => ({ id: s.id, name: s.name, lat: s.lat, lng: s.lng, subtitle: km === null ? undefined : `${far(km)} away`, href: `/suppliers/${s.id}` }))} className="h-[28rem]" />
        </Card>

        <div className="space-y-3 lg:col-span-2">
          {rows.map(({ s, km, count }) => (
            <Card key={s.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link href={`/suppliers/${s.id}`} className="font-medium text-slate-900 hover:underline">{s.name}</Link>
                  <p className="text-xs text-slate-500">{s.address}</p>
                </div>
                <span className="whitespace-nowrap text-sm font-medium tabular-nums text-slate-700">{far(km)}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {s.verified && <VerifiedBadge />}
                {s.types.map((t) => <Badge key={t}>{typeLabels[t] ?? t}</Badge>)}
                <Badge tone="blue">{count} listed parts</Badge>
              </div>
              {s.openingHours && <p className="mt-2 text-xs text-slate-500">{s.openingHours}</p>}
              <div className="mt-3 flex gap-2">
                {s.whatsapp && <a href={waLink(s.whatsapp, "Hi, I found you on Repair Tracker.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700"><Icon name="chat" className="size-4" />WhatsApp</a>}
                {s.phone && <a href={`tel:${s.phone}`} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"><Icon name="phone" className="size-4" />Call</a>}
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
