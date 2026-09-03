"use client";

import React from "react";
import { PhoneCall, Play, Plus, CheckCircle2 } from "lucide-react";

export default function OutboundCampaignsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Outbound Automated Campaigns</h1>
          <p className="text-xs text-slate-500 mt-1">Automate post-stay review calls, deposit reminder calls, and pre-arrival confirmations.</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-1.5">
          <Plus className="w-4 h-4" />
          <span>Launch New Campaign</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Pre-Arrival Shuttle Confirmation", type: "Outbound Call", status: "Active", metrics: "142 Calls Completed" },
          { title: "Pending Room Deposit Reminders", type: "Outbound Call & SMS", status: "Active", metrics: "$18,400 Recovered" },
          { title: "Post-Stay Review & Feedback", type: "Outbound Call", status: "Active", metrics: "4.92/5 Avg Score" }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
              {item.type}
            </span>
            <h3 className="font-extrabold text-slate-900 text-base">{item.title}</h3>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-600 font-bold">{item.metrics}</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                ● {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
