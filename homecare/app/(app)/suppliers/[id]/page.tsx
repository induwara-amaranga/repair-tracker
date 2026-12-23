import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Card, CardHeader, PageHeader } from "@/components/ui";
import { StockBadge, VerifiedBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { MapViewLazy } from "@/components/map-view-lazy";
import { getCatalogue, getSession, getSuppliers } from "@/lib/data";
import { directionsLink, money, todayIso, waLink } from "@/lib/format";

export default async function SupplierPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [{ home }, { suppliers, listings }, { components }] = await Promise.all([getSession(), getSuppliers(), getCatalogue()]);
  const today = todayIso(home.timeZone);
  const s = suppliers.find((x) => x.id === id);
  if (!s) notFound();
  const mine = listings.filter((l) => l.supplierId === s.id);
  const getComponent = (cid: string) => components.find((c) => c.id === cid);

  return (
    <>
      <PageHeader title={s.name} description={[s.address, s.openingHours].filter(Boolean).join(" · ")} back={{ href: "/suppliers", label: "Shops near me" }}
        action={<>
          {s.whatsapp && <a href={waLink(s.whatsapp, "Hi, I found you on Repair Tracker.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-green-700"><Icon name="chat" className="size-4" />WhatsApp</a>}
          <a href={`tel:${s.phone}`} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"><Icon name="phone" className="size-4" />{s.phone}</a>
        </>} />

      <div className="mb-6 flex flex-wrap gap-2">{s.verified ? <VerifiedBadge /> : <Badge>Not yet verified</Badge>}</div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Listed parts" description="Prices and stock are reported by the shop." />
          {!mine.length && <p className="px-5 py-8 text-center text-sm text-slate-500">This shop hasn&apos;t listed any parts yet.</p>}
          <ul className="divide-y divide-slate-100">
            {mine.map((l) => {
              const c = l.componentId ? getComponent(l.componentId) : null;
              return (
                <li key={l.id} className="flex flex-wrap items-center gap-4 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    {c ? <Link href={`/parts/components/${c.id}`} className="font-medium text-slate-900 hover:underline">{c.name}</Link> : <p className="font-medium text-slate-900">{l.freeText}</p>}
                    {c?.partNumber && <p className="font-mono text-xs text-slate-500">{c.partNumber}</p>}
                  </div>
                  <StockBadge status={l.stockStatus} updatedAt={l.updatedAt} today={today} />
                  <p className="min-w-24 text-right font-semibold tabular-nums text-slate-900">{l.price !== null ? money(l.price, s.currency) : "—"}</p>
                </li>
              );
            })}
          </ul>
        </Card>
        <Card className="p-2">
          <MapViewLazy center={[s.lat, s.lng]} pins={[{ id: s.id, name: s.name, lat: s.lat, lng: s.lng }]} activeId={s.id} className="h-72" />
          <a href={directionsLink(s.lat, s.lng)} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-brand-700 hover:underline">
            Get directions in Google Maps <Icon name="external" className="size-3.5" />
          </a>
        </Card>
      </div>
    </>
  );
}
