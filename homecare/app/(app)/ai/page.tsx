import Link from "next/link";
import { ButtonLink, Card, EmptyState, PageHeader } from "@/components/ui";
import { AiLabel } from "@/components/domain";
import { getHomeData, getUser } from "@/lib/data";
import { aiConfigured } from "@/lib/ai/client";
import { chatsLeftToday } from "@/lib/ai/usage";
import { pageMeta } from "@/lib/seo";
import { categoryLabels } from "@/lib/categories";
import { guides } from "@/lib/guides";
import { Breadcrumbs } from "@/components/json-ld";
import { PendingResults } from "@/components/guest-save";
import { AiAssistant } from "./assistant";
import { GuestAssistant } from "./guest-assistant";

export const metadata = pageMeta({
  title: "Free AI appliance repair help, no sign-up | Repair Tracker",
  description: "Describe what's wrong with your washing machine, fridge, AC, fan or pump and get likely causes, safe checks and when to call a technician. Free, no account needed.",
  path: "/ai",
});

export default async function AiAssistantPage({ searchParams }: { searchParams: Promise<{ tab?: string; appliance?: string }> }) {
  const [user, { tab, appliance }] = await Promise.all([getUser(), searchParams]);
  const initialTab = tab === "schedule" ? "schedule" : "repair";
  if (!user) {
    return (
      <>
        <Breadcrumbs name="Free AI repair help" path="/ai" />
        <PageHeader title="Free AI appliance repair help" description="Free to use, no account needed. Get help with a fault or a maintenance schedule, and sign in only to save it." action={<AiLabel />} />
        <GuestAssistant enabled={aiConfigured()} initialTab={initialTab}
          initialCategory={appliance && Object.hasOwn(categoryLabels, appliance) ? appliance : "washing_machine"} />
        <AboutTheAi />
      </>
    );
  }
  const { appliances } = await getHomeData();
  const left = await chatsLeftToday(user.id);
  const mine = appliances.map((a) => ({ id: a.id, nickname: a.nickname, category: a.category, brand: a.brand, modelNumber: a.modelNumber }));
  return (
    <>
      <PageHeader title="Free AI assistant" description="Free AI help. Pick an appliance, then get help with a fault or a maintenance schedule." action={<AiLabel />} />
      <PendingResults appliances={mine} />
      {mine.length ? (
        <AiAssistant chatsLeft={left} enabled={aiConfigured()} initialTab={initialTab} appliances={mine} />
      ) : (
        <Card><EmptyState icon="appliance" title="Add an appliance first">
          <ButtonLink href="/appliances/new" className="mt-3">Add appliance</ButtonLink>
        </EmptyState></Card>
      )}
    </>
  );
}

/** Explains the tool to first-time visitors and search engines. */
function AboutTheAi() {
  const link = "text-brand-700 underline";
  return (
    <section className="mt-10 max-w-3xl space-y-6 text-slate-700">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">What you get</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>The likely causes for your appliance, most likely first</li>
          <li>Checks that are safe to do without opening covers</li>
          <li>Which parts may be involved and which ratings must match</li>
          <li>Clear signs that it is time to call a technician</li>
          <li>A maintenance schedule you can save if you sign in</li>
        </ul>
      </div>
      <div>
        <h2 className="text-lg font-semibold text-slate-900">What to type</h2>
        <p className="mt-2">Say what the appliance does, when it started and any error code. For example: “My washing machine fills and washes, but the water stays in the drum and it shows 5C.”</p>
      </div>
      <div>
        <h2 className="text-lg font-semibold text-slate-900">What it can&apos;t do</h2>
        <p className="mt-2">It can&apos;t see or test your appliance, and it can be wrong. It won&apos;t give do-it-yourself steps for capacitors, refrigerant, gas or house wiring. There is a daily limit, and your messages are sent to Anthropic, whose Claude model writes the answers. See <Link href="/privacy" className={link}>Privacy</Link>.</p>
      </div>
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Prefer to read?</h2>
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">
          {guides.filter((g) => g.kind === "fix").slice(0, 8).map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className={link}>{g.short}</Link></li>)}
          <li><Link href="/maintenance-schedule" className={link}>Maintenance schedule generator</Link></li>
        </ul>
      </div>
    </section>
  );
}
