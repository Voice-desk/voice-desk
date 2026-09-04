"use client";

import React, { useState } from "react";
import { Play, Pause, Volume2, Mic, Sparkles, CheckCircle2 } from "lucide-react";

interface VoiceOption {
  id: string;
  name: string;
  accent: string;
  sampleText: string;
}

const VOICES: VoiceOption[] = [
  {
    id: "victoria",
    name: "Victoria",
    accent: "Warm Luxury American",
    sampleText: "Good afternoon! Thank you for calling Grand Meridian Resort. How may I assist your stay today?"
  },
  {
    id: "james",
    name: "James",
    accent: "Polished British Hospitality",
    sampleText: "Welcome to Danube Boutique Hotel. I can reserve your Deluxe Ocean Suite or table for dinner."
  },
  {
    id: "elena",
    name: "Elena",
    accent: "Multilingual European",
    sampleText: "Bonjour et bienvenue! I speak fluent English, French, and German for international guests."
  }
];

export default function VoicePreviewer() {
  const [activeVoice, setActiveVoice] = useState<string>("victoria");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const selectedVoice = VOICES.find(v => v.id === activeVoice) || VOICES[0];

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      setTimeout(() => setIsPlaying(false), 4000);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xl shadow-slate-200/40 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-base">Neural Voice Audio Previewer</h3>
            <p className="text-xs text-slate-500">Listen to ultra-realistic 300ms latency receptionist speech models.</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {VOICES.map((v) => (
            <button
              key={v.id}
              onClick={() => {
                setActiveVoice(v.id);
                setIsPlaying(false);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeVoice === v.id
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 !text-white shadow-md shadow-indigo-500/30"
                  : "bg-slate-800/80 text-slate-200 hover:bg-slate-700/80 hover:text-white border border-slate-700/60"
              }`}
            >
              {v.name}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Voice Details & Audio Waveform Player */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 border border-indigo-800/60 px-2.5 py-1 rounded-lg">
              {selectedVoice.accent}
            </span>
            <h4 className="font-extrabold text-slate-100 text-sm mt-1.5">{selectedVoice.name} Voice Persona</h4>
          </div>

          <button
            onClick={handleTogglePlay}
            className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-md transition-all hover:scale-105"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>
        </div>

        <p className="text-xs text-slate-200 leading-relaxed italic bg-slate-950/90 p-3.5 rounded-xl border border-slate-800/80">
          &quot;{selectedVoice.sampleText}&quot;
        </p>

        {/* Animated Waveform Bars */}
        <div className="flex items-center space-x-1.5 h-6 pt-1 justify-center">
          {[40, 80, 30, 95, 50, 85, 40, 100, 70, 35, 90, 50, 75, 45, 85].map((h, i) => (
            <div
              key={i}
              className={`w-1 rounded-full transition-all duration-300 ${
                isPlaying ? "bg-gradient-to-t from-indigo-500 to-blue-400 animate-pulse" : "bg-slate-600"
              }`}
              style={{
                height: isPlaying ? `${h}%` : "30%",
                animationDelay: `${i * 80}ms`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
