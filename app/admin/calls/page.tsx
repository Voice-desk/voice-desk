"use client";

import React, { useState } from "react";
import { MessageSquare, PhoneCall, Bot, Play, Search, X, CheckCircle2, Pause, Volume2, ShieldCheck } from "lucide-react";

export default function MasterGlobalCallsPage() {
  const [activeCallToken, setActiveCallToken] = useState<string | null>(null);

  const globalCalls = [
    { token: "CALL-894101", property: "Grand Meridian Oceanfront Resort", caller: "Dr. Sarah Jenkins", phone: "+1 (415) 555-0128", latency: "280ms", duration: "03:12", summary: "Booked Deluxe Ocean Suite #402 for Oct 12-15", status: "Room Reserved", value: "$1,250.00" },
    { token: "CALL-894102", property: "Danube Boutique Hotel", caller: "Chief Emeka Okafor", phone: "+234 803 555 9911", latency: "295ms", duration: "01:45", summary: "Confirmed Penthouse deposit payment link", status: "Deposit Sent", value: "₦1,500,000.00" },
    { token: "CALL-894103", property: "Cedar & Co Fine Dining", caller: "Mrs. Brenda Vance", phone: "+44 20 7946 0912", latency: "270ms", duration: "02:08", summary: "Reserved Terrace Table #14 for 4 guests", status: "Table Locked", value: "$340.00" }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Master Global Call Inspection &amp; Audio Transcripts</h1>
          <p className="text-xs text-slate-400 mt-1">Real-time global call stream across all hospitality properties with audio playback and neural latency meters.</p>
        </div>

        <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/20 px-3.5 py-1.5 rounded-full border border-emerald-500/30 self-start sm:self-auto">
          ● Global Stream Active (Avg: 280ms)
        </span>
      </div>

      <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <h2 className="text-base font-extrabold text-white">Global Voice Stream Records</h2>
          <span className="text-xs font-mono text-slate-400">184,200 total voice logs</span>
        </div>

        <div className="space-y-4">
          {globalCalls.map((c) => (
            <div key={c.token} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 hover:border-indigo-500/50 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-md">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-white text-sm">{c.caller} ({c.phone})</span>
                      <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/20 px-2 py-0.5 rounded">
                        {c.property}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">{c.summary} • Latency: <strong className="font-mono text-emerald-400">{c.latency}</strong></span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 self-start sm:self-auto">
                  <span className="font-mono font-bold text-emerald-400 text-xs">{c.value}</span>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {c.status}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono">Call Reference ID: {c.token}</span>
                <button
                  onClick={() => setActiveCallToken(activeCallToken === c.token ? null : c.token)}
                  className="font-bold text-indigo-400 hover:text-white flex items-center space-x-1.5"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{activeCallToken === c.token ? "Hide Audio Player" : "Inspect Audio Stream"}</span>
                </button>
              </div>

              {activeCallToken === c.token && (
                <div className="p-4 rounded-xl bg-slate-900 border border-indigo-500/30 space-y-2 animate-fadeIn">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block">Neural Audio Stream Audio Transcript</span>
                  <p className="text-xs text-slate-200 italic font-mono bg-slate-950 p-3 rounded-lg border border-slate-800">
                    "[Receptionist Victoria]: Good afternoon! Thank you for calling {c.property}. I have confirmed your reservation for {c.summary}."
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
