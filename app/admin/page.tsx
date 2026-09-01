"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  Building2,
  PhoneCall,
  DollarSign,
  Zap,
  TrendingUp,
  Server,
  Plus,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Sliders,
  ChevronRight,
  Activity
} from "lucide-react";

export default function SuperAdminOverviewPage() {
  const [tenantProperties, setTenantProperties] = useState([
    {
      id: "PROP-9042",
      name: "Grand Azure Resort & Spa",
      location: "Miami, FL, USA",
      lines: 14,
      tier: "Starter ($49/mo)",
      mrr: "$49.00",
      status: "Active",
      health: "100% SLA"
    },
    {
      id: "PROP-9043",
      name: "Bistro Bella Fine Dining",
      location: "New York, NY, USA",
      lines: 4,
      tier: "Growth ($99/mo)",
      mrr: "$99.00",
      status: "Active",
      health: "100% SLA"
    },
    {
      id: "PROP-9044",
      name: "Eko Royal Palms & Suites",
      location: "Lagos, Nigeria",
      lines: 28,
      tier: "Enterprise ($199/mo)",
      mrr: "$199.00",
      status: "Active",
      health: "99.9% SLA"
    },
    {
      id: "PROP-9045",
      name: "Horizon Beach Club Concierge",
      location: "San Jose, Costa Rica",
      lines: 2,
      tier: "Starter ($49/mo)",
      mrr: "$49.00",
      status: "Active",
      health: "100% SLA"
    }
  ]);

  const [showProvisionModal, setShowProvisionModal] = useState(false);
  const [newPropName, setNewPropName] = useState("");
  const [newPropLocation, setNewPropLocation] = useState("");
  const [newPropTier, setNewPropTier] = useState("Starter ($49/mo)");

  const handleProvisionProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPropName.trim()) return;

    const newProp = {
      id: `PROP-${Math.floor(1000 + Math.random() * 9000)}`,
      name: newPropName.trim(),
      location: newPropLocation.trim() || "Global",
      lines: 4,
      tier: newPropTier,
      mrr: newPropTier.includes("49") ? "$49.00" : newPropTier.includes("99") ? "$99.00" : "$199.00",
      status: "Active",
      health: "100% SLA"
    };

    setTenantProperties([newProp, ...tenantProperties]);
    setNewPropName("");
    setNewPropLocation("");
    setShowProvisionModal(false);
  };

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200">
              Voice Desk AI — Global Platform Control
            </span>
            <span className="flex items-center space-x-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>All 4 Regional Nodes Active</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Platform Master Console
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Managing <strong className="text-slate-900">142 active tenant properties</strong> across US, UK, and West Africa with sub-300ms neural voice stream routing.
          </p>
        </div>

        <button
          onClick={() => setShowProvisionModal(true)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Provision Tenant Property</span>
        </button>
      </div>

      {/* Global Platform Metric Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Active Tenant Properties</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Building2 className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <p className="text-3xl font-black font-mono text-slate-900">142</p>
              <span className="text-xs font-bold text-emerald-600 flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" />
                +14 this month
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Across 18 hospitality groups</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Monthly Voice Traffic</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <PhoneCall className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">384,920</p>
            <p className="text-xs text-slate-500 mt-1">Calls handled with 0 audio dropped</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Monthly Recurring Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">$18,450.00</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">+22% MRR growth YoY</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Global Speech Latency</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Zap className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">265ms</p>
            <p className="text-xs text-slate-500 mt-1">Average TTS & ASR roundtrip</p>
          </div>
        </div>
      </section>

      {/* Tenant Properties Directory Table */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Tenant Properties & Telephony Accounts</h2>
            <p className="text-xs text-slate-500">Active subscriber accounts, SIP line allocations, and subscription plans.</p>
          </div>
          <button
            onClick={() => setShowProvisionModal(true)}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1"
          >
            <span>+ Add Property</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Property ID</th>
                <th className="py-3 px-4">Property Name</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">SIP Lines</th>
                <th className="py-3 px-4">Plan Tier</th>
                <th className="py-3 px-4">MRR</th>
                <th className="py-3 px-4">System SLA</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tenantProperties.map((prop) => (
                <tr key={prop.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-xs text-indigo-600">
                    {prop.id}
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-900 text-xs">
                    {prop.name}
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-500">
                    {prop.location}
                  </td>
                  <td className="py-4 px-4 text-xs font-mono font-bold text-slate-700">
                    {prop.lines} Channels
                  </td>
                  <td className="py-4 px-4 text-xs font-semibold text-slate-800">
                    {prop.tier}
                  </td>
                  <td className="py-4 px-4 font-mono font-bold text-xs text-emerald-600">
                    {prop.mrr}
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span>● {prop.health}</span>
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <a
                      href="/dashboard"
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center justify-end space-x-1"
                    >
                      <span>Manage</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Global Infrastructure Status Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-700">
            <span className="text-xs font-bold uppercase tracking-wider">Twilio SIP Trunk Clusters</span>
            <Server className="w-4 h-4 text-indigo-600" />
          </div>
          <p className="text-sm font-bold text-slate-900">Primary US-EAST & EU-WEST Nodes</p>
          <span className="text-[10px] text-emerald-600 font-semibold block">● Operational (0 packet loss)</span>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-700">
            <span className="text-xs font-bold uppercase tracking-wider">ElevenLabs Neural TTS Engines</span>
            <Zap className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-sm font-bold text-slate-900">Hospitality Voice v2 (Victoria & Alexander)</p>
          <span className="text-[10px] text-emerald-600 font-semibold block">● Synced (Sub-300ms stream)</span>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-700">
            <span className="text-xs font-bold uppercase tracking-wider">Opera PMS & Webhook Grid</span>
            <Globe className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-sm font-bold text-slate-900">Oracle Opera Cloud v24.2 Connectors</p>
          <span className="text-[10px] text-emerald-600 font-semibold block">● Verified Webhook Stream</span>
        </div>
      </div>

      {/* Provision Property Modal */}
      {showProvisionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white text-slate-900 w-full max-w-md rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-5">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Provision New Property Account</h3>
              <p className="text-xs text-slate-500">
                Allocate new Twilio SIP lines and provision tenant environment.
              </p>
            </div>

            <form onSubmit={handleProvisionProperty} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Property Name
                </label>
                <input
                  type="text"
                  required
                  value={newPropName}
                  onChange={(e) => setNewPropName(e.target.value)}
                  placeholder="e.g. Royal Mirage Boutique Hotel"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Location (City, Country)
                </label>
                <input
                  type="text"
                  value={newPropLocation}
                  onChange={(e) => setNewPropLocation(e.target.value)}
                  placeholder="e.g. Paris, France"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Subscription Tier
                </label>
                <select
                  value={newPropTier}
                  onChange={(e) => setNewPropTier(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                >
                  <option value="Starter ($49/mo)">Starter Plan ($49/mo)</option>
                  <option value="Growth ($99/mo)">Growth Plan ($99/mo)</option>
                  <option value="Enterprise ($199/mo)">Enterprise Plan ($199/mo)</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProvisionModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20"
                >
                  Provision Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
