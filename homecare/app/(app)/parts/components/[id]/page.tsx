import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardHeader, Notice, PageHeader } from "@/components/ui";
import { CompatibilityBadge, SafetyBadge, StockBadge, VerifiedBadge } from "@/components/domain";
import { Icon } from "@/components/icons";
import { getCatalogue, getCentre, getComponentById, getSession, getSuppliers } from "@/lib/data";
import { distanceKm, formatDistance, money, specLabel, todayIso, usesMiles, waLink } from "@/lib/format";

export default async function ComponentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = await getComponentById(id);
  if (!c) notFound();
  const [{ home }, { at, guessed }, { applianceModels, compatibility, components, categories }, { suppliers, listings }] =
    await Promise.all([getSession(), getCentre(), getCatalogue(), getSuppliers()]);
  const today = todayIso(home.timeZone), miles = usesMiles(home.country);
  const getComponent = (cid: string) => (cid === c.id ? c : components.find((x) => x.id === cid));
  const getSupplier = (sid: string) => suppliers.find((s) => s.id === sid);
  const cat = categories.find((x) => x.id === c.categoryId) ?? { name: c.categoryId, safetyLevel: "caution" as const, verifyChecklist: [] };
  const subs = compatibility.filter((x) => x.componentId === c.id);
  const usedIn = applianceModels.filter((m) => m.componentIds.includes(c.id));

  const wanted = [{ id: c.id, isSub: false }, ...subs.map((s) => ({ id: s.substituteId, isSub: true }))];
  const nearby = wanted.flatMap((w) =>
    listings.filter((l) => l.componentId === w.id && l.stockStatus !== "out_of_stock" && getSupplier(l.supplierId) && getComponent(w.id)).map((l) => {
      const s = getSupplier(l.supplierId)!;
      return { l, s, part: getComponent(w.id)!, isSub: w.isSub, km: at ? distanceKm(at[0], at[1], s.lat, s.lng) : null };
    }),
  ).sort((a, b) => Number(a.isSub) - Number(b.isSub) || (a.km ?? 0) - (b.km ?? 0));

  return (
    <>
      <PageHeader title={c.name} description={`${cat.name}${c.manufacturer ? ` · ${c.manufacturer}` : ""}${c.partNumber ? ` · ${c.partNumber}` : ""}`}
        back={{ href: "/parts", label: "Find parts" }} action={<SafetyBadge level={cat.safetyLevel} />} />

      {cat.safetyLevel === "technician" && (
        <div className="mb-6"><Notice tone="red">Use a qualified technician for this part. Repair Tracker doesn&apos;t show do-it-yourself steps for it.</Notice></div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader title="Where to buy nearby" description={`Exact part first, then substitutes.${!at ? "" : guessed ? " Nearest to your approximate location first." : " Nearest to your home first."}`} />
            {nearby.length ? (
              <ul className="divide-y divide-slate-100">
                {nearby.map(({ l, s, part, isSub, km }) => (
                  <li key={l.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link href={`/suppliers/${s.id}`} className="font-medium text-slate-900 hover:underline">{s.name}</Link>
                        {s.verified && <VerifiedBadge />}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">{km === null ? s.district : formatDistance(km, miles)} · {isSub ? part.name : "This exact part"}</p>
                      {isSub && <div className="mt-1"><CompatibilityBadge type={subs.find((x) => x.substituteId === part.id)!.matchType} /></div>}
                    </div>
                    <StockBadge status={l.stockStatus} updatedAt={l.updatedAt} today={today} />
                    <p className="min-w-24 text-right font-semibold tabular-nums text-slate-900">{l.price !== null ? money(l.price, s.currency) : "—"}</p>
                    {s.whatsapp ? (
                      <a href={waLink(s.whatsapp, `Hi, do you have ${part.name}${part.partNumber ? ` (${part.partNumber})` : ""} in stock? (via Repair Tracker)`)}
                        target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-700">
                        <Icon name="chat" className="size-4" />WhatsApp
                      </a>
                    ) : (
                      <a href={`tel:${s.phone}`} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                        <Icon name="phone" className="size-4" />Call
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-5 py-8 text-center text-sm text-slate-500">No shop lists this part yet. <Link href="/requests" className="font-medium text-brand-700 hover:underline">Request it</Link> and shops in your country can reply.</div>
            )}
            <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">Stock is reported by shops and may be out of date. Always confirm before you travel.</p>
          </Card>

          {subs.length > 0 && (
            <Card>
              <CardHeader title="Replacements" description="Never choose a replacement by appearance alone." />
              <ul className="divide-y divide-slate-100">
                {subs.map((x) => {
                  const s = getComponent(x.substituteId);
                  if (!s) return null;
                  return (
                    <li key={s.id} className="px-5 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link href={`/parts/components/${s.id}`} className="font-medium text-slate-900 hover:underline">{s.name}</Link>
                        <CompatibilityBadge type={x.matchType} />
                      </div>
                      <p className="mt-1 text-sm text-slate-600">{x.evidenceNote}</p>
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Specifications" />
            <dl className="divide-y divide-slate-100 text-sm">
              {!Object.keys(c.specs).length && <p className="px-5 py-3 text-sm text-slate-500">No specifications recorded.</p>}
              {Object.entries(c.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 px-5 py-2.5">
                  <dt className="text-slate-500">{specLabel(k)}</dt>
                  <dd className="font-medium text-slate-900">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="border-amber-200 bg-amber-50/40">
            <CardHeader title="Check before buying" />
            <ul className="space-y-2 px-5 py-4 text-sm text-slate-700">
              {cat.verifyChecklist.map((v) => (
                <li key={v} className="flex gap-2"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-amber-700" />{v}</li>
              ))}
            </ul>
          </Card>

          {usedIn.length > 0 && (
            <Card>
              <CardHeader title="Used in" />
              <ul className="px-5 py-3 text-sm text-slate-700">
                {usedIn.map((m) => <li key={m.id} className="py-1">{m.brand} {m.modelNumber}</li>)}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
