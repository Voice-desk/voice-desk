"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  LayoutDashboard,
  PhoneCall,
  BrainCircuit,
  Sliders,
  BarChart3,
  LogOut,
  ChevronDown,
  PhoneIncoming,
  Search,
  Building2,
  X,
  Bell,
  Radio,
  Clock,
  PhoneForwarded,
  Users,
  MessageSquare,
  Calendar,
  Layers,
  MapPin,
  Sparkles,
  Workflow,
  Mic,
  ShieldCheck,
  HelpCircle,
  Activity,
  CreditCard,
  Phone,
  Settings,
  Shield,
  FileText,
  PieChart,
  UserCheck,
  Award
} from "lucide-react";

import CommandPalette from "@/components/CommandPalette";
import LiveCallSimulatorWidget from "@/components/LiveCallSimulatorWidget";

export default function SignatureDashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [propertyDropdownOpen, setPropertyDropdownOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const [selectedProperty, setSelectedProperty] = useState({
    name: "Grand Meridian Oceanfront Resort",
    location: "Miami, FL",
    lines: "4 SIP Lines Active"
  });

  const properties = [
    { name: "Grand Meridian Oceanfront Resort", location: "Miami, FL", lines: "4 SIP Lines Active" },
    { name: "Danube Boutique Hotel", location: "Vienna, Austria", lines: "2 SIP Lines Active" },
    { name: "Cedar & Co Fine Dining", location: "Lagos, Nigeria", lines: "2 SIP Lines Active" }
  ];

  const handleConfirmLogout = () => {
    window.location.href = "/login";
  };

  return (
    <div className="framer-home min-h-screen bg-slate-50/90 text-slate-900 font-sans flex flex-col md:flex-row selection:bg-indigo-600 selection:text-white relative overflow-hidden">
      {/* Decorative Ambient Lighting Flare */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,color-mix(in_srgb,var(--tw-gradient-stops)),transparent)] from-indigo-200/50 via-purple-100/30 to-transparent -z-10" />

      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />
      <LiveCallSimulatorWidget />

      {/* ============================================================================
          LUXURY GLASSMORPHIC SIDEBAR NAVIGATION
          ============================================================================ */}
      <aside className="w-full md:w-64 bg-white/90 backdrop-blur-xl text-slate-700 flex-shrink-0 flex flex-col justify-between border-r border-slate-200/80 shadow-lg shadow-slate-200/20 z-20">
        <div>
          {/* Brand Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <a href="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-indigo-700 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 flex-shrink-0 group-hover:scale-105 transition-transform">
                <PhoneCall className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-base font-black tracking-tight text-slate-900 block leading-tight">
                  {SYSTEM_BRAND_CONFIG.name}
                </span>
                <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider block">
                  Hospitality Voice OS
                </span>
              </div>
            </a>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Sliders className="w-5 h-5 text-indigo-600" />}
            </button>
          </div>

          <div className={`${mobileMenuOpen ? "block" : "hidden md:block"}`}>
            {/* Property Selector Switcher Dropdown */}
            <div className="p-3.5 border-b border-slate-100 relative">
              <button
                onClick={() => setPropertyDropdownOpen(!propertyDropdownOpen)}
                className="w-full p-2.5 rounded-2xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200/80 text-left flex items-center justify-between transition-all"
              >
                <div className="flex items-center space-x-2.5 overflow-hidden">
                  <div className="w-7 h-7 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-xs shadow-xs">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-xs font-extrabold text-slate-900 block truncate">
                      {selectedProperty.name}
                    </span>
                    <span className="text-[10px] text-emerald-600 block font-mono font-bold">
                      ● {selectedProperty.lines}
                    </span>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0 ml-1" />
              </button>

              {/* Property Switcher Modal Menu */}
              {propertyDropdownOpen && (
                <div className="absolute left-3.5 right-3.5 top-16 bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-2xl py-2 z-50 text-xs space-y-1 backdrop-blur-xl">
                  <div className="px-3 py-1 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Switch Hospitality Property
                  </div>
                  {properties.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedProperty(p);
                        setPropertyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 transition-colors flex items-center justify-between rounded-xl mx-1 max-w-[calc(100%-8px)] ${
                        selectedProperty.name === p.name
                          ? "bg-indigo-950/80 text-indigo-300 font-bold border border-indigo-800/80"
                          : "text-slate-200 hover:bg-slate-800/80 hover:text-white"
                      }`}
                    >
                      <div>
                        <p className="font-bold text-xs">{p.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{p.location}</p>
                      </div>
                      {selectedProperty.name === p.name && (
                        <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-xs" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar Navigation Items */}
            <nav className="p-3 space-y-4 text-xs font-semibold">
              <div>
                <a
                  href="/dashboard"
                  className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-xl transition-all ${
                    pathname === "/dashboard"
                      ? "bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 text-white font-bold shadow-md shadow-indigo-500/20"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Command Center</span>
                </a>
              </div>

              {/* LIVE OPERATIONS */}
              <div className="space-y-1">
                <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Live Operations
                </div>
                <a
                  href="/dashboard/live"
                  className="flex items-center justify-between px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <Radio className="w-3.5 h-3.5 text-slate-400" />
                    <span>Live Calls</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                </a>

                <a
                  href="/dashboard/live?tab=queue"
                  className="flex items-center justify-between px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Call Queue</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                    4
                  </span>
                </a>

                <a
                  href="/dashboard/live?tab=callbacks"
                  className="flex items-center justify-between px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <PhoneForwarded className="w-3.5 h-3.5 text-slate-400" />
                    <span>Callbacks</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-600 border border-amber-200">
                    32
                  </span>
                </a>
              </div>

              {/* CUSTOMERS & REVENUE */}
              <div className="space-y-1">
                <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Customers &amp; Bookings
                </div>
                <a href="/dashboard/customers" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>Guest Directory</span>
                </a>
                <a href="/dashboard/reservations" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Reservations</span>
                </a>
                <a href="/dashboard/calls" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                  <span>Voice Transcripts</span>
                </a>
              </div>

              {/* AI FRONT DESK */}
              <div className="space-y-1">
                <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  AI Voice Console
                </div>
                <a href="/onboarding" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Onboarding Wizard</span>
                </a>
                <a href="/dashboard/ai" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <BrainCircuit className="w-3.5 h-3.5 text-slate-400" />
                  <span>AI Persona &amp; Voice</span>
                </a>
                <a href="/dashboard/knowledge" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                  <span>Knowledge Base FAQ</span>
                </a>
                <a href="/dashboard/escalation" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  <span>Escalation Rules</span>
                </a>
                <a href="/dashboard/outbound" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>Outbound Campaigns</span>
                </a>
              </div>

              {/* SETTINGS & ADMIN */}
              <div className="space-y-1">
                <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Admin &amp; Billing
                </div>
                <a href="/dashboard/billing" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                  <span>Billing &amp; Metering</span>
                </a>
                <a href="/dashboard/integrations" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Workflow className="w-3.5 h-3.5 text-slate-400" />
                  <span>PMS &amp; Integrations</span>
                </a>
                <a href="/dashboard/settings" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Settings className="w-3.5 h-3.5 text-slate-400" />
                  <span>Property Settings</span>
                </a>
              </div>
            </nav>
          </div>
        </div>

        {/* Sidebar Footer Profile */}
        <div className="p-3.5 border-t border-slate-100 bg-slate-50/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5 overflow-hidden">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-xs">
                EA
              </div>
              <div className="overflow-hidden">
                <span className="text-xs font-bold text-slate-900 block truncate">
                  Eleanor Adeyemi
                </span>
                <span className="text-[10px] text-slate-400 block truncate font-medium">
                  Owner · Grand Meridian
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

      {/* ============================================================================
          MAIN CONTENT CONTAINER
          ============================================================================ */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Controls Bar */}
        <header className="h-16 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          {/* Search Bar Trigger */}
          <div className="flex items-center space-x-4 flex-1 max-w-md">
            <div
              onClick={() => setIsCommandPaletteOpen(true)}
              className="relative w-full cursor-pointer group"
            >
              <Search className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors absolute left-3 top-2.5" />
              <input
                type="text"
                readOnly
                placeholder="Search calls, guests, reservations... (⌘K)"
                className="w-full pl-9 pr-10 py-1.5 rounded-xl border border-slate-700/60 text-xs text-slate-100 cursor-pointer focus:outline-none bg-slate-800/60 group-hover:bg-slate-800 group-hover:border-indigo-500 transition-all font-medium"
              />
              <span className="absolute right-3 top-2 text-[10px] font-mono text-slate-300 border border-slate-700 px-1.5 py-0.5 rounded bg-slate-800 shadow-2xs">
                ⌘K
              </span>
            </div>
          </div>

          {/* Right Controls Bar */}
          <div className="flex items-center space-x-3 ml-4">
            {/* Live SIP Line Status Badge */}
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-extrabold text-emerald-700 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>AI Receptionist Online</span>
            </div>

            {/* Notification Bell */}
            <button className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 relative">
              <Bell className="w-4.5 h-4.5" />
              <span className="w-2 h-2 rounded-full bg-indigo-600 absolute top-1.5 right-1.5" />
            </button>

            {/* Profile Avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
              EA
            </div>
          </div>
        </header>

        {/* Workspace Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 text-slate-100 w-full max-w-sm rounded-3xl border border-slate-800 shadow-2xl p-6 space-y-5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-950/80 text-rose-400 border border-rose-800/60 flex items-center justify-center mx-auto shadow-sm">
              <LogOut className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-extrabold text-slate-100">Sign Out?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                You will be signed out of your Voice Desk AI management session for <strong className="text-slate-100 font-bold">{selectedProperty.name}</strong>.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700/60 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLogout}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/30 transition-all"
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
