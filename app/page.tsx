"use client";

import React, { useState, useEffect } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  PhoneCall,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Star,
  ArrowRight,
  ChevronRight,
  Headphones,
  Calendar,
  Clock,
  DollarSign,
  TrendingUp,
  Building2,
  Utensils,
  Menu,
  X,
  Sparkles,
  Lock,
  Globe,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Award,
  Users,
  MessageSquare,
  PhoneIncoming,
  Bot,
  Layers,
  ArrowUpRight,
  HelpCircle,
  Phone
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Canary Technologies-inspired 4 AI Assistant Types
type AIAssistantType = "frontdesk" | "reservations" | "concierge" | "booking";

interface AIAssistantDetails {
  id: AIAssistantType;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  metrics: string;
  dialogue: {
    speaker: "guest" | "ai";
    text: string;
    action?: string;
  }[];
}

const AI_ASSISTANTS: AIAssistantDetails[] = [
  {
    id: "frontdesk",
    title: "AI Front Desk Agent",
    subtitle: "24/7 Guest Service & Amenities",
    badge: "Most Popular for Hotels",
    description: "Instantly answers guest inquiries regarding check-in times, Wi-Fi passwords, parking rules, pool hours, and hotel policies in natural conversational tone.",
    metrics: "100% Call Answer Rate • 0s Wait Time",
    dialogue: [
      {
        speaker: "guest",
        text: "Hi, what time is check-in today and is valet parking available?"
      },
      {
        speaker: "ai",
        text: "Good afternoon! Standard check-in is at 3:00 PM. We offer 24/7 valet parking at $25 per night with unlimited in-and-out privileges.",
        action: "Information Dispatched via SMS"
      },
      {
        speaker: "guest",
        text: "Can I request early check-in for 1:30 PM?"
      },
      {
        speaker: "ai",
        text: "I've flagged Room 304 for priority housekeeping. I just sent a text confirmation link for early arrival!",
        action: "PMS Priority Tag Created"
      }
    ]
  },
  {
    id: "reservations",
    title: "AI Central Reservations",
    subtitle: "Direct Room & Table Bookings",
    badge: "Revenue Maximizer",
    description: "Captures high-intent callers booking suites or tables, checking real-time availability in your PMS or POS, and closing direct reservations without commissions.",
    metrics: "+34% Direct Booking Revenue",
    dialogue: [
      {
        speaker: "guest",
        text: "Hello, I'd like to book a Deluxe Ocean Suite for 3 nights starting Friday."
      },
      {
        speaker: "ai",
        text: "I have a Deluxe Ocean Suite available for Friday through Monday at $249 per night. Would you like me to hold this room for you?",
        action: "Live PMS Rate Lookup"
      },
      {
        speaker: "guest",
        text: "Yes, please! Send the confirmation to my cell."
      },
      {
        speaker: "ai",
        text: "Done! I've reserved the suite under your phone number and texted your secure instant deposit link.",
        action: "Direct Reservation Created"
      }
    ]
  },
  {
    id: "concierge",
    title: "AI Concierge & Guest Services",
    subtitle: "Dining, Spa & Airport Shuttles",
    badge: "5-Star Experience",
    description: "Provides personalized guest recommendations for local fine dining, schedules spa treatments, coordinates airport shuttles, and orders room service.",
    metrics: "4.9/5 Guest Satisfaction Rating",
    dialogue: [
      {
        speaker: "guest",
        text: "Can you recommend a romantic seafood spot near the hotel for tonight?"
      },
      {
        speaker: "ai",
        text: "I recommend 'Ocean Prime', just 5 minutes away. They have a waterside terrace table available at 8:00 PM. Shall I reserve it for you?",
        action: "OpenTable Concierge Partner"
      },
      {
        speaker: "guest",
        text: "That sounds perfect! Please reserve it for 2 guests."
      },
      {
        speaker: "ai",
        text: "Reserved! I've sent the directions and table confirmation straight to your mobile device.",
        action: "Concierge Itinerary Updated"
      }
    ]
  },
  {
    id: "booking",
    title: "AI Restaurant Phone Ordering",
    subtitle: "Table Reservations & Phone Orders",
    badge: "Built for Dining",
    description: "Takes phone dinner reservations, answers dietary and menu questions, and sends instant mobile ordering links for takeaway callers.",
    metrics: "Zero Missed Table Orders",
    dialogue: [
      {
        speaker: "guest",
        text: "Hi! Do you have a table for 4 this Saturday at 7:30 PM? Also, do you offer gluten-free options?"
      },
      {
        speaker: "ai",
        text: "Yes! We have a prime booth available Saturday at 7:30 PM. We also offer a dedicated gluten-free menu including our signature pasta.",
        action: "Table Inventory Checked"
      },
      {
        speaker: "guest",
        text: "Awesome, please lock in that table for 4!"
      },
      {
        speaker: "ai",
        text: "You're all set! I've confirmed your reservation for 4 guests on Saturday at 7:30 PM and sent an SMS reminder.",
        action: "Table Booking Confirmed"
      }
    ]
  }
];

