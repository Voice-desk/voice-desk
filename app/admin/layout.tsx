"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  ShieldAlert,
  LayoutDashboard,
  Building2,
  Radio,
  CreditCard,
  KeyRound,
  LogOut,
  ChevronDown,
  Bell,
  Search,
  CheckCircle2,
  TrendingUp,
  Activity,
  Globe,
  Sliders,
  ShieldCheck,
  Users,
  MessageSquare,
  Sparkles,
  PhoneCall,
  Settings,
  Megaphone,
  X
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function SignatureSuperAdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const supabase = createClient();

  // Standalone login page (no sidebar shell)
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleConfirmLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error("Signout error:", e);
    }
    window.location.href = "/admin/login";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col md:flex-row selection:bg-[#a855f7] selection:text-white relative overflow-hidden">
      {/* Decorative Ambient Lighting Flare */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,color-mix(in_srgb,var(--tw-gradient-stops)),transparent)] from-purple-200/50 via-purple-100/30 to-transparent -z-10" />

      {/* ============================================================================
          SIGNATURE LUXURY SIDEBAR NAVIGATION
          ============================================================================ */}
      <aside className="w-full md:w-64 bg-white text-slate-700 flex-shrink-0 flex flex-col justify-between border-r border-slate-200/80 shadow-sm z-20">
        <div>
          {/* Super Admin Brand Badge Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <a href="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#a855f7] via-purple-600 to-purple-700 text-white flex items-center justify-center shadow-md shadow-purple-500/20 flex-shrink-0 group-hover:scale-105 transition-transform">
                <ShieldAlert className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-base font-black tracking-tight text-slate-900 block leading-tight">
                  {SYSTEM_BRAND_CONFIG.name}
                </span>
                <span className="text-[10px] text-[#a855f7] font-bold uppercase tracking-wider block">
                  Super-Admin Governance
                </span>
              </div>
            </a>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Sliders className="w-5 h-5 text-[#a855f7]" />}
            </button>
          </div>

          <div className={`${mobileMenuOpen ? "block" : "hidden md:block"}`}>
            {/* Platform Status Banner */}
            <div className="p-3.5 border-b border-slate-100 bg-slate-50/60">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-500 font-medium">Platform NOC Status</span>
                <span className="text-emerald-700 font-mono font-bold text-[11px] flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping mr-1" />
                  99.99% Uptime
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: "99.99%" }} />
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="p-3 space-y-1.5 text-xs font-semibold">
              <a
                href="/admin"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Platform Overview</span>
              </a>

              <a
                href="/admin/properties"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin/properties"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Tenant Overrides (142)</span>
              </a>

              <a
                href="/admin/users"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin/users"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Global User Governance</span>
              </a>

              <a
                href="/admin/calls"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin/calls"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Global Voice Logs</span>
              </a>

              <a
                href="/admin/knowledge"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin/knowledge"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Master Knowledge Index</span>
              </a>

              <a
                href="/admin/network"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin/network"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Radio className="w-4 h-4" />
                <span>Voice Network NOC</span>
              </a>

              <a
                href="/admin/billing"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin/billing"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Stripe MRR &amp; Billing</span>
              </a>

              <a
                href="/admin/system"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin/system"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <KeyRound className="w-4 h-4" />
                <span>System &amp; API Keys</span>
              </a>

              <a
                href="/admin/settings"
                className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                  pathname === "/admin/settings"
                    ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Megaphone className="w-4 h-4 text-[#a855f7]" />
                <span>Frontend CMS &amp; Banners</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Executive Profile Footer */}
        <div className="p-3.5 border-t border-slate-100 bg-slate-50/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#a855f7] to-purple-700 text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-xs">
                SA
              </div>
              <div className="overflow-hidden">
                <span className="text-xs font-bold text-slate-900 block truncate">
                  Super Admin
                </span>
                <span className="text-[10px] text-slate-400 block truncate font-mono">
                  admin@voicedesk.ai
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowLogoutModal(true)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-200/60 transition-colors"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center space-x-3 text-xs">
            <span className="px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-purple-700 font-mono font-bold">
              MRR: $48,250.00 / mo
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="hidden sm:inline text-slate-600 font-mono font-semibold">142 Active Properties</span>
          </div>

          <div className="flex items-center space-x-3">
            <a
              href="/dashboard"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-900 text-white font-bold text-xs shadow-md shadow-purple-500/20 transition-all flex items-center space-x-1.5 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Impersonate Tenant Console →</span>
            </a>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white text-slate-900 w-full max-w-sm rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#a855f7] border border-purple-100 flex items-center justify-center mx-auto">
              <LogOut className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-slate-900">Sign Out of Super-Admin?</h3>
              <p className="text-xs text-slate-500">
                You will exit master platform operations session.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLogout}
                className="flex-1 py-2.5 rounded-xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 transition-all"
              >
                Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
