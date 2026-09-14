"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, LogOut, Menu, PhoneCall, Settings, Sparkles, X } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { signOut } from "@/lib/auth-client";

const navigation = [
  { href: "/dashboard", label: "Calls", icon: PhoneCall },
  { href: "/dashboard/receptionist", label: "Receptionist", icon: Sparkles },
  { href: "/dashboard/business", label: "Business details", icon: Building2 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardShell({ children, userName, workspaceName }: { children: React.ReactNode; userName: string; workspaceName: string }) {
  const pathname = usePathname();
  return (
    <div className="dashboard-frame">
      <input className="peer sr-only" id="dashboard-menu" type="checkbox" />
      <aside className="dashboard-nav peer-checked:translate-x-0">
        <div className="flex items-center justify-between"><BrandMark inverse /><label htmlFor="dashboard-menu" className="nav-icon lg:hidden"><X className="size-5" /></label></div>
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[.06] p-4"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#aaa9cd]">Workspace</p><p className="mt-2 truncate font-display text-lg font-bold text-white">{workspaceName}</p><p className="mt-1 flex items-center gap-1.5 text-xs text-[#b9b8d2]"><span className="live-dot" />AI ready</p></div>
        <nav className="mt-8 space-y-2">{navigation.map(({ href, label, icon: Icon }) => { const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href); return <Link key={href} href={href} className={`dashboard-nav-link ${active ? "is-active" : ""}`}><Icon className="size-[18px]" />{label}</Link>})}</nav>
        <div className="mt-auto border-t border-white/10 pt-5"><p className="truncate text-sm font-bold text-white">{userName}</p><button onClick={async () => { await signOut(); window.location.assign("/login"); }} className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#b9b8d2] hover:text-white"><LogOut className="size-4" />Sign out</button></div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="dashboard-mobile-header"><BrandMark /><label htmlFor="dashboard-menu" className="grid size-10 place-items-center rounded-2xl border border-[#d9dae2]"><Menu className="size-5" /></label></header>
        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}
