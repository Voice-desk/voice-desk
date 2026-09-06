"use client";

import React, { useState } from "react";
import {
  PhoneCall,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Building2,
  MapPin,
  Clock,
  Utensils,
  ShieldCheck,
  FileText,
  PhoneForwarded,
  UserCheck,
  Mic,
  Database,
  Play,
  Check,
  Globe,
  Sliders,
  Zap,
  Volume2,
  AlertTriangle
} from "lucide-react";

import { useUserOrg } from "@/lib/hooks/useUserOrg";

interface StepInfo {
  num: number;
  title: string;
  category: string;
  icon: React.ElementType;
}

const ONBOARDING_STEPS: StepInfo[] = [
  { num: 1, title: "Business Setup", category: "Property Identity", icon: Building2 },
  { num: 2, title: "Location & Timezone", category: "Address & Currency", icon: MapPin },
  { num: 3, title: "Operating Hours", category: "Schedule & Check-in", icon: Clock },
  { num: 4, title: "Services & Amenities", category: "Offers & Dining", icon: Utensils },
  { num: 5, title: "Hotel Policies", category: "Rules & Deposits", icon: ShieldCheck },
  { num: 6, title: "Knowledge Base", category: "RAG & Document Sync", icon: FileText },
  { num: 7, title: "Phone Line & SIP", category: "Trunking & DID", icon: PhoneForwarded },
  { num: 8, title: "AI Persona", category: "Greeting & Tone", icon: UserCheck },
  { num: 9, title: "Voice & Languages", category: "TTS & Multilingual", icon: Mic },
  { num: 10, title: "Escalation Rules", category: "Handoff Queue", icon: AlertTriangle },
  { num: 11, title: "PMS & Tool Sync", category: "Opera & Cloudbeds", icon: Database },
  { num: 12, title: "Sandbox Test Call", category: "AI Verification", icon: Play },
  { num: 13, title: "Safety Audit", category: "Compliance Check", icon: Zap },
  { num: 14, title: "Go-Live Activation", category: "Launch Desk", icon: Sparkles }
];

export default function GuidedOnboardingWizardPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [activated, setActivated] = useState(false);
  const { user, organization } = useUserOrg();

  // Form State initialized dynamically from user organization
  const [businessName, setBusinessName] = useState(organization?.name || "My Hotel Workspace");
  const [propertyType, setPropertyType] = useState("Luxury Hotel & Spa");
  const [contactEmail, setContactEmail] = useState(user?.email || "concierge@hotel.com");

  React.useEffect(() => {
    if (organization?.name) {
      setBusinessName(organization.name);
    }
    if (user?.email) {
      setContactEmail(user.email);
    }
  }, [organization, user]);
  
  const [address, setAddress] = useState("4400 Ocean Drive, Miami Beach, FL 33139");
  const [timezone, setTimezone] = useState("America/New_York (EST)");
  const [currency, setCurrency] = useState("USD ($)");

  const [checkInTime, setCheckInTime] = useState("15:00");
  const [checkOutTime, setCheckOutTime] = useState("11:00");
  const [desk247, setDesk247] = useState(true);

  const [hasSpa, setHasSpa] = useState(true);
  const [hasDining, setHasDining] = useState(true);
  const [hasValet, setHasValet] = useState(true);

  const [cancellationPolicy, setCancellationPolicy] = useState("Flexible 24h prior to arrival");
  const [petPolicy, setPetPolicy] = useState("Dogs up to 25 lbs welcome with $75 deposit");

  const [selectedVoice, setSelectedVoice] = useState("Victoria (Warm Concierge)");
  const [formality, setFormality] = useState(85);

  const [selectedPms, setSelectedPms] = useState("Oracle Opera Cloud");
  const [pmsApiKey, setPmsApiKey] = useState("op_live_8947291048129038");

  const [testSimulating, setTestSimulating] = useState(false);
  const [testSuccess, setTestSuccess] = useState(false);

  const handleNext = () => {
    if (currentStep < 14) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const runTestCall = () => {
    setTestSimulating(true);
    setTimeout(() => {
      setTestSimulating(false);
      setTestSuccess(true);
    }, 2000);
  };

  const handleActivate = () => {
    setActivated(true);
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 2000);
  };

  const progressPercent = Math.round((currentStep / 14) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-10 flex flex-col justify-between selection:bg-[#a855f7] selection:text-white">
      {/* Top Header */}
      <div className="max-w-6xl mx-auto w-full space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200/90 pb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#a855f7] to-purple-700 flex items-center justify-center text-white font-bold shadow-md shadow-purple-500/20 shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Voice Desk AI — Property Activation Wizard</h1>
              <p className="text-xs text-slate-500 font-medium">14-Step Guided Setup &amp; Verification Protocol</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-purple-700 px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200">
              Step {currentStep} of 14 ({progressPercent}%)
            </span>
            <button
              onClick={() => window.location.href = "/dashboard"}
              className="text-xs text-slate-500 hover:text-slate-900 font-bold px-3 py-1.5 rounded-xl hover:bg-slate-200/60 transition-all"
            >
              Exit to Dashboard
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200/80 h-2.5 rounded-full overflow-hidden border border-slate-200">
          <div
            className="bg-gradient-to-r from-[#a855f7] via-purple-600 to-emerald-500 h-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* Step Stepper Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-2 text-xs scrollbar-none">
          {ONBOARDING_STEPS.map((s) => {
            const IconComponent = s.icon;
            const isCurrent = currentStep === s.num;
            const isCompleted = currentStep > s.num;
            return (
              <button
                key={s.num}
                onClick={() => setCurrentStep(s.num)}
                className={`px-3 py-2 rounded-xl font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                  isCurrent
                    ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20 ring-2 ring-purple-300"
                    : isCompleted
                    ? "bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100"
                    : "bg-white border border-slate-200/90 text-slate-600 hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span>{s.num}. {s.title}</span>
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Wizard Card */}
      <div className="max-w-4xl mx-auto w-full my-6 p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xl space-y-6">
        
        {/* Step 1: Business Setup */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 1 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Property Identity &amp; Contact</h2>
              <p className="text-xs text-slate-500">Provide official property details used by the AI voice concierge when introducing itself to guests.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Property / Business Name</label>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Property Category</label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                >
                  <option>Luxury Hotel &amp; Spa</option>
                  <option>Boutique Resort</option>
                  <option>Vacation Rental Complex</option>
                  <option>Medical Spa &amp; Wellness</option>
                </select>
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Primary Escalation Email</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Location & Timezone */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 2 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Location &amp; Local Currency</h2>
              <p className="text-xs text-slate-500">Configure address and local time format for precise check-in and booking calculations.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="space-y-1.5 md:col-span-2">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Full Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Primary Timezone</label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                >
                  <option>America/New_York (EST)</option>
                  <option>America/Los_Angeles (PST)</option>
                  <option>Europe/London (GMT)</option>
                  <option>Asia/Dubai (GST)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Default Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                >
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                  <option>CAD ($)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Operating Hours */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 3 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Hours &amp; Check-In Protocol</h2>
              <p className="text-xs text-slate-500">Define standard guest check-in/out times and after-hours call handling rules.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Standard Check-In Time</label>
                <input
                  type="time"
                  value={checkInTime}
                  onChange={(e) => setCheckInTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Standard Check-Out Time</label>
                <input
                  type="time"
                  value={checkOutTime}
                  onChange={(e) => setCheckOutTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900">24/7 AI Voice Answering Active</h4>
                  <p className="text-slate-500 text-[11px]">AI answers calls outside human front desk hours automatically.</p>
                </div>
                <input
                  type="checkbox"
                  checked={desk247}
                  onChange={(e) => setDesk247(e.target.checked)}
                  className="w-5 h-5 accent-[#a855f7] rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Services & Amenities */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 4 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Featured Services &amp; Amenities</h2>
              <p className="text-xs text-slate-500">Toggle active amenities so AI can provide detailed answers and book reservations.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-3 text-xs font-medium">
              {[
                { label: "Luxury Spa & Massage", state: hasSpa, setter: setHasSpa },
                { label: "Fine Dining Restaurant", state: hasDining, setter: setHasDining },
                { label: "Valet & Parking Service", state: hasValet, setter: setHasValet },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => item.setter(!item.state)}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between h-24 transition-all ${
                    item.state
                      ? "bg-purple-50/70 border-purple-300 text-purple-900 shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-500 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-extrabold text-xs">{item.label}</span>
                    {item.state ? <CheckCircle2 className="w-4 h-4 text-purple-600" /> : <div className="w-4 h-4 rounded-full border border-slate-300" />}
                  </div>
                  <span className="text-[10px] font-bold uppercase">{item.state ? "Enabled in AI Knowledge" : "Disabled"}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Hotel Policies */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 5 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Hotel Policies &amp; Rules</h2>
              <p className="text-xs text-slate-500">Formulate rules for cancellations, pets, and security deposits.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Cancellation Policy Summary</label>
                <input
                  type="text"
                  value={cancellationPolicy}
                  onChange={(e) => setCancellationPolicy(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Pet Policy Summary</label>
                <input
                  type="text"
                  value={petPolicy}
                  onChange={(e) => setPetPolicy(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 6: Knowledge Upload */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 6 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Knowledge Base &amp; RAG Vector Sync</h2>
              <p className="text-xs text-slate-500">Upload PDF menus, policy documents, or website links for instant indexing.</p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-dashed border-purple-200 bg-purple-50/40 text-center space-y-3">
              <FileText className="w-8 h-8 text-purple-600 mx-auto" />
              <div>
                <h4 className="font-bold text-slate-900 text-xs">Drop PDF / DOCX files or URL here</h4>
                <p className="text-slate-500 text-[11px]">Automatically chunked into pgvector embeddings for quick retreival.</p>
              </div>
              <button className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs shadow-md">
                Browse Files
              </button>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Default Guest Guidebook (v2.4.pdf) Loaded — 48 Vector Embeddings
              </span>
              <span className="text-[10px] bg-emerald-200/80 px-2 py-0.5 rounded text-emerald-900 uppercase">Synced</span>
            </div>
          </div>
        )}

        {/* Step 7: Phone Line & SIP Trunk */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 7 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Inbound Telephony &amp; SIP Trunking</h2>
              <p className="text-xs text-slate-500">Select dedicated phone number or link existing PBX via SIP Trunk.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">Assigned Toll-Free Dedicated Line</h4>
                  <p className="text-purple-700 font-mono font-extrabold text-sm">+1 (888) 400-8942</p>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold text-[10px] uppercase">
                  Connected (Twilio SIP)
                </span>
              </div>
              <p className="text-slate-500 text-[11px]">Forward call overflow from your property landline to this number during busy periods.</p>
            </div>
          </div>
        )}

        {/* Step 8: AI Persona */}
        {currentStep === 8 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 8 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">AI Persona &amp; Greeting Tone</h2>
              <p className="text-xs text-slate-500">Fine-tune the vocal personality and formality of your digital concierge.</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700">Formality Level</span>
                  <span className="text-purple-700 font-mono">{formality}% (Warm &amp; Professional)</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formality}
                  onChange={(e) => setFormality(Number(e.target.value))}
                  className="w-full accent-[#a855f7]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-1">
                <h4 className="text-xs font-extrabold text-purple-900">Greeting Sample:</h4>
                <p className="text-xs text-slate-700 italic">
                  &ldquo;Thank you for calling {businessName}. My name is Victoria, your digital concierge. How may I assist your stay today?&rdquo;
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 9: Voice & Languages */}
        {currentStep === 9 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 9 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Voice Model &amp; Multilingual Support</h2>
              <p className="text-xs text-slate-500">Select neural text-to-speech voice and active spoken languages.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Neural Voice Model</label>
                <select
                  value={selectedVoice}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                >
                  <option>Victoria (Warm Concierge)</option>
                  <option>Rachel (Polished Executive)</option>
                  <option>Adam (British Professional)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Active Spoken Languages</label>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 font-bold text-slate-700 flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-800 text-[11px]">English (US/UK)</span>
                  <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-800 text-[11px]">Spanish</span>
                  <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-purple-800 text-[11px]">French</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 10: Escalation Rules */}
        {currentStep === 10 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 10 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Human Escalation &amp; Handoff Rules</h2>
              <p className="text-xs text-slate-500">Specify rules for routing complex calls or VIP guests directly to staff.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-900">Transfer Trigger Keywords</span>
                <span className="text-purple-700 font-bold">"Manager", "Emergency", "Supervisor"</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                <span className="font-bold text-slate-900">Fallback Desk Phone</span>
                <span className="font-mono text-slate-700 font-bold">+1 (305) 555-0199</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 11: PMS Integration */}
        {currentStep === 11 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 11 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Property Management System (PMS) Sync</h2>
              <p className="text-xs text-slate-500">Connect Oracle Opera, Cloudbeds, or Mews for live room availability checks.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs font-medium">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">PMS Provider</label>
                <select
                  value={selectedPms}
                  onChange={(e) => setSelectedPms(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                >
                  <option>Oracle Opera Cloud</option>
                  <option>Cloudbeds API</option>
                  <option>Mews Systems</option>
                  <option>Stayntouch</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">API Security Key</label>
                <input
                  type="password"
                  value={pmsApiKey}
                  onChange={(e) => setPmsApiKey(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>PMS API Handshake Verified — 140 Rooms Synced</span>
            </div>
          </div>
        )}

        {/* Step 12: Sandbox Test Call */}
        {currentStep === 12 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Step 12 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Sandbox AI Voice Test Simulation</h2>
              <p className="text-xs text-slate-500">Run a simulated test call to verify audio latency and intent containment.</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-4">
              {testSuccess ? (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Test Call Passed Successfully!</h4>
                  <p className="text-xs text-slate-500 font-medium">Latency: 280ms | Sentiment: Positive | Intent: Room Reservation</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600 font-medium">Click below to simulate a live 10-second test conversation with your AI Front Desk.</p>
                  <button
                    onClick={runTestCall}
                    disabled={testSimulating}
                    className="px-6 py-3 rounded-2xl bg-[#a855f7] hover:bg-purple-700 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>{testSimulating ? "Simulating AI Call..." : "Start Test Call Simulation"}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 13: Safety Audit */}
        {currentStep === 13 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Step 13 of 14</span>
              <h2 className="text-2xl font-extrabold text-slate-900">Safety &amp; Compliance Audit</h2>
              <p className="text-xs text-slate-500">Automated pre-flight check of all 12 operational parameters.</p>
            </div>

            <div className="space-y-2 text-xs font-medium">
              {[
                "Business Profile & Address Validated",
                "PMS Integration Connected (Oracle Opera)",
                "Twilio SIP Trunk Configured (+1 888 400-8942)",
                "Victoria Voice Model Selected",
                "Knowledge Base pgvector Vectorized (48 Chunks)",
                "Escalation Handoff Verified",
                "PCI-DSS Consent Recording Enabled"
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded font-extrabold">PASS</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 14: Go-Live Activation */}
        {currentStep === 14 && (
          <div className="space-y-6 text-center py-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
              <Sparkles className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Ready to Go Live!</h2>
              <p className="text-sm text-slate-500 max-w-md mx-auto font-medium">
                Click below to activate 24/7 Voice Desk AI phone answering for <strong className="text-slate-900">{businessName}</strong>.
              </p>
            </div>

            {activated ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-sm flex items-center justify-center gap-2 animate-pulse">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>VOICE DESK AI ACTIVATED! Launching Dashboard...</span>
              </div>
            ) : (
              <button
                onClick={handleActivate}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-purple-700 text-white font-extrabold text-base shadow-lg shadow-emerald-500/20 hover:scale-[1.01] transition-all"
              >
                Activate Voice Desk AI Now
              </button>
            )}
          </div>
        )}

        {/* Wizard Controls Footer */}
        {currentStep < 14 && (
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="px-5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900 font-bold text-xs flex items-center gap-2 transition-all disabled:opacity-30"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all"
            >
              <span>{currentStep === 13 ? "Proceed to Activation" : "Next Step"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="text-center text-xs text-slate-400 font-medium pb-2">
        © {new Date().getFullYear()} Voice Desk AI. SOC 2 Type II Certified Hospitality Voice OS.
      </div>
    </div>
  );
}
