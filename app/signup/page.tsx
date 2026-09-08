"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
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
  ChevronDown,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSignup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const formData = new FormData(form);
    const businessName = String(formData.get("businessName") ?? "").trim();
    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "");
    const phone = String(formData.get("phone") ?? "").trim();
    const role = String(formData.get("role") ?? "owner");

    if (!getSupabaseConfig().isConfigured) {
      setErrorMessage("Supabase authentication is not configured yet.");
      setIsSubmitting(false);
      return;
    }

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            organization_name: businessName,
            role,
            phone,
          },
          emailRedirectTo: `${(process.env.NEXT_PUBLIC_AUTH_REDIRECT_URL || window.location.origin).replace(/\/$/, "")}/auth/callback?next=/dashboard`,
        },
      });

      if (error) {
        setErrorMessage(error.message);
      } else if (data.session) {
        window.location.href = "/dashboard";
      } else {
        setSuccessMessage("Account created. Check your email to verify your account before signing in.");
        form.reset();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Account creation failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignup = async () => {
    if (!getSupabaseConfig().isConfigured) {
      setErrorMessage("Supabase authentication is not configured yet.");
      return;
    }

    setGoogleLoading(true);
    setErrorMessage(null);

    try {
      const supabase = createClient();
      const isLocalhost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
      const redirectOrigin = isLocalhost
        ? window.location.origin
        : (process.env.NEXT_PUBLIC_AUTH_REDIRECT_URL || window.location.origin).replace(/\/$/, "");
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${redirectOrigin}/auth/callback`,
        },
      });

      if (error) {
        setErrorMessage(
          error.message?.includes("not enabled") || error.message?.includes("Unsupported provider")
            ? "Google OAuth is not enabled in your Supabase project yet."
            : error.message
        );
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Google sign-in could not be started.");
    } finally {
      setGoogleLoading(false);
    }
  };
  const isLoading = isSubmitting || googleLoading;
  const activeErrorMessage = errorMessage;
  const isSuccess = Boolean(successMessage);

  return (
    <div className="auth-page flex min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-[#a855f7] selection:text-white">
      {/* Left Sidebar Pane */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-gradient-to-br from-purple-700 via-[#a855f7] to-blue-700 border-r border-[#a855f7]/30 p-12 text-white relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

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
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white">
              Join thousands of businesses automating hospitality.
            </h1>
            <p className="text-purple-100 text-base leading-relaxed">
              Create your free account and have your AI receptionist live in under 10 minutes.
            </p>
          </div>

          <ul className="space-y-4 pt-2">
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <Phone className="size-4" />
              </div>
              <span className="text-sm font-medium text-purple-50">
                Set up in minutes — no technical skills needed
              </span>
            </li>
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <CalendarCheck className="size-4" />
              </div>
              <span className="text-sm font-medium text-purple-50">
                Automate bookings, FAQs &amp; guest requests
              </span>
            </li>
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <Headphones className="size-4" />
              </div>
              <span className="text-sm font-medium text-purple-50">
                Deliver 5-star hospitality at scale
              </span>
            </li>
            <li className="flex items-start gap-3.5">
              <div className="mt-1 p-1 rounded-md bg-white/10 text-white border border-white/20 shrink-0">
                <BarChart3 className="size-4" />
              </div>
              <span className="text-sm font-medium text-purple-50">
                Track performance with real-time dashboards
              </span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-purple-200 relative z-10">
          © {new Date().getFullYear()} {SYSTEM_BRAND_CONFIG.name}. All rights reserved.
        </p>
      </div>

      {/* Right Signup Pane */}
      <div className="flex flex-1 items-center justify-center p-4 sm:p-8 md:p-12 bg-slate-50 overflow-y-auto">
        <div className="w-full max-w-md space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 my-auto">
          <div className="flex items-center justify-between lg:hidden mb-2">
            <a href="/" className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#a855f7] text-white shadow-md">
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
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#a855f7] transition-colors mb-4"
            >
              <ArrowLeft className="size-4" />
              Back to website
            </a>

            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Register your business
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Create your AI receptionist in minutes — 1 month free trial.
              </p>
            </div>
          </div>

          {activeErrorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-start gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{activeErrorMessage}</span>
            </div>
          )}

          {isSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-start gap-2 animate-fadeIn">
              <Shield className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                {successMessage}
              </span>
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="businessName"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                >
                  Business name
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  type="text"
                  required
                  placeholder="Acme Hotels"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#a855f7] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="fullName"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                >
                  Contact name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Jane Smith"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#a855f7] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="email"
                className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
              >
                Work email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="jane@acmehotels.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#a855f7] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="password"
                className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  placeholder="Min. 8 characters"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-3 pr-10 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#a855f7] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-colors"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="phone"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                >
                  Business phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#a855f7] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="role"
                  className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                >
                  Your role
                </label>
                <div className="relative">
                  <select
                    id="role"
                    name="role"
                    defaultValue="owner"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-[#a855f7] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#a855f7] transition-colors appearance-none pr-8 cursor-pointer"
                  >
                    <option value="owner">Owner / GM</option>
                    <option value="manager">Operations Manager</option>
                    <option value="frontdesk">Front Desk / Staff</option>
                    <option value="it">IT / Technology</option>
                    <option value="other">Other</option>
                  </select>
                  <ChevronDown className="size-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1">
              {/* Keeping name absent means it never enters FormData payload natively */}
              <input
                id="tos"
                type="checkbox"
                required
                className="mt-0.5 size-4 rounded border-slate-300 text-[#a855f7] focus:ring-[#a855f7]"
              />
              <label
                htmlFor="tos"
                className="text-xs text-slate-600 select-none cursor-pointer leading-snug"
              >
                I agree to the{" "}
                <a
                  href="/terms"
                  className="font-bold text-[#a855f7] hover:underline"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="font-bold text-[#a855f7] hover:underline"
                >
                  Privacy Policy
                </a>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl bg-[#a855f7] hover:bg-purple-700 disabled:opacity-70 text-white text-sm font-bold transition-all shadow-md shadow-purple-500/25 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Create business account"
              )}
            </button>
          </form>

          <div className="relative py-0.5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-2 text-slate-400 font-medium">
                or
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={isLoading}
            className="google-auth-button w-full h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            {googleLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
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
            )}
            Sign up with Google
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-0.5">
            <Shield className="size-3.5 text-emerald-600" />
            <span>No credit card required · Cancel anytime</span>
          </div>

          <p className="text-center text-xs text-slate-500">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-bold text-[#a855f7] hover:underline transition-colors"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}