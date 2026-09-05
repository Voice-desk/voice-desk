"use client";

import React, { useEffect, useRef, useState } from "react";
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
  Sparkles,
  Lock,
  Globe,
  Award,
  PhoneIncoming,
  Bot,
  MessageSquare,
  Languages,
  Mic,
  BarChart3,
  Check,
  ChevronDown
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

// ============================================================================
// TYPES & MOCK DATA STRUCTURES FOR UI ENGINEERS
// ============================================================================

/** Assistant Category Identifier Types */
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

/** 4 Autonomous AI Assistant Modules Data */
const AI_ASSISTANTS: AIAssistantDetails[] = [
  {
    id: "frontdesk",
    title: "Front Desk Assistant",
    subtitle: "24/7 Guest Enquiries & Check-In Support",
    badge: "Ideal for Hotels & Resorts",
    description: "Answers guest questions about check-in times, amenities, parking, and house rules with friendly, accurate information day or night.",
    metrics: "100% Call Answer Rate",
    dialogue: [
      {
        speaker: "guest",
        text: "Hi, I'm arriving late around 11 PM. Can I still check in and park my car on site?"
      },
      {
        speaker: "ai",
        text: "Good evening! Yes, our front desk is open 24 hours. I've noted your 11 PM arrival on your booking, and secure underground parking is available for $15/night.",
        action: "Late Check-in Noted & Parking Confirmed"
      },
      {
        speaker: "guest",
        text: "That sounds great, thank you!"
      },
      {
        speaker: "ai",
        text: "You're welcome! I've sent parking instructions and directions straight to your phone. Have a safe trip!"
      }
    ]
  },
  {
    id: "reservations",
    title: "Room Reservations Agent",
    subtitle: "Direct Room Booking & Inventory Lock",
    badge: "Boosts Direct Bookings",
    description: "Calculates live room rates, checks availability, locks in guest reservations, and dispatches instant mobile booking links.",
    metrics: "+32% Direct Bookings",
    dialogue: [
      {
        speaker: "guest",
        text: "Hello, do you have any king suites available for two nights starting this Friday?"
      },
      {
        speaker: "ai",
        text: "Hi there! Yes, we have our Executive King Suite open for Friday and Saturday at $240 per night, including breakfast.",
        action: "Live Rate Checked"
      },
      {
        speaker: "guest",
        text: "Awesome, please hold that suite for me."
      },
      {
        speaker: "ai",
        text: "I've held the Executive King Suite for you. I just sent a secure confirmation link via SMS so you can finalize your deposit.",
        action: "SMS Deposit Link Sent"
      }
    ]
  },
  {
    id: "concierge",
    title: "Digital Concierge",
    subtitle: "Local Dining, Airport Shuttles & Spa",
    badge: "5-Star Guest Delight",
    description: "Recommends local attractions, books spa treatments, organizes airport shuttles, and takes care of special guest requests.",
    metrics: "4.9 / 5 Guest Satisfaction",
    dialogue: [
      {
        speaker: "guest",
        text: "Can you arrange an airport shuttle for 6 AM tomorrow and book a couple's spa session?"
      },
      {
        speaker: "ai",
        text: "Certainly! I've scheduled your airport shuttle pickup for 6:00 AM tomorrow and booked a couple's massage for 4:00 PM today.",
        action: "Shuttle & Spa Scheduled"
      },
      {
        speaker: "guest",
        text: "Perfect, add it to my room bill."
      },
      {
        speaker: "ai",
        text: "All set! Both charges have been billed to your room. Is there anything else I can organize for your stay?"
      }
    ]
  },
  {
    id: "booking",
    title: "Dining & Table Reservations",
    subtitle: "Instant Table Booking for Restaurants",
    badge: "Zero Missed Dinner Calls",
    description: "Handles table bookings for parties of any size, answers dietary menu questions, and manages peak dinner rushes smoothly.",
    metrics: "Zero Missed Dinner Leads",
    dialogue: [
      {
        speaker: "guest",
        text: "Hi, I'd like to book a table for 4 guests this Saturday at 7:30 PM. Do you have gluten-free options?"
      },
      {
        speaker: "ai",
        text: "Good evening! Yes, we have a prime table for 4 available at 7:30 PM this Saturday. And we offer a full gluten-free menu!",
        action: "Table Availability Verified"
      },
      {
        speaker: "guest",
        text: "Great, please confirm that for us."
      },
      {
        speaker: "ai",
        text: "You're all set! I've confirmed your table for 4 on Saturday at 7:30 PM and texted a confirmation reminder to your phone.",
        action: "Table Booking Confirmed"
      }
    ]
  }
];

