"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Building2,
  Phone,
  Calendar,
  Sparkles,
  Mic,
  ShieldCheck,
  Zap,
  Globe,
  Radio,
  Check,
  Play
} from "lucide-react";

export default function SelfServeOnboardingWizard() {
  const [currentStep, setCurrentStep] = useState(1);

  // Form States
  const [orgData, setOrgData] = useState({
    companyName: "Grand Meridian Hospitality Group",
    country: "United States",
    role: "Owner / Operations Lead"
  });

  const [propertyData, setPropertyData] = useState({
    propertyName: "Grand Meridian Oceanfront Resort",
    address: "450 Ocean Drive",
    city: "Miami",
    state: "FL",
    timezone: "EST (America/New_York)",
    contactPhone: "+1 (305) 555-0199"
  });

  const [telephonyChoice, setTelephonyChoice] = useState<"new" | "twilio">("new");
  const [provisionedNumber, setProvisionedNumber] = useState("+1 (888) 400-8942");

  const [selectedPMS, setSelectedPMS] = useState<string[]>(["opera", "gcal"]);

  const [kbData, setKbData] = useState({
    checkInTime: "3:00 PM",
    checkOutTime: "11:00 AM",
    parkingInfo: "Secure underground valet parking available for $15/night.",
    breakfastInfo: "Complimentary buffet served daily from 6:30 AM to 10:30 AM."
  });

  const [personaData, setPersonaData] = useState({
    voice: "Victoria (Warm Luxury Female)",
    accent: "North American Luxury",
    greeting: "Good afternoon! Thank you for calling Grand Meridian Resort. I am Victoria, your virtual receptionist. How may I assist your stay?",
    transferPhone: "+1 (305) 555-0199"
  });

  const [testCallStatus, setTestCallStatus] = useState<"idle" | "calling" | "success">("idle");

  const handleNextStep = () => {
    if (currentStep < 7) {
      setCurrentStep((prev) => prev + 1);
    } else {
      window.location.href = "/dashboard";
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const togglePMS = (id: string) => {
    if (selectedPMS.includes(id)) {
      setSelectedPMS(selectedPMS.filter((item) => item !== id));
    } else {
      setSelectedPMS([...selectedPMS, id]);
    }
  };

  const simulateTestCall = () => {
    setTestCallStatus("calling");
    setTimeout(() => {
      setTestCallStatus("success");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-indigo-600 selection:text-white">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200/80 px-4 sm:px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs">
        <a href="/" className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-md">
            <PhoneCall className="w-4 h-4" />
          </div>
          <span className="text-base font-extrabold text-slate-900 tracking-tight">
            {SYSTEM_BRAND_CONFIG.name} Onboarding Setup
          </span>
        </a>

        <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium">
          <span>Step {currentStep} of 7</span>
          <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 7) * 100}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Multi-Step Content */}
      <main className="flex-1 max-w-3xl mx-auto px-4 py-8 sm:py-12 w-full">
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-xl space-y-8">
          
          {/* STEP 1: ORGANIZATION SETUP */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Step 1 of 7 · Account &amp; Organization
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Create Your Hospitality Account</h1>
                <p className="text-xs sm:text-sm text-slate-500">Enter your organization details to initialize your multi-tenant workspace.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Company / Hospitality Group Name
                  </label>
                  <input
                    type="text"
                    value={orgData.companyName}
                    onChange={(e) => setOrgData({ ...orgData, companyName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Primary Operating Country
                    </label>
                    <input
                      type="text"
                      value={orgData.country}
                      onChange={(e) => setOrgData({ ...orgData, country: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Your Management Role
                    </label>
                    <select
                      value={orgData.role}
                      onChange={(e) => setOrgData({ ...orgData, role: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                    >
                      <option value="Owner / Operations Lead">Owner / Operations Lead</option>
                      <option value="General Manager">General Manager</option>
                      <option value="Front Desk Manager">Front Desk Manager</option>
                      <option value="IT & Telephony Admin">IT &amp; Telephony Admin</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PROPERTY SETUP */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Step 2 of 7 · Property Profile
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Set Up Your First Property</h1>
                <p className="text-xs sm:text-sm text-slate-500">Configure location metadata spoken by your virtual front desk receptionist.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Property Name
                  </label>
                  <input
                    type="text"
                    value={propertyData.propertyName}
                    onChange={(e) => setPropertyData({ ...propertyData, propertyName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50 focus:bg-white focus:ring-1 focus:ring-indigo-600 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Physical Street Address
                    </label>
                    <input
                      type="text"
                      value={propertyData.address}
                      onChange={(e) => setPropertyData({ ...propertyData, address: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Timezone
                    </label>
                    <input
                      type="text"
                      value={propertyData.timezone}
                      onChange={(e) => setPropertyData({ ...propertyData, timezone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: TELEPHONY LINE */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Step 3 of 7 · Phone Line Selection
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Provision Your 24/7 Voice Line</h1>
                <p className="text-xs sm:text-sm text-slate-500">Choose how incoming guest calls will reach your AI receptionist.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  onClick={() => setTelephonyChoice("new")}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all space-y-3 ${
                    telephonyChoice === "new"
                      ? "border-indigo-600 bg-indigo-50/50 shadow-md"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base">Provision New Dedicated Line</h3>
                  <p className="text-xs text-slate-600">Get an instant toll-free or local virtual number configured for sub-300ms neural audio response.</p>
                  <div className="pt-2 font-mono font-bold text-xs text-indigo-700 bg-white p-2.5 rounded-lg border border-indigo-200">
                    Assigned: {provisionedNumber}
                  </div>
                </div>

                <div
                  onClick={() => setTelephonyChoice("twilio")}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all space-y-3 ${
                    telephonyChoice === "twilio"
                      ? "border-indigo-600 bg-indigo-50/50 shadow-md"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold">
                    <Radio className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base">Connect Existing Twilio SIP Trunk</h3>
                  <p className="text-xs text-slate-600">Forward your current hotel carrier line directly to our cloud voice gateway via SIP URI.</p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: CALENDAR / PMS SYNC */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Step 4 of 7 · PMS &amp; Calendar Integration
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Connect Reservation Systems</h1>
                <p className="text-xs sm:text-sm text-slate-500">Allow AI to verify room availability, lock inventory, and create reservations.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: "opera", name: "Oracle Opera Cloud PMS", category: "Enterprise PMS Sync" },
                  { id: "cloudbeds", name: "Cloudbeds Hospitality Engine", category: "PMS & Channel Manager" },
                  { id: "mews", name: "Mews Cloud Hospitality", category: "PMS Platform" },
                  { id: "gcal", name: "Google Calendar / Outlook", category: "Appointments Sync" }
                ].map((item) => {
                  const isSelected = selectedPMS.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => togglePMS(item.id)}
                      className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? "border-indigo-600 bg-indigo-50/60 shadow-xs"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 block mb-0.5">
                          {item.category}
                        </span>
                        <h4 className="font-extrabold text-slate-900 text-sm">{item.name}</h4>
                      </div>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isSelected ? "bg-indigo-600 text-white" : "border border-slate-300"}`}>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: KNOWLEDGE BASE */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Step 5 of 7 · Knowledge Base &amp; Policies
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Define Property House Rules</h1>
                <p className="text-xs sm:text-sm text-slate-500">Provide basic answers for check-in hours, parking, breakfast, and amenities.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Standard Check-In Time</label>
                    <input
                      type="text"
                      value={kbData.checkInTime}
                      onChange={(e) => setKbData({ ...kbData, checkInTime: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Standard Check-Out Time</label>
                    <input
                      type="text"
                      value={kbData.checkOutTime}
                      onChange={(e) => setKbData({ ...kbData, checkOutTime: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Parking &amp; Valet Policy</label>
                  <textarea
                    rows={2}
                    value={kbData.parkingInfo}
                    onChange={(e) => setKbData({ ...kbData, parkingInfo: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Breakfast &amp; Dining Hours</label>
                  <textarea
                    rows={2}
                    value={kbData.breakfastInfo}
                    onChange={(e) => setKbData({ ...kbData, breakfastInfo: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 bg-slate-50"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: AI PERSONA & ESCALATION */}
          {currentStep === 6 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                  Step 6 of 7 · AI Voice &amp; Escalation Handoff
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Configure Voice Persona</h1>
                <p className="text-xs sm:text-sm text-slate-500">Pick voice accent, greeting script, and human transfer telephone line.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Voice Neural Model</label>
                  <select
                    value={personaData.voice}
                    onChange={(e) => setPersonaData({ ...personaData, voice: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 font-semibold text-slate-900 bg-slate-50"
                  >
                    <option value="Victoria (Warm Luxury Female)">Victoria (Warm Luxury Female)</option>
                    <option value="James (Polished Professional Male)">James (Polished Professional Male)</option>
                    <option value="Elena (Multilingual European Female)">Elena (Multilingual European Female)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Phone Opening Greeting</label>
                  <textarea
                    rows={3}
                    value={personaData.greeting}
                    onChange={(e) => setPersonaData({ ...personaData, greeting: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Emergency Human Transfer Number</label>
                  <input
                    type="text"
                    value={personaData.transferPhone}
                    onChange={(e) => setPersonaData({ ...personaData, transferPhone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-mono text-slate-900 bg-slate-50"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 7: LAUNCH & GO LIVE */}
          {currentStep === 7 && (
            <div className="space-y-6 animate-fadeIn text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Your AI Receptionist is Ready!</h1>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Grand Meridian Oceanfront Resort is configured and ready to answer calls 24/7 on line <strong className="font-mono text-slate-900">{provisionedNumber}</strong>.
                </p>
              </div>

              {/* Simulated Test Call Widget */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 max-w-md mx-auto space-y-4">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-700 uppercase tracking-wider">Test Call Verification</span>
                  <span className="text-indigo-600 font-mono">Line: {provisionedNumber}</span>
                </div>

                {testCallStatus === "idle" && (
                  <button
                    onClick={simulateTestCall}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center justify-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Initiate Test Audio Call</span>
                  </button>
                )}

                {testCallStatus === "calling" && (
                  <div className="py-4 text-xs text-indigo-700 font-bold animate-pulse flex items-center justify-center space-x-2">
                    <Radio className="w-4 h-4" />
                    <span>Connecting to Neural Voice Gateway...</span>
                  </div>
                )}

                {testCallStatus === "success" && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold space-y-1">
                    <p>✓ Test Call Successfully Handled in 18s!</p>
                    <p className="text-[10px] font-normal text-emerald-700">PMS Inventory Check Passed • 0 Errors</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Wizard Footer Controls */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                onClick={handlePrevStep}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 flex items-center space-x-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : <div />}

            <button
              onClick={handleNextStep}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-800 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center space-x-2 transition-all hover:scale-[1.02]"
            >
              <span>{currentStep === 7 ? "Launch Operations Console →" : "Continue to Next Step"}</span>
              {currentStep < 7 && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </main>

      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-200/80 bg-white">
        © 2026 {SYSTEM_BRAND_CONFIG.name}. All rights reserved. SOC 2 Ready · 99.99% Uptime.
      </footer>
    </div>
  );
}
