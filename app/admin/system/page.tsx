"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  Key,
  ShieldCheck,
  Server,
  Terminal,
  Copy,
  CheckCircle2,
  RefreshCw,
  AlertTriangle
} from "lucide-react";

export default function SuperAdminSystemPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const apiKeys = [
    {
      id: "key-01",
      name: "Production Fastify Gateway Token",
      prefix: "vd_live_9842a...",
      created: "Aug 14, 2026",
      status: "Active"
    },
    {
      id: "key-02",
      name: "Twilio Webhook Verification Secret",
      prefix: "tw_sec_8914c...",
      created: "Jul 20, 2026",
      status: "Active"
    },
    {
      id: "key-03",
      name: "ElevenLabs Voice Stream Socket Token",
      prefix: "el_strm_4102x...",
      created: "Jun 10, 2026",
      status: "Active"
    }
  ];

  const handleCopy = (prefix: string) => {
    setCopiedKey(prefix);
    setTimeout(() => {
      setCopiedKey(null);
    }, 3000);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">System Infrastructure & API Tokens</h1>
          <p className="text-xs text-slate-500 mt-1">Manage global API secrets, gateway encryption keys, and SOC 2 security compliance logs.</p>
        </div>

        <button className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-2">
          <Key className="w-4 h-4" />
          <span>Generate New API Key</span>
        </button>
      </div>

      {/* API Keys Table */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Active API Keys & Integration Tokens</h2>
            <p className="text-xs text-slate-500">Tokens used by telephony webhooks and PMS adapters.</p>
          </div>
        </div>

        <div className="space-y-3">
          {apiKeys.map((key) => (
            <div
              key={key.id}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between hover:bg-slate-100/80 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-xs text-slate-900">{key.name}</span>
                  <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {key.status}
                  </span>
                </div>
                <p className="text-xs font-mono text-slate-500">{key.prefix} • Created {key.created}</p>
              </div>

              <button
                onClick={() => handleCopy(key.prefix)}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-xs"
              >
                {copiedKey === key.prefix ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
                <span>{copiedKey === key.prefix ? "Copied" : "Copy Token"}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Infrastructure Health Status */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Security Audit & Compliance Logs</h2>
          <span className="text-xs text-emerald-600 font-semibold">● SOC 2 Type II Verified</span>
        </div>

        <div className="space-y-2 text-xs font-mono text-slate-600">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span>[2026-09-01 18:42:10 UTC] SSL/TLS 1.3 Handshake verified on US-EAST-01 cluster.</span>
            <span className="text-emerald-600 font-bold">200 OK</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span>[2026-09-01 17:10:05 UTC] Oracle Opera PMS Webhook authentication key rotated automatically.</span>
            <span className="text-emerald-600 font-bold">SUCCESS</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span>[2026-09-01 15:30:00 UTC] System automated backup dispatched to encrypted AWS S3 storage.</span>
            <span className="text-emerald-600 font-bold">SAVED</span>
          </div>
        </div>
      </section>
    </div>
  );
}
