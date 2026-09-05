"use client";

import React, { useState } from "react";
import {
  Sliders,
  CheckCircle2,
  Lock,
  Unlock,
  Terminal,
  Search
} from "lucide-react";

interface AIToolCapability {
  id: string;
  name: string;
  purpose: string;
  category: "Booking" | "Guest Services" | "Telephony" | "Messaging" | "Financial";
  permission: "Allowed" | "Restricted" | "Disabled";
  requiresConfirmation: "No" | "Yes" | "Policy-Based";
  targetSystem: string;
  executions24h: number;
  successRate: number;
  enabled: boolean;
}

const INITIAL_TOOLS: AIToolCapability[] = [
  {
    id: "tool-1",
    name: "check_room_availability",
    purpose: "Queries Oracle Opera PMS for vacant suites, rates, and stay packages.",
    category: "Booking",
    permission: "Allowed",
    requiresConfirmation: "No",
    targetSystem: "Oracle Opera PMS 24.1",
    executions24h: 342,
    successRate: 99.7,
    enabled: true
  },
  {
    id: "tool-2",
    name: "create_reservation",
    purpose: "Reserves suites and processes guest booking confirmations in PMS.",
    category: "Booking",
    permission: "Allowed",
    requiresConfirmation: "Yes",
    targetSystem: "Oracle Opera PMS 24.1",
    executions24h: 128,
    successRate: 98.4,
    enabled: true
  },
  {
    id: "tool-3",
    name: "cancel_reservation",
    purpose: "Processes booking cancellations according to hotel refund rules.",
    category: "Booking",
    permission: "Restricted",
    requiresConfirmation: "Yes",
    targetSystem: "Oracle Opera PMS 24.1",
    executions24h: 18,
    successRate: 100,
    enabled: true
  },
  {
    id: "tool-4",
    name: "initiate_warm_transfer",
    purpose: "Performs warm phone handoff to Duty Manager or Front Desk staff.",
    category: "Telephony",
    permission: "Allowed",
    requiresConfirmation: "Policy-Based",
    targetSystem: "Twilio SIP Gateway",
    executions24h: 42,
    successRate: 97.6,
    enabled: true
  },
  {
    id: "tool-5",
    name: "send_sms_followup",
    purpose: "Dispatches SMS confirmation links, directions, and Wi-Fi codes.",
    category: "Messaging",
    permission: "Allowed",
    requiresConfirmation: "No",
    targetSystem: "Twilio SMS Gateway",
    executions24h: 215,
    successRate: 99.1,
    enabled: true
  },
  {
    id: "tool-6",
    name: "process_folio_charge",
    purpose: "Charges room folio or deposits via Stripe payment gateway.",
    category: "Financial",
    permission: "Restricted",
    requiresConfirmation: "Yes",
    targetSystem: "Stripe Billing Engine",
    executions24h: 65,
    successRate: 96.8,
    enabled: false
  }
];

export default function ToolsPermissionsPage() {
  const [tools, setTools] = useState<AIToolCapability[]>(INITIAL_TOOLS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [notification, setNotification] = useState<string | null>(null);

  const filteredTools = tools.filter((t) => {
    const matchesCat = activeCategory === "All" || t.category === activeCategory;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleToggleTool = (id: string) => {
    setTools((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextState = !t.enabled;
          setNotification(`Tool "${t.name}" has been ${nextState ? "ENABLED" : "DISABLED"}.`);
          setTimeout(() => setNotification(null), 3000);
          return { ...t, enabled: nextState };
        }
        return t;
      })
    );
  };

  const handleToggleConfirmation = (id: string) => {
    setTools((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextConf = t.requiresConfirmation === "Yes" ? "No" : "Yes";
          setNotification(`Updated confirmation requirement for "${t.name}" to: ${nextConf}.`);
          setTimeout(() => setNotification(null), 3000);
          return { ...t, requiresConfirmation: nextConf };
        }
        return t;
      })
    );
  };

  return (
    <div className="space-y-6 text-slate-900 font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5 text-cyan-600" />
            <span>AI Capabilities Security Gateway</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            AI Tools &amp; Permissions Matrix
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Define execution permissions, mandate explicit staff confirmation rules, and audit tool invocation rates.
          </p>
        </div>

        {/* System Safeguard Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Active Tools</span>
            <span className="text-xl font-extrabold text-emerald-600">
              {tools.filter((t) => t.enabled).length} / {tools.length}
            </span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">24h Executions</span>
            <span className="text-xl font-extrabold text-[#a855f7]">810 Calls</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Success Rate</span>
            <span className="text-xl font-extrabold text-cyan-700">98.9%</span>
          </div>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 flex-1">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search AI capabilities by name or target system..."
            className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto text-xs">
          {["All", "Booking", "Telephony", "Messaging", "Financial"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
                activeCategory === cat
                  ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20"
                  : "bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Capabilities Matrix Table */}
      <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-400 font-extrabold">
              <tr>
                <th className="p-4">Capability / Tool Name</th>
                <th className="p-4">Target System</th>
                <th className="p-4">Permission State</th>
                <th className="p-4">Explicit Staff Confirmation</th>
                <th className="p-4">24h Telemetry</th>
                <th className="p-4 text-right">Enable / Disable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredTools.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-4 space-y-1">
                    <div className="flex items-center gap-2 font-mono font-bold text-xs text-purple-700">
                      <Terminal className="w-4 h-4 text-cyan-600" />
                      <span>{t.name}</span>
                    </div>
                    <p className="text-slate-500 text-xs">{t.purpose}</p>
                  </td>

                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 font-mono text-slate-700 font-bold">
                      {t.targetSystem}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full border font-bold text-[11px] ${
                      t.permission === "Allowed"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : t.permission === "Restricted"
                        ? "bg-amber-50 border-amber-200 text-amber-800"
                        : "bg-rose-50 border-rose-200 text-rose-700"
                    }`}>
                      {t.permission}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => handleToggleConfirmation(t.id)}
                      className={`px-3 py-1.5 rounded-xl border font-bold text-xs flex items-center gap-1.5 transition-all ${
                        t.requiresConfirmation === "Yes"
                          ? "bg-amber-50 border-amber-200 text-amber-800"
                          : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-900"
                      }`}
                    >
                      {t.requiresConfirmation === "Yes" ? <Lock className="w-3.5 h-3.5 text-amber-600" /> : <Unlock className="w-3.5 h-3.5" />}
                      <span>Confirmation: {t.requiresConfirmation}</span>
                    </button>
                  </td>

                  <td className="p-4 space-y-0.5">
                    <div className="font-bold text-slate-900">{t.executions24h} calls</div>
                    <div className="text-[11px] text-emerald-700 font-mono font-bold">{t.successRate}% Success</div>
                  </td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleToggleTool(t.id)}
                      className={`px-4 py-2 rounded-xl font-bold text-xs border transition-all ${
                        t.enabled
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100"
                          : "bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-900"
                      }`}
                    >
                      {t.enabled ? "Active" : "Disabled"}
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
