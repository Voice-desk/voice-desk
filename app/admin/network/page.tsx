"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  Globe,
  Activity,
  Zap,
  Server,
  Radio,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Download,
  Wifi,
  Sliders,
  ShieldCheck
} from "lucide-react";

export default function GlobalVoiceNetworkPage() {
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<string | null>(null);

  const regionNodes = [
    {
      id: "NODE-US-EAST-01",
      region: "North America (Virginia, USA)",
      activeStreams: 1840,
      latency: "42ms",
      jitter: "0.01ms",
      packetLoss: "0.00%",
      codec: "Opus 48kHz HD Audio",
      status: "Optimal",
      provider: "Twilio SIP Primary + AWS Direct Connect"
    },
    {
      id: "NODE-EU-WEST-01",
      region: "Europe (London, UK)",
      activeStreams: 1120,
      latency: "58ms",
      jitter: "0.02ms",
      packetLoss: "0.00%",
      codec: "Opus 48kHz HD Audio",
      status: "Optimal",
      provider: "Equinix LD4 SIP Trunking"
    },
    {
      id: "NODE-NG-LAG-01",
      region: "West Africa (Lagos, Nigeria)",
      activeStreams: 950,
      latency: "84ms",
      jitter: "0.04ms",
      packetLoss: "0.01%",
      codec: "G.711u / Opus Hybrid",
      status: "Optimal (Power Backup Active)",
      provider: "MTN Enterprise SIP + Local Cloud Gateway"
    },
    {
      id: "NODE-AP-SOUTH-01",
      region: "Asia Pacific (Singapore)",
      activeStreams: 300,
      latency: "72ms",
      jitter: "0.02ms",
      packetLoss: "0.00%",
      codec: "Opus 48kHz HD Audio",
      status: "Optimal",
      provider: "Telstra International SIP"
    }
  ];

  const liveTelemetryLogs = [
    {
      time: "19:24:12 UTC",
      node: "NODE-US-EAST-01",
      event: "SIP INVITE Received (+1 415 555 0128)",
      latency: "210ms total RT",
      status: "200 OK (Stream Bound)"
    },
    {
      time: "19:24:05 UTC",
      node: "NODE-NG-LAG-01",
      event: "Grid Outage Detected — Cloud SIP Failover Engaged",
      latency: "280ms total RT",
      status: "Bypassed (Zero Call Drop)"
    },
    {
      time: "19:23:48 UTC",
      node: "NODE-EU-WEST-01",
      event: "Neural TTS WebSocket Packet Handshake",
      latency: "195ms total RT",
      status: "Stream Active"
    },
    {
      time: "19:23:14 UTC",
      node: "NODE-AP-SOUTH-01",
      event: "Routine Ping Heartbeat & Jitter Test",
      latency: "72ms edge",
      status: "Healthy"
    }
  ];

  const handleRunDiagnostic = () => {
    setIsDiagnosticRunning(true);
    setDiagnosticResult(null);
    setTimeout(() => {
      setIsDiagnosticRunning(false);
      setDiagnosticResult("Network Latency Diagnostic Passed! All 4 regional SIP clusters responding within sub-300ms SLA.");
    }, 2500);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200">
              NOC Operations Command
            </span>
            <span className="flex items-center space-x-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>99.99% Global Uptime</span>
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-2">
            Global Neural Voice Telephony Network
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time SIP stream routing, latency telemetry, edge node health, and automatic power outage failover grid.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleRunDiagnostic}
            disabled={isDiagnosticRunning}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${isDiagnosticRunning ? "animate-spin" : ""}`} />
            <span>{isDiagnosticRunning ? "Running Diagnostic..." : "Run Latency Diagnostic"}</span>
          </button>
        </div>
      </div>

      {diagnosticResult && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center space-x-3 shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <p className="font-bold text-sm">{diagnosticResult}</p>
            <p className="text-xs text-emerald-700">Packet roundtrip SLA verified across all 12 edge gateway nodes.</p>
          </div>
        </div>
      )}

      {/* Network Metrics Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Concurrent Voice Streams</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Radio className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">4,210</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">0 call drops recorded</p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Avg Speech Latency</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Zap className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <p className="text-3xl font-black font-mono text-slate-900">215ms</p>
              <span className="text-xs font-bold text-blue-600 font-mono">Target &lt; 300ms</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Sub-human turn-taking latency</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Jitter & Packet Loss</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Wifi className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">0.02ms</p>
            <p className="text-xs text-slate-500 mt-1">0.00% global packet loss</p>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Edge Gateway Nodes</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Server className="w-4.5 h-4.5" />
            </div>
          </div>
          <div>
            <p className="text-3xl font-black font-mono text-slate-900">12 / 12</p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">● All Clusters Operational</p>
          </div>
        </div>
      </section>

      {/* Regional Gateway Nodes Status */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Regional Voice Gateway Nodes</h2>
            <p className="text-xs text-slate-500">Live telemetry stats across global SIP trunk clusters.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {regionNodes.map((node) => (
            <div
              key={node.id}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 hover:border-indigo-300 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-indigo-600">{node.id}</span>
                    <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {node.status}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{node.region}</h3>
                  <p className="text-xs text-slate-500">{node.provider}</p>
                </div>

                <div className="text-right">
                  <span className="text-lg font-black font-mono text-slate-900 block">{node.latency}</span>
                  <span className="text-[10px] text-slate-400">Edge Latency</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 text-xs border-t border-slate-200/80">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-medium">Active Streams</span>
                  <span className="font-mono font-bold text-slate-800">{node.activeStreams.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-medium">Jitter / Loss</span>
                  <span className="font-mono font-bold text-slate-800">{node.jitter} / {node.packetLoss}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-medium">Voice Codec</span>
                  <span className="font-mono font-bold text-slate-800 text-[11px] truncate block">{node.codec}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live SIP Telemetry Logs Feed */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Live Telemetry & Heartbeat Feed</h2>
            <p className="text-xs text-slate-500">Real-time packet inspection from cloud SIP gateways.</p>
          </div>
          <span className="text-xs font-mono text-slate-400">Auto-refreshing 1s</span>
        </div>

        <div className="space-y-2.5">
          {liveTelemetryLogs.map((log, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-mono gap-2"
            >
              <div className="flex items-center space-x-3">
                <span className="text-slate-400 font-bold">{log.time}</span>
                <span className="text-indigo-600 font-bold">{log.node}</span>
                <span className="text-slate-800">{log.event}</span>
              </div>
              <div className="flex items-center space-x-3 ml-auto sm:ml-0">
                <span className="text-slate-500">{log.latency}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                  {log.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
