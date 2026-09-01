"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  PhoneCall,
  BrainCircuit,
  Sliders,
  BarChart3,
  LogOut,
  Building2,
  ChevronDown,
  Sparkles,
  PhoneIncoming,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Bell,
  User
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [propertyDropdownOpen, setPropertyDropdownOpen] = useState(false);

  const menuItems = [
    {
      href: "/dashboard/logs",
      label: "Real-Time Call Logs",
      icon: BarChart3,
      badge: "Live"
    },
    {
      href: "/dashboard/receptionist",
      label: "AI Voice Console",
      icon: BrainCircuit,
      badge: "v4.5"
    },
    {
      href: "/dashboard/settings",
      label: "Workspace Settings",
      icon: Sliders
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col md:flex-row selection:bg-indigo-600 selection:text-white">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-950 text-white flex-shrink-0 flex flex-col justify-between border-r border-slate-800">
        <div>
          {/* Logo Bar */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <a href="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
                <PhoneCall className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight text-white block leading-none">
                  {SYSTEM_BRAND_CONFIG.name}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Console Portal</span>
              </div>
            </a>
          </div>

          {/* Property Selector Switcher */}
          <div className="p-4 border-b border-slate-800/80">
            <div className="relative">
              <button
                onClick={() => setPropertyDropdownOpen(!propertyDropdownOpen)}
                className="w-full p-3 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-left flex items-center justify-between transition-all"
              >
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                    GP
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-xs font-bold text-slate-200 block truncate">
                      Grand Azure Resort
                    </span>
                    <span className="text-[10px] text-emerald-400 block font-mono">
                      ● 4 SIP Lines Active
                    </span>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0 ml-1" />
              </button>
            </div>
          </div>

          {/* Main Navigation Items */}
          <nav className="p-4 space-y-1.5">
            <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Operations & AI Console
            </div>

            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-indigo-800 text-indigo-200"
                          : "bg-slate-800 text-slate-400"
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
        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center space-x-3">
            <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
              <Zap className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-200 block">
                Gateway Node #US-E1
              </span>
              <span className="text-[10px] text-slate-400">99.99% Uptime SLA</span>
            </div>
          </div>

          <a
            href="/"
            className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Return to Main Site</span>
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </div>
            <span className="text-xs font-bold text-slate-700">
              Live Neural Gateway Connected
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="/demo"
              className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 transition-colors flex items-center space-x-1.5"
            >
              <PhoneIncoming className="w-3.5 h-3.5 text-indigo-600" />
              <span>Test Call Simulator</span>
            </a>

            <div className="flex items-center space-x-3 border-l border-slate-200 pl-4">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
                AD
              </div>
              <div className="hidden sm:block">
                <span className="text-xs font-bold text-slate-900 block leading-tight">
                  Admin Account
                </span>
                <span className="text-[10px] text-slate-500 font-medium">
                  admin@voicedesk.ai
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content View */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
