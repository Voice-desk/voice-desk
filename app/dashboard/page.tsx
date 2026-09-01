"use client";

import React from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  PhoneCall,
  BrainCircuit,
  Sliders,
  BarChart3,
  DollarSign,
  Zap,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  PhoneIncoming,
  Bot,
  User,
  Sparkles,
  ChevronRight,
  Activity,
  Layers,
  Building2,
  Calendar,
  CreditCard
} from "lucide-react";

export default function DashboardOverviewPage() {
  const recentCalls = [
    {
      token: "#TRK-9842-AX",
      caller: "Dr. Sarah Jenkins",
      room: "Deluxe Ocean Suite #402",
      type: "Room Booking",
      value: "$1,250.00",
      time: "2 mins ago",
      status: "Deposit Sent",
      statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200"
    },
    {
      token: "#TRK-9841-BZ",
      caller: "Chief Emeka Okafor",
      room: "Penthouse Suite #1201",
      type: "Outage Bypassed",
      value: "$750.00",
      time: "14 mins ago",
      status: "Grid Bypassed",
      statusColor: "bg-amber-50 text-amber-700 border-amber-200"
    },
    {
      token: "#TRK-9840-CY",
      caller: "Mrs. Brenda Vance",
      room: "Terrace Dining Table #14",
      type: "Table Reservation",
      value: "$340.00",
      time: "32 mins ago",
      status: "Confirmed",
      statusColor: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      token: "#TRK-9839-DX",
      caller: "Marcus Sterling",
      room: "General Concierge",
      type: "Pool Hours Inquiry",
      value: "$0.00",
      time: "1 hour ago",
      status: "Answered",
      statusColor: "bg-slate-100 text-slate-700 border-slate-200"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200">
              Grand Azure Resort & Spa — Property #GA-8942
            </span>
            <span className="flex items-center space-x-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>AI Receptionist Online</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Operations Command Center
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Your automated receptionist Victoria answered <strong className="text-slate-900">1,482 guest calls</strong> this month with 0 missed inquiries and instant Opera PMS inventory lookup.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/demo"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center space-x-2"
          >
            <PhoneIncoming className="w-4 h-4" />
            <span>Test Call Line</span>
          </a>
          <a
            href="/dashboard/receptionist"
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs transition-all flex items-center space-x-2"
          >
            <Sliders className="w-4 h-4 text-indigo-600" />
            <span>Voice Voice Settings</span>
          </a>
        </div>
      </div>

      {/* KPI Metrics Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Calls Handled (30d)</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <PhoneCall className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <p className="text-3xl font-black font-mono text-slate-900">1,482</p>
              <span className="text-xs font-bold text-emerald-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" />
                +24.5%
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">100% answer rate within 1 ring</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Direct Revenue Secured</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <p className="text-3xl font-black font-mono text-slate-900">
                {SYSTEM_BRAND_CONFIG.currency}48,250
              </p>
            </div>
            <p className="text-xs text-slate-500 mt-1">From 48 direct voice reservations</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Avg Response Latency</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Zap className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <p className="text-3xl font-black font-mono text-slate-900">280ms</p>
              <span className="text-xs font-bold text-blue-600 font-mono">Ultra-Fast</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Sub-300ms natural conversational speed</p>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">AI Resolution Rate</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <p className="text-3xl font-black font-mono text-slate-900">94.8%</p>
            </div>
            <p className="text-xs text-slate-500 mt-1">Only 5.2% escalated to human staff</p>
          </div>
        </div>
      </section>

      {/* Quick Navigation Command Cards Hub */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Console Management Modules</h2>
          <span className="text-xs text-slate-500">Operational shortcuts</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Call Logs */}
          <a
            href="/dashboard/logs"
            className="group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Call Analytics & Transcripts
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Inspect word-for-word voice transcripts, guest sentiment scores, and SMS payment deposit links.
              </p>
            </div>
            <div className="flex items-center space-x-1 text-xs font-bold text-indigo-600 pt-2 border-t border-slate-100">
              <span>View Call Audit Logs</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          {/* Card 2: AI Voice Console */}
          <a
            href="/dashboard/receptionist"
            className="group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                AI Receptionist Voice Console
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tune TTS voice model, West African accent comprehension, persona greetings, and policy guardrails.
              </p>
            </div>
            <div className="flex items-center space-x-1 text-xs font-bold text-indigo-600 pt-2 border-t border-slate-100">
              <span>Configure AI Persona</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>

          {/* Card 3: Workspace Settings */}
          <a
            href="/dashboard/settings"
            className="group bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-indigo-300 transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Property Rates & Telephony
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Manage room rates, dining tasting menu prices, 24/7 operational hours, and connected Twilio SIP line.
              </p>
            </div>
            <div className="flex items-center space-x-1 text-xs font-bold text-indigo-600 pt-2 border-t border-slate-100">
              <span>Manage Property Rates</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </a>
        </div>
      </section>

      {/* Live Recent Activity Feed & Infrastructure Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Activity Table */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Incoming Guest Activity</h3>
              <p className="text-xs text-slate-500">Live feed from cloud voice gateway</p>
            </div>
            <a
              href="/dashboard/logs"
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1"
            >
              <span>View All Logs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-3">
            {recentCalls.map((call) => (
              <div
                key={call.token}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between hover:bg-slate-100/80 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-xs text-slate-900 block">{call.caller}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{call.room} • {call.token}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <span className="font-mono font-bold text-xs text-slate-900 block">{call.value}</span>
                    <span className="text-[10px] text-slate-400">{call.time}</span>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${call.statusColor}`}>
                    {call.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Integrations Panel */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Integrations & Telephony
            </span>
            <Activity className="w-4 h-4 text-emerald-600" />
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Twilio SIP Trunk Line</span>
              <span className="font-mono font-bold text-slate-900 text-sm block">+234 1 888 4000</span>
              <span className="text-[10px] text-emerald-600 block font-semibold">● Connected & Active</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Active Voice Engine</span>
              <span className="font-bold text-slate-900 block">ElevenLabs Neural Hospitality v2</span>
              <span className="text-[10px] text-indigo-600 block font-semibold">Victoria (Warm Luxury Female)</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">PMS Integration Sync</span>
              <span className="font-bold text-slate-900 block">Oracle Opera Cloud Verified</span>
              <span className="text-[10px] text-slate-500 block">Real-time room inventory lookup</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
