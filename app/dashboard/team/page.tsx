"use client";

import React from "react";
import { UserCheck, Plus, Shield } from "lucide-react";

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Team Members &amp; Access Control</h1>
          <p className="text-xs text-slate-500 mt-1">Manage staff users, manager roles, and permission levels.</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-1.5">
          <Plus className="w-4 h-4" />
          <span>Invite Staff Member</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Active Property Team</h2>
        <div className="space-y-3">
          {[
            { name: "Eleanor Adeyemi", email: "eleanor@grandmeridian.com", role: "Owner / Property Manager", status: "Admin" },
            { name: "Samuel Okafor", email: "samuel@grandmeridian.com", role: "Front Desk Supervisor", status: "Staff" }
          ].map((user, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 text-xs block">{user.name}</span>
                <span className="text-[11px] text-slate-500 font-mono">{user.email} • {user.role}</span>
              </div>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
                {user.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
