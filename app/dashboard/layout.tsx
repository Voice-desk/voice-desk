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

import NotificationCenterModal from "@/components/NotificationCenterModal";
import CommandPalette from "@/components/CommandPalette";
import LiveCallSimulatorWidget from "@/components/LiveCallSimulatorWidget";
import { createClient } from "@/lib/supabase/client";
import { useUserOrg } from "@/lib/hooks/useUserOrg";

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
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const supabase = createClient();
  const { user, organization } = useUserOrg();

  const activeOrgName = organization?.name || "My Organization";
  const userDisplayName = user?.fullName || "Account Owner";
  const userInitials = user?.initials || "AO";
  const userRole = user?.role || "Owner";

  const [selectedProperty, setSelectedProperty] = useState({
    name: activeOrgName,
    location: organization?.location || "Miami, FL",
    lines: `${organization?.sipLinesActive || 4} SIP Lines Active`
  });

  // Keep selected property updated if organization changes
  React.useEffect(() => {
    if (organization?.name) {
      setSelectedProperty({
        name: organization.name,
        location: organization.location || "Miami, FL",
        lines: `${organization.sipLinesActive || 4} SIP Lines Active`
      });
    }
  }, [organization]);

  const properties = [
    { name: activeOrgName, location: organization?.location || "Miami, FL", lines: `${organization?.sipLinesActive || 4} SIP Lines Active` },
    { name: "Danube Boutique Hotel", location: "Vienna, Austria", lines: "2 SIP Lines Active" },
    { name: "Cedar & Co Fine Dining", location: "Lagos, Nigeria", lines: "2 SIP Lines Active" }
  ];

  const handleConfirmLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error("Signout error:", e);
    }
    window.location.href = "/login";
  };

  return (
    <div className="dashboard-shell min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col md:flex-row selection:bg-[#a855f7] selection:text-white relative overflow-hidden">
      {/* Decorative Ambient Lighting Flare */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,color-mix(in_srgb,var(--tw-gradient-stops)),transparent)] from-purple-200/50 via-purple-100/30 to-transparent -z-10" />

      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />
      <LiveCallSimulatorWidget />
      <NotificationCenterModal isOpen={isNotificationOpen} onClose={() => setIsNotificationOpen(false)} />

      {/* ============================================================================
          LUXURY SIDEBAR NAVIGATION
          ============================================================================ */}
      <aside className="dashboard-sidebar w-full md:w-64 bg-white text-slate-700 flex-shrink-0 flex flex-col justify-between border-r border-slate-200/80 shadow-sm z-20">
        <div>
          {/* Brand Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <a href="/" className="flex items-center space-x-3 group">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#a855f7] via-purple-600 to-purple-700 text-white flex items-center justify-center shadow-md shadow-purple-500/20 flex-shrink-0 group-hover:scale-105 transition-transform">
                <PhoneCall className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-base font-black tracking-tight text-slate-900 block leading-tight">
                  {SYSTEM_BRAND_CONFIG.name}
                </span>
                <span className="text-[10px] text-[#a855f7] font-bold uppercase tracking-wider block">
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
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Sliders className="w-5 h-5 text-[#a855f7]" />}
            </button>
          </div>

          <div className={`${mobileMenuOpen ? "block" : "hidden md:block"}`}>
            {/* Property Selector Switcher Dropdown */}
            <div className="p-3.5 border-b border-slate-100 relative">
              <button
                onClick={() => setPropertyDropdownOpen(!propertyDropdownOpen)}
                className="w-full p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left flex items-center justify-between transition-all"
              >
                <div className="flex items-center space-x-2.5 overflow-hidden">
                  <div className="w-7 h-7 rounded-xl bg-[#a855f7] text-white flex items-center justify-center flex-shrink-0 font-bold text-xs shadow-xs">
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
                <div className="absolute left-3.5 right-3.5 top-16 bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl py-2 z-50 text-xs space-y-1">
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
                      className={`w-full text-left px-3 py-2 hover:bg-slate-50 transition-colors flex items-center justify-between ${
                        selectedProperty.name === p.name ? "bg-purple-50 font-bold text-purple-700" : "text-slate-700"
                      }`}
                    >
                      <div>
                        <p className="font-bold text-xs">{p.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{p.location}</p>
                      </div>
                      {selectedProperty.name === p.name && (
                        <span className="w-2 h-2 rounded-full bg-[#a855f7]" />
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
                      ? "bg-gradient-to-r from-[#a855f7] via-purple-600 to-purple-700 text-white font-bold shadow-md shadow-purple-500/20"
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

              {/* VOICE CONSOLE & INTELLIGENCE */}
              <div className="space-y-1">
                <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Voice Console &amp; Intelligence
                </div>
                <a href="/onboarding" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-[#a855f7] hover:bg-purple-50 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#a855f7]" />
                  <span>Activation Wizard</span>
                </a>
                <a href="/dashboard/ai/test-lab" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-purple-700 hover:bg-purple-50 font-bold">
                  <Mic className="w-3.5 h-3.5 text-purple-600" />
                  <span>Real-Time Test Call Lab</span>
                </a>
                <a href="/dashboard/flows" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Workflow className="w-3.5 h-3.5 text-slate-400" />
                  <span>Conversation Flow Builder</span>
                </a>
                <a href="/dashboard/ai" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <BrainCircuit className="w-3.5 h-3.5 text-slate-400" />
                  <span>AI Persona &amp; Voice</span>
                </a>
                <a href="/dashboard/knowledge" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Sparkles className="w-3.5 h-3.5 text-slate-400" />
                  <span>Knowledge Base RAG</span>
                </a>
                <a href="/dashboard/escalation" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  <span>Escalation Rules</span>
                </a>
                <a href="/dashboard/analytics" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-bold">
                  <BarChart3 className="w-3.5 h-3.5 text-purple-600" />
                  <span>Analytics &amp; Intelligence</span>
                </a>
              </div>

              {/* PROPERTY CONFIG & CHANNELS */}
              <div className="space-y-1">
                <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Property Config &amp; Channels
                </div>
                <a href="/dashboard/phone-numbers" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>Phone Lines &amp; SIP</span>
                </a>
                <a href="/dashboard/integrations" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <Workflow className="w-3.5 h-3.5 text-slate-400" />
                  <span>PMS &amp; Integrations</span>
                </a>
                <a href="/dashboard/billing" className="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900">
                  <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                  <span>Billing &amp; Metering</span>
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
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#a855f7] to-purple-700 text-white font-black text-xs flex items-center justify-center flex-shrink-0 shadow-xs">
                {userInitials}
              </div>
              <div className="overflow-hidden">
                <span className="text-xs font-bold text-slate-900 block truncate">
                  {userDisplayName}
                </span>
                <span className="text-[10px] text-slate-400 block truncate font-medium capitalize">
                  {userRole} · {activeOrgName}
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
        <header className="dashboard-header h-16 bg-white border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
          {/* Search Bar Trigger */}
          <div className="flex items-center space-x-4 flex-1 max-w-md">
            <div
              onClick={() => setIsCommandPaletteOpen(true)}
              className="relative w-full cursor-pointer group"
            >
              <Search className="w-4 h-4 text-slate-400 group-hover:text-[#a855f7] transition-colors absolute left-3 top-2.5" />
              <input
                type="text"
                readOnly
                placeholder="Search calls, guests, reservations... (⌘K)"
                className="w-full pl-9 pr-10 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-900 cursor-pointer focus:outline-none bg-slate-50/70 group-hover:bg-white group-hover:border-purple-300 transition-all font-medium"
              />
              <span className="absolute right-3 top-2 text-[10px] font-mono text-slate-400 border border-slate-200 px-1.5 py-0.5 rounded bg-white shadow-2xs">
                ⌘K
              </span>
            </div>
          </div>

          {/* Right Controls Bar */}
          <div className="flex items-center space-x-3 ml-4">
            {/* Live SIP Line Status Badge */}
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-700 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>AI Receptionist Online</span>
            </div>

            {/* Notification Bell */}
            <button
              onClick={() => setIsNotificationOpen(true)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 relative transition-colors"
              title="Open Notification Center"
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="w-2 h-2 rounded-full bg-[#a855f7] absolute top-1.5 right-1.5" />
            </button>

            {/* Profile Avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#a855f7] to-purple-700 text-white font-black text-xs flex items-center justify-center shadow-xs" title={userDisplayName}>
              {userInitials}
            </div>
          </div>
        </header>

        {/* Workspace Content */}
        <main className="dashboard-main flex-1 p-4 sm:p-8 overflow-y-auto">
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
              <h3 className="text-lg font-extrabold text-slate-900">Sign Out?</h3>
              <p className="text-xs text-slate-500">
                You will be signed out of your Voice Desk AI management session for {selectedProperty.name}.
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
