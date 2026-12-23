import type { Metadata } from "next";
import { ButtonLink, Card, EmptyState, PageHeader } from "@/components/ui";
import { getHomeData, getSession, getSuppliers } from "@/lib/data";
import { NewRepairForm } from "./form";

export const metadata: Metadata = { title: "Log a repair" };

export default async function NewRepairPage({ searchParams }: { searchParams: Promise<{ appliance?: string }> }) {
  const [{ home }, { appliances }, { suppliers }, { appliance }] = await Promise.all([getSession(), getHomeData(), getSuppliers(), searchParams]);
  return (
    <>
      <PageHeader title="Log a repair" description="Record what broke, what was replaced and what it cost." back={{ href: "/repairs", label: "Repairs" }} />
      {appliances.length ? (
        <NewRepairForm
          appliances={appliances.map((a) => ({ id: a.id, name: a.nickname }))}
          suppliers={suppliers.map((s) => ({ id: s.id, name: s.name }))}
          defaultAppliance={appliances.some((a) => a.id === appliance) ? appliance! : appliances[0].id}
          currency={home.currency} timeZone={home.timeZone}
        />
      ) : (
        <Card className="max-w-2xl"><EmptyState icon="appliance" title="Add an appliance first">
          <ButtonLink href="/appliances/new" className="mt-3">Add appliance</ButtonLink>
        </EmptyState></Card>
      )}
    </>
  );
}
