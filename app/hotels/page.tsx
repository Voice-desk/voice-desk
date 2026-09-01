"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Building2,
  PhoneIncoming,
  ChevronRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function HotelsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200 shadow-sm">
              <Building2 className="w-4 h-4 text-indigo-600" />
              <span className="text-xs sm:text-sm font-bold text-indigo-900">
                #1 AI Voice Receptionist & Concierge for Hotels & Resorts
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Transform Your Hotel Front Desk with{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">
                24/7 Voice AI
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Never let an incoming guest call go unanswered. Voice Desk AI integrates directly with Oracle Opera, Cloudbeds, and Mews PMS to book rooms, answer amenity questions, and handle check-in requests in 20+ languages.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/demo"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold shadow-xl shadow-indigo-500/25 flex items-center justify-center space-x-3"
              >
                <PhoneIncoming className="w-5 h-5" />
                <span>Test Live Hotel Call Simulator</span>
              </a>
              <a
                href="/pricing"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 font-bold border border-slate-200 shadow-md flex items-center justify-center space-x-2"
              >
                <span>View Hotel Pricing ($99/mo)</span>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Capabilities Feature Grid */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900">
              End-to-End Voice AI for Hotel Operations
            </h2>
            <p className="text-base text-slate-600">
              Streamline front desk workflows and increase direct room booking revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                01
              </div>
              <h3 className="text-xl font-bold text-slate-900">Direct Room Reservations</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Checks live room availability in your PMS, quotes seasonal rates, holds suites, and dispatches instant SMS deposit links.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                02
              </div>
              <h3 className="text-xl font-bold text-slate-900">24/7 Front Desk Answering</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Answers routine questions on valet parking rates, breakfast hours, pool rules, Wi-Fi details, and early check-in availability.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center font-bold">
                03
              </div>
              <h3 className="text-xl font-bold text-slate-900">5-Star Concierge Services</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Recommends local attractions, books partner restaurant tables, schedules airport shuttles, and orders room service.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
