"use client";

import React, { useState } from "react";
import { ShieldCheck, Phone, AlertTriangle, Clock, CheckCircle2, Save } from "lucide-react";

export default function EscalationRulesPage() {
  const [rules, setRules] = useState({
    primaryPhone: "+1 (305) 555-0199",
    secondaryPhone: "+1 (305) 555-0198",
    transferOnNegativeSentiment: true,
    transferOnUnresolvedAttempts: 2,
    transferOnCustomEventQuote: true,
    afterHoursBehavior: "voicemail_sms"
  });

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 4000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Human Escalation &amp; Handoff Rules</h1>
          <p className="text-xs text-slate-500 mt-1">Configure when and how AI transfers complex guest calls to live front desk staff.</p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-1.5"
        >
          <Save className="w-4 h-4" />
          <span>Save Escalation Rules</span>
        </button>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Escalation handoff rules updated across SIP gateways!</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Handoff Numbers */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
            <Phone className="w-4 h-4 text-indigo-600" />
            <span>Human Transfer Lines</span>
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Primary Transfer Line</label>
              <input
                type="text"
                value={rules.primaryPhone}
                onChange={(e) => setRules({ ...rules, primaryPhone: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-slate-900 bg-slate-50"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Secondary Backup Line</label>
              <input
                type="text"
                value={rules.secondaryPhone}
                onChange={(e) => setRules({ ...rules, secondaryPhone: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-slate-900 bg-slate-50"
              />
            </div>
          </div>
        </div>

        {/* Trigger Thresholds */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Automatic Escalation Triggers</span>
          </h2>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-semibold text-slate-800">Transfer on Frustrated / Negative Sentiment</span>
              <input
                type="checkbox"
                checked={rules.transferOnNegativeSentiment}
                onChange={(e) => setRules({ ...rules, transferOnNegativeSentiment: e.target.checked })}
                className="w-4 h-4 text-indigo-600 rounded"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-semibold text-slate-800">Transfer after Unresolved Queries</span>
              <select
                value={rules.transferOnUnresolvedAttempts}
                onChange={(e) => setRules({ ...rules, transferOnUnresolvedAttempts: Number(e.target.value) })}
                className="px-2 py-1 rounded-lg border border-slate-200 bg-white font-mono"
              >
                <option value={1}>After 1 failed attempt</option>
                <option value={2}>After 2 failed attempts</option>
                <option value={3}>After 3 failed attempts</option>
              </select>
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="font-semibold text-slate-800">Transfer on Custom Event &amp; Group Booking</span>
              <input
                type="checkbox"
                checked={rules.transferOnCustomEventQuote}
                onChange={(e) => setRules({ ...rules, transferOnCustomEventQuote: e.target.checked })}
                className="w-4 h-4 text-indigo-600 rounded"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
