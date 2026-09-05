"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { createClient } from "@/lib/supabase/client";
import {
  PhoneCall,
  Mail,
  ArrowRight,
  Shield,
  CheckCircle2,
  KeyRound,
  ArrowLeft,
  Lock,
  Clock,
  ShieldCheck,
  AlertCircle,
  Loader2
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setErrorMessage(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/dashboard/settings`,
      });

      if (error) {
        setErrorMessage(error.message);
        setLoading(false);
      } else {
        setIsSubmitted(true);
        setLoading(false);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to send reset link.");
      setLoading(false);
    }
  };

  return (
    <div className="auth-page flex min-h-screen font-sans selection:bg-[#a855f7] selection:text-white">
      {/* Left Sidebar Pane (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between border-r border-[#a855f7]/30 p-12 text-white relative overflow-hidden">
        <div className="relative z-10">
          <a href="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-white text-[#a855f7] shadow-lg shadow-purple-900/20 font-bold">
              <PhoneCall className="size-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">
              {SYSTEM_BRAND_CONFIG.name}
            </span>
          </a>
        </div>

        <div className="space-y-8 relative z-10 my-auto py-12">
          <div className="space-y-4 max-w-md">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-purple-200">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Account Recovery</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white">
              Secure Access &amp; Password Recovery.
            </h1>
            <p className="text-purple-100 text-base leading-relaxed">
              Request a single-use password reset link to regain instant access to your AI receptionist console.
            </p>
          </div>

          <ul className="space-y-4 pt-2">
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <Lock className="size-4" />
              </div>
              <span className="text-sm font-medium text-purple-50">
                256-bit encrypted single-use security token
              </span>
            </li>
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <Clock className="size-4" />
              </div>
              <span className="text-sm font-medium text-purple-50">
                Instant delivery to your verified work email
              </span>
            </li>
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <ShieldCheck className="size-4" />
              </div>
              <span className="text-sm font-medium text-purple-50">
                SOC 2 Type II compliant security protocols
              </span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-purple-200 relative z-10">
          © {new Date().getFullYear()} {SYSTEM_BRAND_CONFIG.name}. All rights reserved.
        </p>
      </div>

      {/* Right Recovery Form Pane */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-md space-y-6 p-8 rounded-3xl my-auto">
          {/* Mobile Header Brand */}
          <div className="flex items-center justify-between lg:hidden mb-2">
            <a href="/" className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#a855f7] text-white shadow-md">
                <PhoneCall className="size-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                {SYSTEM_BRAND_CONFIG.name}
              </span>
            </a>
          </div>

          <div>
            <a
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-purple-400 transition-colors mb-4"
            >
              <ArrowLeft className="size-4" />
              Back to Login
            </a>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold flex items-start gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {isSubmitted ? (
            <div className="text-center space-y-4 py-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-2xl font-extrabold text-white">Password Reset Link Sent</h2>
              <p className="text-xs text-slate-300 leading-relaxed max-w-xs mx-auto">
                We sent a secure password reset link to <strong className="text-white font-mono">{email}</strong>. Check your inbox to proceed.
              </p>
              <div className="pt-4">
                <a
                  href="/login"
                  className="w-full h-11 rounded-xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs flex items-center justify-center text-center shadow-md shadow-purple-500/25 transition-all"
                >
                  Return to Sign in
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-1">
                <h2 className="text-2xl font-extrabold tracking-tight text-white">
                  Reset Your Password
                </h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Enter your registered work email to receive password reset instructions.
                </p>
              </div>

              <form onSubmit={handleResetPassword} className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Work Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@grandazurehotel.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900/60 text-sm text-white placeholder-slate-500 focus:border-[#a855f7] focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-sm shadow-md shadow-purple-500/25 flex items-center justify-center space-x-2 transition-all disabled:opacity-70"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <span>Send Reset Instructions</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}

          {/* Footnote */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-2 border-t border-slate-800">
            <Shield className="size-3.5 text-emerald-400" />
            <span>Secured with SSO &amp; 256-bit token encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
}
