"use client";

import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, Building2, Check, LoaderCircle, Phone, Sparkles } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import PhoneNumberPicker from "@/components/PhoneNumberPicker";

type Hours = Array<{ day: number; open: boolean; from: string; to: string }>;
type Props = {
  business: { name: string; business_type: "hotel" | "restaurant" | "apartment" | "other"; address: string; country: string | null; timezone: string | null; contact_email: string; description: string; opening_hours: Hours; services: string; policies: string };
  receptionist: { name: string; greeting_message: string; language: string; voice_id: string; transfer_phone: string | null; transfer_hours: Hours; recording_enabled: boolean };
  startStep: number;
};

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const steps = ["Phone line", "Business", "What AI knows", "Receptionist"];
const voices = ["Elliot", "Savannah", "Rohan", "Emma", "Clara", "Nico", "Sid", "Naina"];

export default function OnboardingClient({ business: initialBusiness, receptionist: initialReceptionist, startStep }: Props) {
  const [step, setStep] = useState(Math.min(startStep, 4));
  const [business, setBusiness] = useState(initialBusiness);
  const [receptionist, setReceptionist] = useState({ ...initialReceptionist, voice_id: initialReceptionist.voice_id || "Elliot" });
  const [twilioSid, setTwilioSid] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const chooseNumber = useCallback((value: string) => setTwilioSid(value), []);
  const businessInput = {
    name: business.name,
    business_type: business.business_type,
    address: business.address,
    country: business.country || "",
    timezone: business.timezone || "",
    contact_email: business.contact_email,
    description: business.description,
    opening_hours: business.opening_hours,
    services: business.services,
    policies: business.policies,
  };

  async function advance() {
    setBusy(true);
    setMessage("");
    try {
      let response: Response;
      if (step === 1) {
        if (!twilioSid) {
          setMessage("Choose a phone number to continue.");
          return;
        }
        response = await fetch("/api/phone-numbers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ twilio_phone_number_sid: twilioSid, label: "Main line" }),
        });
      } else if (step <= 3) {
        response = await fetch("/api/business", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(businessInput),
        });
      } else {
        response = await fetch("/api/receptionist", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...receptionist,
            transfer_phone: receptionist.transfer_phone || "",
            transfer_hours: receptionist.transfer_hours.length === 7 ? receptionist.transfer_hours : business.opening_hours,
          }),
        });
        if (response.ok) response = await fetch("/api/receptionist/publish", { method: "POST" });
      }

      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "Could not save this step.");
        return;
      }
      if (step < 4) {
        const next = step + 1;
        await fetch("/api/onboarding", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step: next }) });
        setStep(next);
      } else {
        await fetch("/api/onboarding", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ step: 4, complete: true }) });
        window.location.assign("/dashboard");
      }
    } catch {
      setMessage("We could not finish that step. Please retry.");
    } finally {
      setBusy(false);
    }
  }

  const setHours = (day: number, key: "open" | "from" | "to", value: boolean | string) => setBusiness(current => ({ ...current, opening_hours: current.opening_hours.map(item => item.day === day ? { ...item, [key]: value } : item) }));

  return <main className="min-h-screen bg-[#f5f5f8] text-[#202024]">
    <header className="mx-auto flex max-w-[1100px] items-center justify-between px-5 py-5"><BrandMark /><button onClick={() => window.location.assign("/dashboard")} className="text-sm font-bold text-[#686a75]">Finish later</button></header>
    <div className="mx-auto max-w-[1100px] px-5 pb-16 pt-6">
      <div className="mb-10"><p className="eyebrow">Setup · {step} of 4</p><h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-[-.055em] sm:text-6xl">Your business line, ready in a few simple steps.</h1><div className="mt-8 grid grid-cols-4 gap-2">{steps.map((label, index) => <button key={label} onClick={() => index + 1 < step && setStep(index + 1)} className={`setup-step ${index + 1 <= step ? "active" : ""}`}><span>{index + 1 < step ? <Check className="size-3.5" /> : index + 1}</span><small>{label}</small></button>)}</div></div>
      {message && <div className="form-error mb-5">{message}</div>}
      <section className="onboarding-card">
        {step === 1 && <div className="space-y-6"><StepTitle icon={Phone} title="Choose your Ringlya number" text="Select an available number and Ringlya will configure your receptionist automatically." /><div className="rounded-3xl bg-[#eeeef7] p-5 text-sm leading-6 text-[#62646e]">Your selection is reserved for your workspace and connected securely in the background. There is no external account or technical setup to manage.</div><PhoneNumberPicker value={twilioSid} onChange={chooseNumber} disabled={busy} /></div>}
        {step === 2 && <div className="space-y-6"><StepTitle icon={Building2} title="Tell us about your business" text="These details identify your business and keep call timing accurate." /><div className="grid gap-5 sm:grid-cols-2"><label className="field-label">Business name<input required className="field-input" value={business.name} onChange={e => setBusiness({ ...business, name: e.target.value })} /></label><label className="field-label">Type<select className="field-input" value={business.business_type} onChange={e => setBusiness({ ...business, business_type: e.target.value as Props["business"]["business_type"] })}><option value="hotel">Hotel</option><option value="restaurant">Restaurant</option><option value="apartment">Apartment</option><option value="other">Other service business</option></select></label><label className="field-label">Two-letter country code<input required maxLength={2} className="field-input uppercase" value={business.country || ""} onChange={e => setBusiness({ ...business, country: e.target.value.toUpperCase() })} placeholder="NG" /></label><label className="field-label">IANA timezone<input required className="field-input" value={business.timezone || ""} onChange={e => setBusiness({ ...business, timezone: e.target.value })} placeholder="Africa/Lagos" /></label><label className="field-label sm:col-span-2">Contact email<input required type="email" className="field-input" value={business.contact_email} onChange={e => setBusiness({ ...business, contact_email: e.target.value })} /></label></div></div>}
        {step === 3 && <div className="space-y-6"><StepTitle icon={Sparkles} title="What should the AI know?" text="Add only facts the receptionist can safely state to a caller." /><label className="field-label">Address<input className="field-input" value={business.address} onChange={e => setBusiness({ ...business, address: e.target.value })} /></label><label className="field-label">Short description<textarea className="field-input min-h-24" value={business.description} onChange={e => setBusiness({ ...business, description: e.target.value })} /></label><div className="grid gap-5 sm:grid-cols-2"><label className="field-label">Services and confirmed prices<textarea className="field-input min-h-32" value={business.services} onChange={e => setBusiness({ ...business, services: e.target.value })} /></label><label className="field-label">Policies<textarea className="field-input min-h-32" value={business.policies} onChange={e => setBusiness({ ...business, policies: e.target.value })} /></label></div><div><p className="field-label mb-3">Opening hours</p><div className="grid gap-2">{business.opening_hours.map(item => <div className="hours-row" key={item.day}><label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={item.open} onChange={e => setHours(item.day, "open", e.target.checked)} />{dayNames[item.day]}</label><div className="flex items-center gap-2"><input type="time" disabled={!item.open} value={item.from} onChange={e => setHours(item.day, "from", e.target.value)} /><span>to</span><input type="time" disabled={!item.open} value={item.to} onChange={e => setHours(item.day, "to", e.target.value)} /></div></div>)}</div></div></div>}
        {step === 4 && <div className="space-y-6"><StepTitle icon={Sparkles} title="Choose its voice and handoff" text="Finish the caller experience. Your receptionist is updated when you go live." /><div className="grid gap-5 sm:grid-cols-2"><label className="field-label">Receptionist name<input className="field-input" value={receptionist.name} onChange={e => setReceptionist({ ...receptionist, name: e.target.value })} /></label><label className="field-label">Language or locale<input className="field-input" value={receptionist.language} onChange={e => setReceptionist({ ...receptionist, language: e.target.value })} /></label></div><label className="field-label">Voice<select className="field-input" value={receptionist.voice_id} onChange={e => setReceptionist({ ...receptionist, voice_id: e.target.value })}>{voices.map(voice => <option value={voice} key={voice}>{voice}</option>)}</select><small>Choose a Ringlya voice. No separate account or voice ID is required.</small></label><label className="field-label">Greeting<textarea className="field-input min-h-28" value={receptionist.greeting_message} onChange={e => setReceptionist({ ...receptionist, greeting_message: e.target.value })} /></label><label className="field-label">Staff transfer / takeover phone<input className="field-input" value={receptionist.transfer_phone || ""} onChange={e => setReceptionist({ ...receptionist, transfer_phone: e.target.value })} placeholder="+2348012345678" /><small>Transfers follow the business opening hours you set in step 3.</small></label></div>}
        <div className="mt-9 flex items-center justify-between border-t border-[#e1e2e8] pt-6"><button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1 || busy} className="secondary-button"><ArrowLeft className="size-4" />Back</button><button onClick={advance} disabled={busy} className="primary-button">{busy ? <><LoaderCircle className="size-4 animate-spin" />{step === 1 ? "Setting up your line…" : "Saving…"}</> : step === 4 ? <><Sparkles className="size-4" />Go live</> : <>Save and continue<ArrowRight className="size-4" /></>}</button></div>
      </section>
    </div>
  </main>;
}

function StepTitle({ icon: Icon, title, text }: { icon: typeof Building2; title: string; text: string }) {
  return <div className="section-title"><span><Icon className="size-5" /></span><div><h2>{title}</h2><p>{text}</p></div></div>;
}
