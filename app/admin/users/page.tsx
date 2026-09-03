"use client";

import React, { useState } from "react";
import { Users, Shield, Search, UserCheck, KeyRound, AlertTriangle, CheckCircle2, UserX } from "lucide-react";

export default function SignatureGlobalUserGovernancePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState([
    { id: "USR-001", name: "Eleanor Adeyemi", email: "eleanor@grandmeridian.com", property: "Grand Meridian Oceanfront Resort", role: "Property Owner", status: "Active" },
    { id: "USR-002", name: "Chief Emeka Okafor", email: "emeka@okaforholdings.ng", property: "Danube Boutique Hotel", role: "General Manager", status: "Active" },
    { id: "USR-003", name: "Dr. Sarah Jenkins", email: "sarah@jenkinsresorts.com", property: "Cedar & Co Fine Dining", role: "Operations Lead", status: "Active" },
    { id: "USR-004", name: "Samuel Okafor", email: "samuel@grandmeridian.com", property: "Grand Meridian Oceanfront Resort", role: "Front Desk Staff", status: "Active" }
  ]);

  const [notification, setNotification] = useState<string | null>(null);

  const handleRoleChange = (id: string, newRole: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
    setNotification(`User role updated to ${newRole}!`);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleToggleStatus = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === "Active" ? "Suspended" : "Active" } : u));
    setNotification("User account status updated!");
    setTimeout(() => setNotification(null), 4000);
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.property.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Master Staff Security &amp; Access Directory</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Global User Governance</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Manage user accounts across all tenant properties, promote security roles, and enforce security policies.</p>
        </div>

        <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-3.5 py-1.5 rounded-2xl border border-indigo-200 self-start sm:self-auto">
          {users.length} Platform Users Registered
        </span>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search user by name, email, or property..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 font-medium"
            />
          </div>

          <span className="text-xs text-slate-500 font-semibold">Showing {filtered.length} user records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">User ID</th>
                <th className="py-3 px-3">User Profile</th>
                <th className="py-3 px-3">Assigned Tenant Property</th>
                <th className="py-3 px-3">Security Role</th>
                <th className="py-3 px-3">Account Status</th>
                <th className="py-3 px-3">Master Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-3 font-mono font-bold text-indigo-600">{u.id}</td>
                  <td className="py-4 px-3">
                    <span className="font-bold text-slate-900 block">{u.name}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{u.email}</span>
                  </td>
                  <td className="py-4 px-3 text-slate-700 font-medium">{u.property}</td>
                  <td className="py-4 px-3">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-indigo-700 font-bold text-xs focus:outline-none"
                    >
                      <option value="Super-Admin">Super-Admin</option>
                      <option value="Property Owner">Property Owner</option>
                      <option value="General Manager">General Manager</option>
                      <option value="Front Desk Staff">Front Desk Staff</option>
                      <option value="Auditor">Auditor</option>
                    </select>
                  </td>
                  <td className="py-4 px-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      u.status === "Active" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-rose-50 text-rose-700 border border-rose-200"
                    }`}>
                      ● {u.status}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <button
                      onClick={() => handleToggleStatus(u.id)}
                      className={`px-3 py-1 rounded-xl font-bold text-[11px] transition-colors ${
                        u.status === "Active" ? "bg-slate-100 hover:bg-rose-100 text-rose-700 border border-rose-200" : "bg-emerald-600 hover:bg-emerald-700 text-white"
                      }`}
                    >
                      {u.status === "Active" ? "Suspend Access" : "Re-activate"}
                    </button>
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
