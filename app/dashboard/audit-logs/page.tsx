"use client";

import React from "react";
import { FileText, ShieldCheck, Clock } from "lucide-react";

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Security Audit Logs &amp; Activity Trail</h1>
          <p className="text-xs text-slate-500 mt-1">Immutable security log of console sign-ins, policy edits, and PMS credentials changes.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Console Security Event Trail</h2>
        <div className="space-y-3">
          {[
            { event: "AI Receptionist Voice Persona Updated", user: "Eleanor Adeyemi", ip: "197.210.65.12", time: "Today 10:14 AM" },
            { event: "Oracle Opera PMS Credentials Verified", user: "Eleanor Adeyemi", ip: "197.210.65.12", time: "Yesterday 4:30 PM" },
            { event: "Console Sign-in via Google SSO", user: "Eleanor Adeyemi", ip: "197.210.65.12", time: "Yesterday 9:00 AM" }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 text-xs block">{item.event}</span>
                <span className="text-[11px] text-slate-500 font-mono">By {item.user} • IP {item.ip}</span>
              </div>
              <span className="text-xs font-mono text-slate-500">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
