// Badges and small pieces with HomeCare-specific meaning.
import { Badge } from "./ui";
import { Icon } from "./icons";
import { dueLabel, daysFromToday, updatedAgo } from "@/lib/format";
import type { MatchType, SafetyLevel, StockStatus } from "@/lib/types";

const match: Record<MatchType, { label: string; tone: "green" | "blue" | "amber" }> = {
  exact: { label: "Exact", tone: "green" },
  oem_superseded: { label: "OEM replacement", tone: "green" },
  verified_compatible: { label: "Verified compatible", tone: "blue" },
  spec_match_unverified: { label: "Specs match — verify", tone: "amber" },
};
export function CompatibilityBadge({ type }: { type: MatchType }) {
  const m = match[type];
  return <Badge tone={m.tone}>{m.label}</Badge>;
}

const stock: Record<StockStatus, { label: string; tone: "green" | "amber" | "slate" | "red" }> = {
  in_stock: { label: "In stock", tone: "green" },
  low_stock: { label: "Low stock", tone: "amber" },
  call_to_confirm: { label: "Call to confirm", tone: "slate" },
  out_of_stock: { label: "Out of stock", tone: "red" },
};
/** Listings older than 30 days are shown as "Call to confirm" (guide 10.6). */
export function StockBadge({ status, updatedAt, today }: { status: StockStatus; updatedAt: string; today: string }) {
  const effective: StockStatus = -daysFromToday(updatedAt, today) > 30 && status !== "out_of_stock" ? "call_to_confirm" : status;
  const s = stock[effective];
  return (
    <span className="inline-flex flex-col items-start gap-0.5">
      <Badge tone={s.tone}>{s.label}</Badge>
      <span className="text-[11px] text-slate-500">{updatedAgo(updatedAt, today)}</span>
    </span>
  );
}

const safety: Record<SafetyLevel, { label: string; tone: "green" | "amber" | "red" }> = {
  diy: { label: "DIY friendly", tone: "green" },
  caution: { label: "Caution", tone: "amber" },
  technician: { label: "Technician only", tone: "red" },
};
export function SafetyBadge({ level }: { level: SafetyLevel }) {
  const s = safety[level];
  return <Badge tone={s.tone}><Icon name="shield" className="size-3" />{s.label}</Badge>;
}

export function DueBadge({ date, today }: { date: string; today: string }) {
  const d = daysFromToday(date, today);
  const tone = d < 0 ? "red" : d <= 7 ? "amber" : "slate";
  return <Badge tone={tone}>{dueLabel(date, today)}</Badge>;
}

export function VerifiedBadge() {
  return <Badge tone="teal"><Icon name="check" className="size-3" />Verified shop</Badge>;
}

export function AiLabel() {
  return <Badge tone="violet"><Icon name="sparkles" className="size-3" />AI suggestion — verify before acting</Badge>;
}
