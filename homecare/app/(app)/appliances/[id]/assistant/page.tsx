import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { AiLabel } from "@/components/domain";
import { RepairAssistant } from "@/components/repair-assistant";
import { appliances, getAppliance } from "@/lib/mock-data";

export function generateStaticParams() {
  return appliances.map((a) => ({ id: a.id }));
}

export default async function AssistantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = getAppliance(id);
  if (!a) notFound();

  return (
    <>
      <PageHeader title="Repair assistant" description={`${a.nickname} · ${a.brand} ${a.modelNumber}`}
        back={{ href: `/appliances/${a.id}`, label: a.nickname }} action={<AiLabel />} />
      <RepairAssistant applianceName={a.nickname} category={a.category} />
    </>
  );
}
