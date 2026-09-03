"use client";

import React, { useState } from "react";
import { Settings, ShieldCheck, KeyRound, Bell, Sliders, Save, CheckCircle2, Lock, Globe, Mail } from "lucide-react";

export default function SuperAdminSettingsPage() {
  const [adminProfile, setAdminProfile] = useState({
    name: "Master Super Admin",
    email: "admin@voicedesk.ai",
    securityPin: "894210",
    twoFactorEnabled: true
  });

  const [platformBranding, setPlatformBranding] = useState({
    brandName: "Voice Desk AI",
    supportEmail: "support@voicedesk.ai",
    currencySymbol: "$",
    domain: "https://voicedesk.ai"
  });

  const [compliance, setCompliance] = useState({
    recordingRetentionDays: "90",
    sessionTimeoutMinutes: "60",
    soc2AuditLogging: true
  });

  const [incidentWebhooks, setIncidentWebhooks] = useState({
    slackWebhookUrl: "https://hooks.slack.com/services/T0000/B0000/XXXXX",
    pagerDutyKey: "pd_live_894210492810"
  });

  const [notification, setNotification] = useState<string | null>(null);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setNotification("Super-Admin Master Platform Settings Successfully Saved & Synchronized!");
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <Settings className="w-3.5 h-3.5" />
            <span>Master Executive Platform Configuration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Super-Admin Platform Settings</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Configure executive admin credentials, platform white-label defaults, SOC 2 compliance retention, and incident webhooks.</p>
        </div>

        <button
          onClick={handleSaveSettings}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all self-start md:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Save Master Settings</span>
        </button>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="space-y-8">
        {/* SECTION 1: SUPER-ADMIN PROFILE & CREDENTIALS */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">1. Executive Admin Profile &amp; Security Clearance</h2>
              <p className="text-xs text-slate-500">Master login credentials, 2FA hardware keys, and clearance security PIN.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                Executive Admin Name
              </label>
              <input
                type="text"
                value={adminProfile.name}
                onChange={(e) => setAdminProfile({ ...adminProfile, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                Master Admin Email
              </label>
              <input
                type="email"
                value={adminProfile.email}
                onChange={(e) => setAdminProfile({ ...adminProfile, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono font-semibold text-indigo-600 bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                2FA Hardware Security PIN
              </label>
              <input
                type="text"
                value={adminProfile.securityPin}
                onChange={(e) => setAdminProfile({ ...adminProfile, securityPin: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-slate-900 font-bold bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: PLATFORM BRANDING & MULTI-TENANT DEFAULTS */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">2. Platform Branding &amp; Multi-Tenant Defaults</h2>
              <p className="text-xs text-slate-500">Global brand name, support emails, public domain, and default currency symbols.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                Platform Brand Name
              </label>
              <input
                type="text"
                value={platformBranding.brandName}
                onChange={(e) => setPlatformBranding({ ...platformBranding, brandName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-bold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                Corporate Support Contact Email
              </label>
              <input
                type="email"
                value={platformBranding.supportEmail}
                onChange={(e) => setPlatformBranding({ ...platformBranding, supportEmail: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: COMPLIANCE & INCIDENT WEBHOOKS */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">3. Compliance Retention &amp; Incident Alerts</h2>
              <p className="text-xs text-slate-500">Call recording retention limits, session timeouts, and Slack/PagerDuty webhooks.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                Call Audio Recording Retention Policy
              </label>
              <select
                value={compliance.recordingRetentionDays}
                onChange={(e) => setCompliance({ ...compliance, recordingRetentionDays: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-bold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
              >
                <option value="30">30 Days Retention</option>
                <option value="90">90 Days Retention (Recommended)</option>
                <option value="365">1 Year Retention (SOC 2 Enterprise)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                Slack NOC Outage Webhook URL
              </label>
              <input
                type="text"
                value={incidentWebhooks.slackWebhookUrl}
                onChange={(e) => setIncidentWebhooks({ ...incidentWebhooks, slackWebhookUrl: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </section>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center space-x-2 transition-all hover:scale-[1.02]"
          >
            <Save className="w-4 h-4" />
            <span>Save Master Platform Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
}
