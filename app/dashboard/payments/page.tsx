"use client";

import React from "react";
import { CreditCard, DollarSign, CheckCircle2 } from "lucide-react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Payments &amp; Deposit Receipts</h1>
          <p className="text-xs text-slate-500 mt-1">Real-time payment settlements captured via voice call SMS deposit links.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Recent Settled Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3">Transaction Ref</th>
                <th className="py-2.5 px-3">Caller</th>
                <th className="py-2.5 px-3">Gateway</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { ref: "TXN-88421", caller: "Dr. Sarah Jenkins", gw: "Stripe Card Vault", amt: "$1,250.00", status: "Settled" },
                { ref: "TXN-88422", caller: "Chief Emeka Okafor", gw: "Paystack Local", amt: "₦1,500,000.00", status: "Settled" }
              ].map((p, i) => (
                <tr key={i} className="hover:bg-slate-50/70">
                  <td className="py-3 px-3 font-mono font-bold text-indigo-600">{p.ref}</td>
                  <td className="py-3 px-3 font-bold text-slate-900">{p.caller}</td>
                  <td className="py-3 px-3 text-slate-600">{p.gw}</td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-600">{p.amt}</td>
                  <td className="py-3 px-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
