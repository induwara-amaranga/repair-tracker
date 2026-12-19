import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { addDays, formatDate, todayIso } from "@/lib/format";

// Daily maintenance reminders (guide 10.2). Vercel Cron calls this at 02:30 UTC (08:00 Sri Lanka)
// with "Authorization: Bearer $CRON_SECRET".
export const maxDuration = 60;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function GET(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`)
    return new NextResponse("Unauthorized", { status: 401 });

  const db = supabaseAdmin();
  const today = todayIso();
  const in3 = addDays(today, 3);

  // Active tasks due within 3 days (or overdue) that were not reminded today
  const { data: tasks, error } = await db.from("maintenance_tasks")
    .select("id, title, next_due_on, home_id, appliances(nickname, category, archived)")
    .eq("active", true).lte("next_due_on", in3)
    .or(`last_reminded_on.is.null,last_reminded_on.lt.${today}`);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const due = (tasks ?? []).filter((t) => !(t.appliances as { archived?: boolean } | null)?.archived);
  if (!due.length) return NextResponse.json({ tasks: 0, emails: 0 });

  // Members (with reminders on) of the homes involved
  const homeIds = [...new Set(due.map((t) => t.home_id))];
  const { data: members } = await db.from("home_members")
    .select("home_id, user_id, profiles!inner(email_reminders)")
    .in("home_id", homeIds).eq("profiles.email_reminders", true);

  const emails = new Map<string, string | null>();
  const byUser = new Map<string, { email: string; items: string[] }>();
  for (const m of members ?? []) {
    if (!emails.has(m.user_id)) {
      const { data } = await db.auth.admin.getUserById(m.user_id);
      emails.set(m.user_id, data.user?.email ?? null);
    }
    const email = emails.get(m.user_id);
    if (!email) continue;
    const entry = byUser.get(m.user_id) ?? { email, items: [] };
    for (const t of due.filter((x) => x.home_id === m.home_id)) {
      const a = t.appliances as { nickname?: string } | null;
      const when = t.next_due_on < today ? `overdue since ${formatDate(t.next_due_on)}` : `due ${formatDate(t.next_due_on)}`;
      entry.items.push(`${esc(t.title)}${a?.nickname ? ` · ${esc(a.nickname)}` : ""} (${when})`);
    }
    byUser.set(m.user_id, entry);
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM ?? "Repair Tracker <onboarding@resend.dev>";
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  let sent = 0;
  for (const { email, items } of byUser.values()) {
    const { error: sendError } = await resend.emails.send({
      from, to: email,
      subject: `${items.length} home maintenance task${items.length > 1 ? "s" : ""} due`,
      html: `<p>Coming up at home:</p><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>
<p><a href="${site}/maintenance">Open Repair Tracker</a> to mark them done.</p>
<p style="color:#64748b;font-size:12px">You get this because email reminders are on. Turn them off in <a href="${site}/settings">Settings</a>.</p>`,
    });
    if (sendError) console.error("reminder email failed", email.replace(/(.).*@/, "$1***@"), sendError.message);
    else sent++;
  }

  await db.from("maintenance_tasks").update({ last_reminded_on: today }).in("id", due.map((t) => t.id));
  return NextResponse.json({ tasks: due.length, emails: sent });
}
