"use client";

import React, { useState } from "react";
import { Bell, Mail, MessageSquare, Send, CheckCircle2 } from "lucide-react";

export default function NotificationsPage() {
  const [channels, setChannels] = useState({
    emailBookings: true,
    smsEscalations: true,
    whatsappAlerts: true,
    slackWebhook: false
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Notification Center &amp; Alert Channels</h1>
          <p className="text-xs text-slate-500 mt-1">Configure real-time alerts for new bookings, high-value guests, and escalation handoffs.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Alert Channel Delivery Toggles</h2>
        <div className="space-y-3 text-xs">
          {[
            { key: "emailBookings", label: "Email Notifications for New Direct Bookings", desc: "Instant email to ops@grandmeridian.com with guest payload" },
            { key: "smsEscalations", label: "SMS Alerts on Human Escalation Handoffs", desc: "Text alert sent to manager cell when AI transfers a call" },
            { key: "whatsappAlerts", label: "WhatsApp Alerts for VIP Guest Arrivals", desc: "WhatsApp notification for Platinum & Gold VIP callers" }
          ].map((item) => (
            <div key={item.key} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 text-xs block">{item.label}</span>
                <span className="text-[11px] text-slate-500">{item.desc}</span>
              </div>
              <input
                type="checkbox"
                checked={(channels as any)[item.key]}
                onChange={(e) => setChannels({ ...channels, [item.key]: e.target.checked })}
                className="w-4 h-4 text-indigo-600 rounded"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
