"use client";

import React from "react";
import { Radio, CheckCircle2, Server, Activity, ShieldCheck, RefreshCw } from "lucide-react";

export default function VoiceNetworkNocPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Global Voice Network NOC &amp; Latency Control</h1>
          <p className="text-xs text-slate-600 mt-1">Real-time health status across SIP regional gateways, ElevenLabs neural voice models, and carrier trunking.</p>
        </div>
        <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold self-start sm:self-auto font-mono shadow-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>All Nodes Operational (Global Avg: 16ms)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { node: "SIP Gateway Node #US-EAST-01", region: "North America (Virginia)", latency: "14ms", uptime: "100.0%", status: "Operational" },
          { node: "SIP Gateway Node #EU-WEST-01", region: "Europe (Frankfurt)", latency: "18ms", uptime: "99.99%", status: "Operational" },
          { node: "SIP Gateway Node #AF-WEST-01", region: "Africa (Lagos Gateway)", latency: "12ms", uptime: "100.0%", status: "Operational" },
          { node: "ElevenLabs Speech Model Cluster", region: "Global Multi-Region", latency: "280ms", uptime: "99.98%", status: "Operational" }
        ].map((sys, i) => (
          <div key={i} className="bg-white rounded-3xl border border-slate-200/90 p-6 space-y-4 shadow-xl shadow-slate-200/40">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm">{sys.node}</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{sys.status}</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">{sys.region}</p>
            <div className="flex items-center justify-between text-xs text-slate-600 font-mono pt-3 border-t border-slate-100 font-semibold">
              <span>SIP Latency: <strong className="text-slate-900">{sys.latency}</strong></span>
              <span>Uptime: <strong className="text-slate-900">{sys.uptime}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
