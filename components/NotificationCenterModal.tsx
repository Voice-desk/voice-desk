"use client";

import React, { useState } from "react";
import {
  Bell,
  X,
  PhoneMissed,
  PhoneForwarded,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  ChevronRight
} from "lucide-react";

interface NotificationItem {
  id: string;
  category: "Missed Call" | "Callback Due" | "Booking Issue" | "AI Quality Alert" | "System Incident";
  title: string;
  description: string;
  time: string;
  read: boolean;
  severity: "high" | "medium" | "info";
  actionUrl: string;
}

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    category: "Callback Due",
    title: "Callback Pending: Marcus Vance",
    description: "Flight delay reported. Guest requested direct callback from Duty Manager.",
    time: "5 mins ago",
    read: false,
    severity: "high",
    actionUrl: "/dashboard/live"
  },
  {
    id: "notif-2",
    category: "AI Quality Alert",
    title: "Low Confidence Flagged in Call #8942-89",
    description: "Victoria AI confidence dropped to 76% during dietary spa menu query.",
    time: "25 mins ago",
    read: false,
    severity: "medium",
    actionUrl: "/dashboard/quality"
  },
  {
    id: "notif-3",
    category: "Booking Issue",
    title: "Penthouse Suite Hold Confirmed",
    description: "Oracle Opera PMS reservation RES-9942 created for Lord Sterling.",
    time: "1 hour ago",
    read: true,
    severity: "info",
    actionUrl: "/dashboard/reservations"
  }
];

export default function NotificationCenterModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);
  const [filter, setFilter] = useState<string>("All");

  if (!isOpen) return null;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const filtered = notifications.filter((n) => {
    if (filter === "Unread") return !n.read;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 h-full flex flex-col justify-between shadow-2xl">
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-purple-400" />
            <h2 className="font-extrabold text-base text-white">System Notification Center</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={markAllRead}
              className="text-xs font-bold text-purple-400 hover:text-purple-300"
            >
              Mark all read
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center gap-2 text-xs">
          {["All", "Unread"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-xl font-bold transition-all ${
                filter === f ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Notification List */}
        <div className="flex-1 p-4 space-y-3 overflow-y-auto">
          {filtered.map((item) => (
            <a
              key={item.id}
              href={item.actionUrl}
              onClick={onClose}
              className={`block p-4 rounded-2xl border transition-all ${
                item.read
                  ? "bg-slate-950/40 border-slate-800/80 text-slate-400"
                  : "bg-purple-950/20 border-purple-500/40 text-slate-100 shadow-md"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  item.severity === "high"
                    ? "bg-rose-500/10 border-rose-500/30 text-rose-400"
                    : item.severity === "medium"
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                    : "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                }`}>
                  {item.category}
                </span>
                <span className="text-[10px] text-slate-500">{item.time}</span>
              </div>

              <h3 className="text-xs font-bold text-white flex items-center justify-between">
                {item.title}
                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">{item.description}</p>
            </a>
          ))}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-slate-800 text-center text-xs text-slate-500">
          Voice Desk AI SOC 2 Real-Time Event Dispatcher
        </div>
      </div>
    </div>
  );
}
