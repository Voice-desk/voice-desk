"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  Volume2,
  Play,
  Pause,
  Save,
  CheckCircle2,
  Globe,
  Sparkles,
  ShieldAlert
} from "lucide-react";

export default function AIReceptionistConfigurationConsole() {
  const [personaTone, setPersonaTone] = useState<"Formal Luxury" | "Energetic Concierge" | "Casual Hospitality">("Formal Luxury");
  const [botName, setBotName] = useState("Victoria Concierge AI");
  const [greetingText, setGreetingText] = useState(
    "Good day! Welcome to Grand Azure Resort & Spa. I am Victoria, your automated guest receptionist. How may I assist your booking or stay today?"
  );
  const [interruptionTolerance, setInterruptionTolerance] = useState<number>(80);

  const [speechModel, setSpeechModel] = useState("Local West African English & Pidgin Hybrid");
  const [accentTier, setAccentTier] = useState("Lagos Coastal English Accent");
  const [secondaryLanguage, setSecondaryLanguage] = useState("Yoruba Concierge Mode");
  const [noiseSuppression, setNoiseSuppression] = useState(true);

  const [systemGuardrails, setSystemGuardrails] = useState(
    "RULE 1: Standard check-in time is strictly 3:00 PM. Never promise early check-in before 1:00 PM without manager pre-approval.\nRULE 2: All room bookings require a 50% deposit link dispatched via instant SMS before holding inventory.\nRULE 3: Maintain a warm, polite, luxury hospitality demeanor at all times."
  );

  const [voiceEngine, setVoiceEngine] = useState("ElevenLabs Neural Hospitality v2");
  const [vocalModel, setVocalModel] = useState("Victoria - Warm Luxury Female");

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const handleAudioPlaybackTest = () => {
    setIsPlayingAudio(true);
    setTimeout(() => {
      setIsPlayingAudio(false);
    }, 4000);
  };

  const handleSubmitVoicePipeline = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus("AI Voice Receptionist Pipeline Successfully Deployed to Gateway Nodes!");
    setTimeout(() => {
      setSaveStatus(null);
    }, 5000);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">AI Receptionist Voice Console</h1>
          <p className="text-xs text-slate-500 mt-1">Configure persona tone, speech recognition dialects, guardrails, and TTS voice synthesis.</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleAudioPlaybackTest}
            className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center space-x-2 transition-colors"
          >
            {isPlayingAudio ? <Pause className="w-4 h-4 text-indigo-600 animate-pulse" /> : <Play className="w-4 h-4 text-indigo-600" />}
            <span>{isPlayingAudio ? "Synthesizing Speech..." : "Test Voice Audio"}</span>
          </button>

          <button
            onClick={handleSubmitVoicePipeline}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Deploy Voice Model</span>
          </button>
        </div>
      </div>

      {saveStatus && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center space-x-3 shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <p className="font-bold text-sm">{saveStatus}</p>
            <p className="text-xs text-emerald-700">Voice pipeline state deployed across 4 active SIP lines.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmitVoicePipeline} className="space-y-8">
        {/* SECTION 1 */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">1. Persona Tone & Greeting Script</h2>
              <p className="text-xs text-slate-500">Configure how your AI receptionist presents your property brand.</p>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Select Receptionist Persona Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  id: "Formal Luxury",
                  desc: "Refined, elegant phrasing suited for 5-star hotels & boutique resorts."
                },
                {
                  id: "Energetic Concierge",
                  desc: "Vibrant, upbeat tone tailored for beach resorts, clubs, and event venues."
                },
                {
                  id: "Casual Hospitality",
                  desc: "Friendly, relaxed demeanor ideal for neighborhood bistros & cafes."
                }
              ].map((tone) => (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => setPersonaTone(tone.id as any)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    personaTone === tone.id
                      ? "border-indigo-600 bg-indigo-50/60 ring-2 ring-indigo-500/20"
                      : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{tone.id}</span>
                    {personaTone === tone.id && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                  </div>
                  <p className="text-xs text-slate-600 mt-2">{tone.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Bot Persona Name
              </label>
              <input
                type="text"
                value={botName}
                onChange={(e) => setBotName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Interruption Sensitivity Threshold ({interruptionTolerance}%)
              </label>
              <input
                type="range"
                min="10"
                max="100"
                value={interruptionTolerance}
                onChange={(e) => setInterruptionTolerance(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600 mt-3"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Initial Phone Greeting Message
            </label>
            <textarea
              rows={3}
              value={greetingText}
              onChange={(e) => setGreetingText(e.target.value)}
              className="w-full p-4 rounded-2xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 leading-relaxed"
              required
            />
          </div>
        </section>

        {/* SECTION 2 */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">2. Speech Recognition & Dialect Tuning</h2>
              <p className="text-xs text-slate-500">Fine-tune ASR accent models for regional language comprehension.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Primary Speech Model (ASR)
              </label>
              <select
                value={speechModel}
                onChange={(e) => setSpeechModel(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
              >
                <option value="Local West African English & Pidgin Hybrid">West African Pidgin & English Hybrid</option>
                <option value="Standard International Hospitality English">Standard British / US English</option>
                <option value="Multi-lingual Auto-Detect Router">Multi-lingual Auto-Detect Router</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Accent Comprehension Tier
              </label>
              <select
                value={accentTier}
                onChange={(e) => setAccentTier(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
              >
                <option value="Lagos Coastal English Accent">Lagos Coastal English</option>
                <option value="Abuja Executive Accent">Abuja Executive Accent</option>
                <option value="Port Harcourt Dialect Tier">Port Harcourt Dialect Tier</option>
                <option value="Global Neutral Accent">Global Neutral Accent</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Secondary Dialect Mode
              </label>
              <select
                value={secondaryLanguage}
                onChange={(e) => setSecondaryLanguage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
              >
                <option value="Yoruba Concierge Mode">Yoruba Concierge Mode</option>
                <option value="Igbo Business Mode">Igbo Business Mode</option>
                <option value="Hausa Hospitality Mode">Hausa Hospitality Mode</option>
                <option value="Disabled">Disabled (English Only)</option>
              </select>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-bold text-xs text-slate-900">Acoustic Noise Suppression & Echo Cancellation</p>
              <p className="text-[11px] text-slate-500">Filters background street noise and speakerphone echo during live calls.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={noiseSuppression}
                onChange={(e) => setNoiseSuppression(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600" />
            </label>
          </div>
        </section>

        {/* SECTION 3 */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">3. AI Behavioral Guardrails & Policy Prompt</h2>
              <p className="text-xs text-slate-500">Specify explicit operational constraints that the AI voice model must enforce.</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Custom System Guardrails (System Prompt)
            </label>
            <textarea
              rows={5}
              value={systemGuardrails}
              onChange={(e) => setSystemGuardrails(e.target.value)}
              className="w-full p-4 rounded-2xl border border-slate-200 font-mono text-xs text-slate-900 leading-relaxed bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600"
              required
            />
          </div>
        </section>

        {/* SECTION 4 */}
        <section className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40 space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">4. Voice Engine & Synthesis Tuning</h2>
              <p className="text-xs text-slate-500">Configure TTS vocal characteristics and speech engine provider.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                TTS Engine Provider
              </label>
              <select
                value={voiceEngine}
                onChange={(e) => setVoiceEngine(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
              >
                <option value="ElevenLabs Neural Hospitality v2">ElevenLabs Neural Hospitality v2</option>
                <option value="Azure Speech AI Ultra-Low Latency">Azure Speech AI Ultra-Low Latency</option>
                <option value="Google Cloud Journey Voice">Google Cloud Journey Voice</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Vocal Model Profile
              </label>
              <select
                value={vocalModel}
                onChange={(e) => setVocalModel(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
              >
                <option value="Victoria - Warm Luxury Female">Victoria - Warm Luxury Female</option>
                <option value="Alexander - Deep Executive Male">Alexander - Deep Executive Male</option>
                <option value="Amara - Friendly Hospitality Female">Amara - Friendly Hospitality Female</option>
                <option value="David - Energetic Resort Concierge">David - Energetic Resort Concierge</option>
              </select>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 flex items-center space-x-3 transition-all"
          >
            <Save className="w-5 h-5" />
            <span>Deploy Voice Pipeline Config</span>
          </button>
        </div>
      </form>
    </div>
  );
}
