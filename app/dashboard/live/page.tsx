"use client";

import React, { useState } from "react";
import {
  PhoneCall,
  PhoneOff,
  PhoneForwarded,
  UserCheck,
  Activity,
  Radio,
  Clock,
  Sparkles,
  ShieldAlert,
  Bot,
  User,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  Volume2,
  Zap,
  Filter,
  Search,
  MessageSquare
} from "lucide-react";

interface LiveCall {
  id: string;
  code: string;
  callerName: string;
  phoneNumber: string;
  location: string;
  duration: string;
  intent: string;
  aiStatus: "Speaking" | "Listening" | "Executing Tool" | "Escalating";
  sentiment: "Positive" | "Neutral" | "Frustrated";
  sentimentScore: number;
  confidence: number;
  assignedReceptionist: string;
  transcript: Array<{ sender: "caller" | "ai" | "system"; text: string; time: string }>;
  extractedEntities: {
    roomType?: string;
    dates?: string;
    pmsId?: string;
    specialRequest?: string;
  };
}

const MOCK_LIVE_CALLS: LiveCall[] = [
  {
    id: "call-101",
    code: "CALL-8942-01",
    callerName: "Lord Alistair Sterling",
    phoneNumber: "+1 (305) 942-8810",
    location: "Miami Oceanfront Tower",
    duration: "2m 45s",
    intent: "Penthouse Suite Booking",
    aiStatus: "Executing Tool",
    sentiment: "Positive",
    sentimentScore: 0.96,
    confidence: 0.98,
    assignedReceptionist: "Victoria (AI Concierge)",
    extractedEntities: {
      roomType: "Penthouse Sky Villa",
      dates: "Sep 12 - Sep 16",
      pmsId: "OPERA-9942",
      specialRequest: "Chilled Champagne on arrival"
    },
    transcript: [
      { sender: "caller", text: "Good morning, I'd like to book the Penthouse Sky Villa for next weekend.", time: "10:14:02" },
      { sender: "ai", text: "Good morning Lord Sterling! I would be delighted to check availability for the Penthouse Sky Villa from September 12th to September 16th.", time: "10:14:05" },
      { sender: "caller", text: "Also please make sure chilled Champagne is waiting in the living room.", time: "10:14:18" },
      { sender: "ai", text: "I have added that VIP amenity note to your reservation record in Oracle Opera PMS. Checking room availability now...", time: "10:14:22" }
    ]
  },
  {
    id: "call-102",
    code: "CALL-8942-02",
    callerName: "Elena Rostova",
    phoneNumber: "+1 (415) 302-1980",
    location: "South Beach Villa Resort",
    duration: "1m 12s",
    intent: "Late Check-Out Request",
    aiStatus: "Speaking",
    sentiment: "Positive",
    sentimentScore: 0.92,
    confidence: 0.97,
    assignedReceptionist: "Victoria (AI Concierge)",
    extractedEntities: {
      roomType: "Ocean Deluxe King",
      dates: "Today",
      pmsId: "OPERA-4021"
    },
    transcript: [
      { sender: "caller", text: "Hi, I am in Room 304. Can I get a late check-out till 2:00 PM?", time: "10:15:10" },
      { sender: "ai", text: "Hello Ms. Rostova! Let me check room status for Room 304. Great news — late check-out till 2:00 PM is approved for your stay today!", time: "10:15:15" }
    ]
  },
  {
    id: "call-103",
    code: "CALL-8942-03",
    callerName: "Marcus Vance",
    phoneNumber: "+1 (212) 880-4921",
    location: "Miami Oceanfront Tower",
    duration: "3m 50s",
    intent: "Flight Delay - Manager Request",
    aiStatus: "Escalating",
    sentiment: "Frustrated",
    sentimentScore: 0.45,
    confidence: 0.89,
    assignedReceptionist: "Victoria (AI Concierge)",
    extractedEntities: {
      specialRequest: "Flight delayed 5 hours, needs immediate room hold"
    },
    transcript: [
      { sender: "caller", text: "Our flight was delayed 5 hours! We are running late and I need to speak to the manager right now!", time: "10:12:00" },
      { sender: "ai", text: "I understand how frustrating flight delays can be, Mr. Vance. I am holding your room reservation and transferring you directly to Duty Manager Marcus right now.", time: "10:12:10" }
    ]
  }
];

