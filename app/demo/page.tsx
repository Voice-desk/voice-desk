"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  PhoneCall,
  PhoneIncoming,
  Bot,
  CheckCircle2,
  Volume2,
  VolumeX,
  Sparkles,
  Building2,
  Utensils
} from "lucide-react";

export default function DemoPage() {
  const [activeScenario, setActiveScenario] = useState<"hotel" | "restaurant" | "concierge">("hotel");
  const [callStatus, setCallStatus] = useState<"idle" | "connecting" | "active" | "ended">("idle");
  const [stepIndex, setStepIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const handleStartCall = () => {
    setCallStatus("connecting");
    setStepIndex(0);
    setTimeout(() => {
      setCallStatus("active");
    }, 1200);
  };

  const handleNextStep = () => {
    if (stepIndex < 3) {
      setStepIndex((prev) => prev + 1);
    } else {
      setCallStatus("ended");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      {/* Main Interactive Demo Workspace */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
            Interactive Voice AI Sandbox
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Test Voice Desk AI Live in Your Browser
          </h1>
          <p className="text-slate-600 text-base">
            Select a scenario below to launch a simulated real-time neural phone call.
          </p>
        </div>

        {/* Scenario Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <button
            onClick={() => setActiveScenario("hotel")}
            className={`p-5 rounded-2xl border transition-all text-left flex items-center space-x-4 ${
              activeScenario === "hotel"
                ? "bg-indigo-50/80 border-indigo-600 ring-2 ring-indigo-500/20 text-slate-900 shadow-md"
                : "bg-white border-slate-200 hover:bg-slate-100/60 text-slate-600"
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-900">Hotel Front Desk</div>
              <div className="text-xs text-slate-500">Room bookings & check-in</div>
            </div>
          </button>

          <button
            onClick={() => setActiveScenario("restaurant")}
            className={`p-5 rounded-2xl border transition-all text-left flex items-center space-x-4 ${
              activeScenario === "restaurant"
                ? "bg-blue-50/80 border-blue-600 ring-2 ring-blue-500/20 text-slate-900 shadow-md"
                : "bg-white border-slate-200 hover:bg-slate-100/60 text-slate-600"
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-900">Restaurant Reservations</div>
              <div className="text-xs text-slate-500">Table booking & SMS menu</div>
            </div>
          </button>

          <button
            onClick={() => setActiveScenario("concierge")}
            className={`p-5 rounded-2xl border transition-all text-left flex items-center space-x-4 ${
              activeScenario === "concierge"
                ? "bg-violet-50/80 border-violet-600 ring-2 ring-violet-500/20 text-slate-900 shadow-md"
                : "bg-white border-slate-200 hover:bg-slate-100/60 text-slate-600"
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-900">Concierge & Spa</div>
              <div className="text-xs text-slate-500">Dining & airport shuttles</div>
            </div>
          </button>
        </div>

        {/* Live Call Console Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                  Simulated Line Status
                </span>
                <span className="text-xs text-slate-500">
                  Scenario: {activeScenario.toUpperCase()} AGENT
                </span>
              </div>
            </div>

            {callStatus === "active" && (
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-600" />}
              </button>
            )}
          </div>

          {callStatus === "idle" && (
            <div className="py-16 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-indigo-100 text-indigo-600 border border-indigo-200 mx-auto flex items-center justify-center shadow-lg shadow-indigo-500/10">
                <PhoneIncoming className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">Ready to Launch Call</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Click below to initiate a real-time simulated phone call with Voice Desk AI.
                </p>
              </div>
              <button
                onClick={handleStartCall}
                className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-xl shadow-indigo-500/25 flex items-center justify-center space-x-2 mx-auto"
              >
                <PhoneIncoming className="w-5 h-5" />
                <span>Start Call Simulation</span>
              </button>
            </div>
          )}

          {callStatus === "connecting" && (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-indigo-100 border border-indigo-300 text-indigo-600 mx-auto flex items-center justify-center animate-bounce">
                <PhoneCall className="w-8 h-8" />
              </div>
              <p className="text-base font-bold text-indigo-700">Connecting to Voice Desk AI Neural Gateway...</p>
              <p className="text-xs text-slate-500">Latency sub-300ms • PMS Sync Ready</p>
            </div>
          )}

          {callStatus === "active" && (
            <div className="space-y-6">
              <div className="py-3 px-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bot className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-medium text-slate-700">Neural Audio Waveform</span>
                </div>
                <div className="flex items-center space-x-1 h-5">
                  {[40, 80, 30, 95, 50, 85, 40, 100, 70, 35, 90, 50].map((h, i) => (
                    <div
                      key={i}
                      className="w-1 bg-gradient-to-t from-indigo-600 to-blue-500 rounded-full animate-pulse"
                      style={{ height: `${h}%`, animationDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 min-h-[160px]">
                <span className="text-xs uppercase font-bold text-indigo-600 block">
                  Turn {stepIndex + 1} of 4 Script
                </span>
                <p className="text-base font-medium text-slate-900 leading-relaxed">
                  {activeScenario === "hotel"
                    ? [
                        "Good afternoon! Thank you for calling Grand Azure Resort. How may I assist your stay?",
                        "I have a Deluxe Ocean Suite available starting Friday at $249 per night. Would you like me to lock in this room?",
                        "Perfect! I've reserved the Ocean Suite under your cell number and dispatched your instant deposit link.",
                        "Thank you for calling Grand Azure Resort! Have a fantastic stay!"
                      ][stepIndex]
                    : [
                        "Hello! Welcome to Bistro Bella. Are you looking to reserve a table tonight?",
                        "We have a table for 4 available at 7:30 PM this Saturday. Shall I confirm that for your party?",
                        "All set! Your table for 4 is locked in for 7:30 PM Saturday and SMS confirmation sent.",
                        "We look forward to welcoming you to Bistro Bella!"
                      ][stepIndex]}
                </p>
                <div className="pt-2 flex items-center space-x-2 text-xs text-emerald-600 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Real-time Action: PMS Booking Tag Dispatched</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleNextStep}
                  className="flex-1 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-xl shadow-indigo-500/20"
                >
                  {stepIndex < 3 ? "Simulate Next Guest Query →" : "Complete Call Simulation"}
                </button>
                <button
                  onClick={() => setCallStatus("idle")}
                  className="px-6 py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm border border-slate-200"
                >
                  End Call
                </button>
              </div>
            </div>
          )}

          {callStatus === "ended" && (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Call Completed in 28 Seconds</h3>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                0% human agent workload. 100% reservation accuracy.
              </p>
              <button
                onClick={() => setCallStatus("idle")}
                className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
              >
                Test Another Scenario
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
