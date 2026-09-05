"use client";

import React, { useState } from "react";
import {
  PhoneCall,
  CheckCircle2,
  Plus,
  Search,
  Bot,
  MapPin,
  Radio
} from "lucide-react";

interface ManagedPhoneNumber {
  id: string;
  number: string;
  label: string;
  location: string;
  provider: "Twilio SIP" | "Telnyx Gateway";
  assignedReceptionist: string;
  routingMode: "24/7 AI Answering" | "After-Hours Only" | "Overflow Queue";
  recordingEnabled: boolean;
  sipUri: string;
  status: "Active" | "Porting" | "Inactive";
}

const MOCK_NUMBERS: ManagedPhoneNumber[] = [
  {
    id: "num-1",
    number: "+1 (888) 400-8942",
    label: "Grand Meridian Main Concierge Line",
    location: "Miami Oceanfront Resort",
    provider: "Twilio SIP",
    assignedReceptionist: "Victoria (Voice Desk AI Executive)",
    routingMode: "24/7 AI Answering",
    recordingEnabled: true,
    sipUri: "sip:miami-main@voicedesk-cloud.net",
    status: "Active"
  },
  {
    id: "num-2",
    number: "+1 (305) 942-8810",
    label: "VIP Penthouse & Suite Hotline",
    location: "Miami Oceanfront Resort",
    provider: "Twilio SIP",
    assignedReceptionist: "Victoria (Voice Desk AI Executive)",
    routingMode: "24/7 AI Answering",
    recordingEnabled: true,
    sipUri: "sip:miami-vip@voicedesk-cloud.net",
    status: "Active"
  },
  {
    id: "num-3",
    number: "+44 20 7946 0912",
    label: "Danube Boutique Front Desk",
    location: "Vienna, Austria",
    provider: "Telnyx Gateway",
    assignedReceptionist: "Sofia (Multilingual Spa Specialist)",
    routingMode: "After-Hours Only",
    recordingEnabled: true,
    sipUri: "sip:vienna-desk@voicedesk-cloud.net",
    status: "Active"
  }
];

export default function PhoneNumbersConsolePage() {
  const [numbers, setNumbers] = useState<ManagedPhoneNumber[]>(MOCK_NUMBERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState<string | null>(null);

  const filteredNumbers = numbers.filter(
    (n) =>
      n.number.includes(searchQuery) ||
      n.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleRecording = (id: string) => {
    setNumbers((prev) =>
      prev.map((n) => {
        if (n.id === id) {
          const nextVal = !n.recordingEnabled;
          setNotification(`Call recording for ${n.number} ${nextVal ? "ENABLED" : "DISABLED"}.`);
          setTimeout(() => setNotification(null), 3000);
          return { ...n, recordingEnabled: nextVal };
        }
        return n;
      })
    );
  };

  return (
    <div className="space-y-6 text-slate-900 font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>SIP Gateway &amp; Telephony Routing</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Phone Numbers &amp; SIP Trunks
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Provision inbound phone lines, assign AI Receptionists, configure business hours routing, and manage SIP URIs.
          </p>
        </div>

        <button
          onClick={() => alert("Provisioning wizard ready! Add new Twilio or Telnyx numbers.")}
          className="px-5 py-2.5 rounded-2xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Provision New Phone Line</span>
        </button>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* Search Bar */}
      <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search phone lines by number, label, or location..."
          className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
        />
      </div>

      {/* Phone Numbers Table */}
      <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-400 font-extrabold">
              <tr>
                <th className="p-4">Phone Number &amp; Label</th>
                <th className="p-4">Location</th>
                <th className="p-4">Assigned AI Receptionist</th>
                <th className="p-4">Routing Policy</th>
                <th className="p-4">SIP URI Endpoint</th>
                <th className="p-4 text-right">Call Recording</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredNumbers.map((n) => (
                <tr key={n.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-4 space-y-1">
                    <div className="flex items-center gap-2 font-mono font-bold text-xs text-purple-700">
                      <PhoneCall className="w-4 h-4 text-emerald-600" />
                      <span>{n.number}</span>
                    </div>
                    <p className="text-slate-600 text-xs font-semibold">{n.label}</p>
                  </td>

                  <td className="p-4">
                    <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {n.location}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="px-3 py-1 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 font-bold flex items-center gap-1.5 w-fit">
                      <Bot className="w-3.5 h-3.5 text-[#a855f7]" />
                      {n.assignedReceptionist}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-cyan-800 font-bold text-[11px]">
                      {n.routingMode}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="font-mono text-slate-600 text-[11px] bg-slate-50 p-2 rounded-xl border border-slate-200 block w-fit">
                      {n.sipUri}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleToggleRecording(n.id)}
                      className={`px-3 py-1.5 rounded-xl font-bold text-xs border transition-all ${
                        n.recordingEnabled
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100"
                          : "bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-900"
                      }`}
                    >
                      {n.recordingEnabled ? "Recording On" : "Recording Off"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