export default function LiveCallsConsolePage() {
  const [liveCalls, setLiveCalls] = useState<LiveCall[]>(MOCK_LIVE_CALLS);
  const [selectedCall, setSelectedCall] = useState<LiveCall>(MOCK_LIVE_CALLS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [supervisorAction, setSupervisorAction] = useState<string | null>(null);

  const filteredCalls = liveCalls.filter(
    (c) =>
      c.callerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.intent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTakeOverCall = (callId: string) => {
    setSupervisorAction("Supervisor Takeover Active");
    setLiveCalls((prev) =>
      prev.map((c) =>
        c.id === callId
          ? {
              ...c,
              aiStatus: "Escalating",
              transcript: [
                ...c.transcript,
                { sender: "system", text: "SUPERVISOR TAKEOVER: Duty Manager joined the live voice channel.", time: new Date().toLocaleTimeString() }
              ]
            }
          : c
      )
    );
  };

  return (
    <div className="space-y-6 text-slate-900 font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <Radio className="w-3.5 h-3.5 animate-pulse text-rose-600" />
            <span>Real-Time Voice NOC Operational Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Live Call Operations &amp; Warm Handoff
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Monitor active guest interactions in real-time, inspect live speech transcripts, and perform warm supervisor handoffs.
          </p>
        </div>

        {/* Live Metrics Counter Bar */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Active Calls</span>
            <span className="text-xl font-extrabold text-emerald-600 flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              {liveCalls.length} Live
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Escalations</span>
            <span className="text-xl font-extrabold text-amber-600">1 Queue</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Containment</span>
            <span className="text-xl font-extrabold text-[#a855f7]">94.8%</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active Calls Stream (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-3">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search active calls by guest, intent, or code..."
              className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
            />
          </div>

          <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
            {filteredCalls.map((call) => {
              const isSelected = selectedCall.id === call.id;
              return (
                <div
                  key={call.id}
                  onClick={() => setSelectedCall(call)}
                  className={`p-5 rounded-3xl cursor-pointer border transition-all ${
                    isSelected
                      ? "bg-purple-50/80 border-purple-300 shadow-sm ring-1 ring-purple-300"
                      : "bg-white border-slate-200/90 hover:bg-slate-50/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-purple-700 px-2.5 py-0.5 rounded-md bg-purple-100/80 border border-purple-200">
                      {call.code}
                    </span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${
                      call.aiStatus === "Escalating"
                        ? "bg-rose-50 border-rose-200 text-rose-700"
                        : "bg-emerald-50 border-emerald-200 text-emerald-700"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${call.aiStatus === "Escalating" ? "bg-rose-600 animate-ping" : "bg-emerald-500"}`}></span>
                      {call.aiStatus}
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900">{call.callerName}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{call.phoneNumber} • {call.location}</p>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-700 font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#a855f7]" />
                      {call.intent}
                    </span>
                    <span className="text-slate-500 font-mono flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {call.duration}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Live Call Inspector (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm min-h-[640px]">
          
          <div className="p-6 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-purple-700 font-bold">{selectedCall.code}</span>
                <span className="text-slate-400">•</span>
                <span className="text-xs text-slate-500 font-medium">{selectedCall.location}</span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-900">{selectedCall.callerName}</h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleTakeOverCall(selectedCall.id)}
                className="px-4 py-2 rounded-xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all"
              >
                <UserCheck className="w-4 h-4" />
                <span>Take Over Call</span>
              </button>

              <button
                onClick={() => setSupervisorAction("Warm Transfer Initiated to Duty Manager")}
                className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100 font-bold text-xs flex items-center gap-2 transition-all"
              >
                <PhoneForwarded className="w-4 h-4 text-amber-600" />
                <span>Warm Transfer</span>
              </button>
            </div>
          </div>

          {supervisorAction && (
            <div className="px-6 py-3 bg-purple-50 border-b border-purple-200 text-purple-900 text-xs font-bold flex items-center justify-between animate-fadeIn">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#a855f7]" />
                {supervisorAction}
              </span>
              <button onClick={() => setSupervisorAction(null)} className="text-purple-700 hover:text-slate-900">Dismiss</button>
            </div>
          )}

          {/* Guest Entities */}
          <div className="p-4 bg-slate-50/60 border-b border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">Requested Unit</span>
              <span className="font-bold text-slate-900">{selectedCall.extractedEntities.roomType || "Standard Suite"}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">Stay Dates</span>
              <span className="font-bold text-purple-700">{selectedCall.extractedEntities.dates || "Sep 12 - Sep 16"}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">PMS Sync ID</span>
              <span className="font-mono font-bold text-emerald-700">{selectedCall.extractedEntities.pmsId || "OPERA-9942"}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">Sentiment Score</span>
              <span className="font-bold text-cyan-700">{(selectedCall.sentimentScore * 100).toFixed(0)}% Positive</span>
            </div>
          </div>

          {/* Transcript Feed */}
          <div className="flex-1 p-6 space-y-4 max-h-[400px] overflow-y-auto bg-slate-50/40">
            {selectedCall.transcript.map((item, idx) => (
              <div key={idx} className="flex gap-3 text-xs">
                {item.sender === "caller" ? (
                  <div className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                ) : item.sender === "ai" ? (
                  <div className="w-7 h-7 rounded-lg bg-purple-100 border border-purple-200 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-lg bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldAlert className="w-3.5 h-3.5" />
                  </div>
                )}

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={`font-bold ${item.sender === "caller" ? "text-slate-800" : item.sender === "ai" ? "text-purple-700" : "text-amber-700"}`}>
                      {item.sender === "caller" ? selectedCall.callerName : item.sender === "ai" ? "Victoria AI Receptionist" : "System Event"}
                    </span>
                    <span className="text-slate-400 font-mono">{item.time}</span>
                  </div>
                  <p className="p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-100 bg-white flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Volume2 className="w-4 h-4 text-emerald-600" />
              <span>Whisper Mode: <strong className="text-slate-900">Listen Only</strong></span>
            </div>

            <button
              onClick={() => setLiveCalls((prev) => prev.filter((c) => c.id !== selectedCall.id))}
              className="px-4 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-600 hover:text-white font-bold text-xs flex items-center gap-2 transition-all"
            >
              <PhoneOff className="w-4 h-4" />
              <span>Disconnect Call</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
