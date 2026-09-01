"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Utensils,
  PhoneIncoming,
  ChevronRight,
  CheckCircle2
} from "lucide-react";

export default function RestaurantsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 shadow-sm">
              <Utensils className="w-4 h-4 text-blue-600" />
              <span className="text-xs sm:text-sm font-bold text-blue-900">
                #1 Rated AI Receptionist for Restaurants & Dining
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Never Miss a Table Booking or Order During{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Dinner Rush
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              End host stand phone chaos. Voice Desk AI takes table reservations, answers dietary FAQs, and texts mobile online ordering links directly to callers' phones 24/7.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/demo"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xl shadow-blue-500/25 flex items-center justify-center space-x-3"
              >
                <PhoneIncoming className="w-5 h-5" />
                <span>Test Restaurant Voice AI</span>
              </a>
              <a
                href="/pricing"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 font-bold border border-slate-200 shadow-md flex items-center justify-center space-x-2"
              >
                <span>View Restaurant Plans ($49/mo)</span>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Table Reservations</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Connects directly to OpenTable, Resy, and SevenRooms. Reserves booths and tables without staff intervention.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Instant SMS Order Links</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                When callers want takeaway food, Voice Desk sends an instant mobile ordering link straight to their SMS inbox.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Dietary & Parking FAQs</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Answers questions about vegan/gluten-free menus, corkage fees, dress codes, and nearest parking garages.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
