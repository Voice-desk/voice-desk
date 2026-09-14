"use client";

import { useCallback, useState } from "react";
import { Bell, CircleUserRound, LoaderCircle, Phone, Save, ShieldCheck, Sparkles } from "lucide-react";
import PhoneNumberPicker from "@/components/PhoneNumberPicker";

type Settings = { full_name: string; notification_email: string; email_notifications: boolean };
type PhoneNumber = { id: string; twilio_phone_number_sid: string | null; vapi_phone_number_id: string | null; number: string; label: string; status: string };

export default function SettingsClient({ initial, initialNumbers }: { initial: Settings; initialNumbers: PhoneNumber[] }) {
  const [form, setForm] = useState(initial);
  const [numbers, setNumbers] = useState(initialNumbers);
  const [twilioSid, setTwilioSid] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const chooseNumber = useCallback((value: string) => setTwilioSid(value), []);
  const activeLine = numbers.find(number => number.status === "active");

  async function save() {
    setBusy(true);
    const response = await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const result = await response.json();
    setMessage(response.ok ? "Settings saved." : result.error);
    setBusy(false);
  }

  async function connect(event: React.FormEvent) {
    event.preventDefault();
    if (!twilioSid) return setMessage("Choose a phone number first.");
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/phone-numbers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ twilio_phone_number_sid: twilioSid, label: "Main line" }) });
      const result = await response.json();
      if (response.ok) {
        setNumbers(current => [result.phone_number, ...current.filter(item => item.id !== result.phone_number.id)]);
        setMessage("Your number is active and connected to the receptionist.");
      } else setMessage(result.error);
    } catch {
      setMessage("Could not connect the number. Please retry.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="space-y-8">
    <div className="page-heading"><div><p className="eyebrow">Settings</p><h1>Account and connections.</h1><p>Keep notifications and your Ringlya phone line in one place.</p></div></div>
    {message && <div className="notice">{message}</div>}
    <div className="grid gap-6 xl:grid-cols-2">
      <section className="panel space-y-6"><div className="section-title"><span><CircleUserRound className="size-5" /></span><div><h2>Your account</h2><p>How Ringlya addresses and contacts you.</p></div></div><label className="field-label">Full name<input className="field-input" value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} /></label><label className="field-label">Call summary email<input className="field-input" type="email" value={form.notification_email} onChange={e => setForm({ ...form, notification_email: e.target.value })} /></label><label className="flex items-center justify-between rounded-2xl border border-[#d8dfd8] p-4"><span className="flex items-center gap-3"><Bell className="size-5 text-[#2d7458]" /><span><strong className="block text-sm">Email call summaries</strong><small className="text-[#71877f]">Sent after a call ends.</small></span></span><input type="checkbox" checked={form.email_notifications} onChange={e => setForm({ ...form, email_notifications: e.target.checked })} className="size-5 accent-[#e87654]" /></label><button disabled={busy} onClick={save} className="primary-button">{busy ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}Save settings</button></section>
      <section className="panel space-y-6"><div className="section-title"><span><Phone className="size-5" /></span><div><h2>Ringlya phone line</h2><p>Managed automatically through the connected Twilio and Vapi accounts.</p></div></div>{activeLine ? <div className="rounded-3xl bg-[#e9f0e9] p-5"><div className="flex items-center justify-between gap-4"><div><p className="font-bold">{activeLine.label}</p><p className="mt-1 font-mono text-sm text-[#58736b]">{activeLine.number}</p></div><span className="status-pill"><span className="live-dot" />active</span></div><p className="mt-4 text-sm leading-6 text-[#647d74]">This number is imported into Vapi and bound to your current receptionist.</p></div> : <form onSubmit={connect} className="space-y-4"><PhoneNumberPicker value={twilioSid} onChange={chooseNumber} disabled={busy} /><button disabled={busy || !twilioSid} className="secondary-button">{busy ? <LoaderCircle className="size-4 animate-spin" /> : <Sparkles className="size-4" />}Set up selected number</button></form>}</section>
    </div>
    <section className="panel"><div className="flex items-start gap-4"><span className="grid size-11 place-items-center rounded-2xl bg-[#dceadf]"><ShieldCheck className="size-5 text-[#2d7458]" /></span><div><h2 className="font-display text-lg font-bold">Secure provider connection</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-[#71877f]">Twilio and Vapi credentials are server-only. Workspace users can choose and operate their assigned line without seeing provider keys or opening either provider dashboard.</p></div></div></section>
  </div>;
}