export default function PublicConversionHomepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAssistant, setActiveAssistant] = useState<AIAssistantType>("frontdesk");
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  // Interactive Live Call Demo Simulator State
  const [demoCallStatus, setDemoCallStatus] = useState<"idle" | "connecting" | "active" | "ended">("idle");
  const [demoScenario, setDemoScenario] = useState<"hotel" | "restaurant">("hotel");
  const [demoAudioMuted, setDemoAudioMuted] = useState(false);
  const [demoStepIndex, setDemoStepIndex] = useState(0);

  // ROI Calculator State
  const [monthlyCalls, setMonthlyCalls] = useState(650);
  const [avgBookingValue, setAvgBookingValue] = useState(120);

  const selectedAssistant = AI_ASSISTANTS.find((a) => a.id === activeAssistant) || AI_ASSISTANTS[0];

  // Calculate ROI metrics
  const missedCallsSaved = Math.round(monthlyCalls * 0.35); // 35% estimated missed calls
  const recoveredBookings = Math.round(missedCallsSaved * 0.25); // 25% conversion
  const estimatedRevenueSaved = recoveredBookings * avgBookingValue;

  const handleStartLiveDemoCall = (scenario: "hotel" | "restaurant" = "hotel") => {
    setDemoScenario(scenario);
    setIsDemoModalOpen(true);
    setDemoCallStatus("connecting");
    setDemoStepIndex(0);

    setTimeout(() => {
      setDemoCallStatus("active");
    }, 1200);
  };

  const handleNextDemoStep = () => {
    if (demoStepIndex < 3) {
      setDemoStepIndex((prev) => prev + 1);
    } else {
      setDemoCallStatus("ended");
    }
  };

  const handleCloseDemoModal = () => {
    setIsDemoModalOpen(false);
    setDemoCallStatus("idle");
    setDemoStepIndex(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      {/* 2. Canary Technologies-Style Hero Section */}
      <section className="relative pt-8 pb-20 lg:pt-14 lg:pb-28 overflow-hidden">
        {/* Soft Background Accent Circles */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-indigo-200/40 via-purple-100/50 to-blue-100/30 blur-3xl -z-10 rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Header Content */}
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200/80 shadow-sm">
              <Award className="w-4 h-4 text-indigo-600" />
              <span className="text-xs sm:text-sm font-bold text-indigo-900 tracking-wide">
                #1 Rated 24/7 Virtual Receptionist for Hotels & Restaurants
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Never Miss Another Call,{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">
                Reservation, or Order.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal max-w-3xl mx-auto">
              Voice Desk AI answers 100% of incoming phone calls 24/7 in a natural human voice. 
              It books hotel suites, reserves restaurant tables, answers guest questions, and dispatches instant SMS confirmations.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => handleStartLiveDemoCall("hotel")}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-800 text-white text-lg font-bold shadow-xl shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-3"
              >
                <PhoneIncoming className="w-5 h-5" />
                <span>Call Live AI Demo</span>
              </button>

              <a
                href="#pricing"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 text-lg font-bold border border-slate-200/90 shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>View Plans ($49/mo)</span>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs font-semibold text-slate-500">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>SOC 2 Type II Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-indigo-600" />
                <span>PCI DSS v4 Vault Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>0s Wait Time • 99.99% Uptime</span>
              </div>
            </div>
          </div>

          {/* 3. Canary Technologies Interactive Hero AI Card Container */}
          <div className="mt-14" id="assistants">
            <div className="bg-gradient-to-br from-indigo-50/90 via-white to-purple-50/70 rounded-[32px] p-4 sm:p-8 border border-indigo-100 shadow-2xl shadow-indigo-500/10">
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
                
                {/* Left Navigation Tabs (Canary Style) */}
                <div className="lg:col-span-5 p-6 bg-slate-50/70 border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                        Select AI Assistant
                      </span>
                      <span className="text-xs text-slate-400 font-medium">4 Autonomous Modules</span>
                    </div>

                    <div className="space-y-3">
                      {AI_ASSISTANTS.map((assistant) => {
                        const isActive = assistant.id === activeAssistant;
                        return (
                          <button
                            key={assistant.id}
                            onClick={() => setActiveAssistant(assistant.id)}
                            className={`w-full text-left p-4 rounded-xl transition-all border ${
                              isActive
                                ? "bg-white border-indigo-600 shadow-md ring-2 ring-indigo-500/20"
                                : "bg-white/60 border-slate-200/80 hover:bg-white hover:border-slate-300 text-slate-700"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className={`text-base font-bold ${isActive ? "text-indigo-900" : "text-slate-800"}`}>
                                {assistant.title}
                              </span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                isActive ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-500"
                              }`}>
                                {assistant.badge}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-1 line-clamp-1 font-medium">
                              {assistant.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Assistant Footnote */}
                  <div className="mt-6 pt-4 border-t border-slate-200/80">
                    <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>{selectedAssistant.metrics}</span>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Preview Display */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white relative">
                  {/* Floating Call Status HUD Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                    <div className="flex items-center space-x-3">
                      <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-200 block uppercase tracking-wider">
                          Live Phone Simulator
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Caller ID: +1 (555) 392-8100
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartLiveDemoCall(activeAssistant === "booking" ? "restaurant" : "hotel")}
                      className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all flex items-center space-x-1.5 shadow-lg shadow-indigo-500/20"
                    >
                      <PhoneIncoming className="w-3.5 h-3.5" />
                      <span>Test Audio</span>
                    </button>
                  </div>

                  {/* Animated Waveform Visualizer */}
                  <div className="my-4 py-3 px-4 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-medium text-slate-300">
                        {selectedAssistant.title} Audio Waveform
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 h-5">
                      {[40, 70, 30, 90, 50, 80, 40, 100, 60, 30, 85, 45].map((h, i) => (
                        <div
                          key={i}
                          className="w-1 bg-gradient-to-t from-indigo-500 to-blue-400 rounded-full animate-pulse"
                          style={{ height: `${h}%`, animationDelay: `${i * 120}ms` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Conversation Dialogue Stream */}
                  <div className="space-y-4 my-2 overflow-y-auto max-h-[300px] pr-1">
                    {selectedAssistant.dialogue.map((turn, idx) => (
                      <div
                        key={idx}
                        className={`flex flex-col ${turn.speaker === "guest" ? "items-start" : "items-end"}`}
                      >
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 px-1">
                          {turn.speaker === "guest" ? "Caller / Guest" : "Voice Desk AI"}
                        </span>
                        <div
                          className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm font-medium leading-relaxed ${
                            turn.speaker === "guest"
                              ? "bg-slate-800 text-slate-200 border border-slate-700/80 rounded-tl-none"
                              : "bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-600/30"
                          }`}
                        >
                          {turn.text}
                        </div>
                        {turn.action && (
                          <span className="mt-1.5 inline-flex items-center text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                            ✓ {turn.action}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Footer Description */}
                  <div className="pt-4 border-t border-slate-800 text-xs text-slate-400 leading-normal flex items-center justify-between">
                    <span>{selectedAssistant.description}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Canary Social Proof & Performance Metrics Banner */}
      <section className="py-12 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
            Empowering 500+ Hotels, Luxury Resorts & Top Restaurant Groups Worldwide
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-indigo-600 tracking-tight">40%</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">Missed Calls Recovered</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 tracking-tight">0 sec</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">Average Guest Wait Time</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 tracking-tight">$14,200</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">Avg. Saved Monthly Revenue</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl sm:text-4xl font-extrabold text-violet-600 tracking-tight">99.8%</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-700 mt-1">Inquiry Resolution Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Industry Solutions Deep-Dive Section */}
      <section className="py-20 bg-slate-50" id="solutions">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
              Tailored Solutions
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Purpose-Built for Hotels & Restaurants
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Whether managing a 300-room resort or a high-volume downtown bistro, Voice Desk AI handles callers with flawless precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Hotel & Hospitality Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Hotels & Luxury Resorts</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Replaces overstretched front desk phones. Answers guest amenity queries, processes room reservations, schedules spa appointments, and coordinates late checkouts.
                </p>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 font-medium mb-8">
                  <li className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Integrates with Oracle Opera, Cloudbeds, & Mews PMS</span>
                  </li>
                  <li className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Handles multithreaded peak arrival call spikes effortlessly</span>
                  </li>
                  <li className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Multilingual support for over 20 global languages</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleStartLiveDemoCall("hotel")}
                className="w-full py-3.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold border border-indigo-200 transition-all flex items-center justify-center space-x-2"
              >
                <PhoneIncoming className="w-4 h-4" />
                <span>Test Hotel Front Desk AI</span>
              </button>
            </div>

            {/* Restaurant & Dining Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                  <Utensils className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Restaurants & QSRs</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Fills empty tables and ends dinner rush phone distractions. Manages table reservations, answers dietary FAQs, and texts online takeaway ordering links.
                </p>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 font-medium mb-8">
                  <li className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Integrates with OpenTable, Resy, SevenRooms & Toast POS</span>
                  </li>
                  <li className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Dispatches instant SMS text order links directly to callers</span>
                  </li>
                  <li className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Eliminates missed table booking calls during busy dinner shifts</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => handleStartLiveDemoCall("restaurant")}
                className="w-full py-3.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold border border-blue-200 transition-all flex items-center justify-center space-x-2"
              >
                <PhoneIncoming className="w-4 h-4" />
                <span>Test Restaurant AI</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Competitor Benchmarking Matrix */}
      <section className="py-20 bg-white border-t border-slate-200/80" id="comparison">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
              Value Benchmark
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Why Global Hoteliers Choose Voice Desk AI
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Get enterprise-grade voice quality at a fraction of US/EU legacy vendor pricing.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-6 bg-slate-50 rounded-tl-2xl">Capabilities</th>
                  <th className="py-4 px-6 bg-indigo-50 text-indigo-900 text-sm font-extrabold">Voice Desk AI</th>
                  <th className="py-4 px-6 bg-slate-50">US/EU Voice Software</th>
                  <th className="py-4 px-6 bg-slate-50 rounded-tr-2xl">Traditional Staffing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm font-medium text-slate-700">
                <tr>
                  <td className="py-4 px-6 font-bold text-slate-900">Monthly Cost</td>
                  <td className="py-4 px-6 bg-indigo-50/50 font-extrabold text-indigo-600 text-base">$49 – $199 / mo</td>
                  <td className="py-4 px-6 text-slate-500">$399 – $1,000+ / mo</td>
                  <td className="py-4 px-6 text-slate-500">$3,500+ / mo (Payroll)</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-slate-900">Coverage Hours</td>
                  <td className="py-4 px-6 bg-indigo-50/50 text-emerald-600 font-bold">24/7/365 Non-stop</td>
                  <td className="py-4 px-6 text-slate-600">24/7/365</td>
                  <td className="py-4 px-6 text-rose-500 font-semibold">Limited shifts / breaks</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-slate-900">Concurrent Call Volume</td>
                  <td className="py-4 px-6 bg-indigo-50/50 text-emerald-600 font-bold">Unlimited simultaneous calls</td>
                  <td className="py-4 px-6 text-slate-600">Varies per seat</td>
                  <td className="py-4 px-6 text-rose-500 font-semibold">1 call at a time per person</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-slate-900">Instant Setup & PMS Sync</td>
                  <td className="py-4 px-6 bg-indigo-50/50 text-emerald-600 font-bold">Under 15 Minutes</td>
                  <td className="py-4 px-6 text-slate-600">2 to 4 weeks onboarding</td>
                  <td className="py-4 px-6 text-slate-600">Months hiring & training</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-bold text-slate-900">Interactive Web Live Demo</td>
                  <td className="py-4 px-6 bg-indigo-50/50 text-emerald-600 font-bold">Instant 1-Click Audio Test</td>
                  <td className="py-4 px-6 text-slate-500">Requires mandatory sales demo</td>
                  <td className="py-4 px-6 text-slate-500">N/A</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Interactive ROI Calculator Section */}
      <section className="py-20 bg-white border-y border-slate-200/80 text-slate-900" id="calculator">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
                Interactive ROI Calculator
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-slate-900">
                Calculate How Much Revenue You're Losing to Missed Calls
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Industry data shows up to 40% of hotel and restaurant phone calls go unanswered during busy hours. Voice Desk AI captures every single one.
              </p>

              {/* Sliders */}
              <div className="space-y-6 pt-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-slate-800">Estimated Monthly Incoming Calls</span>
                    <span className="text-indigo-600">{monthlyCalls} calls / mo</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="3000"
                    step="50"
                    value={monthlyCalls}
                    onChange={(e) => setMonthlyCalls(Number(e.target.value))}
                    className="w-full accent-indigo-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-slate-800">Average Value per Booking / Guest</span>
                    <span className="text-emerald-600">${avgBookingValue} USD</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="500"
                    step="10"
                    value={avgBookingValue}
                    onChange={(e) => setAvgBookingValue(Number(e.target.value))}
                    className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Live Calculation Results Card */}
            <div className="lg:col-span-6 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-8 rounded-3xl border border-indigo-200 shadow-xl space-y-8">
              <div className="border-b border-indigo-100 pb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200">
                  Estimated Monthly Saved Revenue
                </span>
                <div className="text-5xl sm:text-6xl font-black text-emerald-600 mt-3 tracking-tight">
                  ${estimatedRevenueSaved.toLocaleString()} <span className="text-xs font-normal text-slate-500">/ mo</span>
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  Based on capturing ~{missedCallsSaved} missed calls and converting {recoveredBookings} into completed reservations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                  <span className="text-xs text-slate-500 block font-medium">Monthly VoiceDesk Cost</span>
                  <span className="text-lg font-bold text-slate-900 font-mono">$49.00 USD</span>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 shadow-sm">
                  <span className="text-xs text-emerald-800 block font-medium">Net Monthly Profit ROI</span>
                  <span className="text-lg font-bold text-emerald-700 font-mono">
                    +${(estimatedRevenueSaved - 49).toLocaleString()}
                  </span>
                </div>
              </div>

              <a
                href="/pricing"
                className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-center text-sm block shadow-lg shadow-indigo-500/25 transition-all"
              >
                Claim Your 14-Day Free Trial Now →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 8. USD Pricing Section ($49, $99, $199) */}
      <section className="py-24 bg-slate-50" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
              Simple Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Invest in 24/7 Phone Answering Peace of Mind
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              No hidden fees per seat. Flat monthly pricing with zero long-term contracts.
            </p>
          </div>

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

                  <ul className="space-y-3.5 text-xs sm:text-sm text-slate-700 font-medium mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center space-x-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleStartLiveDemoCall("hotel")}
                  className={`w-full py-4 rounded-xl text-sm font-bold shadow-md transition-all ${
                    plan.popular
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/25"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Interactive Live Audio Demo Call Modal */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn">
          <div className="bg-white text-slate-900 w-full max-w-lg rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-8 space-y-6 relative">
            <button
              onClick={handleCloseDemoModal}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <PhoneIncoming className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Interactive Voice Simulator</h3>
                <p className="text-xs text-slate-500">
                  Scenario: {demoScenario === "hotel" ? "Hotel Front Desk & Reservations" : "Restaurant Table Booking"}
                </p>
              </div>
            </div>

            {/* Call State Display */}
            {demoCallStatus === "connecting" && (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-600 mx-auto flex items-center justify-center animate-bounce">
                  <PhoneCall className="w-8 h-8" />
                </div>
                <p className="text-sm font-bold text-indigo-700">Connecting to Voice Desk AI Agent...</p>
                <p className="text-xs text-slate-500">Establishing sub-300ms neural voice stream</p>
              </div>
            )}

            {demoCallStatus === "active" && (
              <div className="space-y-6">
                {/* Active Call Equalizer */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs font-bold text-slate-800">Call Active (00:24)</span>
                  </div>
                  <button
                    onClick={() => setDemoAudioMuted(!demoAudioMuted)}
                    className="p-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700"
                  >
                    {demoAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-600" />}
                  </button>
                </div>

                {/* Simulated Conversation Script Step */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 min-h-[140px]">
                  <span className="text-[10px] uppercase font-bold text-indigo-600 block">
                    Step {demoStepIndex + 1} of 4: Simulated AI Response
                  </span>
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">
                    {demoScenario === "hotel"
                      ? [
                          "Good afternoon! Welcome to Grand Azure Hotel. How can I assist your stay today?",
                          "I have a Luxury King Suite available starting Friday for $180 per night. Would you like me to book it?",
                          "Great! I've reserved the King Suite under your phone number and texted your deposit confirmation link.",
                          "Thank you for calling Grand Azure Hotel! Have a wonderful day!"
                        ][demoStepIndex]
                      : [
                          "Hello! Thank you for calling Bistro Bella. Are you looking to make a dinner reservation?",
                          "We have a table for 4 available this Saturday at 7:30 PM. Would that work for your group?",
                          "Perfect! I've locked in your table for 4 at 7:30 PM Saturday and sent an SMS confirmation.",
                          "We look forward to hosting you at Bistro Bella!"
                        ][demoStepIndex]}
                  </p>

                  <div className="pt-2 flex items-center space-x-2 text-[11px] text-emerald-600 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Real-time PMS & SMS Synchronization Active</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleNextDemoStep}
                    className="flex-1 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md"
                  >
                    {demoStepIndex < 3 ? "Simulate Next Guest Prompt →" : "Finish Demo Call"}
                  </button>
                  <button
                    onClick={handleCloseDemoModal}
                    className="px-4 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm border border-slate-200"
                  >
                    End Call
                  </button>
                </div>
              </div>
            )}

            {demoCallStatus === "ended" && (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">Call Completed Successfully!</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  The reservation was processed in 24 seconds with zero staff intervention.
                </p>
                <button
                  onClick={handleCloseDemoModal}
                  className="w-full py-3.5 rounded-xl bg-indigo-600 text-white font-bold text-sm"
                >
                  Close Simulator
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
