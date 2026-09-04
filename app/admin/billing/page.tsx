"use client";

import React from "react";
import { CreditCard, TrendingUp, Download, CheckCircle2 } from "lucide-react";
import { BILLING_PLANS } from "@/lib/billing-config";

export default function PlatformBillingMrrPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Platform Billing &amp; Stripe MRR Analytics</h1>
          <p className="text-xs text-slate-600 mt-1">Monthly Recurring Revenue (MRR) breakdown across Starter, Growth, and Enterprise subscription tiers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 space-y-3 shadow-xl shadow-slate-200/40">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">{BILLING_PLANS[0].name} Tier (${BILLING_PLANS[0].price}/mo)</span>
          <h3 className="text-3xl font-black text-slate-900 font-mono">$4,312.00</h3>
          <p className="text-xs text-slate-500 font-semibold">88 Properties Enrolled</p>
        </div>

        <div className="bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 rounded-3xl border border-purple-600 p-6 space-y-3 shadow-xl shadow-purple-600/25 text-white relative overflow-hidden">
          <span className="text-xs font-bold text-purple-200 uppercase tracking-wider block">{BILLING_PLANS[1].name} Tier (${BILLING_PLANS[1].price}/mo) — Most Popular</span>
          <h3 className="text-3xl font-black text-white font-mono">$24,156.00</h3>
          <p className="text-xs text-purple-200 font-semibold">244 Properties Enrolled</p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 space-y-3 shadow-xl shadow-slate-200/40">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">{BILLING_PLANS[2].name} Tier (${BILLING_PLANS[2].price}/mo)</span>
          <h3 className="text-3xl font-black text-slate-900 font-mono">$19,782.00</h3>
          <p className="text-xs text-slate-500 font-semibold">99 Properties Enrolled</p>
        </div>
      </div>
    </div>
  );
}
