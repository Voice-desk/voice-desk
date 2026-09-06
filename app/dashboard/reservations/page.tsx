"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, DollarSign, Building2, Search, Plus, Filter, ArrowRight, Sparkles } from "lucide-react";
import { useUserOrg } from "@/lib/hooks/useUserOrg";

export default function SignatureReservationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { organization, hasReservations, isDemoMode, toggleDemoMode } = useUserOrg();

  const activeOrgName = organization?.name || "Your Hotel Organization";

  const reservationsData = [
    { id: "RES-OPERA-8941", guest: "Dr. Sarah Jenkins", phone: "+1 (415) 555-0128", type: "Executive Ocean Suite #402", date: "Oct 12 - Oct 15, 2026", price: "$1,250.00", deposit: "$250.00 Paid", status: "Opera PMS Confirmed" },
    { id: "RES-OPERA-8942", guest: "Chief Emeka Okafor", phone: "+234 803 555 9911", type: "Penthouse Suite #1201", date: "Oct 14 - Oct 16, 2026", price: "₦1,500,000.00", deposit: "₦300,000.00 Paid", status: "Opera PMS Confirmed" },
    { id: "RES-TABLE-402", guest: "Mrs. Brenda Vance", phone: "+44 20 7946 0912", type: "Terrace Table #14 (4 Guests)", date: "Tonight 8:00 PM", price: "$340.00", deposit: "$50.00 Held", status: "Table Locked" },
    { id: "RES-OPERA-8944", guest: "Marcus Sterling", phone: "+1 (312) 555-0199", type: "Deluxe King Suite #305", date: "Nov 02 - Nov 05, 2026", price: "$950.00", deposit: "$150.00 Paid", status: "Cloudbeds Synced" }
  ];

  const filtered = (hasReservations || isDemoMode)
    ? reservationsData.filter(r =>
        r.guest.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.type.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="space-y-8">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>2-Way Opera PMS &amp; Cloudbeds Real-Time Sync</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Room &amp; Dining Reservations</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Direct voice reservations for <strong>{activeOrgName}</strong> locked into property management systems with SMS receipts.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleDemoMode}
            className={`px-4 py-2.5 rounded-2xl font-bold text-xs transition-all flex items-center space-x-2 border shadow-sm ${
              isDemoMode
                ? "bg-purple-100 text-purple-800 border-purple-300"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>{isDemoMode ? "Showing Demo Bookings" : "Preview Sample Bookings"}</span>
          </button>

          <button className="px-4 py-2.5 rounded-2xl bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center space-x-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
            <Plus className="w-4 h-4" />
            <span>New Manual Reservation</span>
          </button>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 shadow-xl shadow-slate-200/40 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by reservation ID, guest, suite..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a855f7] font-medium"
            />
          </div>

          <span className="text-xs text-slate-500 font-semibold">Showing {filtered.length} active bookings</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">PMS Reference</th>
                <th className="py-3 px-3">Guest Name &amp; Contact</th>
                <th className="py-3 px-3">Inventory Allocation</th>
                <th className="py-3 px-3">Stay Dates</th>
                <th className="py-3 px-3">Total / Deposit</th>
                <th className="py-3 px-3">Sync Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length > 0 ? (
                filtered.map((r, i) => (
                  <tr key={i} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-3 font-mono font-bold text-[#a855f7]">{r.id}</td>
                    <td className="py-4 px-3">
                      <span className="font-bold text-slate-900 block">{r.guest}</span>
                      <span className="text-[11px] text-slate-400 font-mono">{r.phone}</span>
                    </td>
                    <td className="py-4 px-3 text-slate-700 font-medium">{r.type}</td>
                    <td className="py-4 px-3 text-slate-600 font-mono">{r.date}</td>
                    <td className="py-4 px-3">
                      <span className="font-mono font-bold text-slate-900 block">{r.price}</span>
                      <span className="text-[10px] font-mono text-emerald-600 font-bold">{r.deposit}</span>
                    </td>
                    <td className="py-4 px-3">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ● {r.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-500 space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#a855f7] border border-purple-100 flex items-center justify-center mx-auto shadow-xs">
                      <Calendar className="w-7 h-7 text-[#a855f7]" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-extrabold text-slate-900">No Reservations Booked Yet</h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Guest room and dining bookings placed via your AI receptionist will be synced here in real-time with Opera PMS and Cloudbeds.
                      </p>
                    </div>

                    <div className="pt-2 flex justify-center gap-3">
                      <a
                        href="/onboarding"
                        className="px-4 py-2.5 rounded-xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 transition-all"
                      >
                        Run Setup Wizard
                      </a>
                      <button
                        onClick={toggleDemoMode}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-colors"
                      >
                        Preview Sample Bookings
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

