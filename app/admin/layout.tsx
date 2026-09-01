"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  ShieldCheck,
  Building2,
  PhoneCall,
  Activity,
  CreditCard,
  Key,
  LogOut,
  Search,
  ChevronDown,
  Server,
  Zap,
  Globe,
  Bell
} from "lucide-react";

export default function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const menuItems = [
    {
      href: "/admin",
      label: "Platform Overview",
      icon: Activity
    },
    {
      href: "/admin/properties",
      label: "Tenant Properties",
      icon: Building2,
      badge: "142 Active"
    },
    {
      href: "/admin/network",
      label: "Global Voice Network",
      icon: Globe,
      badge: "Sub-300ms"
    },
    {
      href: "/admin/billing",
      label: "Platform Billing & MRR",
      icon: CreditCard
    },
    {
      href: "/admin/system",
      label: "System & API Keys",
      icon: Key
    }
  ];

  const handleConfirmLogout = () => {
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col md:flex-row selection:bg-indigo-600 selection:text-white">
      {/* Super-Admin Sidebar */}
      <aside className="w-full md:w-64 bg-slate-950 text-slate-100 flex-shrink-0 flex flex-col justify-between border-r border-slate-800">
        <div>
          {/* Logo Bar */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <a href="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-base font-extrabold tracking-tight text-white block leading-tight">
                  {SYSTEM_BRAND_CONFIG.name}
                </span>
                <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-wider">
                  Super-Admin Console
                </span>
              </div>
            </a>
          </div>

          {/* Platform Node Badge */}
          <div className="p-3.5 border-b border-slate-800/80">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center space-x-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
              <div className="overflow-hidden">
                <span className="text-xs font-bold text-slate-200 block truncate">
                  Global Neural Grid
                </span>
                <span className="text-[10px] text-emerald-400 block font-mono">
                  99.99% SLA Uptime Healthy
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1">
            <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Platform Administration
            </div>

            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-indigo-800 text-indigo-100"
                          : "bg-slate-900 text-slate-400 border border-slate-800"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3.5 border-t border-slate-800 space-y-2.5">
          <a
            href="/dashboard"
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:bg-slate-900 transition-colors border border-indigo-950"
          >
            <span>Property Manager View</span>
            <Building2 className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Super-Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200/90 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center space-x-4 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search properties, tenant IDs, SIP trunks... (⌘K)"
                className="w-full pl-9 pr-10 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-600 bg-slate-50"
              />
              <span className="absolute right-3 top-2 text-[10px] font-mono text-slate-400 border border-slate-200 px-1.5 py-0.5 rounded bg-white">
                ⌘K
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3 ml-4">
            <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs text-indigo-700 font-semibold">
              <Server className="w-3.5 h-3.5 text-indigo-600" />
              <span>Cluster: US-EAST-01</span>
            </div>

            {/* Super-Admin User Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center space-x-2.5 border-l border-slate-200 pl-3 focus:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                  SA
                </div>
                <div className="hidden sm:block text-left">
                  <span className="text-xs font-bold text-slate-900 block leading-tight">
                    Super-Admin Root
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 font-medium">
                    root@voicedesk.ai
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 top-11 w-48 bg-white rounded-2xl border border-slate-200 shadow-xl py-1.5 z-40 text-xs">
                  <a href="/admin/system" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 font-medium">
                    API Keys & Tokens
                  </a>
                  <a href="/admin/billing" className="block px-4 py-2 text-slate-700 hover:bg-slate-50 font-medium">
                    Platform Revenue
                  </a>
                  <div className="border-t border-slate-100 my-1" />
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      setShowLogoutModal(true);
                    }}
                    className="w-full text-left px-4 py-2 text-rose-600 hover:bg-rose-50 font-semibold flex items-center space-x-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content View */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white text-slate-900 w-full max-w-sm rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center mx-auto">
              <LogOut className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Sign Out of Super-Admin?</h3>
              <p className="text-xs text-slate-500">
                You will exit the platform administrator console.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLogout}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md shadow-rose-500/20"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
