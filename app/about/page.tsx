"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { PhoneCall, ShieldCheck, Zap, Globe, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="framer-home min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between relative overflow-hidden">
      <Navbar />

      {/* Decorative Background Ambient Lighting Flare */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,color-mix(in_srgb,var(--tw-gradient-stops)),transparent)] from-indigo-200/50 via-purple-100/30 to-transparent -z-10" />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 space-y-16 sm:space-y-20 w-full">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 shadow-xs text-indigo-700 text-xs sm:text-sm font-semibold">
            <PhoneCall className="w-4 h-4 text-indigo-600" />
            <span>About {SYSTEM_BRAND_CONFIG.name}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Transforming Hospitality with{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">
              Intelligent Voice AI
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {SYSTEM_BRAND_CONFIG.name} was built to help hotels, luxury resorts, and high-volume restaurants capture every booking, serve guests 24/7, and eliminate missed calls forever.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100/80 group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Sub-Second Latency</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Powered by advanced neural speech models, our receptionist responds within 300ms for natural, human-like voice conversations.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/80 group-hover:scale-110 transition-transform duration-300">
              <Globe className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">30+ Languages</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Seamlessly greet international travelers in their native language with instant language detection and localized accents.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300 group sm:col-span-2 md:col-span-1">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100/80 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Enterprise Security</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              SOC 2 Type II certified and PCI DSS compliant infrastructure ensuring guest privacy and payment vault security.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-center text-white space-y-6 shadow-2xl shadow-indigo-500/25 relative overflow-hidden">
          <div className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 bg-white/10 rounded-full blur-2xl" />
          <h2 className="text-2xl sm:text-4xl font-extrabold relative z-10">Ready to modernize your front desk?</h2>
          <p className="text-indigo-100 text-sm sm:text-base max-w-xl mx-auto relative z-10">
            Get set up in under 10 minutes with our 1 month free trial.
          </p>
          <div className="relative z-10">
            <a
              href="/signup"
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-2xl bg-white text-indigo-700 hover:bg-slate-100 font-bold text-sm shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
