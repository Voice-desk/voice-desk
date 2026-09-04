"use client";

import React, { useState, useEffect } from "react";
import { Search, X, LayoutDashboard, PhoneCall, BrainCircuit, Sliders, BarChart3, Users, Calendar, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery("");
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickLinks = [
    { label: "Dashboard Overview", href: "/dashboard", icon: LayoutDashboard, category: "Navigation" },
    { label: "Live Active Calls", href: "/dashboard/live", icon: PhoneCall, category: "Operations" },
    { label: "Guest Reservations", href: "/dashboard/reservations", icon: Calendar, category: "Business" },
    { label: "AI Receptionist Settings", href: "/dashboard/ai", icon: BrainCircuit, category: "AI Console" },
    { label: "Knowledge Base Editor", href: "/dashboard/knowledge", icon: Sparkles, category: "AI Console" },
    { label: "Human Escalation Rules", href: "/dashboard/escalation", icon: ShieldCheck, category: "AI Console" },
    { label: "Stripe Billing & Plans", href: "/dashboard/billing", icon: BarChart3, category: "Settings" },
    { label: "Property Settings", href: "/dashboard/settings", icon: Sliders, category: "Settings" }
  ];

  const filteredLinks = quickLinks.filter(item =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 text-slate-100 w-full max-w-xl rounded-3xl border border-slate-800 shadow-2xl overflow-hidden space-y-0 backdrop-blur-xl">
        
        {/* Search Bar Input Header */}
        <div className="p-4 border-b border-slate-800 flex items-center space-x-3 bg-slate-950/60">
          <Search className="w-5 h-5 text-indigo-400 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Type a command or search calls, guests, settings... (ESC to exit)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-sm bg-transparent border-none text-slate-100 focus:outline-none placeholder-slate-400 font-medium"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Results List */}
        <div className="max-h-80 overflow-y-auto p-3 space-y-1">
          {filteredLinks.length > 0 ? (
            filteredLinks.map((item, idx) => {
              const Icon = item.icon;
              return (
                <a
                  key={idx}
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-indigo-950/60 hover:text-indigo-300 transition-colors group text-xs font-semibold text-slate-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-slate-800 group-hover:bg-indigo-600 group-hover:text-white transition-colors text-slate-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-bold text-slate-100 group-hover:text-indigo-300">{item.label}</span>
                      <span className="text-[10px] text-slate-400 group-hover:text-indigo-400">{item.category}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                </a>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-slate-400">
              No matching commands or pages found for "<strong className="text-slate-200">{query}</strong>".
            </div>
          )}
        </div>

        {/* Footer Shortcut Indicator */}
        <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Tip: Press <kbd className="px-1.5 py-0.5 rounded border border-slate-700 bg-slate-800 font-mono text-slate-300">⌘K</kbd> anywhere to open</span>
          <span className="font-mono text-indigo-400 font-bold">Voice Desk AI v4.5</span>
        </div>
      </div>
    </div>
  );
}
