"use client";

import React from "react";
import { Shield, CheckCircle2 } from "lucide-react";

export default function RolesPermissionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Role Definitions &amp; Security Scopes</h1>
          <p className="text-xs text-slate-500 mt-1">Configure Owner, Manager, Front Desk Staff, and Auditor access boundaries.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { role: "Owner / Administrator", scope: "Full System Access", permissions: "Full control over billing, SIP lines, AI persona, and staff invites." },
          { role: "Front Desk Manager", scope: "Operations & Bookings", permissions: "Can view call logs, manage reservations, and trigger callbacks." },
          { role: "Auditor / Read-Only", scope: "Analytics & Reports", permissions: "Read-only access to call transcripts and financial summary reports." }
        ].map((r, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
              {r.scope}
            </span>
            <h3 className="font-extrabold text-slate-900 text-base">{r.role}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{r.permissions}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
