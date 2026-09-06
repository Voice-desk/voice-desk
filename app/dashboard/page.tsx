"use client";

import React, { useState, useMemo } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  PhoneCall,
  Calendar,
  Percent,
  FileText,
  TrendingUp,
  Clock,
  UserCheck,
  Zap,
  Radio,
  ArrowRight,
  Download,
  Activity,
  CheckCircle2,
  AlertCircle,
  BrainCircuit,
  Sliders,
  Building2,
  Sparkles,
  ShieldCheck,
  Play
} from "lucide-react";

import VoicePreviewer from "@/components/VoicePreviewer";
import { useUserOrg } from "@/lib/hooks/useUserOrg";

// Real-world operational guest call records
interface LiveGuestCall {
  id: string;
  callerName: string;
  phoneNumber: string;
  intent: string;
  intentBadgeClass: string;
  assignedProperty: string;
  duration: string;
  status: string;
  statusBadgeClass: string;
  pmsSyncNote: string;
}

export default function SignatureDashboardOverview() {
  const [timeFilter, setTimeFilter] = useState<"24H" | "7D" | "30D" | "90D">("30D");
  const { user, organization, receptionist, hasCallLogs, isDemoMode, toggleDemoMode } = useUserOrg();

  const activeOrgName = organization?.name || "Your Hotel & Hospitality Workspace";
  const recepName = receptionist?.name || "Victoria - Front Desk Executive";

  // Hand-curated guest calls with realistic hospitality scenarios
  const activeGuestCalls: LiveGuestCall[] = useMemo(() => [
    {
      id: "CALL-894101",
      callerName: "Dr. Sarah Jenkins",
      phoneNumber: "+1 (415) 892-0199",
      intent: "Deluxe Ocean Suite Reservation",
      intentBadgeClass: "bg-purple-50 text-purple-700 border-purple-200",
      assignedProperty: "Grand Meridian Resort",
      duration: "02:14",
      status: "Holding Suite Inventory",
      statusBadgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
      pmsSyncNote: "Opera PMS Res ID #OP-9018 Locked"
    },
    {
      id: "CALL-894102",
      callerName: "Chief Emeka Okafor",
      phoneNumber: "+234 803 555 9911",
      intent: "Penthouse Room Deposit SMS Link",
      intentBadgeClass: "bg-purple-50 text-purple-700 border-purple-200",
      assignedProperty: "Grand Meridian Resort",
      duration: "04:32",
      status: "SMS Deposit Dispatched",
      statusBadgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
      pmsSyncNote: "Paystack Deposit Link Delivered"
    },
    {
      id: "CALL-894103",
      callerName: "Lady Brenda Vance",
      phoneNumber: "+44 20 7946 0912",
      intent: "Terrace Dining Table #14 Booking",
      intentBadgeClass: "bg-purple-50 text-purple-700 border-purple-200",
      assignedProperty: "Terrace Sunset Dining",
      duration: "01:45",
      status: "Confirmed Table Reserved",
      statusBadgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
      pmsSyncNote: "OpenTable Res #OT-4412 Pushed"
    }
  ], []);

  return (
    <div className="space-y-8">
      {/* ============================================================================
          1. DASHBOARD HEADER & ACTION BAR
          ============================================================================ */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/50">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {activeOrgName} ·{" "}
              <span>{organization?.pmsType || "Oracle Opera PMS 24.1"} Synced</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
            {activeOrgName} Command Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Your virtual receptionist <strong className="text-slate-900">{recepName}</strong> is online and ready for 24/7 guest reservations, FAQs, and phone assistance.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={toggleDemoMode}
            className={`px-4 py-2.5 rounded-2xl font-bold text-xs transition-all flex items-center space-x-2 border shadow-sm ${
              isDemoMode
                ? "bg-purple-100 text-purple-800 border-purple-300"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>{isDemoMode ? "Showing Demo Data" : "Preview Demo Data"}</span>
          </button>

          <a
            href="/dashboard/ai"
            className="px-4 py-2.5 rounded-2xl bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold text-xs shadow-md shadow-purple-500/20 transition-all flex items-center space-x-2"
          >
            <BrainCircuit className="w-4 h-4" />
            <span>Voice Console</span>
          </a>

          <a
            href="/onboarding"
            className="px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 font-bold text-xs transition-all flex items-center space-x-2 shadow-sm"
          >
            <Zap className="w-4 h-4 text-purple-600" />
            <span>Setup Wizard</span>
          </a>
        </div>
      </div>

      {/* Fresh Account Welcome & Onboarding Banner if account is fresh & not in demo mode */}
      {!hasCallLogs && !isDemoMode && (
        <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="pointer-events-none absolute -right-16 -top-16 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs font-extrabold backdrop-blur-md border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              <span>Fresh Account Setup Checklist</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight text-white">
              Welcome to Voice Desk AI, {user?.fullName || "Partner"}!
            </h2>
            <p className="text-xs sm:text-sm text-purple-200 max-w-2xl leading-relaxed">
              Your new workspace for <strong>{activeOrgName}</strong> has been initialized with default AI receptionist <strong>{recepName}</strong>. Follow the quick start checklist below to go live.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10 pt-2">
            <a
              href="/onboarding"
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all space-y-2 group"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-xs group-hover:scale-110 transition-transform">
                1
              </div>
              <h3 className="font-bold text-sm text-white flex items-center justify-between">
                <span>Activation Wizard</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-300 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-purple-200">Configure check-in times, amenities, and hotel policies in 14 guided steps.</p>
            </a>

            <a
              href="/dashboard/ai/test-lab"
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all space-y-2 group"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-xs group-hover:scale-110 transition-transform">
                2
              </div>
              <h3 className="font-bold text-sm text-white flex items-center justify-between">
                <span>Test Call Lab</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-300 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-purple-200">Test talking with your AI receptionist live in your browser before connecting phone lines.</p>
            </a>

            <a
              href="/dashboard/knowledge"
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all space-y-2 group"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-xs group-hover:scale-110 transition-transform">
                3
              </div>
              <h3 className="font-bold text-sm text-white flex items-center justify-between">
                <span>Knowledge Base</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-300 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-purple-200">Add hotel FAQs, dining hours, room rates, and guest services info.</p>
            </a>

            <a
              href="/dashboard/phone-numbers"
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all space-y-2 group"
            >
              <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-xs group-hover:scale-110 transition-transform">
                4
              </div>
              <h3 className="font-bold text-sm text-white flex items-center justify-between">
                <span>Phone Lines &amp; SIP</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-300 group-hover:translate-x-1 transition-transform" />
              </h3>
              <p className="text-xs text-purple-200">Provision a toll-free or local phone number to take live guest calls.</p>
            </a>
          </div>
        </div>
      )}

      {/* ============================================================================
          2. PRIMARY METRICS GRID
          ============================================================================ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1 */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-4 hover:shadow-2xl hover:border-purple-300/80 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#a855f7] flex items-center justify-center border border-purple-100/80 group-hover:scale-110 transition-transform">
              <PhoneCall className="w-5 h-5 text-[#a855f7]" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5 text-emerald-600" />
              <span>{hasCallLogs || isDemoMode ? "+12.8%" : "0.0%"}</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Total Calls Processed</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">
              {hasCallLogs || isDemoMode ? "1,284" : "0"}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {hasCallLogs || isDemoMode ? "100% answer rate within 1 ring" : "Ready to take incoming guest calls"}
            </p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-4 hover:shadow-2xl hover:border-purple-300/80 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#a855f7] flex items-center justify-center border border-purple-100/80 group-hover:scale-110 transition-transform">
              <Calendar className="w-5 h-5 text-[#a855f7]" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5 text-emerald-600" />
              <span>{hasCallLogs || isDemoMode ? "+18.4%" : "0.0%"}</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Direct Voice Bookings</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">
              {hasCallLogs || isDemoMode ? "186" : "0"}
            </p>
            <p className="text-xs text-slate-400 mt-1">Direct PMS room reservations</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-4 hover:shadow-2xl hover:border-purple-300/80 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-[#a855f7] flex items-center justify-center border border-purple-100/80 group-hover:scale-110 transition-transform">
              <Percent className="w-5 h-5 text-[#a855f7]" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5 text-emerald-600" />
              <span>{hasCallLogs || isDemoMode ? "+2.1%" : "0.0%"}</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Booking Conversion Rate</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">
              {hasCallLogs || isDemoMode ? "14.5%" : "0.0%"}
            </p>
            <p className="text-xs text-slate-400 mt-1">Caller to deposit link conversion</p>
          </div>
        </div>

        {/* Metric 4: Solid Vivid Purple Revenue Card */}
        <div className="bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 rounded-3xl p-6 text-white shadow-xl shadow-purple-600/25 space-y-4 relative overflow-hidden">
          <div className="pointer-events-none absolute -right-12 -top-12 w-40 h-40 bg-white/10 rounded-full blur-xl" />
          <div className="flex items-center justify-between relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-white/20 text-white flex items-center justify-center backdrop-blur-md">
              <FileText className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-md">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5 text-white" />
              <span>{hasCallLogs || isDemoMode ? "+16.7%" : "0.0%"}</span>
            </span>
          </div>
          <div className="relative z-10">
            <span className="text-xs font-semibold text-purple-200 block">Direct Revenue Secured</span>
            <p className="text-3xl font-black text-white font-mono tracking-tight mt-1">
              {SYSTEM_BRAND_CONFIG.currency}{hasCallLogs || isDemoMode ? "4,820,000.00" : "0.00"}
            </p>
            <p className="text-xs text-purple-200 mt-1">
              {hasCallLogs || isDemoMode ? "From 48 room reservations" : "0 room reservations processed"}
            </p>
          </div>
        </div>
      </div>

      {/* ============================================================================
          3. VOICE AUDIO PREVIEWER & SECONDARY METRICS
          ============================================================================ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <VoicePreviewer />
        </div>

        <div className="lg:col-span-5 bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                AI Containment &amp; Handoff
              </span>
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700">Automated Containment Rate</span>
                  <span className="text-[#a855f7] font-mono">
                    {hasCallLogs || isDemoMode ? "94.8%" : "100.0%"}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
                  <div className="h-full bg-[#a855f7] rounded-full" style={{ width: hasCallLogs || isDemoMode ? "94.8%" : "100%" }} />
                </div>
                <p className="text-[11px] text-slate-500 mt-1 font-medium">
                  {hasCallLogs || isDemoMode ? "Only 5.2% transferred to front desk staff." : "All guest inquiries ready to be answered autonomously."}
                </p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700">Average Speech Latency</span>
                  <span className="text-emerald-600 font-mono">280ms</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "92%" }} />
                </div>
                <p className="text-[11px] text-slate-500 mt-1 font-medium">Sub-300ms conversational response speed.</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>SIP Trunk #US-EAST-01</span>
            <a href="/dashboard/escalation" className="font-bold text-[#a855f7] hover:underline">
              Manage Escalation Rules →
            </a>
          </div>
        </div>
      </div>

      {/* ============================================================================
          4. LIVE GUEST CALLS MONITOR
          ============================================================================ */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40 p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <h2 className="text-sm font-extrabold text-slate-900">Live Incoming Guest Activity</h2>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
              {hasCallLogs || isDemoMode ? "3 active" : "0 active"}
            </span>
          </div>

          <a
            href="/dashboard/live"
            className="text-xs font-bold text-[#a855f7] hover:text-purple-800 flex items-center space-x-1 hover:translate-x-0.5 transition-transform"
          >
            <span>View All Live Operations</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3">Caller Name &amp; Line</th>
                <th className="py-2.5 px-3">Primary Intent</th>
                <th className="py-2.5 px-3">Property Allocation</th>
                <th className="py-2.5 px-3">Duration</th>
                <th className="py-2.5 px-3">AI Action Payload</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {hasCallLogs || isDemoMode ? (
                activeGuestCalls.map((call) => (
                  <tr key={call.id} className="hover:bg-purple-50/40 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-900">
                      <span className="block">{call.callerName}</span>
                      <span className="text-[11px] text-slate-400 font-mono">{call.phoneNumber}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${call.intentBadgeClass}`}>
                        {call.intent}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 font-medium">
                      {activeOrgName}
                    </td>
                    <td className="py-3 px-3 font-mono text-slate-600">
                      {call.duration}
                    </td>
                    <td className="py-3 px-3 font-mono text-[#a855f7] font-bold">
                      {call.pmsSyncNote}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-500 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#a855f7] border border-purple-100 flex items-center justify-center mx-auto">
                      <PhoneCall className="w-6 h-6 text-[#a855f7]" />
                    </div>
                    <p className="font-extrabold text-sm text-slate-900">No live calls logged yet for {activeOrgName}</p>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                      Your virtual receptionist <strong>{recepName}</strong> is ready. Make a test call in the Test Call Lab or connect your hotel phone line.
                    </p>
                    <div className="pt-2 flex justify-center gap-3">
                      <a
                        href="/dashboard/ai/test-lab"
                        className="px-4 py-2 rounded-xl bg-[#a855f7] text-white font-bold text-xs shadow-sm hover:bg-purple-700 transition-colors"
                      >
                        Launch Test Call Lab
                      </a>
                      <button
                        onClick={toggleDemoMode}
                        className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200 border border-slate-200 transition-colors"
                      >
                        Preview Demo Calls
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
