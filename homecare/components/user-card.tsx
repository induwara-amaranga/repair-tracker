import Link from "next/link";
import { Icon } from "./icons";
import { getSession, getUser } from "@/lib/data";
import { ButtonLink } from "./ui";

/** Signed-in user's card in the sidebar, or a sign-in button. Streams in (it reads the session cookie). */
export async function UserCard() {
  if (!(await getUser())) {
    return (
      <div className="rounded-lg border border-slate-200 p-3">
        <p className="text-xs text-slate-500">Sign in to save your results and get reminders.</p>
        <ButtonLink href="/login?next=/ai" className="mt-2 w-full">Sign in</ButtonLink>
      </div>
    );
  }
  const { displayName, home, profile } = await getSession();
  const initials = displayName.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="space-y-2">
      {profile.role === "admin" && (
        <Link href="/admin" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">
          <Icon name="shield" className="size-4.5 text-slate-400" />Admin
        </Link>
      )}
      <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
        <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-800">{initials}</span>
        <Link href="/settings" className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-slate-900">{displayName}</p>
          <p className="truncate text-xs text-slate-500">{home.name}{home.city ? ` · ${home.city}` : ""}</p>
        </Link>
        <form action="/auth/signout" method="post">
          <button className="text-slate-400 hover:text-slate-700" aria-label="Sign out" title="Sign out"><Icon name="logout" className="size-4" /></button>
        </form>
      </div>
    </div>
  );
}

export function UserCardSkeleton() {
  return <div className="h-16 animate-pulse rounded-lg bg-slate-100" />;
}
