import type { Metadata } from "next";
import { ButtonLink, Card, EmptyState, PageHeader } from "@/components/ui";
import { AiLabel } from "@/components/domain";
import { getHomeData, getSession } from "@/lib/data";
import { aiConfigured } from "@/lib/ai/client";
import { chatsLeftToday } from "@/lib/ai/usage";
import { AiAssistant } from "./assistant";

export const metadata: Metadata = { title: "AI assistant" };

export default async function AiAssistantPage() {
  const [{ user }, { appliances }] = await Promise.all([getSession(), getHomeData()]);
  const left = await chatsLeftToday(user.id);
  return (
    <>
      <PageHeader title="AI assistant" description="Pick an appliance, then get a maintenance schedule or help with a fault." action={<AiLabel />} />
      {appliances.length ? (
        <AiAssistant chatsLeft={left} enabled={aiConfigured()}
          appliances={appliances.map((a) => ({ id: a.id, nickname: a.nickname, category: a.category, brand: a.brand, modelNumber: a.modelNumber }))} />
      ) : (
        <Card><EmptyState icon="appliance" title="Add an appliance first">
          <ButtonLink href="/appliances/new" className="mt-3">Add appliance</ButtonLink>
        </EmptyState></Card>
      )}
    </>
  );
}
