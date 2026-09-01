"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  PhoneCall,
  Search,
  DollarSign,
  Zap,
  CheckCircle2,
  X,
  Play,
  Pause,
  Download,
  AlertTriangle,
  User,
  Bot,
  ChevronRight,
  Filter,
  ArrowUpDown
} from "lucide-react";

interface CallLogItem {
  trackingToken: string;
  callerName: string;
  callerPhone: string;
  callerLocation: string;
  duration: string;
  financialValue: number;
  outcome: "Room Reservation Confirmed" | "Table Booked" | "Inquiry Answered" | "Outage Bypassed & Booked";
  timestamp: string;
  status: "Completed" | "Transferred" | "Active";
  gatewayNode: string;
  sentiment: "Positive" | "Neutral" | "Highly Satisfied";
  transcript: {
    speaker: "Bot" | "Caller";
    time: string;
    text: string;
    actionTag?: string;
  }[];
}

const mockCallLogs: CallLogItem[] = [
  {
    trackingToken: "#TRK-9842-AX",
    callerName: "Dr. Sarah Jenkins",
    callerPhone: "+1 (415) 555-0128",
    callerLocation: "San Francisco, USA",
    duration: "2m 14s",
    financialValue: 1250,
    outcome: "Room Reservation Confirmed",
    timestamp: "2 mins ago",
    status: "Completed",
    gatewayNode: "Cloud Gateway #US-EAST-01",
    sentiment: "Highly Satisfied",
    transcript: [
      {
        speaker: "Bot",
        time: "00:01",
        text: "Good afternoon! Welcome to The Royal Palms Resort. I am Victoria, your automated guest receptionist. How may I assist your stay today?"
      },
      {
        speaker: "Caller",
        time: "00:08",
        text: "Hi Victoria! I need to reserve a Deluxe Ocean Suite for 3 nights starting October 12th for 2 adults."
      },
      {
        speaker: "Bot",
        time: "00:18",
        text: "Certainly! The Deluxe Ocean Suite is available at $416 per night. Would you like me to hold this reservation and send an SMS payment link now?",
        actionTag: "PMS Inventory Checked: Deluxe Ocean Suite (Available)"
      },
      {
        speaker: "Caller",
        time: "00:26",
        text: "Yes please, send it to my cell phone."
      },
      {
        speaker: "Bot",
        time: "00:32",
        text: "Done! An SMS payment confirmation link has been sent to +1 (415) 555-0128. We look forward to hosting you on October 12th!",
        actionTag: "⚡ SMS Payment Link Dispatched ($1,250.00)"
      }
    ]
  },
  {
    trackingToken: "#TRK-9841-BZ",
    callerName: "Chief Emeka Okafor",
    callerPhone: "+234 803 555 9911",
    callerLocation: "Lagos, Nigeria",
    duration: "3m 05s",
    financialValue: 750,
    outcome: "Outage Bypassed & Booked",
    timestamp: "14 mins ago",
    status: "Completed",
    gatewayNode: "Cloud Gateway #NG-LAG-01 (Outage Active)",
    sentiment: "Highly Satisfied",
    transcript: [
      {
        speaker: "Bot",
        time: "00:01",
        text: "Good day! Welcome to Eko Royal Resort & Suites. How may I help you today?"
      },
      {
        speaker: "Caller",
        time: "00:07",
        text: "Good day. I was trying your hotel line earlier but it was busy. I want to book a VIP Penthouse suite for this weekend."
      },
      {
        speaker: "Bot",
        time: "00:15",
        text: "My apologies for any network delay! Our Cloud Gateway has captured your call directly. The VIP Penthouse is available at $750/night.",
        actionTag: "⚡ Local Power Outage Bypassed via Cloud SIP Gateway"
      },
      {
        speaker: "Caller",
        time: "00:24",
        text: "Excellent. Book it for Friday night under Chief Emeka Okafor."
      },
      {
        speaker: "Bot",
        time: "00:30",
        text: "The VIP Penthouse is reserved for Friday. I have locked your booking in the cloud database and sent confirmation to your phone.",
        actionTag: "Reservation Saved: VIP Penthouse ($750.00)"
      }
    ]
  },
  {
    trackingToken: "#TRK-9840-CY",
    callerName: "Mrs. Brenda Vance",
    callerPhone: "+44 20 7946 0912",
    callerLocation: "London, UK",
    duration: "1m 45s",
    financialValue: 340,
    outcome: "Table Booked",
    timestamp: "32 mins ago",
    status: "Completed",
    gatewayNode: "Cloud Gateway #EU-LON-02",
    sentiment: "Positive",
    transcript: [
      {
        speaker: "Bot",
        time: "00:01",
        text: "Hello! Thank you for calling Eko Fine Dining & Lounge. I am your concierge. How can I assist with your table reservation?"
      },
      {
        speaker: "Caller",
        time: "00:09",
        text: "Hi! Do you have a table for 4 guests this evening at 8:00 PM for the Chef's Tasting Menu?"
      },
      {
        speaker: "Bot",
        time: "00:17",
        text: "Yes, we have prime terrace seating available at 8:00 PM. Chef's Tasting Menu is $85 per guest. Shall I confirm your table?",
        actionTag: "Dining Table Reserved: Terrace Table #14"
      },
      {
        speaker: "Caller",
        time: "00:22",
        text: "Yes please, under Brenda Vance."
      },
      {
        speaker: "Bot",
        time: "00:28",
        text: "Table confirmed for 4 guests tonight at 8:00 PM. We look forward to welcoming you!"
      }
    ]
  },
  {
    trackingToken: "#TRK-9839-DX",
    callerName: "Marcus Sterling",
    callerPhone: "+1 (312) 555-0199",
    callerLocation: "Chicago, USA",
    duration: "1m 12s",
    financialValue: 0,
    outcome: "Inquiry Answered",
    timestamp: "1 hour ago",
    status: "Completed",
    gatewayNode: "Cloud Gateway #US-CENTRAL-01",
    sentiment: "Neutral",
    transcript: [
      {
        speaker: "Bot",
        time: "00:01",
        text: "Welcome to The Royal Palms Resort. How can I assist you today?"
      },
      {
        speaker: "Caller",
        time: "00:06",
        text: "Hi, what time does your infinity pool close on Sundays?"
      },
      {
        speaker: "Bot",
        time: "00:11",
        text: "Our infinity pool and pool bar remain open on Sundays until 10:00 PM for all registered hotel guests."
      },
      {
        speaker: "Caller",
        time: "00:17",
        text: "Great, thanks!"
      }
    ]
  }
];

