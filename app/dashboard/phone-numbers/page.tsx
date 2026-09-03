"use client";

import React from "react";
import { Phone, Plus, CheckCircle2 } from "lucide-react";

export default function PhoneNumbersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Dedicated Phone Numbers &amp; Forwarding</h1>
          <p className="text-xs text-slate-500 mt-1">Manage local SIP virtual numbers and carrier call forwarding rules.</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-1.5">
          <Plus className="w-4 h-4" />
          <span>Provision New Line</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Provisioned Voice Lines (4 Lines Active)</h2>
        <div className="space-y-3">
          {[
            { num: "+234 1 888 4000", label: "Front Desk & Room Reservations Line", status: "24/7 Answering Active" },
            { num: "+234 1 888 4001", label: "Terrace Dining & Restaurant Line", status: "24/7 Answering Active" },
            { num: "+1 (800) 555-0199", label: "US International Guest Hotline", status: "Multilingual Active" }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between">
              <div>
                <span className="font-mono font-bold text-slate-900 text-xs block">{item.num}</span>
                <span className="text-[11px] text-slate-500">{item.label}</span>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
