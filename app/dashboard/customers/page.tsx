"use client";

import React, { useState } from "react";
import { Users, Search, UserCheck, Calendar, Phone, Star, ShieldCheck, ArrowRight } from "lucide-react";

export default function SignatureCustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const customersData = [
    { name: "Eleanor Adeyemi", phone: "+234 803 123 4221", stays: "12 Direct Bookings", vip: "Platinum VIP", spend: "$8,450.00", contact: "2 hours ago" },
    { name: "Chief Emeka Okafor", phone: "+234 803 555 9911", stays: "8 Direct Bookings", vip: "Gold VIP", spend: "$5,200.00", contact: "14 mins ago" },
    { name: "Dr. Sarah Jenkins", phone: "+1 (415) 555-0128", stays: "4 Direct Bookings", vip: "Silver VIP", spend: "$3,150.00", contact: "Yesterday" },
    { name: "Marcus Sterling", phone: "+1 (312) 555-0199", stays: "2 Direct Bookings", vip: "Guest Member", spend: "$950.00", contact: "3 days ago" }
  ];

  const filtered = customersData.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Multi-Tenant Guest CRM Directory</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Guest &amp; Customer Profiles</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Manage guest call preferences, VIP tiers, direct booking spend, and contact history.</p>
        </div>

        <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-2xl border border-indigo-200 self-start sm:self-auto font-mono">
          1,420 Verified Guest Profiles
        </span>
      </div>

      {/* Table Box */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search guest by name or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 font-medium"
            />
          </div>

          <span className="text-xs text-slate-500 font-semibold">Showing {filtered.length} active profiles</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">Guest Profile</th>
                <th className="py-3 px-3">Phone Line</th>
                <th className="py-3 px-3">Total Direct Stays</th>
                <th className="py-3 px-3">VIP Tier</th>
                <th className="py-3 px-3">Total Lifetime Spend</th>
                <th className="py-3 px-3">Last Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((g, i) => (
                <tr key={i} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-3 font-bold text-slate-900">{g.name}</td>
                  <td className="py-4 px-3 font-mono text-slate-600 font-semibold">{g.phone}</td>
                  <td className="py-4 px-3 text-slate-700 font-medium">{g.stays}</td>
                  <td className="py-4 px-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
                      g.vip === "Platinum VIP"
                        ? "bg-purple-950/90 text-purple-200 border-purple-700/80"
                        : g.vip === "Gold VIP"
                        ? "bg-amber-950/90 text-amber-200 border-amber-700/80"
                        : g.vip === "Silver VIP"
                        ? "bg-slate-800 text-slate-200 border-slate-700"
                        : "bg-blue-950/90 text-blue-200 border-blue-700/80"
                    }`}>
                      {g.vip}
                    </span>
                  </td>
                  <td className="py-4 px-3 font-mono font-bold text-emerald-600">{g.spend}</td>
                  <td className="py-4 px-3 text-slate-500">{g.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
