"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  CreditCard,
  DollarSign,
  TrendingUp,
  Download,
  CheckCircle2,
  Calendar,
  Building2
} from "lucide-react";

export default function SuperAdminBillingPage() {
  const invoices = [
    {
      id: "INV-2026-089",
      property: "Grand Azure Resort & Spa",
      plan: "Starter ($49/mo)",
      amount: "$49.00 USD",
      date: "Sep 01, 2026",
      status: "Paid"
    },
    {
      id: "INV-2026-088",
      property: "Bistro Bella Fine Dining",
      plan: "Growth ($99/mo)",
      amount: "$99.00 USD",
      date: "Sep 01, 2026",
      status: "Paid"
    },
    {
      id: "INV-2026-087",
      property: "Eko Royal Palms & Suites",
      plan: "Enterprise ($199/mo)",
      amount: "$199.00 USD",
      date: "Aug 28, 2026",
      status: "Paid"
    },
    {
      id: "INV-2026-086",
      property: "Horizon Beach Club Concierge",
      plan: "Starter ($49/mo)",
      amount: "$49.00 USD",
      date: "Aug 25, 2026",
      status: "Paid"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Platform Billing & Revenue</h1>
          <p className="text-xs text-slate-500 mt-1">Monthly Recurring Revenue (MRR), subscription tier breakdown, and payout logs.</p>
        </div>

        <button className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Export Financial CSV</span>
        </button>
      </div>

      {/* Financial Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Monthly Recurring Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">$18,450.00</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">+22% vs last month</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Active Paid Subscriptions</span>
            <Building2 className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">142 Accounts</p>
            <p className="text-xs text-slate-500 mt-1">100% Stripe Billing Sync</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Average Revenue Per User (ARPU)</span>
            <CreditCard className="w-4 h-4 text-purple-600" />
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">$129.92</p>
            <p className="text-xs text-slate-500 mt-1">Weighted tier average</p>
          </div>
        </div>
      </section>

      {/* Recent Invoices Table */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Stripe Automated Invoices</h2>
            <p className="text-xs text-slate-500">Real-time subscription billing transactions.</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Invoice ID</th>
                <th className="py-3 px-4">Property</th>
                <th className="py-3 px-4">Plan Tier</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-xs text-indigo-600">
                    {inv.id}
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-900 text-xs">
                    {inv.property}
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-600">
                    {inv.plan}
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-xs text-slate-900">
                    {inv.amount}
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-500">
                    {inv.date}
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{inv.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
