"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { BarChart3, PieChart, DollarSign, PhoneCall, TrendingUp } from "lucide-react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";

export default function AnalyticsPage() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<"overview" | "revenue" | "calls">("overview");

  useEffect(() => {
    if (tabParam === "revenue") setActiveTab("revenue");
    else if (tabParam === "calls") setActiveTab("calls");
    else setActiveTab("overview");
  }, [tabParam]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Analytics &amp; Revenue Reports</h1>
          <p className="text-xs text-slate-500 mt-1">Detailed reporting on call volume, revenue conversion, and AI answering efficiency.</p>
        </div>

        <div className="flex items-center space-x-1 bg-slate-200/60 p-1 rounded-xl text-xs font-bold self-start sm:self-auto">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === "overview" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Overview
          </button>

          <button
            onClick={() => setActiveTab("revenue")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === "revenue" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Revenue Breakdown
          </button>

          <button
            onClick={() => setActiveTab("calls")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === "calls" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Call Analytics Log
          </button>
        </div>
      </div>

      {activeTab === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Calls Handled</span>
            <p className="text-3xl font-black text-slate-900 font-mono">1,482</p>
            <p className="text-xs text-emerald-600 font-bold">+24.5% vs last month</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Direct Voice Revenue</span>
            <p className="text-3xl font-black text-indigo-600 font-mono">{SYSTEM_BRAND_CONFIG.currency}48,250.00</p>
            <p className="text-xs text-emerald-600 font-bold">From 48 room reservations</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Automated Resolution</span>
            <p className="text-3xl font-black text-slate-900 font-mono">94.8%</p>
            <p className="text-xs text-slate-500">Only 5.2% escalated to human staff</p>
          </div>
        </div>
      )}

      {activeTab === "revenue" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
          <h2 className="text-sm font-extrabold text-slate-900">Revenue Breakdown by Booking Type</h2>
          <div className="space-y-3">
            {[
              { type: "Executive Suite Direct Bookings", amount: "$28,400.00", count: "24 Reservations" },
              { type: "Penthouse & VIP Bookings", amount: "$14,500.00", count: "12 Reservations" },
              { type: "Dining & Tasting Menu Holds", amount: "$5,350.00", count: "12 Table Bookings" }
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 text-xs block">{item.type}</span>
                  <span className="text-[11px] text-slate-500">{item.count}</span>
                </div>
                <span className="font-mono font-bold text-emerald-600 text-sm">{item.amount}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "calls" && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
          <h2 className="text-sm font-extrabold text-slate-900">Call Volume &amp; Peak Hour Distribution</h2>
          <p className="text-xs text-slate-500">Peak call volume occurs between 11:00 AM - 2:00 PM and 6:00 PM - 8:30 PM daily.</p>
        </div>
      )}
    </div>
  );
}
