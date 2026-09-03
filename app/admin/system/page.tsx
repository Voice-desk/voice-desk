"use client";

import React, { useState } from "react";
import { KeyRound, ShieldCheck, CheckCircle2, Lock, Eye, EyeOff, Radio, Save, AlertTriangle } from "lucide-react";

export default function MasterSystemSettingsPage() {
  const [showKeys, setShowKeys] = useState(false);
  const [primaryEngine, setPrimaryEngine] = useState("ElevenLabs Multilingual v2");
  const [broadcastActive, setBroadcastActive] = useState(false);
  const [broadcastText, setBroadcastText] = useState("Scheduled maintenance: Twilio SIP carrier line node #US-EAST-01 update at 2:00 AM EST.");
  const [notification, setNotification] = useState<string | null>(null);

  const handleSaveSystemConfig = (e: React.FormEvent) => {
    e.preventDefault();
    setNotification("Global system flags and speech engine configuration updated!");
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <KeyRound className="w-3.5 h-3.5" />
            <span>Master Provider Credentials &amp; Engine Controller</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">System &amp; Global AI Engine Flags</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Manage global API credentials for Twilio, ElevenLabs, OpenAI, and Stripe, plus platform-wide speech engine flags.</p>
        </div>

        <button
          onClick={() => setShowKeys(!showKeys)}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 flex items-center space-x-2 transition-all self-start sm:self-auto"
        >
          {showKeys ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showKeys ? "Mask Secret Keys" : "Reveal Vault Keys"}</span>
        </button>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* Global AI Model Selector & Broadcast Form */}
      <form onSubmit={handleSaveSystemConfig} className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h2 className="text-base font-extrabold text-slate-900">Platform-Wide Speech Engine &amp; Broadcast Flags</h2>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Save System Flags</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
              Primary Speech Synthesis Engine
            </label>
            <select
              value={primaryEngine}
              onChange={(e) => setPrimaryEngine(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:outline-none"
            >
              <option value="ElevenLabs Multilingual v2">ElevenLabs Multilingual v2 (Sub-300ms Neural)</option>
              <option value="OpenAI Realtime Audio Engine">OpenAI Realtime Audio Engine (GPT-4o Voice)</option>
              <option value="Deepgram Nova-2 + Cartesia">Deepgram Nova-2 ASR + Cartesia TTS</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
              Emergency Platform Broadcast Alert Banner
            </label>
            <div className="flex items-center space-x-3 pt-1">
              <label className="flex items-center space-x-2 font-bold text-slate-800">
                <input
                  type="checkbox"
                  checked={broadcastActive}
                  onChange={(e) => setBroadcastActive(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <span>Enable Broadcast Alert to All Dashboards</span>
              </label>
            </div>
          </div>
        </div>

        {broadcastActive && (
          <div className="pt-2 animate-fadeIn">
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Broadcast Alert Text
            </label>
            <input
              type="text"
              value={broadcastText}
              onChange={(e) => setBroadcastText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-medium focus:outline-none"
            />
          </div>
        )}
      </form>

      {/* Provider Vault */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <h2 className="text-base font-extrabold text-slate-900">Global Telephony &amp; Voice Provider Vault</h2>
        <div className="space-y-4 text-xs font-mono">
          {[
            { provider: "Twilio SIP Carrier Account SID", key: "AC_live_894210492810482910482910", status: "Active & Synced" },
            { provider: "ElevenLabs Neural Speech API Secret", key: "xi-api-key-904281049281048210", status: "Active & Synced" },
            { provider: "OpenAI GPT-4o Realtime Key", key: "sk-proj-8942104928104829104829", status: "Active & Synced" },
            { provider: "Stripe Metered Billing Secret", key: "sk_live_89421049281048291048291", status: "Active & Synced" }
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-500 text-[10px] uppercase tracking-wider block">{item.provider}</span>
                <span className="text-slate-900 font-bold text-xs mt-1 block">
                  {showKeys ? item.key : "••••••••••••••••••••••••••••••••"}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                ● {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
