"use client";

import React from "react";
import { Layers, Plus, DollarSign, CheckCircle2 } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Services Catalog &amp; Rates</h1>
          <p className="text-xs text-slate-500 mt-1">Configure room types, dining packages, and amenity pricing for the AI.</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-1.5">
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Executive Ocean Suite", category: "Hotel Rooms", price: "$416 / night", desc: "King bed, ocean view terrace, complimentary breakfast" },
          { title: "Deluxe King Room", category: "Hotel Rooms", price: "$249 / night", desc: "King bed, city view, high-speed Wi-Fi" },
          { title: "Chef's Tasting Menu", category: "Dining", price: "$85 / guest", desc: "5-course curated tasting menu with wine pairing option" }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
              {item.category}
            </span>
            <h3 className="font-extrabold text-slate-900 text-base">{item.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between font-mono font-bold text-indigo-600 text-sm">
              <span>{item.price}</span>
              <span className="text-[10px] text-emerald-600 font-sans font-semibold">● Active in AI</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
