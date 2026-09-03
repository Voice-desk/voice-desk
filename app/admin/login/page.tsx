"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { ShieldAlert, Lock, ArrowRight, CheckCircle2, ShieldCheck, KeyRound } from "lucide-react";

export default function SignatureSuperAdminLoginPage() {
  const [email, setEmail] = useState("admin@voicedesk.ai");
  const [password, setPassword] = useState("••••••••••••");
  const [securityPin, setSecurityPin] = useState("894210");
  const [loading, setLoading] = useState(false);

  const handleAdminSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href = "/admin";
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50/90 text-slate-900 font-sans flex flex-col justify-between selection:bg-indigo-600 selection:text-white">
      {/* Top Header */}
      <header className="px-6 py-5 bg-white border-b border-slate-200/90 flex items-center justify-between shadow-2xs">
        <a href="/" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-indigo-700 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 font-black">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <span className="text-base font-black tracking-tight text-slate-900 block leading-tight">
              {SYSTEM_BRAND_CONFIG.name}
            </span>
            <span className="text-[10px] text-indigo-600 font-mono font-bold uppercase tracking-wider block">
              Super-Admin Clearance Portal
            </span>
          </div>
        </a>

        <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>SOC 2 Type II Encrypted</span>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 max-w-md mx-auto px-4 py-12 w-full flex items-center justify-center">
        <div className="w-full bg-white rounded-3xl border border-slate-200/90 p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 mx-auto flex items-center justify-center shadow-xs">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">Super-Admin Executive Sign In</h1>
            <p className="text-xs text-slate-500">Restricted portal for master platform operations, tenant provisioning, and global voice NOC.</p>
          </div>

          <form onSubmit={handleAdminSignIn} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Admin Clearance Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-600 font-medium"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Executive Master Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-600 font-medium"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                2FA Hardware Passkey / Security PIN
              </label>
              <input
                type="text"
                value={securityPin}
                onChange={(e) => setSecurityPin(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-indigo-700 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-600"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-800 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center justify-center space-x-2 transition-all hover:scale-[1.02] mt-2"
            >
              {loading ? (
                <span>Authenticating Clearance...</span>
              ) : (
                <>
                  <span>Authenticate &amp; Access Executive NOC</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center">
            <p className="text-[11px] text-slate-400">
              Unauthorized access attempts are logged and monitored under SOC 2 security protocols.
            </p>
          </div>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-200/80 bg-white">
        © 2026 {SYSTEM_BRAND_CONFIG.name} Master Platform Controller. SOC 2 Type II Certified.
      </footer>
    </div>
  );
}
