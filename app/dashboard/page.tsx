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

  // Hand-curated guest calls with realistic hospitality scenarios
  const activeGuestCalls: LiveGuestCall[] = useMemo(() => [
    {
      id: "CALL-894101",
      callerName: "Dr. Sarah Jenkins",
      phoneNumber: "+1 (415) 892-0199",
      intent: "Deluxe Ocean Suite Reservation",
      intentBadgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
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
      intentBadgeClass: "bg-blue-50 text-blue-700 border-blue-200",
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
      status: "Table Confirmed",
      statusBadgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
      pmsSyncNote: "OpenTable Concierge Synced"
    }
  ], []);

  return (
    <div className="space-y-8">
      {/* ============================================================================
          1. PROPERTY OPERATIONS HERO BANNER
          ============================================================================ */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200">
              Grand Meridian Resort &amp; Spa — Property #GA-8942
            </span>
            <span className="flex items-center space-x-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Oracle Opera PMS 24.1 Synced</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
            Operations Command Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Your virtual receptionist Victoria handled <strong className="text-slate-900">1,482 guest calls</strong> this month with 0 missed inquiries and instant room inventory locking.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/dashboard/ai"
            className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center space-x-2"
          >
            <BrainCircuit className="w-4 h-4" />
            <span>Voice Console</span>
          </a>

          <a
            href="/dashboard/knowledge"
            className="px-4 py-2.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-100 border border-slate-700/60 font-bold text-xs transition-all flex items-center space-x-2 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Knowledge Base</span>
          </a>

          <button className="p-2.5 rounded-2xl border border-slate-700/60 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-bold text-xs shadow-sm transition-colors" title="Export CSV Report">
            <Download className="w-4 h-4 text-slate-300" />
          </button>
        </div>
      </div>

      {/* ============================================================================
          2. PRIMARY METRICS GRID
          ============================================================================ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1 */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-4 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100/80 group-hover:scale-110 transition-transform">
              <PhoneCall className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5 text-emerald-600" />
              <span>+12.8%</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Total Calls Processed (30d)</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">1,284</p>
            <p className="text-xs text-slate-400 mt-1">100% answer rate within 1 ring</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-4 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100/80 group-hover:scale-110 transition-transform">
              <Calendar className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5 text-emerald-600" />
              <span>+18.4%</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Direct Voice Bookings</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">186</p>
            <p className="text-xs text-slate-400 mt-1">Direct Opera PMS reservations</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-4 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300 group">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100/80 group-hover:scale-110 transition-transform">
              <Percent className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5 text-emerald-600" />
              <span>+2.1%</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Booking Conversion Rate</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">14.5%</p>
            <p className="text-xs text-slate-400 mt-1">Caller to deposit link conversion</p>
          </div>
        </div>

        {/* Metric 4: Solid Sapphire Revenue Card */}
        <div className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-blue-800 rounded-3xl p-6 text-white shadow-xl shadow-indigo-600/25 space-y-4 relative overflow-hidden">
          <div className="pointer-events-none absolute -right-12 -top-12 w-40 h-40 bg-white/10 rounded-full blur-xl" />
          <div className="flex items-center justify-between relative z-10">
            <div className="w-10 h-10 rounded-2xl bg-white/20 text-white flex items-center justify-center backdrop-blur-md">
              <FileText className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-md">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5 text-white" />
              <span>+16.7%</span>
            </span>
          </div>
          <div className="relative z-10">
            <span className="text-xs font-semibold text-indigo-200 block">Direct Revenue Secured</span>
            <p className="text-3xl font-black text-white font-mono tracking-tight mt-1">
              {SYSTEM_BRAND_CONFIG.currency}4,820,000.00
            </p>
            <p className="text-xs text-indigo-200 mt-1">From 48 room reservations</p>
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
                  <span className="text-indigo-600 font-mono">94.8%</span>
                </div>
                <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: "94.8%" }} />
                </div>
                <p className="text-[11px] text-slate-300 mt-1 font-medium">Only 5.2% transferred to front desk staff.</p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-slate-700">Average Speech Latency</span>
                  <span className="text-emerald-500 font-mono">280ms</span>
                </div>
                <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "92%" }} />
                </div>
                <p className="text-[11px] text-slate-300 mt-1 font-medium">Sub-300ms conversational response speed.</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>SIP Trunk #US-EAST-01</span>
            <a href="/dashboard/escalation" className="font-bold text-indigo-600 hover:underline">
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
              3 active
            </span>
          </div>

          <a
            href="/dashboard/live"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1 hover:translate-x-0.5 transition-transform"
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
              {activeGuestCalls.map((call) => (
                <tr key={call.id} className="hover:bg-indigo-50/30 transition-colors">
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
                    {call.assignedProperty}
                  </td>
                  <td className="py-3 px-3 font-mono text-slate-600">
                    {call.duration}
                  </td>
                  <td className="py-3 px-3 font-mono text-indigo-600 font-bold">
                    {call.pmsSyncNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
