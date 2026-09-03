"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { ShieldCheck } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 space-y-8 sm:space-y-10">
        <div className="space-y-4 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Terms of Service</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">Terms of Service</h1>
          <p className="text-xs text-slate-500 font-medium">Last updated: January 1, 2026</p>
        </div>

        <div className="space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-200/50">
          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By creating an account or subscribing to {SYSTEM_BRAND_CONFIG.name}, you agree to be bound by these Terms of Service and all applicable hospitality telecommunications regulations.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">2. Service Usage &amp; Call Forwarding</h2>
            <p>
              {SYSTEM_BRAND_CONFIG.name} provides AI voice answering, reservation management, and call analytics. You are responsible for ensuring call forwarding rules from your carrier line are properly configured.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">3. Billing &amp; Subscription</h2>
            <p>
              Subscriptions renew monthly or annually based on your selected tier. Free trial accounts automatically convert unless canceled before the trial period ends.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">4. Contact Information</h2>
            <p>
              For legal inquiries or terms questions, reach out to{" "}
              <a href="mailto:legal@voicedesk.ai" className="text-indigo-600 font-bold hover:underline">
                legal@voicedesk.ai
              </a>.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
