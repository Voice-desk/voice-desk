"use client";

import React, { useState } from "react";
import {
  Settings,
  ShieldCheck,
  KeyRound,
  Bell,
  Sliders,
  Save,
  CheckCircle2,
  Lock,
  Globe,
  Mail,
  Layout,
  Megaphone,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Eye,
  AlertTriangle,
  Radio,
  FileText
} from "lucide-react";

export default function SuperAdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<"platform" | "frontend" | "alerts">("frontend");

  // Executive Platform Settings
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

  // FRONTEND CMS & BANNER CONTROL STATE
  const [announcementBanner, setAnnouncementBanner] = useState({
    enabled: true,
    badgeText: "SUMMER PROMO",
    message: "1 Month Free Trial for Oceanfront Resorts & Boutique Hotels!",
    ctaText: "Claim Free Trial",
    ctaUrl: "/signup"
  });

  const [heroContent, setHeroContent] = useState({
    mainHeading: "Your 24/7 AI Receptionist That Never Sleeps",
    subHeading: "Handle 100% of guest calls, lock Opera PMS room inventory instantly, and eliminate missed bookings with ultra-realistic 300ms neural speech.",
    primaryCtaText: "Start 30-Day Free Trial",
    secondaryCtaText: "Watch 2-Min Demo"
  });

  const [systemAlert, setSystemAlert] = useState({
    active: true,
    severity: "info" as "info" | "success" | "warning" | "error",
    title: "All Systems Operational — Twilio SIP & Opera PMS Synced",
    message: "Voice latency is running at optimal 280ms across all US-EAST and EU-CENTRAL nodes."
  });

  const [featureToggles, setFeatureToggles] = useState({
    showRoiCalculator: true,
    showVoicePreviewer: true,
    showTestimonials: true,
    showFaqSection: true,
    enableSelfServeSignup: true
  });

  const [notification, setNotification] = useState<string | null>(null);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setNotification("Super-Admin Frontend Content & Master Settings Live Synchronized!");
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <Layout className="w-3.5 h-3.5" />
            <span>Master Executive &amp; Frontend Content Control</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Frontend CMS &amp; Platform Controls
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage live website hero headlines, dynamic promo banners, system status alerts, feature switches, and executive credentials.
          </p>
        </div>

        <button
          onClick={handleSaveSettings}
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all self-start md:self-auto hover:scale-105"
        >
          <Save className="w-4 h-4" />
          <span>Publish Changes Live</span>
        </button>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2 shadow-xs animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Tab Selector */}
      <div className="flex border-b border-slate-200 gap-2">
        <button
          onClick={() => setActiveTab("frontend")}
          className={`pb-3 px-4 text-xs font-extrabold border-b-2 flex items-center space-x-2 transition-colors ${
            activeTab === "frontend"
              ? "border-indigo-600 text-indigo-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>Frontend Content &amp; Hero CMS</span>
        </button>

        <button
          onClick={() => setActiveTab("alerts")}
          className={`pb-3 px-4 text-xs font-extrabold border-b-2 flex items-center space-x-2 transition-colors ${
            activeTab === "alerts"
              ? "border-indigo-600 text-indigo-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Radio className="w-4 h-4" />
          <span>System Status &amp; Banners</span>
        </button>

        <button
          onClick={() => setActiveTab("platform")}
          className={`pb-3 px-4 text-xs font-extrabold border-b-2 flex items-center space-x-2 transition-colors ${
            activeTab === "platform"
              ? "border-indigo-600 text-indigo-600"
              : "border-transparent text-slate-500 hover:text-slate-900"
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Executive Credentials &amp; NOC</span>
        </button>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-8">
        {/* ============================================================================
            TAB 1: FRONTEND CMS & HERO HEADLINES
            ============================================================================ */}
        {activeTab === "frontend" && (
          <div className="space-y-8">
            {/* Live Hero Content Editor */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Landing Page Hero &amp; Tagline Editor</h2>
                  <p className="text-xs text-slate-500">Update main homepage title, subtitle, and primary call-to-action buttons.</p>
                </div>
              </div>

              <div className="space-y-5 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Homepage Main Headline
                  </label>
                  <input
                    type="text"
                    value={heroContent.mainHeading}
                    onChange={(e) => setHeroContent({ ...heroContent, mainHeading: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 font-extrabold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Homepage Subtitle &amp; Value Proposition
                  </label>
                  <textarea
                    rows={3}
                    value={heroContent.subHeading}
                    onChange={(e) => setHeroContent({ ...heroContent, subHeading: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-200 font-medium text-slate-800 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 leading-relaxed text-xs"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Primary Button Label
                    </label>
                    <input
                      type="text"
                      value={heroContent.primaryCtaText}
                      onChange={(e) => setHeroContent({ ...heroContent, primaryCtaText: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-indigo-700 bg-slate-50 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Secondary Button Label
                    </label>
                    <input
                      type="text"
                      value={heroContent.secondaryCtaText}
                      onChange={(e) => setHeroContent({ ...heroContent, secondaryCtaText: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-800 bg-slate-50 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Feature Visibility Switches */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Frontend Module Visibility Switches</h2>
                  <p className="text-xs text-slate-500">Enable or disable dynamic widgets on public visitor pages.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between bg-slate-50">
                  <div>
                    <p className="font-bold text-slate-900">ROI Savings Calculator</p>
                    <p className="text-[11px] text-slate-500">Display ROI slider on landing page.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeatureToggles({ ...featureToggles, showRoiCalculator: !featureToggles.showRoiCalculator })}
                    className="text-indigo-600 hover:scale-105 transition-transform"
                  >
                    {featureToggles.showRoiCalculator ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-slate-400" />}
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between bg-slate-50">
                  <div>
                    <p className="font-bold text-slate-900">Neural Voice Audio Previewer</p>
                    <p className="text-[11px] text-slate-500">Enable voice audio player on homepage.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeatureToggles({ ...featureToggles, showVoicePreviewer: !featureToggles.showVoicePreviewer })}
                    className="text-indigo-600 hover:scale-105 transition-transform"
                  >
                    {featureToggles.showVoicePreviewer ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-slate-400" />}
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between bg-slate-50">
                  <div>
                    <p className="font-bold text-slate-900">Guest Testimonials Rail</p>
                    <p className="text-[11px] text-slate-500">Display marquee reviews on landing page.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeatureToggles({ ...featureToggles, showTestimonials: !featureToggles.showTestimonials })}
                    className="text-indigo-600 hover:scale-105 transition-transform"
                  >
                    {featureToggles.showTestimonials ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-slate-400" />}
                  </button>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between bg-slate-50">
                  <div>
                    <p className="font-bold text-slate-900">Self-Serve Customer Registration</p>
                    <p className="text-[11px] text-slate-500">Allow public visitors to create accounts.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeatureToggles({ ...featureToggles, enableSelfServeSignup: !featureToggles.enableSelfServeSignup })}
                    className="text-indigo-600 hover:scale-105 transition-transform"
                  >
                    {featureToggles.enableSelfServeSignup ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-slate-400" />}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ============================================================================
            TAB 2: SYSTEM ANNOUNCEMENT BANNERS & STATUS ALERTS
            ============================================================================ */}
        {activeTab === "alerts" && (
          <div className="space-y-8">
            {/* Dynamic Announcement Bar */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Dynamic Announcement Header Bar</h2>
                  <p className="text-xs text-slate-500">Top promo banner displayed across the top of public website pages.</p>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div>
                    <p className="font-bold text-slate-900">Enable Announcement Bar</p>
                    <p className="text-[11px] text-slate-500">Show top banner on website header.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAnnouncementBanner({ ...announcementBanner, enabled: !announcementBanner.enabled })}
                    className="text-indigo-600 hover:scale-105 transition-transform"
                  >
                    {announcementBanner.enabled ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9 text-slate-400" />}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Badge Text
                    </label>
                    <input
                      type="text"
                      value={announcementBanner.badgeText}
                      onChange={(e) => setAnnouncementBanner({ ...announcementBanner, badgeText: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Banner Message Text
                    </label>
                    <input
                      type="text"
                      value={announcementBanner.message}
                      onChange={(e) => setAnnouncementBanner({ ...announcementBanner, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Global Operational Status Broadcast */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Dashboard System Status Alert Broadcast</h2>
                  <p className="text-xs text-slate-500">Post system status messages to all organization dashboards.</p>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Alert Severity Level
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(["info", "success", "warning", "error"] as const).map((sev) => (
                      <button
                        key={sev}
                        type="button"
                        onClick={() => setSystemAlert({ ...systemAlert, severity: sev })}
                        className={`p-2.5 rounded-xl font-bold uppercase tracking-wider border text-center transition-all ${
                          systemAlert.severity === sev
                            ? sev === "success"
                              ? "bg-emerald-600 text-white border-emerald-700 shadow-sm"
                              : sev === "warning"
                              ? "bg-amber-600 text-white border-amber-700 shadow-sm"
                              : sev === "error"
                              ? "bg-rose-600 text-white border-rose-700 shadow-sm"
                              : "bg-indigo-600 text-white border-indigo-700 shadow-sm"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {sev}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Alert Title
                  </label>
                  <input
                    type="text"
                    value={systemAlert.title}
                    onChange={(e) => setSystemAlert({ ...systemAlert, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Detailed Status Message
                  </label>
                  <input
                    type="text"
                    value={systemAlert.message}
                    onChange={(e) => setSystemAlert({ ...systemAlert, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-medium text-slate-800 bg-slate-50 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ============================================================================
            TAB 3: EXECUTIVE CREDENTIALS & PLATFORM
            ============================================================================ */}
        {activeTab === "platform" && (
          <div className="space-y-8">
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Executive Admin Credentials</h2>
                  <p className="text-xs text-slate-500">Master login email, 2FA hardware keys, and clearance security PIN.</p>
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
                    2FA Security PIN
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
          </div>
        )}

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center space-x-2 transition-all hover:scale-[1.02]"
          >
            <Save className="w-4 h-4" />
            <span>Publish Changes Live</span>
          </button>
        </div>
      </form>
    </div>
  );
}
