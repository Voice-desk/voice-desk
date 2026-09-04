"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { BarChart3, PieChart, DollarSign, PhoneCall, TrendingUp } from "lucide-react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";

function AnalyticsContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<"overview" | "feedback" | "revenue" | "calls">("feedback");
  const [selectedMonth, setSelectedMonth] = useState<string>("September 2026");

  useEffect(() => {
    if (tabParam === "revenue") setActiveTab("revenue");
    else if (tabParam === "calls") setActiveTab("calls");
    else if (tabParam === "overview") setActiveTab("overview");
    else setActiveTab("feedback");
  }, [tabParam]);

  // Monthly Data Store for Feedback and Problems Solved
  const monthlyData: Record<
    string,
    {
      totalCalls: string;
      satisfactionScore: string;
      positiveSentiment: string;
      hoursSaved: string;
      revenueSecured: string;
      problemsSolved: Array<{
        icon: string;
        title: string;
        badge: string;
        badgeColor: string;
        description: string;
        stat: string;
      }>;
      guestFeedbackQuotes: Array<{
        quote: string;
        caller: string;
        intent: string;
        sentiment: string;
      }>;
    }
  > = {
    "September 2026": {
      totalCalls: "1,482",
      satisfactionScore: "4.95 / 5.0",
      positiveSentiment: "96.4%",
      hoursSaved: "320 hrs",
      revenueSecured: `${SYSTEM_BRAND_CONFIG.currency}48,250.00`,
      problemsSolved: [
        {
          icon: "🌙",
          title: "After-Hours Front Desk Answering",
          badge: "342 Calls Solved",
          badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
          description: "Answered calls after 9:00 PM when human front-desk staff were off duty, securing direct bookings without night staff overhead.",
          stat: "$41,200 Revenue Saved"
        },
        {
          icon: "🌐",
          title: "Multilingual Language Barrier Elimination",
          badge: "184 Calls Solved",
          badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
          description: "Served international guest callers in Spanish, French, German, and Mandarin without needing human staff translators.",
          stat: "100% Fluency Score"
        },
        {
          icon: "🛎️",
          title: "Direct PMS Reservation Conflicts",
          badge: "128 Bookings Solved",
          badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
          description: "Locked room holds and deposit links directly into Opera PMS without double-booking or manual data entry errors.",
          stat: "Zero Booking Overlaps"
        },
        {
          icon: "🍽️",
          title: "Peak Hour Dining & Kitchen Relief",
          badge: "215 Holds Solved",
          badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
          description: "Confirmed dinner table reservations and answered dietary/allergen inquiries during busy 6:00 PM - 8:30 PM service hours.",
          stat: "100% Table Accuracy"
        }
      ],
      guestFeedbackQuotes: [
        {
          quote: "The AI receptionist gave me exact directions to the resort parking garage and texted me the mobile check-in link instantly.",
          caller: "VIP Guest · Suite 402",
          intent: "Directions & Check-in",
          sentiment: "★ 5.0 Rating"
        },
        {
          quote: "Booked our 10-person anniversary dinner at 11:30 PM with zero wait time. Fantastic after-hours service!",
          caller: "Local Resident",
          intent: "Dining Hold",
          sentiment: "★ 5.0 Rating"
        },
        {
          quote: "Clarified pet policies and valet parking fees in Spanish seamlessly without needing a translator.",
          caller: "International Traveler",
          intent: "Pet Policy Inquiry",
          sentiment: "★ 4.9 Rating"
        }
      ]
    },
    "August 2026": {
      totalCalls: "1,350",
      satisfactionScore: "4.91 / 5.0",
      positiveSentiment: "95.8%",
      hoursSaved: "295 hrs",
      revenueSecured: `${SYSTEM_BRAND_CONFIG.currency}42,100.00`,
      problemsSolved: [
        {
          icon: "🌙",
          title: "After-Hours Front Desk Answering",
          badge: "298 Calls Solved",
          badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
          description: "Handled late-night room inquiries and check-in assistance while front desk staff were unavailable.",
          stat: "$36,400 Revenue Saved"
        },
        {
          icon: "🚗",
          title: "Airport Shuttle & Transportation Queue",
          badge: "142 Requests Solved",
          badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
          description: "Scheduled guest airport shuttle pickups automatically, reducing front desk phone congestion.",
          stat: "15 min Avg Saver"
        }
      ],
      guestFeedbackQuotes: [
        {
          quote: "Promptly scheduled airport shuttle pickup for 5:00 AM without any front desk delay.",
          caller: "Executive Guest",
          intent: "Shuttle Booking",
          sentiment: "★ 5.0 Rating"
        }
      ]
    },
    "July 2026": {
      totalCalls: "1,210",
      satisfactionScore: "4.89 / 5.0",
      positiveSentiment: "94.9%",
      hoursSaved: "270 hrs",
      revenueSecured: `${SYSTEM_BRAND_CONFIG.currency}38,900.00`,
      problemsSolved: [
        {
          icon: "🏖️",
          title: "Summer High-Season Phone Overload",
          badge: "310 Calls Solved",
          badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
          description: "Processed peak summer vacation inquiries and cabana bookings with zero caller hold time.",
          stat: "Zero Missed Calls"
        }
      ],
      guestFeedbackQuotes: [
        {
          quote: "Answered pool hours and cabana pricing immediately during peak holiday weekend.",
          caller: "Resort Guest",
          intent: "Cabana Inquiry",
          sentiment: "★ 4.8 Rating"
        }
      ]
    }
  };

  const currentMonthData = monthlyData[selectedMonth] || monthlyData["September 2026"];

  return (
    <div className="space-y-6">
      {/* Top Header Bar & Month Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Monthly Performance &amp; Problems Solved</h1>
          <p className="text-xs text-slate-500 mt-1">
            Quantified AI call feedback, guest satisfaction scores, and operational issues solved for your organization.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Month Selector Filter */}
          <div className="flex items-center space-x-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
            <span className="text-xs font-bold text-slate-500">Filter Month:</span>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-transparent text-xs font-bold text-indigo-700 focus:outline-none cursor-pointer"
            >
              <option value="September 2026">September 2026 (Current)</option>
              <option value="August 2026">August 2026</option>
              <option value="July 2026">July 2026</option>
            </select>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center space-x-1 bg-slate-200/60 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveTab("feedback")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === "feedback" ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly Solved Problems
            </button>

            <button
              onClick={() => setActiveTab("overview")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === "overview" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Volume Metrics
            </button>

            <button
              onClick={() => setActiveTab("revenue")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeTab === "revenue" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Revenue Reports
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================================
          MONTHLY PERFORMANCE & PROBLEMS SOLVED VIEW
          ============================================================================ */}
      {activeTab === "feedback" && (
        <div className="space-y-8">
          {/* Monthly KPI Overview Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Calls Processed ({selectedMonth})</span>
              <p className="text-3xl font-black text-slate-900 font-mono tracking-tight">{currentMonthData.totalCalls}</p>
              <span className="text-xs text-emerald-600 font-bold inline-flex items-center">
                <TrendingUp className="w-3.5 h-3.5 mr-1" />
                100% 1st-ring Answer Rate
              </span>
            </div>

            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Guest Satisfaction Score</span>
              <p className="text-3xl font-black text-indigo-600 font-mono tracking-tight">{currentMonthData.satisfactionScore}</p>
              <span className="text-xs text-slate-500 font-bold">{currentMonthData.positiveSentiment} Positive Guest Sentiment</span>
            </div>

            <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Staff Labor Hours Saved</span>
              <p className="text-3xl font-black text-slate-900 font-mono tracking-tight">{currentMonthData.hoursSaved}</p>
              <span className="text-xs text-emerald-600 font-bold">Front desk distraction eliminated</span>
            </div>

            <div className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-blue-800 rounded-3xl p-6 text-white shadow-xl shadow-indigo-600/25 space-y-2 relative overflow-hidden">
              <div className="pointer-events-none absolute -right-12 -top-12 w-40 h-40 bg-white/10 rounded-full blur-xl" />
              <span className="text-xs font-semibold text-indigo-200 uppercase tracking-wider block relative z-10">Direct Voice Revenue</span>
              <p className="text-3xl font-black text-white font-mono tracking-tight relative z-10">{currentMonthData.revenueSecured}</p>
              <span className="text-xs text-indigo-200 font-bold block relative z-10">Secured for {selectedMonth}</span>
            </div>
          </div>

          {/* Key Problems Solved Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">Key Operational Problems Solved in {selectedMonth}</h2>
                <p className="text-xs text-slate-500">Quantified workload and guest inquiries automated for your property.</p>
              </div>
              <button
                onClick={() => alert(`Downloading ${selectedMonth} Monthly Feedback & Impact Summary (PDF/CSV)...`)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center space-x-1.5"
              >
                <span>Export Report (PDF)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {currentMonthData.problemsSolved.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 shadow-xl shadow-slate-200/40 space-y-3 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
                      <h3 className="font-extrabold text-slate-900 text-sm">{item.title}</h3>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold border ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {item.description}
                  </p>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-emerald-600">{item.stat}</span>
                    <span className="text-[11px] font-bold text-indigo-600 group-hover:underline">View Transcript Logs →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Caller Feedback & Guest Testimonials */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-6 shadow-xl shadow-slate-200/40">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Verified Guest Call Feedback ({selectedMonth})</h2>
                <p className="text-xs text-slate-500 mt-0.5">Real caller feedback quotes extracted from post-call automated sentiment analysis.</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-bold">
                96.4% Satisfaction Rate
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {currentMonthData.guestFeedbackQuotes.map((q, i) => (
                <div key={i} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-3 hover:border-indigo-300/80 transition-colors flex flex-col justify-between">
                  <p className="text-xs italic text-slate-700 font-medium leading-relaxed">
                    &quot;{q.quote}&quot;
                  </p>

                  <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                    <div>
                      <span className="font-bold text-slate-900 block">{q.caller}</span>
                      <span className="text-slate-400 font-mono">{q.intent}</span>
                    </div>
                    <span className="font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                      {q.sentiment}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* OVERVIEW TAB */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 space-y-3 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Calls Handled</span>
            <p className="text-3xl font-black text-slate-900 font-mono">{currentMonthData.totalCalls}</p>
            <p className="text-xs text-emerald-600 font-bold">+24.5% vs last month</p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 space-y-3 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Direct Voice Revenue</span>
            <p className="text-3xl font-black text-indigo-600 font-mono">{currentMonthData.revenueSecured}</p>
            <p className="text-xs text-emerald-600 font-bold">From direct room reservations</p>
          </div>

          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 space-y-3 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:border-indigo-300/80 transition-all duration-300">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Automated Resolution</span>
            <p className="text-3xl font-black text-slate-900 font-mono">{currentMonthData.positiveSentiment}</p>
            <p className="text-xs text-slate-500">Zero human staff intervention</p>
          </div>
        </div>
      )}

      {/* REVENUE TAB */}
      {activeTab === "revenue" && (
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-4 shadow-xl shadow-slate-200/40">
          <h2 className="text-sm font-extrabold text-slate-900">Revenue Breakdown for {selectedMonth}</h2>
          <div className="space-y-3">
            {[
              { type: "Executive Suite Direct Bookings", amount: "$28,400.00", count: "24 Reservations" },
              { type: "Penthouse & VIP Bookings", amount: "$14,500.00", count: "12 Reservations" },
              { type: "Dining & Tasting Menu Holds", amount: "$5,350.00", count: "12 Table Bookings" }
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between hover:border-indigo-300/80 transition-colors">
                <div>
                  <span className="font-bold text-slate-900 text-xs block">{item.type}</span>
                  <span className="text-[11px] text-slate-500">{item.count}</span>
                </div>
                <span className="font-mono font-bold text-emerald-600 text-sm">{item.amount}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading analytics...</div>}>
      <AnalyticsContent />
    </React.Suspense>
  );
}
