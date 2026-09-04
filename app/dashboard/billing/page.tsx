"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { BILLING_PLANS, getBillingPlan } from "@/lib/billing-config";
import { CreditCard, Download, Check, Zap, AlertCircle, ArrowRight } from "lucide-react";

export default function EnhancedBillingPage() {
  const [selectedPlan, setSelectedPlan] = useState<"starter" | "growth" | "enterprise">("growth");
  const activePlan = getBillingPlan(selectedPlan);

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Stripe Billing &amp; Usage Metering</h1>
          <p className="text-xs text-slate-500 mt-1">Manage subscription plans, metered call minutes, payment methods, and invoice receipts.</p>
        </div>

        <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
          Stripe Metered Billing Active
        </span>
      </div>

      {/* Metered Usage Overview Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Active Plan</span>
          <h2 className="text-2xl font-black text-slate-900 mt-1">{activePlan.name} Subscription</h2>
          <p className="text-xs text-slate-600 mt-0.5">${activePlan.price}.00 / month · {activePlan.includedMinutes ? `${activePlan.includedMinutes.toLocaleString()} Call Minutes Included` : "Metered Call Minutes"}</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-slate-700">Monthly Call Minutes Meter</span>
            <span className="text-[#a855f7] font-mono">742 / {activePlan.includedMinutes?.toLocaleString() ?? "Metered"} min</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#a855f7] to-blue-500 rounded-full" style={{ width: activePlan.includedMinutes ? `${Math.min((742 / activePlan.includedMinutes) * 100, 100)}%` : "24%" }} />
          </div>
          <p className="text-[11px] text-slate-400">758 minutes remaining in current billing cycle (resets Oct 1, 2026).</p>
        </div>

        <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 text-xs space-y-1">
          <span className="font-bold text-slate-900 block">Overage Meter Protection</span>
          <p className="text-slate-600">Metered usage is billed at <strong>${activePlan.overageRate.toFixed(2)} / min</strong> after included usage. Zero surprise shutoffs.</p>
        </div>
      </div>

      {/* Plan Tier Selector */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Subscription Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BILLING_PLANS.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id as any)}
              className={`rounded-2xl p-6 border-2 cursor-pointer transition-all flex flex-col justify-between space-y-4 relative ${
                selectedPlan === plan.id
                  ? "border-[#a855f7] bg-white shadow-xl ring-2 ring-[#a855f7]/20"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-[#a855f7] px-3 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
                  Current Active Plan
                </span>
              )}
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">{plan.name}</h3>
                <p className="text-2xl font-black text-slate-900 mt-2 font-mono">${plan.price} / mo</p>
                <ul className="mt-4 space-y-2 text-xs text-slate-600 font-medium">
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#a855f7]" />
                    <span>{plan.includedMinutes ? `${plan.includedMinutes.toLocaleString()} min / mo` : "Metered usage"}</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-[#a855f7]" />
                    <span>{plan.lines}</span>
                  </li>
                </ul>
              </div>
              <button
                className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all ${
                  selectedPlan === plan.id
                    ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {selectedPlan === plan.id ? "Selected Plan" : "Switch to Plan"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method & Invoices */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Payment Card Vault */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
            <CreditCard className="w-4 h-4 text-[#a855f7]" />
            <span>Stripe Payment Method</span>
          </h3>

          <div className="p-4 rounded-xl bg-slate-900 text-white flex items-center justify-between font-mono text-xs">
            <div>
              <span className="text-[10px] text-slate-400 block uppercase">Default Card Vault</span>
              <span className="font-bold text-sm">•••• •••• •••• 4242</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Expires 12/28 · Visa</span>
            </div>
            <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
              Verified
            </span>
          </div>
        </div>

        {/* Invoice Download Receipts */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
          <h3 className="text-sm font-extrabold text-slate-900">Downloadable Invoices</h3>

          <div className="space-y-2 text-xs">
            {[
              { id: "INV-2026-09", date: "Sep 1, 2026", amt: "$28.00", status: "Paid" },
              { id: "INV-2026-08", date: "Aug 1, 2026", amt: "$28.00", status: "Paid" }
            ].map((inv) => (
              <div key={inv.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between">
                <div>
                  <span className="font-mono font-bold text-slate-900 block">{inv.id}</span>
                  <span className="text-[10px] text-slate-500">{inv.date}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-mono font-bold text-slate-900">{inv.amt}</span>
                  <button className="p-1 text-slate-400 hover:text-[#a855f7]" title="Download PDF">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
