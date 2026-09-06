"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  BrainCircuit,
  Mic,
  ShieldCheck,
  Play,
  Pause,
  Sparkles,
  Volume2,
  CheckCircle2,
  Save,
  Sliders,
  Bot
} from "lucide-react";

import { useUserOrg } from "@/lib/hooks/useUserOrg";

function SignatureAIContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState<"persona" | "voice" | "tools">("persona");
  const [saved, setSaved] = useState(false);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const { organization, receptionist } = useUserOrg();

  const activeOrgName = organization?.name || "Your Hotel & Hospitality Workspace";
  const recepName = receptionist?.name || "Victoria - Front Desk Executive";

  // Personality Sliders
  const [professionalTone, setProfessionalTone] = useState(80);
  const [formalTone, setFormalTone] = useState(70);
  const [conciseTone, setConciseTone] = useState(60);
  const [warmthLevel, setWarmthLevel] = useState(90);

  useEffect(() => {
    if (tabParam === "voice") setActiveTab("voice");
    else if (tabParam === "tools") setActiveTab("tools");
    else setActiveTab("persona");
  }, [tabParam]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 4000);
  };

  const handlePlayVoicePreview = () => {
    setIsPlayingPreview(true);
    setTimeout(() => setIsPlayingPreview(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold mb-2">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Neural Speech &amp; Voice Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">AI Receptionist Persona &amp; Tone Studio</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Configure neural speech model, brand tone sliders, greeting directives, and live voice sample preview.</p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1.5 rounded-2xl text-xs font-bold self-start sm:self-auto border border-slate-200/80">
          <button
            onClick={() => setActiveTab("persona")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "persona" ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>AI Persona &amp; Tone</span>
          </button>

          <button
            onClick={() => setActiveTab("voice")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "voice" ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Voice &amp; Preview</span>
          </button>

          <button
            onClick={() => setActiveTab("tools")}
            className={`px-4 py-2 rounded-xl transition-all flex items-center space-x-2 ${
              activeTab === "tools" ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20 font-bold" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Tool Permissions</span>
          </button>
        </div>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>AI receptionist voice persona and system settings updated successfully!</span>
        </div>
      )}

      {/* Tab 1: Persona & Tone Sliders */}
      {activeTab === "persona" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Active Persona: Victoria (Warm Executive Concierge)</h2>
              <p className="text-xs text-slate-500 mt-0.5">Calibrated for 5-star luxury hospitality, fine dining, and boutique hotels.</p>
            </div>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-[#a855f7] text-white font-bold text-xs flex items-center space-x-2 shadow-sm hover:bg-purple-700 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save Persona Settings</span>
            </button>
          </div>

          {/* Tone Sliders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-900">
                <span>Friendly</span>
                <span className="text-[#a855f7]">Professional ({professionalTone}%)</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={professionalTone}
                onChange={(e) => setProfessionalTone(parseInt(e.target.value))}
                className="w-full accent-[#a855f7]"
              />
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-900">
                <span>Casual</span>
                <span className="text-[#a855f7]">Formal ({formalTone}%)</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={formalTone}
                onChange={(e) => setFormalTone(parseInt(e.target.value))}
                className="w-full accent-[#a855f7]"
              />
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-900">
                <span>Detailed</span>
                <span className="text-[#a855f7]">Concise ({conciseTone}%)</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={conciseTone}
                onChange={(e) => setConciseTone(parseInt(e.target.value))}
                className="w-full accent-[#a855f7]"
              />
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-900">
                <span>Reserved</span>
                <span className="text-[#a855f7]">Warmth ({warmthLevel}%)</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={warmthLevel}
                onChange={(e) => setWarmthLevel(parseInt(e.target.value))}
                className="w-full accent-[#a855f7]"
              />
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-2 uppercase tracking-wider text-[10px]">
                Opening Phone Greeting Script
              </label>
              <textarea
                rows={3}
                key={activeOrgName}
                defaultValue={`Good afternoon! Thank you for calling ${activeOrgName}. My name is ${recepName.split(' ')[0]}, your virtual receptionist. How may I assist your stay today?`}
                className="w-full p-4 rounded-2xl border border-slate-200 text-xs text-slate-900 focus:ring-1 focus:ring-[#a855f7] bg-slate-50 font-medium"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Voice Preview */}
      {activeTab === "voice" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Voice Synthesis &amp; Live Preview</h2>
              <p className="text-xs text-slate-500 mt-0.5">ElevenLabs Multilingual v2 Neural Speech Model.</p>
            </div>

            <button
              onClick={handlePlayVoicePreview}
              className="px-5 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center space-x-2 shadow-md transition-all"
            >
              {isPlayingPreview ? <Pause className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4" />}
              <span>{isPlayingPreview ? "Synthesizing Speech..." : "Play Voice Preview"}</span>
            </button>
          </div>

          {isPlayingPreview && (
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-purple-900 text-xs font-bold flex items-center space-x-3 animate-pulse">
              <Volume2 className="w-5 h-5 text-purple-600" />
              <span>Playing Audio Preview: "Thank you for calling Grand Meridian Resort &amp; Spa..."</span>
            </div>
          )}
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
