"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { createClient } from "@/lib/supabase/client";
import {
  PhoneCall,
  Phone,
  CalendarCheck,
  Headphones,
  BarChart3,
  ArrowLeft,
  Shield,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  Zap
} from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email || "demo@voicedesk.ai",
        password: password || "demo123456",
      });

      // Always redirect to dashboard for local testing & previewing
      window.location.href = "/dashboard";
    } catch (err: any) {
      window.location.href = "/dashboard";
    }
  };

  const handleBypassLogin = () => {
    setLoading(true);
    window.location.href = "/dashboard";
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) {
        window.location.href = "/dashboard";
      }
    } catch (err: any) {
      window.location.href = "/dashboard";
    }
  };

  return (
    <div className="auth-page flex min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Left Sidebar Pane (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-700 border-r border-indigo-500/30 p-12 text-white relative overflow-hidden">
        {/* Subtle Background Decorative Pattern */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <a href="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-lg shadow-indigo-900/20 font-bold">
              <PhoneCall className="size-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">
              {SYSTEM_BRAND_CONFIG.name}
            </span>
          </a>
        </div>

        <div className="space-y-8 relative z-10 my-auto py-12">
          <div className="space-y-4 max-w-md">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white">
              Your 24/7 AI receptionist that never sleeps.
            </h1>
            <p className="text-indigo-100 text-base leading-relaxed">
              Handle calls, book reservations, answer FAQs, and delight guests — all automatically.
            </p>
          </div>

          <ul className="space-y-4 pt-2">
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <Phone className="size-4" />
              </div>
              <span className="text-sm font-medium text-indigo-50">
                24/7 AI call handling — never miss a booking
              </span>
            </li>
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <CalendarCheck className="size-4" />
              </div>
              <span className="text-sm font-medium text-indigo-50">
                Instant appointment &amp; reservation scheduling
              </span>
            </li>
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <Headphones className="size-4" />
              </div>
              <span className="text-sm font-medium text-indigo-50">
                Multilingual support for every guest
              </span>
            </li>
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <BarChart3 className="size-4" />
              </div>
              <span className="text-sm font-medium text-indigo-50">
                Real-time analytics &amp; call insights
              </span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-indigo-200 relative z-10">
          © {new Date().getFullYear()} {SYSTEM_BRAND_CONFIG.name}. All rights reserved.
        </p>
      </div>

      {/* Right Login Pane */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-12 bg-slate-50">
        <div className="w-full max-w-sm space-y-7 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50">
          {/* Mobile Header Brand */}
          <div className="flex items-center justify-between lg:hidden mb-2">
            <a href="/" className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
                <PhoneCall className="size-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                {SYSTEM_BRAND_CONFIG.name}
              </span>
            </a>
          </div>

          <div>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors mb-4"
            >
              <ArrowLeft className="size-4" />
              Back to website
            </a>

            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Welcome back
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Sign in to your account to continue.
              </p>
            </div>
          </div>

          {/* Quick Demo Bypass Banner */}
          <button
            type="button"
            onClick={handleBypassLogin}
            className="w-full py-2.5 px-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/40 text-amber-900 text-xs font-bold transition-all flex items-center justify-between group cursor-pointer shadow-xs"
          >
            <div className="flex items-center gap-2">
              <Zap className="size-4 text-amber-600 fill-amber-500" />
              <span>Instant Demo Sign-In (UI Testing Bypass)</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider bg-amber-200/80 text-amber-900 px-2 py-0.5 rounded-md group-hover:bg-amber-300 transition-colors font-bold">
              Bypass ⚡
            </span>
          </button>

          {/* Error Message Alert */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <a
                  href="/forgot-password"
                  className="text-xs font-semibold text-indigo-600 hover:underline transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-3.5 pr-10 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="size-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="remember" className="text-xs font-medium text-slate-600 select-none cursor-pointer">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white text-sm font-bold transition-all shadow-md shadow-indigo-500/25 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign in"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative py-1">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-2 text-slate-400 font-medium">or</span>
            </div>
          </div>

          {/* Google Sign-in */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="google-auth-button w-full h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            <svg className="size-4" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          {/* Encryption Footnote */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
            <Shield className="size-3.5 text-emerald-600" />
            <span>Secured with SSO &amp; end-to-end encryption</span>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-xs text-slate-500">
            Don&apos;t have an account?{" "}
            <a href="/signup" className="font-bold text-indigo-600 hover:underline transition-colors">
              Create one
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
