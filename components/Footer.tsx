"use client";

import React from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { PhoneCall, ShieldCheck, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-600 py-12 sm:py-16 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-6">
          
          {/* Brand Info */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="footer-orbit w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
                <PhoneCall className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">
                {SYSTEM_BRAND_CONFIG.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              The 24/7 AI voice receptionist and digital concierge for hospitality.
            </p>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Product</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <a href="/#features" className="hover:text-indigo-600 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/#pricing" className="hover:text-indigo-600 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/signup" className="hover:text-indigo-600 transition-colors">
                  Sign up
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Company</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <a href="/about" className="hover:text-indigo-600 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-indigo-600 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="mailto:support@voicedesk.ai" className="hover:text-indigo-600 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Legal</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <a href="/privacy" className="hover:text-indigo-600 transition-colors">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-indigo-600 transition-colors">
                  Terms of service
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Badges */}
        <div className="pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <div className="text-center sm:text-left">
            © 2026 {SYSTEM_BRAND_CONFIG.name}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-emerald-700 font-semibold shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>SOC 2 ready</span>
            </div>
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-indigo-700 font-semibold shadow-xs">
              <Zap className="w-3.5 h-3.5 text-indigo-600" />
              <span>99.99% uptime</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}


