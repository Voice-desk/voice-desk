"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { BrainCircuit, Mic, ShieldCheck, Play, Sparkles, Volume2, CheckCircle2, Save } from "lucide-react";

function SignatureAIContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<"persona" | "voice" | "tools">("persona");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (tabParam === "voice") setActiveTab("voice");
    else if (tabParam === "tools") setActiveTab("tools");
    else setActiveTab("persona");
  }, [tabParam]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Neural Speech &amp; Voice Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">AI Receptionist Persona &amp; Voice</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Configure neural speech model, voice personas, multilingual accents, and tool permissions.</p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1.5 rounded-2xl text-xs font-bold self-start sm:self-auto border border-slate-200/80">
          <button
            onClick={() => setActiveTab("persona")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "persona" ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>AI Persona &amp; Greeting</span>
          </button>

          <button
            onClick={() => setActiveTab("voice")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "voice" ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Voice &amp; Languages</span>
          </button>

          <button
            onClick={() => setActiveTab("tools")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "tools" ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Tool Permissions</span>
          </button>
        </div>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>AI receptionist voice persona and system settings updated successfully!</span>
        </div>
      )}

      {/* Tab 1: Persona */}
      {activeTab === "persona" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Active Persona: Victoria (Warm Luxury Hospitality)</h2>
              <p className="text-xs text-slate-500 mt-0.5">Calibrated specifically for luxury boutique oceanfront resorts &amp; fine dining.</p>
            </div>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center space-x-2 shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-2 uppercase tracking-wider text-[10px]">
                Opening Phone Greeting Script
              </label>
              <textarea
                rows={3}
                defaultValue="Good afternoon! Thank you for calling Grand Meridian Resort & Spa. My name is Victoria, your virtual receptionist. How may I assist your stay today?"
                className="w-full p-4 rounded-2xl border border-slate-200 text-xs text-slate-900 focus:ring-1 focus:ring-indigo-600 bg-slate-50 font-medium"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Voice & Languages */}
      {activeTab === "voice" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Multilingual Accents &amp; Neural Speech Engine</h2>
              <p className="text-xs text-slate-500 mt-0.5">ElevenLabs Multilingual v2 Neural Speech Model with 30+ language capabilities.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <span className="text-xs font-bold text-slate-900 block">Primary Speech Model</span>
              <p className="text-xs text-indigo-600 font-mono font-bold">ElevenLabs Multilingual v2 Neural Speech</p>
              <p className="text-[11px] text-slate-500">Sub-300ms latency, zero robotic pauses.</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <span className="text-xs font-bold text-slate-900 block">Supported Languages (30+)</span>
              <p className="text-xs text-slate-700">English, French, German, Spanish, Mandarin, Yoruba, Hausa, Igbo</p>
              <p className="text-[11px] text-emerald-600 font-bold">● Auto Language Detection Active</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Tools & Permissions */}
      {activeTab === "tools" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">AI Tool Permissions &amp; System Capabilities</h2>
              <p className="text-xs text-slate-500 mt-0.5">Control which PMS functions and payment gateways the AI can execute live.</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { name: "Oracle Opera PMS Direct Booking", desc: "Allows AI to lock room inventory and create reservation records directly", status: "Authorized" },
              { name: "SMS Payment Deposit Dispatch", desc: "Allows AI to send Paystack & Stripe deposit links via text", status: "Authorized" },
              { name: "Live Staff Escalation Transfer", desc: "Transfers call to front desk line +1 (305) 555-0199 on complex requests", status: "Active" }
            ].map((t, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 text-xs block">{t.name}</span>
                  <span className="text-[11px] text-slate-500">{t.desc}</span>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SignatureAIReceptionistPage() {
  return (
    <React.Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading voice console...</div>}>
      <SignatureAIContent />
    </React.Suspense>
  );
}
