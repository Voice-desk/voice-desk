"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  Building2,
  Search,
  Plus,
  Filter,
  CheckCircle2,
  ChevronRight,
  PhoneCall,
  Zap,
  MoreHorizontal
} from "lucide-react";

export default function SuperAdminPropertiesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTier, setFilterTier] = useState("ALL");

  const propertiesList = [
    {
      id: "PROP-9042",
      name: "Grand Azure Resort & Spa",
      location: "Miami, FL, USA",
      type: "Hotel & Resort",
      sipLine: "+234 1 888 4000",
      tier: "Starter ($49/mo)",
      status: "Active",
      callsThisMonth: 1482
    },
    {
      id: "PROP-9043",
      name: "Bistro Bella Fine Dining",
      location: "New York, NY, USA",
      type: "Restaurant & Bar",
      sipLine: "+1 (212) 555-0192",
      tier: "Growth ($99/mo)",
      status: "Active",
      callsThisMonth: 840
    },
    {
      id: "PROP-9044",
      name: "Eko Royal Palms & Suites",
      location: "Lagos, Nigeria",
      type: "Luxury Resort",
      sipLine: "+234 803 555 9900",
      tier: "Enterprise ($199/mo)",
      status: "Active",
      callsThisMonth: 3910
    },
    {
      id: "PROP-9045",
      name: "Horizon Beach Club Concierge",
      location: "San Jose, Costa Rica",
      type: "Beach Club",
      sipLine: "+506 2200 4910",
      tier: "Starter ($49/mo)",
      status: "Active",
      callsThisMonth: 412
    }
  ];

  const filteredProperties = propertiesList.filter((prop) => {
    const matchesSearch =
      prop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prop.id.toLowerCase().includes(searchQuery.toLowerCase());

    if (filterTier === "ALL") return matchesSearch;
    if (filterTier === "STARTER") return matchesSearch && prop.tier.includes("49");
    if (filterTier === "GROWTH") return matchesSearch && prop.tier.includes("99");
    if (filterTier === "ENTERPRISE") return matchesSearch && prop.tier.includes("199");
    return matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Tenant Multi-Property Directory</h1>
          <p className="text-xs text-slate-500 mt-1">Manage active subscribers, SIP lines, and tenant organization environments.</p>
        </div>

        <a
          href="/dashboard"
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center space-x-2"
        >
          <Building2 className="w-4 h-4" />
          <span>Switch to Property View</span>
        </a>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Filter by property name, city, ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600"
            />
          </div>

          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setFilterTier("ALL")}
              className={`px-3 py-1.5 rounded-lg transition-all ${filterTier === "ALL" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"}`}
            >
              All Tiers (142)
            </button>
            <button
              onClick={() => setFilterTier("STARTER")}
              className={`px-3 py-1.5 rounded-lg transition-all ${filterTier === "STARTER" ? "bg-white text-indigo-600 shadow-xs" : "text-slate-600"}`}
            >
              Starter ($49)
            </button>
            <button
              onClick={() => setFilterTier("GROWTH")}
              className={`px-3 py-1.5 rounded-lg transition-all ${filterTier === "GROWTH" ? "bg-white text-indigo-600 shadow-xs" : "text-slate-600"}`}
            >
              Growth ($99)
            </button>
            <button
              onClick={() => setFilterTier("ENTERPRISE")}
              className={`px-3 py-1.5 rounded-lg transition-all ${filterTier === "ENTERPRISE" ? "bg-white text-indigo-600 shadow-xs" : "text-slate-600"}`}
            >
              Enterprise ($199)
            </button>
          </div>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {filteredProperties.map((prop) => (
            <div
              key={prop.id}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 hover:border-indigo-300 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-indigo-600">{prop.id}</span>
                    <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {prop.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{prop.name}</h3>
                  <p className="text-xs text-slate-500">{prop.location} • {prop.type}</p>
                </div>

                <span className="text-xs font-bold font-mono px-3 py-1 rounded-xl bg-white border border-slate-200 text-slate-800">
                  {prop.tier}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs border-t border-slate-200/80">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-medium">SIP Trunk Line</span>
                  <span className="font-mono font-bold text-slate-800">{prop.sipLine}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-medium">Calls This Month</span>
                  <span className="font-mono font-bold text-slate-800">{prop.callsThisMonth.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-end pt-1">
                <a
                  href="/dashboard"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1"
                >
                  <span>Open Console</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
