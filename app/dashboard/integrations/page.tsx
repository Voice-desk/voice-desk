"use client";

import React, { useState } from "react";
import {
  Workflow,
  Search,
  Check
} from "lucide-react";

interface IntegrationItem {
  id: string;
  name: string;
  category: "Booking/PMS" | "Telephony" | "Calendar" | "CRM" | "Messaging" | "Payments";
  description: string;
  status: "Connected" | "Disconnected" | "Syncing";
  lastSync: string;
  providerHealth: number;
  authType: "OAuth 2.0" | "API Key" | "SIP Credentials";
}

const MOCK_INTEGRATIONS: IntegrationItem[] = [
  {
    id: "int-1",
    name: "Oracle Opera Cloud PMS 24.1",
    category: "Booking/PMS",
    description: "Real-time room availability, live folio rates, and instant reservation lock.",
    status: "Connected",
    lastSync: "2 mins ago",
    providerHealth: 100,
    authType: "OAuth 2.0"
  },
  {
    id: "int-2",
    name: "Twilio Programmable Voice SIP",
    category: "Telephony",
    description: "Direct 24/7 phone line forwarding and low-latency audio stream.",
    status: "Connected",
    lastSync: "Real-time stream",
    providerHealth: 99.9,
    authType: "SIP Credentials"
  },
  {
    id: "int-3",
    name: "Cloudbeds Hospitality Engine",
    category: "Booking/PMS",
    description: "Syncs multi-property room inventory across OTA channels.",
    status: "Connected",
    lastSync: "15 mins ago",
    providerHealth: 98.5,
    authType: "OAuth 2.0"
  },
  {
    id: "int-4",
    name: "Google Calendar & Outlook",
    category: "Calendar",
    description: "Syncs staff shifts, valet schedules, and spa appointment slots.",
    status: "Connected",
    lastSync: "1 hour ago",
    providerHealth: 100,
    authType: "OAuth 2.0"
  },
  {
    id: "int-5",
    name: "HubSpot Hospitality CRM",
    category: "CRM",
    description: "Auto-creates guest profiles, logs sentiment score, and tracks VIP stay history.",
    status: "Connected",
    lastSync: "5 mins ago",
    providerHealth: 99.2,
    authType: "API Key"
  },
  {
    id: "int-6",
    name: "Stripe & Paystack Payments",
    category: "Payments",
    description: "Dispatches SMS deposit links for direct credit card reservation holds.",
    status: "Connected",
    lastSync: "Real-time webhook",
    providerHealth: 100,
    authType: "API Key"
  },
  {
    id: "int-7",
    name: "WhatsApp Business API",
    category: "Messaging",
    description: "Sends automated WhatsApp booking receipts and concierge updates.",
    status: "Disconnected",
    lastSync: "Never",
    providerHealth: 0,
    authType: "API Key"
  }
];

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<IntegrationItem[]>(MOCK_INTEGRATIONS);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = integrations.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleToggleConnection = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "Connected" ? "Disconnected" : "Connected",
              lastSync: item.status === "Connected" ? "Disconnected" : "Just now"
            }
          : item
      )
    );
  };

  return (
    <div className="space-y-6 text-slate-900 font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider">
            <Workflow className="w-3.5 h-3.5 text-[#a855f7]" />
            <span>Enterprise Integration Gateway</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Integrations Marketplace
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Connect Oracle Opera PMS, Twilio SIP, Google Calendar, HubSpot CRM, WhatsApp, and Stripe payment adapters.
          </p>
        </div>

        {/* Integration Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Connected</span>
            <span className="text-xl font-extrabold text-emerald-600">
              {integrations.filter((i) => i.status === "Connected").length} Adapters
            </span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Gateway Health</span>
            <span className="text-xl font-extrabold text-cyan-700">99.8% Uptime</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Sync Mode</span>
            <span className="text-xl font-extrabold text-purple-700">Real-Time</span>
          </div>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 flex-1">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search integrations by name or service description..."
            className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto text-xs">
          {["All", "Booking/PMS", "Telephony", "Calendar", "CRM", "Messaging", "Payments"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-xl font-bold transition-all shrink-0 ${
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

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 space-y-4 flex flex-col justify-between hover:border-purple-300 transition-all shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 border border-purple-200 px-3 py-1 rounded-full">
                  {item.category}
                </span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border flex items-center gap-1.5 ${
                  item.status === "Connected"
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-slate-100 border-slate-200 text-slate-500"
                }`}>
                  <span className={`w-2 h-2 rounded-full ${item.status === "Connected" ? "bg-emerald-500 animate-ping" : "bg-slate-400"}`}></span>
                  {item.status}
                </span>
              </div>

              <h3 className="font-extrabold text-slate-900 text-base">{item.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3 text-xs font-medium">
              <div className="flex items-center justify-between text-slate-500">
                <span>Auth Standard:</span>
                <span className="font-mono font-bold text-slate-900">{item.authType}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500">
                <span>Last Sync Status:</span>
                <span className="font-mono text-purple-700 font-bold">{item.lastSync}</span>
              </div>

              <button
                onClick={() => handleToggleConnection(item.id)}
                className={`w-full py-2.5 rounded-2xl font-bold text-xs border transition-all flex items-center justify-center gap-2 ${
                  item.status === "Connected"
                    ? "bg-slate-50 border-slate-200 text-rose-600 hover:border-rose-300 hover:bg-rose-50"
                    : "bg-[#a855f7] hover:bg-purple-700 text-white shadow-md shadow-purple-500/20"
                }`}
              >
                {item.status === "Connected" ? "Disconnect Integration" : "Connect Adapter"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
