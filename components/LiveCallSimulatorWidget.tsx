"use client";

import React, { useState } from "react";
import { PhoneCall, PhoneIncoming, X, Mic, CheckCircle2, Play } from "lucide-react";
import { useUserOrg } from "@/lib/hooks/useUserOrg";

export default function LiveCallSimulatorWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [callState, setCallState] = useState<"idle" | "calling" | "active" | "ended">("idle");
  const [turnIndex, setTurnIndex] = useState(0);
  const { organization, receptionist } = useUserOrg();

  const activeOrgName = organization?.name || "Your Hotel";
  const recepFirstName = (receptionist?.name || "Victoria").split(" ")[0];

  const handleStartCall = () => {
    setCallState("calling");
    setTurnIndex(0);
    setTimeout(() => {
      setCallState("active");
    }, 1200);
  };

  const handleNextTurn = () => {
    if (turnIndex < 2) {
      setTurnIndex(turnIndex + 1);
    } else {
      setCallState("ended");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-3 rounded-full bg-gradient-to-r from-[#a855f7] to-purple-700 hover:from-purple-600 hover:to-purple-800 text-white font-bold text-xs shadow-xl shadow-purple-500/30 flex items-center space-x-2 transition-all hover:scale-105"
        >
          <PhoneIncoming className="w-4 h-4 animate-bounce" />
          <span>Quick Test AI Call</span>
        </button>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-80 sm:w-96 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#a855f7] flex items-center justify-center">
                <PhoneCall className="w-4 h-4 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-xs">Simulated Receptionist Line</h4>
                <p className="text-[10px] text-purple-300">ElevenLabs Neural v2 · 280ms</p>
              </div>
            </div>

            <button
              onClick={() => {
                setIsOpen(false);
                setCallState("idle");
              }}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4 text-xs">
            {callState === "idle" && (
              <div className="text-center py-4 space-y-3">
                <p className="text-slate-600 leading-relaxed">
                  Test your AI receptionist&apos;s greeting script, room pricing quotes, and PMS inventory lookup for <strong>{activeOrgName}</strong>.
                </p>
                <button
                  onClick={handleStartCall}
                  className="w-full py-2.5 rounded-xl bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center justify-center space-x-2"
                >
                  <PhoneIncoming className="w-4 h-4" />
                  <span>Dial Test Receptionist</span>
                </button>
              </div>
            )}

            {callState === "calling" && (
              <div className="py-6 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-purple-100 text-[#a855f7] mx-auto flex items-center justify-center animate-bounce">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <p className="font-bold text-purple-700">Connecting to {activeOrgName} Gateway...</p>
              </div>
            )}

            {callState === "active" && (
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-100 text-slate-900 space-y-1">
                  <span className="text-[10px] font-bold text-[#a855f7] uppercase block">AI Speech Response</span>
                  <p className="font-medium leading-relaxed">
                    {[
                      `Good afternoon! Thank you for calling ${activeOrgName}. I am ${recepFirstName}, your virtual receptionist. How may I assist your stay?`,
                      "I have an Executive Suite available starting Friday at $250 per night. Would you like me to hold this suite?",
                      "Perfect! I've reserved the suite under your cell number and dispatched your instant deposit link."
                    ][turnIndex]}
                  </p>
                </div>

                <button
                  onClick={handleNextTurn}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
                >
                  {turnIndex < 2 ? "Simulate Guest Response →" : "Complete Call"}
                </button>
              </div>
            )}

            {callState === "ended" && (
              <div className="py-4 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="font-bold text-slate-900">Call Handled Successfully!</p>
                <button
                  onClick={() => setCallState("idle")}
                  className="px-4 py-2 rounded-xl bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold text-xs"
                >
                  Test Another Call
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
