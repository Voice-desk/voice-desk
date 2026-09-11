"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock3, Headphones, PhoneCall, PhoneIncoming, RefreshCw, Sparkles } from "lucide-react";

export type CallRow = {
  id: string; caller_name: string; phone_number: string; direction: string; status: string;
  intent: string | null; summary: string | null; duration_seconds: number | null;
  started_at: string | null; ended_at: string | null; created_at: string; can_take_over: boolean;
};

function relative(value: string | null) {
  if (!value) return "Just now";
  const minutes = Math.floor((Date.now() - new Date(value).getTime()) / 60_000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(new Date(value));
}

function duration(seconds: number | null) {
  if (seconds === null) return "Live";
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export default function CallsClient({ initialCalls, takeoverPhone }: { initialCalls: CallRow[]; takeoverPhone: string | null }) {
  const [calls, setCalls] = useState(initialCalls);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const live = calls.find(call => ["in_progress", "transfer_requested"].includes(call.status));
  const today = useMemo(() => calls.filter(call => new Date(call.started_at || call.created_at).toDateString() === new Date().toDateString()), [calls]);

  useEffect(() => {
    const refresh = async () => {
      const response = await fetch("/api/calls?limit=50", { cache: "no-store" });
      if (response.ok) setCalls((await response.json()).calls);
    };
    const timer = window.setInterval(refresh, 5000);
    return () => window.clearInterval(timer);
  }, []);

  async function takeOver(callId: string) {
    if (!takeoverPhone) return;
    setBusy(callId); setMessage("");
    const response = await fetch(`/api/calls/${callId}/takeover`, { method: "POST" });
    const result = await response.json();
    setMessage(response.ok ? `Vapi is transferring the call to ${takeoverPhone}.` : result.error || "Transfer failed.");
    setBusy(null);
  }

  return (
    <div className="space-y-8">
      <div className="page-heading"><div><p className="eyebrow">Call desk</p><h1>Calls that finish the job.</h1><p>Ringlya answers first. Step in only when you choose.</p></div><span className="status-pill"><span className="live-dot" />AI is answering</span></div>
      {message && <div className="notice">{message}</div>}
      <section className="grid gap-4 sm:grid-cols-3">
        <Metric icon={PhoneIncoming} label="Calls today" value={String(today.length)} />
        <Metric icon={CheckCircle2} label="Completed" value={String(today.filter(call => call.status === "completed").length)} />
        <Metric icon={Headphones} label="Live now" value={live ? "1" : "0"} accent />
      </section>

      {live ? <section className="live-call-card"><div className="flex flex-wrap items-start justify-between gap-5"><div className="flex items-center gap-4"><span className="voice-pulse"><PhoneCall className="size-6" /></span><div><div className="flex items-center gap-2"><span className="live-dot" /><p className="text-xs font-bold uppercase tracking-[.13em] text-[#77b99d]">Live call</p></div><h2 className="mt-2 font-display text-2xl font-bold">{live.caller_name}</h2><p className="text-sm text-[#a7c0b5]">{live.phone_number} · {duration(live.duration_seconds)}</p></div></div><button disabled={busy === live.id || !takeoverPhone || !live.can_take_over} onClick={() => takeOver(live.id)} className="takeover-button">{busy === live.id ? <RefreshCw className="size-4 animate-spin" /> : <Headphones className="size-4" />}Take over on my phone</button></div><div className="mt-8 rounded-3xl bg-white/[.07] p-5"><p className="text-xs font-bold uppercase tracking-[.12em] text-[#8eb2a3]">What’s happening</p><p className="mt-2 text-base text-white">{live.intent || live.summary || "Ringlya is listening and resolving the caller’s request."}</p></div>{!takeoverPhone && <p className="mt-4 text-sm text-[#f5b68e]">Add a staff transfer number in <Link className="underline" href="/dashboard/receptionist">Receptionist</Link> before taking over.</p>}</section> : <section className="empty-live"><span className="grid size-14 place-items-center rounded-3xl bg-[#dceadf]"><Sparkles className="size-6 text-[#2c7358]" /></span><div><h2 className="font-display text-xl font-bold">No active call</h2><p className="mt-1 text-sm text-[#71877f]">The AI will appear here as soon as a call starts.</p></div></section>}

      <section><div className="mb-4 flex items-end justify-between"><div><p className="eyebrow">Recent outcomes</p><h2 className="mt-1 font-display text-2xl font-bold">Call history</h2></div><p className="text-xs text-[#71877f]">Refreshes every 5 seconds</p></div><div className="data-list">{calls.length ? calls.map(call => <article className="data-row" key={call.id}><span className={`call-icon ${call.status === "completed" ? "complete" : ""}`}><PhoneCall className="size-4" /></span><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className="truncate font-bold">{call.caller_name}</p><span className="call-status">{call.status.replaceAll("_", " ")}</span></div><p className="mt-1 truncate text-sm text-[#71877f]">{call.summary || call.intent || "No summary yet"}</p></div><div className="hidden text-right sm:block"><p className="text-sm font-semibold">{duration(call.duration_seconds)}</p><p className="text-xs text-[#84968f]">{relative(call.started_at || call.created_at)}</p></div><Link href={`/dashboard/calls/${call.id}`} aria-label="Open call" className="grid size-9 place-items-center rounded-xl border border-[#d7ddd7]"><ArrowUpRight className="size-4" /></Link></article>) : <div className="p-10 text-center text-sm text-[#71877f]">Your first completed call will appear here.</div>}</div></section>
    </div>
  );
}

function Metric({ icon: Icon, label, value, accent = false }: { icon: typeof PhoneCall; label: string; value: string; accent?: boolean }) {
  return <div className={`metric-card ${accent ? "accent" : ""}`}><span className="metric-icon"><Icon className="size-5" /></span><div><p className="text-sm text-[#71877f]">{label}</p><p className="font-display text-3xl font-bold">{value}</p></div></div>;
}
