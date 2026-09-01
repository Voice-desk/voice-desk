"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Zap, ShieldCheck, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      {/* Hero */}
      <section className="py-20 text-center max-w-4xl mx-auto px-4 space-y-6">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
          Our Mission
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Eliminating Missed Calls & Long Wait Times in Hospitality
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
          We founded Voice Desk AI to bridge the gap between hotel guests and overstretched front desk staff. Our neural voice platform ensures every incoming caller is greeted instantly with warmth, intelligence, and accuracy.
        </p>
      </section>

      {/* Pillars */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Sub-300ms Speech Response</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Engineered for natural human conversational latency so guest calls feel effortless and fluid.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">SOC 2 & PCI DSS Vault</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Bank-grade security protecting guest identity, room booking deposits, and sensitive PMS data.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Hospitality First</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Designed alongside veteran hoteliers and restaurateurs to preserve brand tone and guest satisfaction.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
