import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { getSession, getSuppliers } from "@/lib/data";
import { centreFor } from "@/lib/categories";
import { SupplierDirectory } from "./directory";

export const metadata: Metadata = { title: "Shops near me" };

export default async function SuppliersPage() {
  const [{ home, profile }, { suppliers, listings }] = await Promise.all([getSession(), getSuppliers()]);
  const counts: Record<string, number> = {};
  for (const l of listings) counts[l.supplierId] = (counts[l.supplierId] ?? 0) + 1;
  return (
    <>
      <PageHeader title="Shops near me" description="Electronics, hardware and appliance-part shops in your area." />
      <SupplierDirectory suppliers={suppliers} counts={counts} centre={centreFor(home.district || profile.district)} />
    </>
  );
}
