"use client";

import React from "react";
import { Clock, CheckCircle2 } from "lucide-react";

export default function BusinessHoursPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Business Hours &amp; Operating Shifts</h1>
          <p className="text-xs text-slate-500 mt-1">Configure front desk 24/7 coverage, restaurant kitchen hours, and AI after-hours routing.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Weekly Department Operating Schedule</h2>
        <div className="space-y-3">
          {[
            { dept: "Hotel Front Desk & Reception", schedule: "24 Hours / 7 Days a Week", status: "24/7 AI Voice Active" },
            { dept: "Terrace Fine Dining Restaurant", schedule: "Mon - Sun: 12:00 PM - 11:00 PM", status: "AI Table Booking Active" },
            { dept: "Spa & Wellness Center", schedule: "Mon - Sat: 8:00 AM - 8:00 PM", status: "AI Appointment Active" }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 text-xs block">{item.dept}</span>
                <span className="text-[11px] text-slate-500 font-mono">{item.schedule}</span>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
