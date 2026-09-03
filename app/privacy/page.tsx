"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 space-y-8 sm:space-y-10">
        <div className="space-y-4 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Privacy Policy</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-xs text-slate-500 font-medium">Last updated: January 1, 2026</p>
        </div>

        <div className="space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed bg-white p-6 sm:p-10 rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-200/50">
          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">1. Information We Collect</h2>
            <p>
              When you use {SYSTEM_BRAND_CONFIG.name}, we collect business registration details, phone audio recordings (for transcription and service delivery), call metadata, and operational settings to provide automated receptionist services.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">2. How We Use Information</h2>
            <p>
              We process caller voice inputs to handle room and table reservations, answer guest FAQs, generate call analytics, and notify your staff via SMS or PMS dashboard integrations.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">3. Data Security &amp; Vault Compliance</h2>
            <p>
              All voice data in transit and at rest is protected with TLS 1.3 and AES-256 encryption. Payment card data is processed directly via PCI DSS v4 compliant tokenized vaults.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">4. Contact Us</h2>
            <p>
              If you have questions regarding your data privacy, contact our Compliance Officer at{" "}
              <a href="mailto:privacy@voicedesk.ai" className="text-indigo-600 font-bold hover:underline">
                privacy@voicedesk.ai
              </a>.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
