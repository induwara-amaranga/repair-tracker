import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { AiLabel } from "@/components/domain";
import { RepairAssistant } from "@/components/repair-assistant";
import { getAppliance, getLatestConversation, getSession } from "@/lib/data";
import { aiConfigured } from "@/lib/ai/client";
import { chatsLeftToday } from "@/lib/ai/usage";

export default async function AssistantPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = await getAppliance(id);
  if (!a) notFound();
  const { user } = await getSession();
  const [conv, left] = await Promise.all([getLatestConversation(a.id), chatsLeftToday(user.id)]);

  return (
    <>
      <PageHeader title="Repair assistant" description={[a.nickname, [a.brand, a.modelNumber].filter(Boolean).join(" ")].filter(Boolean).join(" · ")}
        back={{ href: `/appliances/${a.id}`, label: a.nickname }} action={<AiLabel />} />
      <RepairAssistant applianceId={a.id} applianceName={a.nickname} category={a.category}
        initial={conv?.turns ?? []} initialConversationId={conv?.id ?? null} chatsLeft={left} enabled={aiConfigured()} />
    </>
  );
}
