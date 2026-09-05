"use client";

import React, { useState } from "react";
import {
  BarChart3,
  TrendingUp,
  PieChart,
  DollarSign,
  PhoneCall,
  Clock,
  Sparkles,
  ShieldCheck,
  Calendar,
  Filter,
  ArrowUpRight,
  Zap,
  Activity,
  Download,
  CheckCircle2,
  PhoneIncoming,
  UserCheck
} from "lucide-react";

const PERFORMANCE_DATA = [
  { day: "Mon", calls: 140, containment: 78, latency: 130 },
  { day: "Tue", calls: 185, containment: 82, latency: 125 },
  { day: "Wed", calls: 210, containment: 85, latency: 128 },
  { day: "Thu", calls: 245, containment: 88, latency: 120 },
  { day: "Fri", calls: 310, containment: 91, latency: 118 },
  { day: "Sat", calls: 380, containment: 94, latency: 115 },
  { day: "Sun", calls: 290, containment: 89, latency: 122 }
];

const REVENUE_DATA = [
  { day: "Mon", value: 18400, bookings: 12 },
  { day: "Tue", value: 24500, bookings: 16 },
  { day: "Wed", value: 29800, bookings: 19 },
  { day: "Thu", value: 34200, bookings: 22 },
  { day: "Fri", value: 48900, bookings: 31 },
  { day: "Sat", value: 56400, bookings: 38 },
  { day: "Sun", value: 38200, bookings: 25 }
];

const INTENT_DISTRIBUTION = [
  { name: "Room Reservation", value: 42, color: "bg-[#a855f7]", text: "text-purple-700" },
  { name: "Late Check-Out", value: 24, color: "bg-teal-500", text: "text-teal-700" },
  { name: "Spa & Dining", value: 18, color: "bg-emerald-500", text: "text-emerald-700" },
  { name: "General FAQ", value: 12, color: "bg-amber-500", text: "text-amber-700" },
  { name: "Escalation to Staff", value: 4, color: "bg-rose-500", text: "text-rose-700" }
];

