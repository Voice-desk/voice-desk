"use client";

import React from "react";
import { Clock, Sparkles, User, Calendar } from "lucide-react";

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Appointments &amp; Spa Schedule</h1>
          <p className="text-xs text-slate-500 mt-1">Guest spa treatments, shuttle bookings, and concierge sessions.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Today's Scheduled Appointments</h2>
        <div className="space-y-3">
          {[
            { service: "Couples Aromatherapy Spa Session", guest: "Marcus Sterling", time: "Today 4:00 PM", staff: "Therapist Elena" },
            { service: "Airport Shuttle Pickup (VIP Terminal)", guest: "Dr. Sarah Jenkins", time: "Tomorrow 6:00 AM", staff: "Driver Samuel" }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 text-xs block">{item.service}</span>
                <span className="text-[11px] text-slate-500">Guest: {item.guest} • Assigned to: {item.staff}</span>
              </div>
              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
