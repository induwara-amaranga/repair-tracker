import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { VerifiedBadge } from "@/components/domain";
import { Badge } from "@/components/ui";
import { getCatalogue, getCentre, getMyShop, getSession } from "@/lib/data";
import { todayIso } from "@/lib/format";
import { countryOptions, currencyFor, currencyOptions } from "@/lib/locale";
import { RegisterShop, SupplierPortal } from "./portal";

export const metadata: Metadata = { title: "Supplier portal" };

export default async function SupplierPage() {
  const [mine, { home }, centre] = await Promise.all([getMyShop(), getSession(), getCentre()]);
  if (!mine) {
    const countries = countryOptions();
    return (
      <>
        <PageHeader title="Supplier portal" description="Own a parts, electronics or hardware shop? List your parts for free." />
        <RegisterShop area={[home.city, home.district].filter(Boolean).join(", ")} country={home.country ?? ""} currency={home.currency}
          mapStart={centre.at} countries={countries} currencies={currencyOptions()}
          countryCurrency={Object.fromEntries(countries.map((c) => [c.value, currencyFor(c.value)]))} />
      </>
    );
  }
  const { components } = await getCatalogue();
  return (
    <>
      <PageHeader title="Supplier portal" description={`${mine.shop.name} · ${mine.shop.address}`}
        action={mine.shop.verified ? <VerifiedBadge /> : <Badge tone="amber">Waiting for verification</Badge>} />
      <SupplierPortal listings={mine.listings} requests={mine.requests} currency={mine.shop.currency} today={todayIso(home.timeZone)}
        components={components.map((c) => ({ id: c.id, name: c.name, partNumber: c.partNumber }))} />
    </>
  );
}
