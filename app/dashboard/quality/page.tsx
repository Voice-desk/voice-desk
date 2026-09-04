"use client";

import React from "react";
import { Shield, Star, Award, CheckCircle2 } from "lucide-react";

export default function QualityAuditPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Quality Control &amp; Monthly Guest Sentiment Audit</h1>
          <p className="text-xs text-slate-500 mt-1">Review monthly guest satisfaction ratings, caller feedback sentiment, and AI policy compliance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 space-y-2 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg Monthly Guest Satisfaction</span>
          <p className="text-3xl font-black text-indigo-600 font-mono">4.95 / 5.0</p>
          <p className="text-xs text-emerald-600 font-bold">Based on 1,482 caller feedback prompts</p>
        </div>

        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 space-y-2 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Policy Compliance Score</span>
          <p className="text-3xl font-black text-slate-900 font-mono">99.8%</p>
          <p className="text-xs text-emerald-600 font-bold">Zero policy hallucinations detected</p>
        </div>

        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 space-y-2 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Flagged Calls for Review</span>
          <p className="text-3xl font-black text-amber-600 font-mono">2 Calls</p>
          <p className="text-xs text-slate-500">Pending manager review</p>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-4 shadow-xl shadow-slate-200/40">
        <h2 className="text-sm font-extrabold text-slate-900">Recent Post-Call Sentiment Audits</h2>
        <div className="space-y-3">
          {[
            { caller: "+1 (305) 942-8810", date: "Today at 2:14 PM", score: "5.0 ★", summary: "Guest satisfied with instant check-in instructions and valet parking details." },
            { caller: "+44 20 7946 0912", date: "Today at 11:30 AM", score: "4.9 ★", summary: "International caller assisted in English with room upgrade options." },
            { caller: "+1 (415) 882-9901", date: "Yesterday at 9:45 PM", score: "5.0 ★", summary: "After-hours dining hold locked into system with zero delay." }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between hover:border-indigo-300/80 transition-colors text-xs">
              <div>
                <span className="font-bold text-slate-900 block">{item.caller} · {item.date}</span>
                <span className="text-slate-500 mt-0.5 block">{item.summary}</span>
              </div>
              <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">{item.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