/** Core Feature Cards Data */
const CORE_FEATURES = [
  {
    icon: Bot,
    title: "Always-On Answering",
    description: "Every call is answered within 2 rings, 24/7. Your phone never rings out, ensuring every prospective guest gets immediate, warm service."
  },
  {
    icon: Calendar,
    title: "Direct Bookings & Reservations",
    description: "Guests book room suites, tables, and appointments conversationally. Double-bookings and missed phone leads become a thing of the past."
  },
  {
    icon: Languages,
    title: "Fluent Multilingual Support",
    description: "Greet every guest in their preferred language. Over 30 global languages are automatically detected and spoken naturally."
  },
  {
    icon: Mic,
    title: "Smart Call Handoff",
    description: "Routine inquiries are resolved automatically, while complex requests are smoothly transferred to your front desk team with full call context."
  },
  {
    icon: BarChart3,
    title: "Clear Business Insights",
    description: "Track call volume, caller intent, conversion rates, and recovered revenue through a simple dashboard built specifically for hospitality."
  },
  {
    icon: ShieldCheck,
    title: "Complete Operator Control",
    description: "Easily update room rates, menu details, business hours, and special policies whenever your business needs change."
  }
];

/** 3-Step Process Data */
const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Connect your details",
    description: "Add your property details, room types, hours, policies, and answers to common guest questions in about 10 minutes."
  },
  {
    step: "02",
    title: "Customize your agent",
    description: "Select your preferred brand voice, tone, and greeting style — or pick one of our ready-to-use hospitality templates."
  },
  {
    step: "03",
    title: "Go live immediately",
    description: "Forward your existing phone line or use a new dedicated number, and watch every incoming call turn into confirmed bookings."
  }
];

/** Hospitality Customer Testimonials Data */
const TESTIMONIALS = [
  {
    quote: "We haven't missed a single phone call since going live. Direct phone bookings are up 32%, and our front desk team can focus entirely on greeting guests in person.",
    name: "Eleanor Adeyemi",
    title: "Owner · Grand Meridian Hotels",
    initials: "EA"
  },
  {
    quote: "Setup took less than an hour. International guests are greeted in their native language effortlessly, and our online guest reviews mention it constantly.",
    name: "Marco Ferenczi",
    title: "General Manager · Danube Boutique Resort",
    initials: "MF"
  },
  {
    quote: "The dashboard paid for itself in week one. We can finally track call conversions and see exact revenue generated from answered phone leads.",
    name: "Sarah Okafor",
    title: "Operations Lead · Cedar & Co Dining",
    initials: "SO"
  },
  {
    quote: "Our evening calls are finally handled with the same warmth as our day team. Guests get answers immediately, and our staff gets their focus back.",
    name: "Amara Mensah",
    title: "General Manager · Coastline House",
    initials: "AM"
  },
  {
    quote: "The live call summaries make handoffs effortless. We know exactly what each guest needs before the phone reaches the front desk.",
    name: "Julian Carter",
    title: "Guest Experience Lead · Northstar Hotels",
    initials: "JC"
  }
];

