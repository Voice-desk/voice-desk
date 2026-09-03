"use client";

import React from "react";
import { Activity, CheckCircle2, Server, Radio, ShieldCheck } from "lucide-react";

export default function SystemStatusPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">System Operational Status &amp; Uptime</h1>
          <p className="text-xs text-slate-500 mt-1">Real-time health status of neural voice models, SIP gateways, and PMS integrations.</p>
        </div>
        <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>All Systems Operational (99.99% Uptime)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: "SIP Voice Gateway Node #US-EAST-01", status: "Operational", latency: "14ms", uptime: "100.0%" },
          { name: "ElevenLabs Neural Speech Engine", status: "Operational", latency: "280ms", uptime: "99.99%" },
          { name: "Oracle Opera PMS Real-time Sync", status: "Operational", latency: "42ms", uptime: "99.98%" },
          { name: "Twilio Telephony Trunk Carrier", status: "Operational", latency: "18ms", uptime: "100.0%" }
        ].map((sys, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm">{sys.name}</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{sys.status}</span>
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono pt-2 border-t border-slate-100">
              <span>Latency: {sys.latency}</span>
              <span>Uptime: {sys.uptime}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
