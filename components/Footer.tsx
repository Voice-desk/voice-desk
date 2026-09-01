"use client";

import React from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { PhoneCall, ShieldCheck, Lock, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <PhoneCall className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {SYSTEM_BRAND_CONFIG.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              24/7 Virtual Voice Receptionist for Hotels, Luxury Resorts & Top Restaurants. Never miss another booking call.
            </p>
          </div>

          {/* Col 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Solutions</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li><a href="/hotels" className="hover:text-white transition-colors">Hotels & Resorts</a></li>
              <li><a href="/restaurants" className="hover:text-white transition-colors">Restaurants & QSRs</a></li>
              <li><a href="/demo" className="hover:text-white transition-colors">Live Voice Simulator</a></li>
              <li><a href="/pricing" className="hover:text-white transition-colors">Pricing & ROI Calculator</a></li>
            </ul>
          </div>

          {/* Col 3: Platform & Console */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Platform</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li><a href="/dashboard/logs" className="hover:text-white transition-colors">Call Logs Console</a></li>
              <li><a href="/dashboard/receptionist" className="hover:text-white transition-colors">Voice Prompt Settings</a></li>
              <li><a href="/login" className="hover:text-white transition-colors">Client Portal Login</a></li>
            </ul>
          </div>

          {/* Col 4: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Company</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/company" className="hover:text-white transition-colors">Careers & Press</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact Sales</a></li>
            </ul>
          </div>

        </div>

        {/* Security & Uptime Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center space-x-1.5 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>SOC 2 Type II Certified</span>
            </div>
            <div className="flex items-center space-x-1.5 text-indigo-400">
              <Lock className="w-4 h-4" />
              <span>PCI DSS v4 Vault</span>
            </div>
            <div className="flex items-center space-x-1.5 text-amber-400">
              <Zap className="w-4 h-4" />
              <span>99.99% Call SLA Uptime</span>
            </div>
          </div>

          <div>
            © {new Date().getFullYear()} Voice Desk AI Inc. Canary Technologies inspired architecture.
          </div>
        </div>
      </div>
    </footer>
  );
}
