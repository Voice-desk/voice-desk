"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Radio, Clock, PhoneForwarded, PhoneCall, CheckCircle2, User, ChevronRight, Play, ArrowRight } from "lucide-react";

function SignatureLiveOperationsContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<"live" | "queue" | "callbacks">("live");

  useEffect(() => {
    if (tabParam === "queue") setActiveTab("queue");
    else if (tabParam === "callbacks") setActiveTab("callbacks");
    else setActiveTab("live");
  }, [tabParam]);

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>SIP Trunk #US-EAST-01 · 3 Active Calls</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Live Operations &amp; Queue Control</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Monitor real-time active voice calls, waiting caller queue, and scheduled guest callbacks.</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1.5 rounded-2xl text-xs font-bold self-start sm:self-auto border border-slate-200/80">
          <button
            onClick={() => setActiveTab("live")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "live" ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>Active Live Calls (3)</span>
          </button>

          <button
            onClick={() => setActiveTab("queue")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "queue" ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Call Queue (4)</span>
          </button>

          <button
            onClick={() => setActiveTab("callbacks")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "callbacks" ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <PhoneForwarded className="w-3.5 h-3.5" />
            <span>Callbacks (32)</span>
          </button>
        </div>
      </div>

      {/* Content for Active Live Calls */}
      {activeTab === "live" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Active Live Channels (3 Channels Connected)</h2>
              <p className="text-xs text-slate-500 mt-0.5">Real-time sub-300ms neural voice stream handling guest inquiries.</p>
            </div>
            <span className="text-xs text-emerald-600 font-extrabold font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              ● Neural Latency: 280ms
            </span>
          </div>

          <div className="space-y-4">
            {[
              { phone: "+234 803 123 4221", guest: "Dr. Sarah Jenkins", intent: "Executive Suite Reservation", duration: "02:14", status: "Handling Direct Booking", action: "Opera PMS Inventory Locked" },
              { phone: "+234 901 555 1887", guest: "Chief Emeka Okafor", intent: "Penthouse Deposit Link", duration: "04:32", status: "Escalating Handoff", action: "Manager Cell Notified via SMS" },
              { phone: "+234 705 888 2450", guest: "Mrs. Brenda Vance", intent: "Airport Shuttle & Spa FAQ", duration: "01:08", status: "Resolving FAQ", action: "Shuttle Schedule Dispatched" }
            ].map((call, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 hover:border-indigo-300 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-extrabold text-slate-900 text-sm block">{call.guest} ({call.phone})</span>
                      <span className="text-xs text-slate-500 font-medium">{call.intent} • Duration: <strong className="font-mono text-slate-800">{call.duration}</strong></span>
                    </div>
                  </div>

                  <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
                    ● {call.status}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs text-indigo-700 font-semibold">
                  <span className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Action Payload: {call.action}</span>
                  </span>
                  <a href="/dashboard/calls" className="font-bold hover:underline flex items-center space-x-1">
                    <span>Inspect Voice Transcript</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content for Call Queue */}
      {activeTab === "queue" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Waiting Call Queue (4 Callers Waiting)</h2>
              <p className="text-xs text-slate-500 mt-0.5">Callers in queue awaiting next available AI neural speech channel.</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { pos: "1", phone: "+1 (415) 555-9012", caller: "Marcus Sterling", wait: "00:12", priority: "High (VIP Platinum Holder)" },
              { pos: "2", phone: "+44 20 7946 0192", caller: "Lady Eleanor Vance", wait: "00:24", priority: "Standard Guest" },
              { pos: "3", phone: "+234 802 333 4411", caller: "Capt. Tunde Bakare", wait: "00:41", priority: "Standard Guest" },
              { pos: "4", phone: "+1 (312) 555-8833", caller: "Harrison Ford", wait: "01:05", priority: "Standard Guest" }
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 font-mono font-black text-xs flex items-center justify-center">
                    #{item.pos}
                  </span>
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">{item.caller} ({item.phone})</span>
                    <span className="text-[11px] text-slate-500">Wait duration: <strong className="font-mono text-slate-800">{item.wait}</strong></span>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-700 px-3 py-1 rounded-full bg-slate-200/70 border border-slate-300">
                  {item.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content for Callbacks */}
      {activeTab === "callbacks" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Scheduled Guest Callbacks (32 Total)</h2>
              <p className="text-xs text-slate-500 mt-0.5">Automated outbound callback schedule for deposit confirmation and pre-arrival shuttle.</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { caller: "Chief Emeka Okafor", phone: "+234 803 555 9911", time: "Today 4:00 PM", reason: "Penthouse Suite Deposit Link Confirmation" },
              { caller: "Dr. Sarah Jenkins", phone: "+1 (415) 555-0128", time: "Today 5:30 PM", reason: "Couples Aromatherapy Spa Group Schedule" }
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 text-xs block">{item.caller} ({item.phone})</span>
                  <span className="text-[11px] text-slate-500">{item.reason}</span>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                  Scheduled: {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SignatureLiveOperationsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading operations console...</div>}>
      <SignatureLiveOperationsContent />
    </Suspense>
  );
}