export default function RealTimeCallLogsView() {
  const [selectedCall, setSelectedCall] = useState<CallLogItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOutcome, setFilterOutcome] = useState("ALL");
  const [isPlayingTranscriptAudio, setIsPlayingTranscriptAudio] = useState(false);

  const filteredLogs = mockCallLogs.filter((call) => {
    const matchesSearch =
      call.callerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.trackingToken.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.callerPhone.includes(searchQuery);

    if (filterOutcome === "ALL") return matchesSearch;
    if (filterOutcome === "BOOKINGS") return matchesSearch && call.financialValue > 0;
    if (filterOutcome === "OUTAGE") return matchesSearch && call.outcome.includes("Outage");
    return matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Call Analytics & Voice Audit Logs</h1>
          <p className="text-xs text-slate-500 mt-1">Live voice stream logs, guest sentiment scoring, and Opera PMS reservation payload inspection.</p>
        </div>
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-semibold text-emerald-800">4 SIP Trunk Channels Active</span>
        </div>
      </div>
      
      {/* Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Live Active Lines</span>
            <div className="flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[10px] font-bold font-mono text-emerald-700">ONLINE</span>
            </div>
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">4 Lines</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">100% SIP Concurrency</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Calls Today</span>
            <PhoneCall className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900 font-mono">342</p>
            <p className="text-xs text-slate-500 mt-1">
              <span className="text-emerald-600 font-bold">+18.4%</span> vs yesterday
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Revenue Secured Today</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900 font-mono">
              {SYSTEM_BRAND_CONFIG.currency}18,400.00
            </p>
            <p className="text-xs text-slate-500 mt-1">From 48 direct voice reservations</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Grid Power Bypasses</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div>
            <p className="text-3xl font-black text-amber-600 font-mono">12 Calls</p>
            <p className="text-xs text-slate-500 mt-1">Saved during local property outage</p>
          </div>
        </div>
      </section>

      {/* Table Section */}
      <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden space-y-4 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Call History & Voice Transcripts</h2>
            <p className="text-xs text-slate-500">Click any row to inspect word-for-word AI conversation drawer.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search token, name, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-1 focus:ring-indigo-600 bg-slate-50"
              />
            </div>

            <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                onClick={() => setFilterOutcome("ALL")}
                className={`px-3 py-1 rounded-lg transition-all ${filterOutcome === "ALL" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"}`}
              >
                All Logs
              </button>
              <button
                onClick={() => setFilterOutcome("BOOKINGS")}
                className={`px-3 py-1 rounded-lg transition-all ${filterOutcome === "BOOKINGS" ? "bg-white text-indigo-600 shadow-xs" : "text-slate-600"}`}
              >
                Bookings
              </button>
              <button
                onClick={() => setFilterOutcome("OUTAGE")}
                className={`px-3 py-1 rounded-lg transition-all ${filterOutcome === "OUTAGE" ? "bg-white text-amber-600 shadow-xs" : "text-slate-600"}`}
              >
                Outage Bypassed
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Tracking Token</th>
                <th className="py-3 px-4">Caller Profile</th>
                <th className="py-3 px-4">Duration</th>
                <th className="py-3 px-4">Financial Value</th>
                <th className="py-3 px-4">Action Outcome</th>
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4 text-right">Transcript</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr
                  key={log.trackingToken}
                  onClick={() => setSelectedCall(log)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors group"
                >
                  <td className="py-4 px-4 font-mono font-bold text-xs text-indigo-600">
                    {log.trackingToken}
                  </td>

                  <td className="py-4 px-4">
                    <div>
                      <p className="font-bold text-slate-900 text-xs">{log.callerName}</p>
                      <p className="text-[11px] text-slate-500 font-mono">{log.callerPhone}</p>
                    </div>
                  </td>

                  <td className="py-4 px-4 text-xs font-mono text-slate-700">
                    {log.duration}
                  </td>

                  <td className="py-4 px-4 font-mono font-bold text-xs">
                    {log.financialValue > 0 ? (
                      <span className="text-emerald-600">
                        +{SYSTEM_BRAND_CONFIG.currency}{log.financialValue.toLocaleString()}
                      </span>
                    ) : (
                      <span className="text-slate-400">$0.00</span>
                    )}
                  </td>

                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        log.outcome.includes("Room")
                          ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                          : log.outcome.includes("Outage")
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : log.outcome.includes("Table")
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}
                    >
                      {log.outcome.includes("Outage") && <Zap className="w-3 h-3 text-amber-600" />}
                      <span>{log.outcome}</span>
                    </span>
                  </td>

                  <td className="py-4 px-4 text-xs text-slate-500">
                    {log.timestamp}
                  </td>

                  <td className="py-4 px-4 text-right">
                    <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 group-hover:translate-x-0.5 transition-transform flex items-center justify-end space-x-1 ml-auto">
                      <span>View Log</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Transcript Drawer Slide-Over */}
      {selectedCall && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col justify-between">
            <div className="p-6 bg-slate-900 text-white border-b border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-sm font-bold text-indigo-400">{selectedCall.trackingToken}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-mono">
                    {selectedCall.status}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedCall(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">{selectedCall.callerName}</h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">{selectedCall.callerPhone} • {selectedCall.callerLocation}</p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700">
                  <span className="text-[10px] text-slate-400 block uppercase">Duration</span>
                  <span className="font-bold text-slate-200 font-mono">{selectedCall.duration}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700">
                  <span className="text-[10px] text-slate-400 block uppercase">Revenue Captured</span>
                  <span className="font-bold text-emerald-400 font-mono">
                    {SYSTEM_BRAND_CONFIG.currency}{selectedCall.financialValue.toLocaleString()}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700">
                  <span className="text-[10px] text-slate-400 block uppercase">Sentiment Score</span>
                  <span className="font-bold text-indigo-300">{selectedCall.sentiment}</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsPlayingTranscriptAudio(!isPlayingTranscriptAudio)}
                  className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700"
                >
                  {isPlayingTranscriptAudio ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <div>
                  <p className="font-bold text-slate-800">Voice Recording Audio</p>
                  <p className="text-[10px] text-slate-500 font-mono">{selectedCall.gatewayNode}</p>
                </div>
              </div>

              <Download className="w-4 h-4 text-slate-500 hover:text-slate-800 cursor-pointer" />
            </div>

            <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50">
              {selectedCall.transcript.map((line, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col space-y-1 ${line.speaker === "Bot" ? "items-start" : "items-end"}`}
                >
                  <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-500">
                    {line.speaker === "Bot" ? (
                      <span className="flex items-center space-x-1 text-indigo-600">
                        <Bot className="w-3.5 h-3.5" />
                        <span>AI Receptionist</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 text-slate-700">
                        <User className="w-3.5 h-3.5" />
                        <span>{selectedCall.callerName}</span>
                      </span>
                    )}
                    <span>• {line.time}</span>
                  </div>

                  <div
                    className={`max-w-md p-4 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      line.speaker === "Bot"
                        ? "bg-white border border-slate-200 text-slate-800 rounded-tl-none"
                        : "bg-indigo-600 text-white rounded-tr-none"
                    }`}
                  >
                    {line.text}
                  </div>

                  {line.actionTag && (
                    <div className="inline-flex items-center space-x-1 text-[10px] font-bold font-mono px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 mt-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{line.actionTag}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => alert(`Call ${selectedCall.trackingToken} flagged for management review.`)}
                className="text-xs font-semibold text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-lg transition-colors flex items-center space-x-1"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>Flag Call for Review</span>
              </button>

              <button
                onClick={() => setSelectedCall(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