export default function AnalyticsCenterPage() {
  const [activeTab, setActiveTab] = useState<"performance" | "revenue" | "intents" | "quality">("performance");
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d">("7d");
  const [exported, setExported] = useState(false);

  const maxCalls = Math.max(...PERFORMANCE_DATA.map((d) => d.calls));
  const maxRevenue = Math.max(...REVENUE_DATA.map((d) => d.value));

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-[1700px] mx-auto font-sans bg-slate-50 min-h-screen text-slate-900 selection:bg-[#a855f7] selection:text-white">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider">
            <BarChart3 className="w-3.5 h-3.5 text-purple-600" />
            <span>Executive Voice Intelligence &amp; Analytics</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-3">
            Analytics &amp; Revenue Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium">
            Track call volume trends, AI containment rates, influenced revenue attribution, audio streaming latency benchmarks, and QA scorecards.
          </p>
        </div>

        {/* Filters & Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="p-1 rounded-2xl bg-slate-100 border border-slate-200 flex items-center gap-1 text-xs font-bold">
            {(["7d", "30d", "90d"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setTimeRange(r)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  timeRange === r
                    ? "bg-white text-purple-700 shadow-sm font-extrabold"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {r === "7d" ? "Last 7 Days" : r === "30d" ? "Last 30 Days" : "Last 90 Days"}
              </button>
            ))}
          </div>

          <button
            onClick={handleExport}
            className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs shadow-sm flex items-center gap-2 transition-all hover:bg-slate-50"
          >
            <Download className="w-4 h-4 text-purple-600" />
            <span>{exported ? "CSV Report Exported!" : "Export CSV Report"}</span>
          </button>
        </div>
      </div>

      {/* Executive KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-md space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>Voice Revenue Influenced</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-2xl font-extrabold text-slate-900">$250,400</span>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+24.2% vs previous period</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-md space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>AI Containment Rate</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-2xl font-extrabold text-purple-700">89.4%</span>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+3.1% Target Exceeded</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-md space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>Total Calls Processed</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <PhoneIncoming className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-2xl font-extrabold text-slate-900">1,865</span>
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
              <span>Average 266 calls/day</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-md space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold">
            <span>Avg Latency (TTS/LLM)</span>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-2xl font-extrabold text-teal-700">122 ms</span>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Optimal Sub-150ms SLA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Tabs Navigation */}
      <div className="p-1.5 rounded-2xl bg-white border border-slate-200/90 flex items-center gap-1 text-xs shadow-sm">
        {[
          { key: "performance", label: "Performance & Latency", icon: Activity },
          { key: "revenue", label: "Revenue Attribution", icon: DollarSign },
          { key: "intents", label: "Call Intent Breakdown", icon: PieChart },
          { key: "quality", label: "AI Quality Scorecard", icon: ShieldCheck }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                isActive
                  ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Performance & Latency Charts */}
      {activeTab === "performance" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                <PhoneCall className="w-4 h-4 text-purple-600" />
                <span>Call Volume Trend (7 Days)</span>
              </h2>
              <span className="text-xs text-emerald-600 font-extrabold px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200">
                +18.4% volume growth
              </span>
            </div>

            {/* Custom Bar Graph */}
            <div className="h-[280px] flex items-end gap-3 pt-6 px-2 border-b border-slate-200/90">
              {PERFORMANCE_DATA.map((item, idx) => {
                const heightPercent = Math.round((item.calls / maxCalls) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                    <span className="text-[10px] font-mono text-purple-700 opacity-0 group-hover:opacity-100 transition-opacity font-extrabold">
                      {item.calls}
                    </span>
                    <div
                      className="w-full bg-gradient-to-t from-purple-700 to-[#a855f7] rounded-t-xl transition-all duration-500 group-hover:brightness-110 shadow-sm"
                      style={{ height: `${heightPercent}%` }}
                    ></div>
                    <span className="text-xs text-slate-500 font-bold">{item.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                <Clock className="w-4 h-4 text-teal-600" />
                <span>Audio Streaming Latency (ms)</span>
              </h2>
              <span className="text-xs text-teal-700 font-extrabold px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200">
                &lt; 150ms Target Met
              </span>
            </div>

            <div className="h-[280px] flex items-end gap-3 pt-6 px-2 border-b border-slate-200/90">
              {PERFORMANCE_DATA.map((item, idx) => {
                const heightPercent = Math.round((item.latency / 160) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                    <span className="text-[10px] font-mono text-teal-700 opacity-0 group-hover:opacity-100 transition-opacity font-extrabold">
                      {item.latency}ms
                    </span>
                    <div
                      className="w-full bg-gradient-to-t from-teal-600 to-teal-400 rounded-t-xl transition-all duration-500 group-hover:brightness-110 shadow-sm"
                      style={{ height: `${heightPercent}%` }}
                    ></div>
                    <span className="text-xs text-slate-500 font-bold">{item.day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Revenue Attribution */}
      {activeTab === "revenue" && (
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 space-y-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                <span>Voice-Influenced Booking Revenue ($ USD)</span>
              </h2>
              <p className="text-xs text-slate-500 font-medium">Direct PMS reservations booked or modified via AI Receptionist conversations.</p>
            </div>
            <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-xl">
              $250,400 Total Revenue
            </span>
          </div>

          <div className="h-[300px] flex items-end gap-4 pt-8 px-4 border-b border-slate-200/90">
            {REVENUE_DATA.map((item, idx) => {
              const heightPercent = Math.round((item.value / maxRevenue) * 100);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[11px] font-mono text-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity font-extrabold">
                    ${(item.value / 1000).toFixed(1)}k ({item.bookings} bks)
                  </span>
                  <div
                    className="w-full bg-gradient-to-t from-emerald-600 to-teal-500 rounded-t-2xl transition-all duration-500 group-hover:brightness-110 shadow-sm"
                    style={{ height: `${heightPercent}%` }}
                  ></div>
                  <span className="text-xs text-slate-500 font-bold">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Intent Distribution */}
      {activeTab === "intents" && (
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 space-y-6 shadow-xl">
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-slate-900 uppercase tracking-wider">Guest Call Intent Distribution (%)</h2>
            <p className="text-xs text-slate-500 font-medium">Classification of guest requests parsed by the NLU intent engine.</p>
          </div>

          <div className="space-y-4 pt-2">
            {INTENT_DISTRIBUTION.map((item, idx) => (
              <div key={idx} className="space-y-1.5 text-xs">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>{item.name}</span>
                  <span className={`font-mono ${item.text} font-extrabold`}>{item.value}%</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500 shadow-sm`}
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: AI Quality Scorecard */}
      {activeTab === "quality" && (
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 space-y-6 shadow-xl">
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-slate-900 uppercase tracking-wider">AI Quality Audit &amp; Safety Summary</h2>
            <p className="text-xs text-slate-500 font-medium">Real-time evaluation of conversation guardrails and compliance guidelines.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-500 font-bold block uppercase text-[10px]">Factuality Accuracy Score</span>
              <span className="text-3xl font-extrabold text-emerald-600">99.8%</span>
              <p className="text-[11px] text-slate-500 pt-1 font-medium">Knowledge grounding matched 100% against property vector store.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-500 font-bold block uppercase text-[10px]">Hallucination Flag Rate</span>
              <span className="text-3xl font-extrabold text-purple-700">0.02%</span>
              <p className="text-[11px] text-slate-500 pt-1 font-medium">1 flagged out of 5,000 processed turns (Zero impact).</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-slate-500 font-bold block uppercase text-[10px]">PCI-DSS Safety Pass Rate</span>
              <span className="text-3xl font-extrabold text-teal-600">100%</span>
              <p className="text-[11px] text-slate-500 pt-1 font-medium">Credit card numbers automatically masked in transcripts.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
