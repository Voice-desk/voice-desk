"use client";

import React, { useState } from "react";
import { MessageSquare, PhoneCall, Bot, Play, Search, X, CheckCircle2, Pause } from "lucide-react";

export default function SignatureConversationsCallsPage() {
  const [selectedCallToken, setSelectedCallToken] = useState<string | null>(null);

  const callsData = [
    { token: "#CONV-901", caller: "Dr. Sarah Jenkins", phone: "+1 (415) 555-0128", duration: "03:12", summary: "Booked Deluxe Ocean Suite #402 for Oct 12-15", date: "Today 11:20 AM", status: "Room Reserved", value: "$1,250.00" },
    { token: "#CONV-902", caller: "Chief Emeka Okafor", phone: "+234 803 555 9911", duration: "01:45", summary: "Confirmed Penthouse deposit payment link", date: "Today 10:45 AM", status: "Deposit Sent", value: "$750.00" },
    { token: "#CONV-903", caller: "Mrs. Brenda Vance", phone: "+44 20 7946 0912", duration: "02:08", summary: "Reserved Terrace Dining Table #14 for 4 guests", date: "Today 09:30 AM", status: "Table Locked", value: "$340.00" }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Voice Call Audit Archive</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Conversations &amp; Audio Transcripts</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Full audio recordings, word-for-word voice transcripts, and caller intent logs.</p>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40 p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h2 className="text-base font-extrabold text-slate-900">Recorded Calls &amp; Intent Summaries</h2>
          <span className="text-xs font-bold text-slate-500">Showing 3,420 total conversations</span>
        </div>

        <div className="space-y-4">
          {callsData.map((c, i) => (
            <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-300 transition-all">
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-slate-900 text-sm block">{c.caller} ({c.phone})</span>
                  <span className="text-xs text-slate-600 font-medium">{c.summary} • Duration: <strong className="font-mono text-slate-900">{c.duration}</strong></span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <span className="font-mono font-bold text-emerald-600 text-xs">{c.value}</span>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {c.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
