"use client";

import React from "react";
import { Radio, CheckCircle2, Server, Activity, ShieldCheck, RefreshCw } from "lucide-react";

export default function VoiceNetworkNocPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Global Voice Network NOC &amp; Latency Control</h1>
          <p className="text-xs text-slate-400 mt-1">Real-time health status across SIP regional gateways, ElevenLabs neural voice models, and carrier trunking.</p>
        </div>
        <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold self-start sm:self-auto font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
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
          <div key={i} className="bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-sm">{sys.node}</span>
              <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 px-3 py-1 rounded-full flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{sys.status}</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">{sys.region}</p>
            <div className="flex items-center justify-between text-xs text-slate-300 font-mono pt-3 border-t border-slate-800">
              <span>SIP Latency: {sys.latency}</span>
              <span>Uptime: {sys.uptime}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
