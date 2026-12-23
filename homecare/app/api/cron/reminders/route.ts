import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { SITE_URL } from "@/lib/seo";
import { formatDate } from "@/lib/format";

// Maintenance reminders. Vercel Cron calls this every hour (24 daily jobs in vercel.json) with
// "Authorization: Bearer $CRON_SECRET". Each run covers the homes where it is morning now, so everyone gets
// their email from about 8 a.m. their own time. The database marks tasks as reminded when it hands them out,
// so a repeated run sends nothing twice, and a missed run is made up for in the next two hours.
export const maxDuration = 60;
const BATCH = 500;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function GET(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`)
    return new NextResponse("Unauthorized", { status: 401 });

  const db = supabaseAdmin();
  // Active tasks due within 3 days (or overdue) that were not reminded today, in batches
  type Due = { task_id: string; home_id: string; title: string; nickname: string | null; next_due_on: string; today: string };
  const due: Due[] = [];
  for (let i = 0; i < 20; i++) {
    const { data, error } = await db.rpc("claim_due_reminders", { p_limit: BATCH });
    if (error) {
      console.error("claim_due_reminders failed", error);
      if (!due.length) return NextResponse.json({ error: error.message }, { status: 500 });
      break; // still send what was handed out
    }
    due.push(...(data as Due[]));
    if (data.length < BATCH) break;
  }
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
      const when = t.next_due_on < t.today ? `overdue since ${formatDate(t.next_due_on)}` : `due ${formatDate(t.next_due_on)}`;
      entry.items.push(`${esc(t.title)}${t.nickname ? ` · ${esc(t.nickname)}` : ""} (${when})`);
    }
    byUser.set(m.user_id, entry);
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.RESEND_FROM ?? "Repair Tracker <onboarding@resend.dev>";
  let sent = 0;
  for (const { email, items } of byUser.values()) {
    const { error: sendError } = await resend.emails.send({
      from, to: email,
      subject: `${items.length} home maintenance task${items.length > 1 ? "s" : ""} due`,
      html: `<p>Coming up at home:</p><ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>
<p><a href="${SITE_URL}/maintenance">Open Repair Tracker</a> to mark them done.</p>
<p style="color:#64748b;font-size:12px">You get this because email reminders are on. Turn them off in <a href="${SITE_URL}/settings">Settings</a>.</p>`,
    });
    if (sendError) console.error("reminder email failed", email.replace(/(.).*@/, "$1***@"), sendError.message);
    else sent++;
  }

  return NextResponse.json({ tasks: due.length, emails: sent });
}
