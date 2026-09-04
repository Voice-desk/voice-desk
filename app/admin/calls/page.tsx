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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Master Global Call Inspection &amp; Audio Transcripts</h1>
          <p className="text-xs text-slate-600 mt-1">Real-time global call stream across all hospitality properties with audio playback and neural latency meters.</p>
        </div>

        <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 self-start sm:self-auto shadow-xs">
          ● Global Stream Active (Avg: 280ms)
        </span>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-6 shadow-xl shadow-slate-200/50">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h2 className="text-base font-extrabold text-slate-900">Global Voice Stream Records</h2>
          <span className="text-xs font-mono text-slate-500 font-bold">184,200 total voice logs</span>
        </div>

        <div className="space-y-4">
          {globalCalls.map((c) => (
            <div key={c.token} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-3 hover:border-purple-300 transition-all shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#a855f7] text-white flex items-center justify-center font-bold text-xs shadow-md">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-slate-900 text-sm">{c.caller} ({c.phone})</span>
                      <span className="text-[10px] font-mono text-purple-700 bg-purple-100 px-2 py-0.5 rounded font-bold border border-purple-200">
                        {c.property}
                      </span>
                    </div>
                    <span className="text-xs text-slate-600 font-medium">{c.summary} • Latency: <strong className="font-mono text-emerald-600 font-bold">{c.latency}</strong></span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 self-start sm:self-auto">
                  <span className="font-mono font-extrabold text-emerald-600 text-sm">{c.value}</span>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {c.status}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono font-medium">Call Reference ID: {c.token}</span>
                <button
                  onClick={() => setActiveCallToken(activeCallToken === c.token ? null : c.token)}
                  className="font-bold text-[#a855f7] hover:text-purple-800 flex items-center space-x-1.5 transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{activeCallToken === c.token ? "Hide Audio Player" : "Inspect Audio Stream"}</span>
                </button>
              </div>

              {activeCallToken === c.token && (
                <div className="p-4 rounded-xl bg-slate-900 text-white border border-purple-400/30 space-y-2 animate-fadeIn shadow-lg">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 block">Neural Audio Stream Audio Transcript</span>
                  <p className="text-xs text-slate-200 italic font-mono bg-slate-950 p-3 rounded-lg border border-slate-800">
                    &quot;[Receptionist Victoria]: Good afternoon! Thank you for calling {c.property}. I have confirmed your reservation for {c.summary}.&quot;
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
