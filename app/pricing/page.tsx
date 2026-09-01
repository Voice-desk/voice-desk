"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function PricingPage() {
  const [monthlyCalls, setMonthlyCalls] = useState(600);
  const [avgBookingValue, setAvgBookingValue] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const missedCallsSaved = Math.round(monthlyCalls * 0.35);
  const recoveredBookings = Math.round(missedCallsSaved * 0.25);
  const estimatedRevenueSaved = recoveredBookings * avgBookingValue;

  const faqs = [
    {
      q: "How fast can I set up Voice Desk AI for my hotel or restaurant?",
      a: "Setup takes under 15 minutes. You can connect your existing phone numbers or forward unanswered calls automatically to your dedicated Voice Desk line."
    },
    {
      q: "Does Voice Desk AI integrate with my PMS or POS system?",
      a: "Yes! Growth and Enterprise plans include direct integration with Oracle Opera, Cloudbeds, Mews, OpenTable, Resy, SevenRooms, and Toast POS."
    },
    {
      q: "What happens if a guest caller asks a complex question?",
      a: "If an inquiry falls outside your AI's trained knowledge base, Voice Desk seamlessly transfers the call to your human front desk staff or dispatches an instant SMS notification."
    },
    {
      q: "Are there any hidden setup fees or long-term contracts?",
      a: "Zero hidden fees and no contracts. All plans operate on flat monthly subscription pricing ($49, $99, or $199/mo) and can be canceled anytime with 1 click."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      {/* Hero */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4 space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
          Transparent USD Pricing
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
          Invest in 24/7 Phone Answering Peace of Mind
        </h1>
        <p className="text-slate-600 text-lg">
          No seat fees or hidden setup charges. Flat monthly pricing.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SYSTEM_BRAND_CONFIG.pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl p-8 border transition-all flex flex-col justify-between relative ${
                plan.popular
                  ? "border-indigo-600 shadow-2xl ring-2 ring-indigo-500/20 md:-translate-y-2"
                  : "border-slate-200/90 shadow-xl hover:shadow-2xl"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-xs font-extrabold tracking-wider uppercase shadow-md">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
                <p className="text-xs text-slate-500 mt-2 min-h-[36px]">{plan.description}</p>

                <div className="mt-6 mb-8 flex items-baseline">
                  <span className="text-5xl font-black tracking-tight text-slate-900">
                    ${plan.price}
                  </span>
                  <span className="text-sm font-semibold text-slate-500 ml-2">/ {plan.period}</span>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 font-medium mb-8">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center space-x-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="/demo"
                className={`w-full py-4 rounded-xl text-center font-bold text-sm shadow-md block ${
                  plan.popular
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 bg-white border-y border-slate-200/80 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900">Calculate Your Monthly ROI</h2>
            <p className="text-slate-600 text-sm">
              Adjust your monthly call volume and average reservation value to see how much revenue Voice Desk saves.
            </p>

            <div className="space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-800">Monthly Phone Calls</span>
                  <span className="text-indigo-600">{monthlyCalls} calls</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={monthlyCalls}
                  onChange={(e) => setMonthlyCalls(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-800">Avg Reservation Value</span>
                  <span className="text-emerald-600">${avgBookingValue} USD</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="500"
                  step="10"
                  value={avgBookingValue}
                  onChange={(e) => setAvgBookingValue(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-8 rounded-3xl border border-indigo-200 shadow-xl space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200">
              Estimated Monthly Saved Revenue
            </span>
            <div className="text-5xl font-black text-emerald-600">
              ${estimatedRevenueSaved.toLocaleString()} <span className="text-xs text-slate-500 font-semibold">/ mo</span>
            </div>
            <p className="text-xs text-slate-600">
              Voice Desk pays for itself within the first 48 hours of deployment.
            </p>
            <a
              href="/demo"
              className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-center text-sm block shadow-lg shadow-indigo-500/25 transition-all"
            >
              Start Free 14-Day Trial ($49/mo)
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-pointer"
              onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
            >
              <div className="p-6 flex items-center justify-between font-bold text-slate-900 text-base">
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-5 h-5 text-indigo-600" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </div>
              {openFaq === idx && (
                <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
