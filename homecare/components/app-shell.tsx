"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import { cn } from "@/lib/format";
import { currentUser, homes } from "@/lib/mock-data";

type NavItem = { href: string; label: string; icon: IconName };
const sections: { title: string; items: NavItem[] }[] = [
  {
    title: "My home",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: "dashboard" },
      { href: "/ai", label: "AI assistant", icon: "sparkles" },
      { href: "/appliances", label: "Appliances", icon: "appliance" },
      { href: "/maintenance", label: "Maintenance", icon: "calendar" },
      { href: "/repairs", label: "Repairs", icon: "wrench" },
      { href: "/expenses", label: "Expenses", icon: "wallet" },
    ],
  },
  {
    title: "Parts",
    items: [
      { href: "/parts", label: "Find parts", icon: "search" },
      { href: "/suppliers", label: "Shops near me", icon: "map" },
      { href: "/requests", label: "Part requests", icon: "inbox" },
    ],
  },
  {
    title: "Other",
    items: [
      { href: "/supplier", label: "Supplier portal", icon: "store" },
      { href: "/admin", label: "Admin", icon: "shield" },
    ],
  },
];
const mobileTabs: NavItem[] = [
  { href: "/dashboard", label: "Home", icon: "dashboard" },
  { href: "/appliances", label: "Appliances", icon: "appliance" },
  { href: "/maintenance", label: "Tasks", icon: "calendar" },
  { href: "/parts", label: "Parts", icon: "search" },
  { href: "/suppliers", label: "Shops", icon: "map" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export function Logo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-slate-900">
      <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-white"><Icon name="home" className="size-4.5" /></span>
      HomeCare
    </Link>
  );
}

function Nav({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="space-y-6">
      {sections.map((s) => (
        <div key={s.title}>
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{s.title}</p>
          <ul className="mt-2 space-y-0.5">
            {s.items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link href={item.href} onClick={onNavigate}
                    className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                      active ? "bg-brand-50 text-brand-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")}
                    aria-current={active ? "page" : undefined}>
                    <Icon name={item.icon} className={cn("size-4.5", active ? "text-brand-700" : "text-slate-400")} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function UserCard() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
      <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-sm font-semibold text-brand-800">
        {currentUser.name.split(" ").map((p) => p[0]).join("")}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-slate-900">{currentUser.name}</p>
        <p className="truncate text-xs text-slate-500">{homes[0].name} · {homes[0].city}</p>
      </div>
      <Link href="/login" className="text-slate-400 hover:text-slate-700" aria-label="Sign out"><Icon name="logout" className="size-4" /></Link>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-slate-200 bg-white px-4 py-5 lg:flex">
        <div className="px-2"><Logo /></div>
        <div className="mt-8 flex-1 overflow-y-auto"><Nav pathname={pathname} /></div>
        <UserCard />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        <Logo />
        <button onClick={() => setOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label="Open menu">
          <Icon name="menu" />
        </button>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/30" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-72 flex-col bg-white px-4 py-5 shadow-xl">
            <div className="flex items-center justify-between px-2">
              <Logo />
              <button onClick={() => setOpen(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Close menu"><Icon name="x" /></button>
            </div>
            <div className="mt-6 flex-1 overflow-y-auto"><Nav pathname={pathname} onNavigate={() => setOpen(false)} /></div>
            <UserCard />
          </div>
        </div>
      )}

      <main className="px-4 pb-24 pt-6 sm:px-6 lg:ml-64 lg:px-10 lg:pb-12 lg:pt-10">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>

      {/* Mobile bottom tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-slate-200 bg-white lg:hidden">
        {mobileTabs.map((t) => {
          const active = isActive(pathname, t.href);
          return (
            <Link key={t.href} href={t.href} className={cn("flex flex-col items-center gap-1 py-2 text-[11px] font-medium", active ? "text-brand-700" : "text-slate-500")}>
              <Icon name={t.icon} className="size-5" />
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
