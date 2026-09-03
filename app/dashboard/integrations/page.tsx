"use client";

import React from "react";
import { Workflow, CheckCircle2, Zap, Globe } from "lucide-react";

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">PMS, POS &amp; Telephony Integrations</h1>
          <p className="text-xs text-slate-500 mt-1">Connect Oracle Opera, Cloudbeds, Twilio SIP trunking, Stripe, and Paystack.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: "Oracle Opera Cloud PMS", type: "Property Management System", desc: "Real-time room availability, live rates, and instant reservation lock.", status: "Connected" },
          { name: "Cloudbeds Hospitality Engine", type: "PMS & Channel Manager", desc: "Syncs multi-property room inventory across OTA channels.", status: "Connected" },
          { name: "Twilio Programmable Voice SIP", type: "Telephony Carrier Trunk", desc: "Direct 24/7 phone line forwarding and low-latency audio stream.", status: "Active" },
          { name: "Paystack & Stripe Payments", type: "Payment Gateway", desc: "Dispatches SMS deposit links for direct credit card reservation holds.", status: "Connected" }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
                {item.type}
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                ● {item.status}
              </span>
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">{item.name}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
