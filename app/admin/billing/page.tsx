"use client";

import React from "react";
import { CreditCard, TrendingUp, Download, CheckCircle2 } from "lucide-react";

export default function PlatformBillingMrrPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Platform Billing &amp; Stripe MRR Analytics</h1>
          <p className="text-xs text-slate-400 mt-1">Monthly Recurring Revenue (MRR) breakdown across Starter, Growth, and Enterprise subscription tiers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-3 shadow-xl">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Starter Tier ($49/mo)</span>
          <h3 className="text-3xl font-black text-white font-mono">$4,312.00</h3>
          <p className="text-xs text-slate-400">88 Properties Enrolled</p>
        </div>

        <div className="bg-slate-900 rounded-3xl border border-indigo-500/50 p-6 space-y-3 shadow-xl relative overflow-hidden">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block">Growth Tier ($99/mo)</span>
          <h3 className="text-3xl font-black text-white font-mono">$24,156.00</h3>
          <p className="text-xs text-indigo-300">244 Properties Enrolled</p>
        </div>

        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 space-y-3 shadow-xl">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Enterprise Tier ($199/mo)</span>
          <h3 className="text-3xl font-black text-white font-mono">$19,782.00</h3>
          <p className="text-xs text-slate-400">99 Properties Enrolled</p>
        </div>
      </div>
    </div>
  );
}
