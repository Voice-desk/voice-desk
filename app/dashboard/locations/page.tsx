"use client";

import React from "react";
import { MapPin, Phone, Building2, Globe } from "lucide-react";

export default function LocationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Property Locations &amp; Branches</h1>
          <p className="text-xs text-slate-500 mt-1">Manage physical property addresses, phone routing lines, and local branches.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { name: "Grand Meridian Main Resort", address: "14 Oceanfront Drive, Lagos, Nigeria", phone: "+234 1 888 4000", lines: "4 Active SIP Lines", status: "Primary Location" },
          { name: "Danube Boutique Hotel", address: "88 Riverside Boulevard, Vienna, Austria", phone: "+43 1 555 9000", lines: "2 Active SIP Lines", status: "Branch Location" }
        ].map((loc, i) => (
          <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                {loc.status}
              </span>
              <span className="text-xs text-indigo-600 font-mono font-bold">{loc.lines}</span>
            </div>

            <div>
              <h3 className="font-extrabold text-slate-900 text-base">{loc.name}</h3>
              <p className="text-xs text-slate-500 flex items-center space-x-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{loc.address}</span>
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-mono text-slate-700 font-bold">{loc.phone}</span>
              <span className="text-xs text-indigo-600 font-bold cursor-pointer hover:underline">Edit Branch Routing</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
