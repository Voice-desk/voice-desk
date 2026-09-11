"use client";

import { useState } from "react";
import { BookOpenText, Building2, LoaderCircle, Plus, Save, Trash2 } from "lucide-react";

type Hours = Array<{ day: number; open: boolean; from: string; to: string }>;
type Business = { name: string; business_type: "hotel" | "restaurant" | "apartment" | "other"; address: string; country: string | null; timezone: string | null; contact_email: string; description: string; opening_hours: Hours; services: string; policies: string };
type Entry = { id: string; title: string; content: string; category: "General" | "Hours" | "Services" | "Policies"; is_published: boolean };
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function BusinessClient({ initial, initialEntries }: { initial: Business; initialEntries: Entry[] }) {
  const [form, setForm] = useState(initial);
  const [entries, setEntries] = useState(initialEntries);
  const [draft, setDraft] = useState({ title: "", content: "", category: "General" as Entry["category"] });
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState("");
  const update = <K extends keyof Business>(key: K, value: Business[K]) => setForm(current => ({ ...current, [key]: value }));

  async function saveBusiness() {
    setBusy(true); setMessage("");
    const response = await fetch("/api/business", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, country: form.country || "", timezone: form.timezone || "" }) });
    const result = await response.json(); setMessage(response.ok ? "Business details saved. Publish the receptionist to apply them to calls." : result.error); setBusy(false);
  }
  async function addEntry(event: React.FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    const response = await fetch("/api/knowledge", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...draft, is_published: true }) });
    const result = await response.json(); if (response.ok) { setEntries(current => [result.entry, ...current]); setDraft({ title: "", content: "", category: "General" }); } else setMessage(result.error); setBusy(false);
  }
  async function removeEntry(id: string) {
    const response = await fetch(`/api/knowledge/${id}`, { method: "DELETE" });
    if (response.ok) setEntries(current => current.filter(entry => entry.id !== id));
  }
  function updateHours(day: number, field: "open" | "from" | "to", value: boolean | string) { update("opening_hours", form.opening_hours.map(item => item.day === day ? { ...item, [field]: value } : item)); }

  return <div className="space-y-8"><div className="page-heading"><div><p className="eyebrow">Business details</p><h1>Give the AI facts it can trust.</h1><p>Hours, services, policies, and short answers live together here.</p></div></div>{message && <div className="notice">{message}</div>}
    <section className="panel space-y-6"><div className="section-title"><span><Building2 className="size-5" /></span><div><h2>Business profile</h2><p>The source of truth used on every call.</p></div></div><div className="grid gap-5 sm:grid-cols-2"><label className="field-label">Business name<input className="field-input" value={form.name} onChange={e => update("name", e.target.value)} /></label><label className="field-label">Business type<select className="field-input" value={form.business_type} onChange={e => update("business_type", e.target.value as Business["business_type"])}><option value="hotel">Hotel</option><option value="restaurant">Restaurant</option><option value="apartment">Apartment</option><option value="other">Other service business</option></select></label><label className="field-label sm:col-span-2">Address<input className="field-input" value={form.address} onChange={e => update("address", e.target.value)} /></label><label className="field-label">Country code<input className="field-input uppercase" maxLength={2} value={form.country || ""} onChange={e => update("country", e.target.value.toUpperCase())} placeholder="NG" /></label><label className="field-label">IANA timezone<input className="field-input" value={form.timezone || ""} onChange={e => update("timezone", e.target.value)} placeholder="Africa/Lagos" /></label><label className="field-label sm:col-span-2">Description<textarea className="field-input min-h-24" value={form.description} onChange={e => update("description", e.target.value)} /></label><label className="field-label">Services and prices<textarea className="field-input min-h-36" value={form.services} onChange={e => update("services", e.target.value)} placeholder="List only current services and confirmed prices." /></label><label className="field-label">Policies<textarea className="field-input min-h-36" value={form.policies} onChange={e => update("policies", e.target.value)} placeholder="Cancellation, arrival, refund, pet, or service policies." /></label></div>
      <div><p className="field-label mb-3">Opening hours</p><div className="grid gap-2">{form.opening_hours.map(item => <div className="hours-row" key={item.day}><label className="flex items-center gap-2 font-bold"><input type="checkbox" checked={item.open} onChange={e => updateHours(item.day, "open", e.target.checked)} className="accent-[#e87654]" />{dayNames[item.day]}</label><div className="flex items-center gap-2"><input type="time" disabled={!item.open} value={item.from} onChange={e => updateHours(item.day, "from", e.target.value)} /><span>to</span><input type="time" disabled={!item.open} value={item.to} onChange={e => updateHours(item.day, "to", e.target.value)} /></div></div>)}</div></div><div className="flex justify-end"><button onClick={saveBusiness} disabled={busy} className="primary-button">{busy ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}Save business details</button></div></section>
    <section className="panel space-y-6"><div className="section-title"><span><BookOpenText className="size-5" /></span><div><h2>Quick knowledge</h2><p>Add the exact answers callers ask for.</p></div></div><form onSubmit={addEntry} className="grid gap-3 rounded-3xl bg-[#eef1e9] p-4 sm:grid-cols-[1fr_160px_auto]"><input className="field-input" required minLength={3} placeholder="Question or topic" value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} /><select className="field-input" value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value as Entry["category"] })}>{['General','Hours','Services','Policies'].map(value => <option key={value}>{value}</option>)}</select><button className="secondary-button sm:row-span-2"><Plus className="size-4" />Add answer</button><textarea className="field-input min-h-24 sm:col-span-2" required minLength={3} placeholder="Approved answer" value={draft.content} onChange={e => setDraft({ ...draft, content: e.target.value })} /></form><div className="data-list">{entries.length ? entries.map(entry => <article key={entry.id} className="data-row"><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="font-bold">{entry.title}</p><span className="call-status">{entry.category}</span></div><p className="mt-1 line-clamp-2 text-sm text-[#71877f]">{entry.content}</p></div><button onClick={() => removeEntry(entry.id)} aria-label="Delete entry" className="grid size-9 place-items-center rounded-xl border border-[#d7ddd7] text-[#c45e43]"><Trash2 className="size-4" /></button></article>) : <p className="p-8 text-center text-sm text-[#71877f]">No quick answers yet.</p>}</div></section>
  </div>;
}