/** Frequently Asked Questions Data */
const FAQ_ITEMS = [
  {
    question: "How quickly can my hotel or restaurant go live?",
    answer: "Most properties are up and running in 10 to 15 minutes. Just fill in your basic business details, choose a receptionist voice template, forward your line, and you're ready."
  },
  {
    question: "Does the AI handle questions other than reservations?",
    answer: "Yes! It answers questions about check-in times, parking, directions, breakfast hours, spa bookings, dietary options, and room policies. You control all knowledge base details."
  },
  {
    question: "What happens if a caller asks a complex question?",
    answer: "You set custom transfer rules. If a caller asks something that requires human care, the AI immediately transfers the call to your front desk staff with a full summary."
  },
  {
    question: "Which languages and accents are supported?",
    answer: "Voice Desk AI supports over 30 languages, including English, Spanish, French, German, Mandarin, and local dialects. Language detection is automatic during the opening greeting."
  }
];

// ============================================================================
// MAIN HOMEPAGE COMPONENT
// ============================================================================

export default function PublicConversionHomepage() {
  // State for active AI assistant tab
  const [activeAssistant, setActiveAssistant] = useState<AIAssistantType>("frontdesk");

  // State for ROI Calculator
  const [monthlyCalls, setMonthlyCalls] = useState(650);
  const [avgBookingValue, setAvgBookingValue] = useState(120);
  const [testimonialOpen, setTestimonialOpen] = useState(true);
  const callsDirection = useRef(1);
  const valueDirection = useRef(-1);
  const [dialogueStep, setDialogueStep] = useState(0);
  const [dialogueText, setDialogueText] = useState("");

  // Derived active assistant details
  const selectedAssistant = AI_ASSISTANTS.find((a) => a.id === activeAssistant) || AI_ASSISTANTS[0];

  // ROI metrics calculations
  const missedCallsSaved = Math.round(monthlyCalls * 0.35); // Estimated 35% missed calls
  const recoveredBookings = Math.round(missedCallsSaved * 0.25); // Estimated 25% conversion
  const estimatedRevenueSaved = recoveredBookings * avgBookingValue;

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (Math.abs(currentScrollY - previousScrollY) > 8) {
        setTestimonialOpen(currentScrollY > previousScrollY);
        previousScrollY = currentScrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setDialogueStep(0);
    setDialogueText("");
  }, [activeAssistant]);

  useEffect(() => {
    const dialogue = selectedAssistant.dialogue;
    const currentItem = dialogue[dialogueStep];
    if (!currentItem) {
      const restartTimer = window.setTimeout(() => {
        setDialogueStep(0);
        setDialogueText("");
      }, 2200);
      return () => window.clearTimeout(restartTimer);
    }

    const isComplete = dialogueText.length >= currentItem.text.length;
    const delay = isComplete ? (currentItem.action ? 1300 : 700) : 32;
    const timer = window.setTimeout(() => {
      if (isComplete) {
        setDialogueStep((step) => step + 1);
        setDialogueText("");
      } else {
        setDialogueText(currentItem.text.slice(0, dialogueText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [activeAssistant, dialogueStep, dialogueText, selectedAssistant.dialogue]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMonthlyCalls((current) => {
        const next = current + callsDirection.current * 25;
        if (next >= 3000) callsDirection.current = -1;
        if (next <= 100) callsDirection.current = 1;
        return Math.min(3000, Math.max(100, next));
      });
      setAvgBookingValue((current) => {
        const next = current + valueDirection.current * 5;
        if (next >= 500) valueDirection.current = -1;
        if (next <= 30) valueDirection.current = 1;
        return Math.min(500, Math.max(30, next));
      });
    }, 90);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="framer-home min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      {/* Sticky Header Navigation */}
      <Navbar />

      {/* ============================================================================
          SECTION 1: HERO BANNER & KEY METRICS GRID
          ============================================================================ */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden border-b border-slate-200/60 bg-gradient-to-b from-white via-indigo-50/30 to-slate-50">
        {/* Decorative Background Lighting Flare */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,color-mix(in_srgb,var(--tw-gradient-stops)),transparent)] from-indigo-200/50 via-purple-100/30 to-transparent -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Headline & Badge */}
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 shadow-xs text-indigo-700 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>24/7 AI Voice Receptionist for Hospitality</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Never miss a call.<br />
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-violet-600 bg-clip-text text-transparent">
                Never miss a booking.
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              Voice Desk AI answers every incoming call in seconds, speaks your guests' native language, handles direct reservations, answers FAQs, and lets your team focus on in-person guest care.
            </p>

            {/* Hero Primary Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/signup"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-800 text-white text-base sm:text-lg font-bold shadow-xl shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-3"
              >
                <PhoneIncoming className="w-5 h-5" />
                <span>Start Free — Go Live in Minutes</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/login"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 text-base sm:text-lg font-bold border border-slate-200/90 shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <Mic className="w-5 h-5 text-indigo-600" />
                <span>Try Live Demo</span>
              </Link>
            </div>

            <p className="text-xs text-slate-500 pt-1">
              1 Month Free Trial · No credit card required · Setup in under 10 minutes
            </p>
          </div>

          {/* Key Statistics Cards Grid */}
          <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-5xl mx-auto">
            <div className="metric-tile rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-md shadow-slate-200/50 hover:border-indigo-300 transition-all">
              <p className="metric-value text-3xl font-black text-indigo-600 tracking-tight sm:text-4xl">98.4%</p>
              <p className="mt-1 text-xs text-slate-500 font-semibold sm:text-sm">Calls Answered</p>
            </div>
            <div className="metric-tile rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-md shadow-slate-200/50 hover:border-indigo-300 transition-all">
              <p className="metric-value text-3xl font-black text-indigo-600 tracking-tight sm:text-4xl">24/7</p>
              <p className="mt-1 text-xs text-slate-500 font-semibold sm:text-sm">Availability</p>
            </div>
            <div className="metric-tile rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-md shadow-slate-200/50 hover:border-indigo-300 transition-all">
              <p className="metric-value text-3xl font-black text-indigo-600 tracking-tight sm:text-4xl">14,200+</p>
              <p className="mt-1 text-xs text-slate-500 font-semibold sm:text-sm">Monthly Calls Handled</p>
            </div>
            <div className="metric-tile rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-md shadow-slate-200/50 hover:border-indigo-300 transition-all">
              <p className="metric-value text-3xl font-black text-indigo-600 tracking-tight sm:text-4xl">30+</p>
              <p className="mt-1 text-xs text-slate-500 font-semibold sm:text-sm">Global Languages</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 2: AUTONOMOUS AI ASSISTANT SHOWCASE
          ============================================================================ */}
      <section className="py-20 lg:py-24 bg-white border-b border-slate-200/80" id="assistants">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
              Tailored AI Receptionists
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Specialized Voice Agents for Every Department
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600">
              See how Voice Desk AI handles real guest conversations across front desk inquiries, room bookings, concierge services, and restaurant reservations.
            </p>
          </div>

          {/* Interactive Card & Tab Container */}
          <div className="bg-gradient-to-br from-indigo-50/90 via-white to-purple-50/70 rounded-[32px] p-4 sm:p-8 border border-indigo-100 shadow-2xl shadow-indigo-500/10">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
              
              {/* Left Navigation Tabs */}
              <div className="lg:col-span-5 p-6 bg-slate-50/70 border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                      Select Department
                    </span>
                    <span className="text-xs text-slate-400 font-medium">4 Ready Modules</span>
                  </div>

                  <div className="space-y-2.5">
                    {AI_ASSISTANTS.map((assistant) => {
                      const isActive = activeAssistant === assistant.id;
                      return (
                        <button
                          key={assistant.id}
                          onClick={() => setActiveAssistant(assistant.id)}
                          className={`w-full text-left p-4 rounded-xl transition-all flex items-start space-x-3 border ${
                            isActive
                              ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/30 scale-[1.01]"
                              : "bg-white text-slate-700 border-slate-200/80 hover:bg-slate-100/80 hover:border-slate-300"
                          }`}
                        >
                          <div className={`p-2 rounded-lg ${isActive ? "bg-white/20 text-white" : "bg-indigo-50 text-indigo-600"}`}>
                            {assistant.id === "frontdesk" && <Building2 className="w-5 h-5" />}
                            {assistant.id === "reservations" && <Calendar className="w-5 h-5" />}
                            {assistant.id === "concierge" && <Sparkles className="w-5 h-5" />}
                            {assistant.id === "booking" && <Utensils className="w-5 h-5" />}
                          </div>
                          <div>
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-sm">{assistant.title}</h4>
                              {isActive && <ChevronRight className="w-4 h-4 text-white/80" />}
                            </div>
                            <p className={`text-xs mt-0.5 ${isActive ? "text-indigo-100" : "text-slate-500"}`}>
                              {assistant.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80">
                  <a
                    href="/signup"
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-colors shadow-sm"
                  >
                    <span>Deploy {selectedAssistant.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Dialogue Display */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white space-y-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                        {selectedAssistant.badge}
                      </span>
                      <h3 className="text-2xl font-extrabold text-slate-900 mt-2">
                        {selectedAssistant.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {selectedAssistant.description}
                      </p>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl text-right">
                      <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">
                        Proven Result
                      </span>
                      <span className="text-xs font-extrabold text-emerald-900">
                        {selectedAssistant.metrics}
                      </span>
                    </div>
                  </div>

                  {/* Sample Dialogue Container */}
                  <div className="mt-6 space-y-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                      Sample Phone Conversation
                    </span>

                    <div className="space-y-3">
                      {selectedAssistant.dialogue.map((item, idx) => {
                        if (idx > dialogueStep) return null;
                        const isTyping = idx === dialogueStep;
                        const visibleText = isTyping ? dialogueText : item.text;

                        return (
                        <div
                          key={idx}
                          className={`conversation-line p-3.5 rounded-xl text-xs sm:text-sm leading-relaxed ${
                            item.speaker === "guest"
                              ? "bg-slate-100 text-slate-800 ml-0 mr-8 font-medium"
                              : "bg-indigo-50 border border-indigo-100 text-slate-900 mr-0 ml-4 font-normal shadow-xs"
                          }`}
                        >
                          <div className="flex items-center space-x-2 mb-1">
                            <span className={`font-bold text-[11px] uppercase tracking-wider ${item.speaker === "guest" ? "text-slate-500" : "text-indigo-600"}`}>
                              {item.speaker === "guest" ? "Caller (Guest)" : "Voice Desk AI"}
                            </span>
                          </div>
                          <p>{visibleText}{isTyping && <span className="typing-caret" aria-hidden="true" />}</p>

                          {item.action && (!isTyping || visibleText.length === item.text.length) && (
                            <div className="mt-2 pt-2 border-t border-indigo-100/80 flex items-center space-x-1.5 text-[11px] font-bold text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>{item.action}</span>
                            </div>
                          )}
                        </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <div className="flex items-center space-x-1.5 text-indigo-600">
                    <Zap className="w-4 h-4" />
                    <span>Sub-300ms natural voice response</span>
                  </div>
                  <span>PMS & POS Sync Ready</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 3: REVENUE RECOVERY CALCULATOR
          ============================================================================ */}
      <section className="py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
              ROI &amp; Revenue Recovery
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              See How Much Revenue You Can Recover
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600">
              Unanswered phone calls mean lost bookings. Adjust the sliders below to estimate your monthly revenue recovery.
            </p>
          </div>

          <div className="roi-calculator max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Sliders Input */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Monthly Incoming Phone Calls
                  </label>
                  <span className="text-sm font-extrabold text-indigo-600 font-mono">
                    {monthlyCalls.toLocaleString()} calls
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={monthlyCalls}
                  onChange={(e) => setMonthlyCalls(Number(e.target.value))}
                  style={{ background: `linear-gradient(to right, var(--accent) ${((monthlyCalls - 100) / 2900) * 100}%, rgba(246, 244, 255, 0.2) ${((monthlyCalls - 100) / 2900) * 100}%)` }}
                  className="roi-slider w-full h-2 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Average Booking / Meal Value ($)
                  </label>
                  <span className="text-sm font-extrabold text-indigo-600 font-mono">
                    ${avgBookingValue}
                  </span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="500"
                  step="10"
                  value={avgBookingValue}
                  onChange={(e) => setAvgBookingValue(Number(e.target.value))}
                  style={{ background: `linear-gradient(to right, var(--accent) ${((avgBookingValue - 30) / 470) * 100}%, rgba(246, 244, 255, 0.2) ${((avgBookingValue - 30) / 470) * 100}%)` }}
                  className="roi-slider w-full h-2 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-xs text-slate-600 space-y-1">
                <p className="font-bold text-slate-900">Calculation Baseline:</p>
                <p>Assumes an estimated ~35% missed call rate during busy shifts and a 25% booking conversion on recovered calls.</p>
              </div>
            </div>

            {/* Recovery Metrics Output */}
            <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-blue-700 rounded-2xl p-6 sm:p-8 text-white space-y-6 shadow-lg shadow-indigo-500/25">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-200 block">
                  Estimated Monthly Recovered Revenue
                </span>
                <p key={estimatedRevenueSaved} className="roi-result text-4xl sm:text-5xl font-black tracking-tight mt-2 text-white">
                  ${estimatedRevenueSaved.toLocaleString()}
                </p>
                <p className="text-xs text-indigo-200 mt-1">per month in extra direct bookings</p>
              </div>

              <div className="pt-4 border-t border-indigo-500/40 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[11px] text-indigo-200 block">Missed Calls Saved</span>
                  <span className="text-lg font-bold text-white">{missedCallsSaved} calls</span>
                </div>
                <div>
                  <span className="text-[11px] text-indigo-200 block">Recovered Bookings</span>
                  <span className="text-lg font-bold text-white">{recoveredBookings} bookings</span>
                </div>
              </div>

              <a
                href="/signup"
                className="w-full py-3.5 rounded-xl bg-white hover:bg-slate-100 text-indigo-700 font-bold text-sm flex items-center justify-center space-x-2 transition-colors shadow-md"
              >
                <span>Start Recovering Revenue</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 4: PLATFORM CORE FEATURES GRID (#features)
          ============================================================================ */}
      <section id="features" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
              Built for Modern Hospitality
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Everything You Need to Automate Phone Operations
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Engineered specifically for boutique hotels, resorts, and busy restaurants to deliver flawless phone service around the clock.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORE_FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50/70 border border-slate-200/80 rounded-3xl p-8 space-y-4 hover:bg-white hover:border-indigo-300 hover:shadow-xl transition-all group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 5: 3-STEP ONBOARDING PROCESS (#how-it-works)
          ============================================================================ */}
      <section id="how-it-works" className="py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-200">
              Simple 3-Step Setup
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Go Live in Under 10 Minutes
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              No technical expertise required. Our setup wizard guides you step-by-step to get your virtual receptionist running immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div
                key={idx}
                className={`setup-card setup-card-${idx + 1} bg-white border border-slate-200/90 rounded-3xl p-8 space-y-4 shadow-lg shadow-slate-200/50 relative overflow-hidden`}
              >
                <span className="text-6xl font-black text-indigo-100 absolute -right-2 -top-2 select-none pointer-events-none">
                  {step.step}
                </span>
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm shadow-md shadow-indigo-500/25">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 6: HOSPITALITY TEAM TESTIMONIALS
          ============================================================================ */}
      <section className={`testimonials-section py-20 lg:py-24 bg-white border-b border-slate-200/80 ${testimonialOpen ? "is-open" : "is-closed"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Trusted by Hospitality Leaders
            </h2>
          </div>

          <div className="testimonials-viewport">
            <div className="testimonials-rail">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
              <figure key={`${item.initials}-${idx}`} className={`testimonial-card testimonial-card-${(idx % TESTIMONIALS.length) + 1} flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6 shadow-sm`}>
                <div>
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 italic">
                    "{item.quote}"
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200/60 pt-4">
                  <div className="flex size-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.title}</p>
                  </div>
                </figcaption>
              </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 7: SUBSCRIPTION PRICING TIERS (#pricing)
          ============================================================================ */}
      <section id="pricing" className="py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Transparent Pricing That Scales With Your Property
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Start with a 1 month free trial. Pick the plan that fits your call volume.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
            {/* Starter Plan */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Starter</h3>
                <p className="mt-1 text-xs text-slate-500">For boutique hotels & local restaurants.</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-slate-900">$18</span>
                  <span className="text-sm text-slate-500">/ month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {["1 dedicated phone line", "Up to 500 AI call minutes / mo", "Single property location", "Live call logs & transcripts", "Standard email & chat support"].map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <Check className="size-4 text-indigo-600 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="/signup" className="mt-8 block">
                <button className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-bold transition-all">
                  Start Free Trial
                </button>
              </a>
            </div>

            {/* Growth Plan (Popular) */}
            <div className="relative rounded-2xl border-2 border-indigo-600 bg-white p-6 shadow-xl flex flex-col justify-between lg:-mt-2 lg:mb-[-0.5rem]">
              <span className="absolute -top-3.5 left-6 rounded-full bg-indigo-600 px-3.5 py-1 text-xs font-bold text-white shadow-sm">
                Most Popular
              </span>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Growth</h3>
                <p className="mt-1 text-xs text-slate-500">For busy hotels and high-volume dining.</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-slate-900">$28</span>
                  <span className="text-sm text-slate-500">/ month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {["3 dedicated phone lines", "1,500 AI call minutes / mo", "Multi-property management", "Revenue & PMS analytics dashboard", "Multilingual support (30+ languages)", "Priority 24/7 support"].map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-slate-700 font-medium">
                      <Check className="size-4 text-indigo-600 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="/signup" className="mt-8 block">
                <button className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-500/25 transition-all">
                  Claim Growth Plan
                </button>
              </a>
            </div>

            {/* Enterprise Plan */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Enterprise</h3>
                <p className="mt-1 text-xs text-slate-500">For hotel chains & restaurant groups.</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-slate-900">$40</span>
                  <span className="text-sm text-slate-500">/ month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {["Unlimited lines & minutes", "Custom Oracle Opera / Cloudbeds sync", "Custom voice persona & branding", "SOC 2 Type II & SLA uptime guarantee", "Dedicated account manager"].map((feat, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <Check className="size-4 text-indigo-600 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="/signup" className="mt-8 block">
                <button className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-50 text-sm font-bold transition-all">
                  Get Enterprise Plan
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 8: FREQUENTLY ASKED QUESTIONS ACCORDION (#faq)
          ============================================================================ */}
      <section id="faq" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((faq, idx) => (
              <details key={idx} className="faq-item group rounded-2xl border border-slate-200 bg-slate-50/60 shadow-xs transition-all">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-semibold text-slate-900">
                  <span>{faq.question}</span>
                  <ChevronDown className="size-5 text-slate-400 transition-transform group-open:rotate-180 flex-shrink-0" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600 border-t border-slate-200/60 pt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================================
          SECTION 9: CALL-TO-ACTION CONVERSION FOOTER BANNER
          ============================================================================ */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to Never Miss Another Guest Call?
          </h2>
          <p className="text-indigo-100 text-base sm:text-lg max-w-2xl mx-auto">
            Join hundreds of hotels and restaurants already saving hours and closing direct bookings 24/7.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-indigo-700 hover:bg-slate-100 text-base font-bold shadow-xl transition-all"
            >
              Start Your 1 Month Free Trial
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-500/30 hover:bg-indigo-500/50 text-white border border-indigo-300/40 text-base font-bold transition-all"
            >
              Try Live Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Global Application Footer */}
      <Footer />
    </div>
  );
}
