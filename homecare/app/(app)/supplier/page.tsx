import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { VerifiedBadge } from "@/components/domain";
import { Badge } from "@/components/ui";
import { getCatalogue, getMyShop, getSession } from "@/lib/data";
import { centreFor } from "@/lib/categories";
import { RegisterShop, SupplierPortal } from "./portal";

export const metadata: Metadata = { title: "Supplier portal" };

export default async function SupplierPage() {
  const [mine, { home, profile }] = await Promise.all([getMyShop(), getSession()]);
  if (!mine) {
    const district = home.district || profile.district || "Kandy";
    return (
      <>
        <PageHeader title="Supplier portal" description="Own a parts, electronics or hardware shop? List your parts for free." />
        <RegisterShop district={district} centre={centreFor(district)} />
      </>
    );
  }
  const { components } = await getCatalogue();
  return (
    <>
      <PageHeader title="Supplier portal" description={`${mine.shop.name} · ${mine.shop.address}`}
        action={mine.shop.verified ? <VerifiedBadge /> : <Badge tone="amber">Waiting for verification</Badge>} />
      <SupplierPortal listings={mine.listings} requests={mine.requests}
        components={components.map((c) => ({ id: c.id, name: c.name, partNumber: c.partNumber }))} />
    </>
  );
}
