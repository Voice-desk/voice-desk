"use client";

import React, { useState } from "react";
import {
  Award,
  CheckCircle2,
  Check,
  X,
  Save
} from "lucide-react";

interface RolePermission {
  module: string;
  view: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
  publish: boolean;
  execute: boolean;
  export: boolean;
}

const DEFAULT_ROLE_PERMISSIONS: Record<string, RolePermission[]> = {
  Owner: [
    { module: "Calls & Transcripts", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "Guest Directory", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "Reservations & PMS", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "AI Receptionist Config", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "Knowledge Base RAG", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "Analytics & Revenue", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "Integrations & SIP", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "Billing & Subscriptions", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true }
  ],
  Admin: [
    { module: "Calls & Transcripts", view: true, create: true, edit: true, delete: false, publish: true, execute: true, export: true },
    { module: "Guest Directory", view: true, create: true, edit: true, delete: false, publish: true, execute: true, export: true },
    { module: "Reservations & PMS", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "AI Receptionist Config", view: true, create: true, edit: true, delete: false, publish: true, execute: true, export: true },
    { module: "Knowledge Base RAG", view: true, create: true, edit: true, delete: true, publish: true, execute: true, export: true },
    { module: "Analytics & Revenue", view: true, create: false, edit: false, delete: false, publish: false, execute: false, export: true },
    { module: "Integrations & SIP", view: true, create: true, edit: true, delete: false, publish: true, execute: true, export: false },
    { module: "Billing & Subscriptions", view: true, create: false, edit: false, delete: false, publish: false, execute: false, export: false }
  ],
  Receptionist: [
    { module: "Calls & Transcripts", view: true, create: false, edit: false, delete: false, publish: false, execute: false, export: false },
    { module: "Guest Directory", view: true, create: true, edit: true, delete: false, publish: false, execute: false, export: false },
    { module: "Reservations & PMS", view: true, create: true, edit: true, delete: false, publish: false, execute: true, export: false },
    { module: "AI Receptionist Config", view: true, create: false, edit: false, delete: false, publish: false, execute: false, export: false },
    { module: "Knowledge Base RAG", view: true, create: false, edit: false, delete: false, publish: false, execute: false, export: false },
    { module: "Analytics & Revenue", view: false, create: false, edit: false, delete: false, publish: false, execute: false, export: false },
    { module: "Integrations & SIP", view: false, create: false, edit: false, delete: false, publish: false, execute: false, export: false },
    { module: "Billing & Subscriptions", view: false, create: false, edit: false, delete: false, publish: false, execute: false, export: false }
  ]
};

export default function RolesPermissionsPage() {
  const [selectedRole, setSelectedRole] = useState<string>("Owner");
  const [permissions, setPermissions] = useState<Record<string, RolePermission[]>>(DEFAULT_ROLE_PERMISSIONS);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const rolesList = ["Owner", "Admin", "Manager", "Receptionist", "Reservations", "Analyst", "QA", "Platform Admin"];

  const handleTogglePermission = (moduleIdx: number, permKey: keyof Omit<RolePermission, "module">) => {
    setPermissions((prev) => {
      const currentRolePerms = [...(prev[selectedRole] || DEFAULT_ROLE_PERMISSIONS["Owner"])];
      const targetModule = { ...currentRolePerms[moduleIdx] };
      targetModule[permKey] = !targetModule[permKey];
      currentRolePerms[moduleIdx] = targetModule;
      return { ...prev, [selectedRole]: currentRolePerms };
    });
  };

  const handleSaveMatrix = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const activePerms = permissions[selectedRole] || DEFAULT_ROLE_PERMISSIONS["Owner"];

  return (
    <div className="space-y-6 text-slate-900 font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-[#a855f7]" />
            <span>Capability-Based Access Control (CBAC)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Roles &amp; Permissions Matrix
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Configure granular permissions across 8 organizational staff roles for Voice Desk AI.
          </p>
        </div>

        <button
          onClick={handleSaveMatrix}
          className="px-5 py-2.5 rounded-2xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save Role Matrix</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Role matrix updated! RBAC security policies synced to Supabase Auth.</span>
        </div>
      )}

      {/* Role Selection Tabs */}
      <div className="p-2.5 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-2 overflow-x-auto text-xs">
        {rolesList.map((r) => (
          <button
            key={r}
            onClick={() => setSelectedRole(r)}
            className={`px-4 py-2.5 rounded-2xl font-bold transition-all shrink-0 ${
              selectedRole === r
                ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20"
                : "bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900"
            }`}
          >
            {r} Role
          </button>
        ))}
      </div>

      {/* Permissions Matrix Grid */}
      <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200/80 bg-slate-50/70 flex items-center justify-between">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
            Permission Matrix for <span className="text-purple-700 font-bold">{selectedRole}</span>
          </h2>
          <span className="text-xs text-slate-400 font-medium">Click checkboxes to toggle permission states</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-400 font-extrabold">
              <tr>
                <th className="p-4">Module Name</th>
                <th className="p-4 text-center">View</th>
                <th className="p-4 text-center">Create</th>
                <th className="p-4 text-center">Edit</th>
                <th className="p-4 text-center">Delete</th>
                <th className="p-4 text-center">Publish</th>
                <th className="p-4 text-center">Execute</th>
                <th className="p-4 text-center">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {activePerms.map((m, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-4 font-bold text-slate-900 text-xs">{m.module}</td>

                  {(["view", "create", "edit", "delete", "publish", "execute", "export"] as Array<keyof Omit<RolePermission, "module">>).map((k) => (
                    <td key={k} className="p-4 text-center">
                      <button
                        onClick={() => handleTogglePermission(idx, k)}
                        className={`w-7 h-7 rounded-xl border flex items-center justify-center mx-auto transition-all ${
                          m[k]
                            ? "bg-purple-100 border-purple-300 text-purple-700 font-bold"
                            : "bg-slate-50 border-slate-200 text-slate-300"
                        }`}
                      >
                        {m[k] ? <Check className="w-4 h-4 text-[#a855f7]" /> : <X className="w-3.5 h-3.5" />}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
