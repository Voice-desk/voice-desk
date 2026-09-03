"use client";

import React from "react";
import { MessageSquare, Send, CheckCircle2 } from "lucide-react";

export default function MessagingPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Automated SMS &amp; Messaging Center</h1>
          <p className="text-xs text-slate-500 mt-1">Configure text templates, reservation deposit links, and WhatsApp reminders.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">SMS Notification Templates</h2>
        <div className="space-y-3">
          {[
            { name: "Room Reservation Deposit Link", preview: "Hello {guest_name}, thank you for calling Grand Meridian! Click here to complete your room deposit: {link}" },
            { name: "Restaurant Table Confirmation", preview: "Your table for {party_size} is confirmed for {date_time}. Directions: {map_link}" }
          ].map((msg, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-1">
              <span className="font-bold text-slate-900 text-xs block">{msg.name}</span>
              <p className="text-xs text-slate-600 font-mono bg-white p-2.5 rounded-lg border border-slate-200">{msg.preview}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
