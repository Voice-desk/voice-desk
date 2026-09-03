"use client";

import React from "react";
import { Shield, Star, Award, CheckCircle2 } from "lucide-react";

export default function QualityAuditPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Quality Control &amp; AI Sentiment Audit</h1>
          <p className="text-xs text-slate-500 mt-1">Review guest satisfaction ratings, flagged conversations, and policy compliance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg Guest Satisfaction</span>
          <p className="text-3xl font-black text-slate-900 font-mono">4.92 / 5.0</p>
          <p className="text-xs text-emerald-600 font-bold">Based on 890 caller feedback prompts</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Policy Compliance Score</span>
          <p className="text-3xl font-black text-indigo-600 font-mono">99.8%</p>
          <p className="text-xs text-slate-500">Zero policy hallucinations detected</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-2 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Flagged Calls for Review</span>
          <p className="text-3xl font-black text-amber-600 font-mono">2 Calls</p>
          <p className="text-xs text-slate-500">Pending manager review</p>
        </div>
      </div>
    </div>
  );
}
