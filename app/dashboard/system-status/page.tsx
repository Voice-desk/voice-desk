"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  RefreshCw
} from "lucide-react";

interface ServiceHealth {
  id: string;
  name: string;
  category: "AI & Neural" | "Telephony" | "Database & Queue" | "Integrations";
  status: "Operational" | "Degraded" | "Outage";
  latencyMs: number;
  uptime90d: number;
  details: string;
}

const SERVICES: ServiceHealth[] = [
  {
    id: "srv-1",
    name: "OpenAI Realtime Voice Engine",
    category: "AI & Neural",
    status: "Operational",
    latencyMs: 120,
    uptime90d: 99.98,
    details: "Sub-200ms audio stream over WebSocket"
  },
  {
    id: "srv-2",
    name: "ElevenLabs Neural Speech Synthesizer",
    category: "AI & Neural",
    status: "Operational",
    latencyMs: 145,
    uptime90d: 99.95,
    details: "Victoria & James voice models loaded"
  },
  {
    id: "srv-3",
    name: "Twilio SIP Telephony Gateway",
    category: "Telephony",
    status: "Operational",
    latencyMs: 35,
    uptime90d: 100.0,
    details: "Packet loss: 0.00% • 4 Active Lines"
  },
  {
    id: "srv-4",
    name: "Supabase PostgreSQL & pgvector",
    category: "Database & Queue",
    status: "Operational",
    latencyMs: 18,
    uptime90d: 99.99,
    details: "Transaction pooler on port 5432"
  },
  {
    id: "srv-5",
    name: "Redis & BullMQ Worker Queue",
    category: "Database & Queue",
    status: "Operational",
    latencyMs: 8,
    uptime90d: 100.0,
    details: "Active background workers: 6 • Pending jobs: 0"
  },
  {
    id: "srv-6",
    name: "Oracle Opera PMS 24.1 Adapter",
    category: "Integrations",
    status: "Operational",
    latencyMs: 65,
    uptime90d: 99.91,
    details: "OAuth 2.0 token active • Syncing"
  },
  {
    id: "srv-7",
    name: "Stripe & Paystack Billing Webhook",
    category: "Integrations",
    status: "Operational",
    latencyMs: 42,
    uptime90d: 100.0,
    details: "Webhook signature verification enforced"
  }
];

export default function SystemStatusPage() {
  const [services, setServices] = useState<ServiceHealth[]>(SERVICES);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshHealth = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1200);
  };

  return (
    <div className="space-y-6 text-slate-900 font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>100% Infrastructure Health &amp; Telemetry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            System Status &amp; Telemetry
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Real-time operational monitoring for AI speech models, Twilio SIP gateways, Supabase PostgreSQL, and PMS adapters.
          </p>
        </div>

        <button
          onClick={handleRefreshHealth}
          disabled={isRefreshing}
          className="px-5 py-2.5 rounded-2xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
          <span>{isRefreshing ? "Checking Telemetry..." : "Refresh Status"}</span>
        </button>
      </div>

      {/* Global Status Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1 text-center">
          <span className="text-xs text-slate-400 font-bold uppercase">Platform Status</span>
          <div className="text-lg font-extrabold text-emerald-700 flex items-center justify-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            Operational
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1 text-center">
          <span className="text-xs text-slate-400 font-bold uppercase">Average AI Latency</span>
          <div className="text-lg font-extrabold text-cyan-700 font-mono">132 ms</div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1 text-center">
          <span className="text-xs text-slate-400 font-bold uppercase">SIP Packet Loss</span>
          <div className="text-lg font-extrabold text-purple-700 font-mono">0.00%</div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs space-y-1 text-center">
          <span className="text-xs text-slate-400 font-bold uppercase">90-Day Uptime SLA</span>
          <div className="text-lg font-extrabold text-emerald-700 font-mono">99.98%</div>
        </div>
      </div>

      {/* Services Health Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div
            key={s.id}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 space-y-4 shadow-sm hover:border-purple-300 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 border border-purple-200 px-3 py-1 rounded-full">
                  {s.category}
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  {s.status}
                </span>
              </div>

              <div>
                <h3 className="font-extrabold text-slate-900 text-base">{s.name}</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium">{s.details}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500">Latency: <strong className="text-cyan-700">{s.latencyMs}ms</strong></span>
              <span className="text-slate-500">Uptime: <strong className="text-emerald-700">{s.uptime90d}%</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
