"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Filter,
  Headphones,
  LoaderCircle,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import CallDetailsDrawer from "./CallDetailsDrawer";

export type CallRow = {
  id: string;
  caller_name: string;
  phone_number: string;
  direction: string;
  status: string;
  intent: string | null;
  summary: string | null;
  duration_seconds: number | null;
  started_at: string | null;
  ended_at: string | null;
  created_at: string;
  can_take_over: boolean;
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

function newestCallsFirst(rows: CallRow[]) {
  return [...rows].sort((left, right) => {
    const leftTime = new Date(left.started_at || left.created_at).getTime();
    const rightTime = new Date(right.started_at || right.created_at).getTime();
    return rightTime - leftTime || right.created_at.localeCompare(left.created_at);
  });
}

export default function CallsClient({
  initialCalls,
  takeoverPhone,
  outboundReady,
  onboardingComplete,
}: {
  initialCalls: CallRow[];
  takeoverPhone: string | null;
  outboundReady: boolean;
  onboardingComplete: boolean;
}) {
  const [calls, setCalls] = useState(() => newestCallsFirst(initialCalls));
  const [busy, setBusy] = useState<string | null>(null);
  const [calling, setCalling] = useState(false);
  const [dialer, setDialer] = useState({ customer_name: "", customer_number: "", purpose: "", consent_confirmed: false });
  const [message, setMessage] = useState("");
  const [syncWarning, setSyncWarning] = useState("");
  const [syncing, setSyncing] = useState(false);
  
  // New state for Drawer & Filters
  const [selectedCall, setSelectedCall] = useState<CallRow | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const live = calls.find((call) => ["in_progress", "transfer_requested"].includes(call.status));
  const todayCalls = useMemo(
    () => calls.filter((call) => new Date(call.started_at || call.created_at).toDateString() === new Date().toDateString()),
    [calls]
  );

  // Stats calculation
  const stats = useMemo(() => {
    const totalToday = todayCalls.length;
    const completed = todayCalls.filter((c) => c.status === "completed").length;
    const completionRate = totalToday > 0 ? Math.round((completed / totalToday) * 100) : 100;
    const totalDurationSeconds = calls.reduce((acc, c) => acc + (c.duration_seconds || 0), 0);
    const totalMinutes = Math.round(totalDurationSeconds / 60);
    const escalations = calls.filter((c) => ["transfer_requested", "staff_takeover", "transferred"].includes(c.status)).length;

    return { totalToday, completed, completionRate, totalMinutes, escalations };
  }, [todayCalls, calls]);

  // Filtered calls
  const filteredCalls = useMemo(() => {
    return calls.filter((call) => {
      const matchesSearch =
        searchQuery === "" ||
        call.caller_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        call.phone_number.includes(searchQuery) ||
        (call.summary && call.summary.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (call.intent && call.intent.toLowerCase().includes(searchQuery.toLowerCase()));

      let matchesStatus = true;
      if (statusFilter === "completed") matchesStatus = call.status === "completed";
      else if (statusFilter === "in_progress") matchesStatus = ["in_progress", "transfer_requested"].includes(call.status);
      else if (statusFilter === "transferred") matchesStatus = ["transferred", "staff_takeover", "transfer_requested"].includes(call.status);
      else if (statusFilter === "outbound") matchesStatus = call.direction === "outbound";

      return matchesSearch && matchesStatus;
    });
  }, [calls, searchQuery, statusFilter]);

  const refreshCalls = useCallback(async (sync = false) => {
    if (sync) setSyncing(true);
    try {
      if (sync) {
        const syncResponse = await fetch("/api/calls/sync", { method: "POST" });
        setSyncWarning(syncResponse.ok ? "" : "Call history could not be refreshed. Showing saved calls instead.");
      }
      const response = await fetch("/api/calls?limit=50", { cache: "no-store" });
      if (!response.ok) {
        if (sync) setSyncWarning("Call history could not be loaded. Please try again.");
        return;
      }
      const result = await response.json();
      setCalls(newestCallsFirst(result.calls));
    } catch {
      if (sync) setSyncWarning("Call history could not be refreshed. Please try again.");
    } finally {
      if (sync) setSyncing(false);
    }
  }, []);

  useEffect(() => {
    void refreshCalls(true);
    const timer = window.setInterval(() => void refreshCalls(), 5000);
    return () => window.clearInterval(timer);
  }, [refreshCalls]);

  async function takeOver(callId: string) {
    if (!takeoverPhone) return;
    setBusy(callId);
    setMessage("");
    const response = await fetch(`/api/calls/${callId}/takeover`, { method: "POST" });
    const result = await response.json();
    setMessage(response.ok ? `Ringlya is transferring the call to ${takeoverPhone}.` : result.error || "Transfer failed.");
    setBusy(null);
  }

  async function makeCall(event: React.FormEvent) {
    event.preventDefault();
    setCalling(true);
    setMessage("");
    try {
      const response = await fetch("/api/calls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dialer),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "The outbound call could not be started.");
        return;
      }
      setMessage(`Calling ${dialer.customer_name || dialer.customer_number}. The call is now in your history.`);
      setDialer({ customer_name: "", customer_number: "", purpose: "", consent_confirmed: false });
      await refreshCalls();
    } catch {
      setMessage("The outbound call could not be started. Please retry.");
    } finally {
      setCalling(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">Call desk</p>
          <h1>Calls that finish the job.</h1>
          <p>Ringlya answers first. Step in only when you choose.</p>
        </div>
        <span className="status-pill">
          <span className="live-dot" />
          AI is answering
        </span>
      </div>

      {!onboardingComplete && (
        <aside className="setup-reminder" aria-label="Finish account setup">
          <span className="setup-reminder-icon">
            <Sparkles className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p>Finish setting up your receptionist</p>
            <span>Choose your business number, add your details, and get ready to answer calls.</span>
          </div>
          <Link href="/onboarding">
            Continue setup <ArrowRight className="size-4" />
          </Link>
        </aside>
      )}

      {message && <div className="notice">{message}</div>}
      {syncWarning && <div className="form-error">{syncWarning}</div>}

      {/* Enhanced Top Dashboard Analytics Grid */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric icon={PhoneIncoming} label="Calls today" value={String(stats.totalToday)} />
        <Metric
          icon={CheckCircle2}
          label="Resolution Rate"
          value={`${stats.completionRate}%`}
          subtext={`${stats.completed} resolved`}
        />
        <Metric icon={Clock} label="Total Talk Time" value={`${stats.totalMinutes} min`} />
        <Metric
          icon={ShieldAlert}
          label="Escalations & Transfers"
          value={String(stats.escalations)}
          accent={stats.escalations > 0}
        />
      </section>

      {/* Live Call / Escalation Banner Card */}
      {live ? (
        <section className="live-call-card border border-amber-500/40">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex items-center gap-4">
              <span className="voice-pulse">
                <PhoneCall className="size-6" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="live-dot animate-ping" />
                  <p className="text-xs font-bold uppercase tracking-[.13em] text-amber-300">
                    Live Call Active
                  </p>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold">{live.caller_name}</h2>
                <p className="text-sm text-[#bdbdc9]">
                  {live.phone_number} · {duration(live.duration_seconds)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedCall(live)}
                className="secondary-button text-xs py-2 px-3 bg-white/10 hover:bg-white/20 border-white/20 text-white"
              >
                Inspect Call
              </button>
              <button
                disabled={busy === live.id || !takeoverPhone || !live.can_take_over}
                onClick={() => takeOver(live.id)}
                className="takeover-button"
              >
                {busy === live.id ? (
                  <RefreshCw className="size-4 animate-spin" />
                ) : (
                  <Headphones className="size-4" />
                )}
                Take over on my phone
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-white/[.07] p-5">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[#aaa9cc]">
              What’s happening
            </p>
            <p className="mt-2 text-base text-white">
              {live.intent || live.summary || "Ringlya is listening and resolving the caller’s request."}
            </p>
          </div>

          {!takeoverPhone && (
            <p className="mt-4 text-sm text-[#c5c2e6]">
              Add a staff transfer number in{" "}
              <Link className="underline font-bold" href="/dashboard/receptionist">
                Receptionist settings
              </Link>{" "}
              to enable live takeover.
            </p>
          )}
        </section>
      ) : (
        <section className="empty-live">
          <span className="grid size-14 place-items-center rounded-3xl bg-[#e9e9f4]">
            <Sparkles className="size-6 text-[#62659a]" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold">No active call right now</h2>
            <p className="mt-1 text-sm text-[#73757f]">
              Inbound and outbound live calls will appear here automatically with instant takeover tools.
            </p>
          </div>
        </section>
      )}

      {/* Outbound Dialer */}
      <section className="panel grid gap-7 xl:grid-cols-[.8fr_1.2fr]">
        <div>
          <div className="section-title">
            <span>
              <PhoneOutgoing className="size-5" />
            </span>
            <div>
              <h2>Make an outbound call</h2>
              <p>Your receptionist calls from the number assigned to this workspace.</p>
            </div>
          </div>
          <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#f0f1f6] p-4 text-sm leading-6 text-[#686a75]">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#66699f]" />
            <p>
              Only call people who have agreed to be contacted. Ringlya includes your call purpose in the opening message.
            </p>
          </div>
        </div>

        {outboundReady ? (
          <form onSubmit={makeCall} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="field-label">
                Customer name <small>Optional</small>
                <input
                  className="field-input"
                  maxLength={120}
                  value={dialer.customer_name}
                  onChange={(event) => setDialer({ ...dialer, customer_name: event.target.value })}
                  placeholder="Ada"
                />
              </label>
              <label className="field-label">
                Phone number
                <input
                  className="field-input"
                  required
                  value={dialer.customer_number}
                  onChange={(event) => setDialer({ ...dialer, customer_number: event.target.value })}
                  placeholder="+2348012345678"
                />
              </label>
            </div>
            <label className="field-label">
              Reason for calling
              <textarea
                className="field-input min-h-24 resize-y"
                required
                minLength={5}
                maxLength={300}
                value={dialer.purpose}
                onChange={(event) => setDialer({ ...dialer, purpose: event.target.value })}
                placeholder="Their appointment scheduled for tomorrow"
              />
            </label>
            <label className="flex items-start gap-3 rounded-2xl border border-[#dedfe6] p-4 text-sm text-[#656771]">
              <input
                type="checkbox"
                required
                checked={dialer.consent_confirmed}
                onChange={(event) => setDialer({ ...dialer, consent_confirmed: event.target.checked })}
                className="mt-0.5 size-5 accent-[#7073aa]"
              />
              <span>I confirm this person has consented to receive this call.</span>
            </label>
            <button disabled={calling} className="primary-button">
              {calling ? <LoaderCircle className="size-4 animate-spin" /> : <PhoneOutgoing className="size-4" />}
              {calling ? "Starting call…" : "Call now"}
            </button>
          </form>
        ) : (
          <div className="rounded-3xl border border-[#dedfe6] bg-white/60 p-6 text-sm leading-6 text-[#686a75]">
            Publish your receptionist and connect a phone number before calling. Complete this in{" "}
            <Link href="/dashboard/settings" className="font-bold text-[#66699f] underline">
              Settings
            </Link>
            .
          </div>
        )}
      </section>

      {/* Call History Section with Search & Tabs */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Recent outcomes</p>
            <h2 className="mt-1 font-display text-2xl font-bold">Call History</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void refreshCalls(true)}
              disabled={syncing}
              className="secondary-button min-h-0 px-3 py-2 text-xs"
            >
              {syncing ? <RefreshCw className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />}
              {syncing ? "Refreshing..." : "Refresh history"}
            </button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-3 border border-[#dedfe6] shadow-sm">
          <div className="relative min-w-[240px] flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#898a94]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by caller, phone, intent..."
              className="w-full rounded-xl border border-[#dedfe6] bg-[#f8f9fc] py-1.5 pl-9 pr-3 text-xs text-[#1a1b24] focus:outline-none focus:ring-2 focus:ring-[#7073aa]/30"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            {[
              { id: "all", label: "All Calls" },
              { id: "completed", label: "Completed" },
              { id: "transferred", label: "Transferred / Escalated" },
              { id: "in_progress", label: "Live Now" },
              { id: "outbound", label: "Outbound" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`rounded-xl px-3 py-1.5 transition-colors ${
                  statusFilter === tab.id
                    ? "bg-[#7073aa] text-white shadow-sm font-bold"
                    : "bg-[#f0f1f6] text-[#656773] hover:bg-[#e4e5ee]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Call Rows List */}
        <div className="data-list">
          {filteredCalls.length ? (
            filteredCalls.map((call) => (
              <article
                className="data-row cursor-pointer hover:bg-slate-50/80 transition-colors"
                key={call.id}
                onClick={() => setSelectedCall(call)}
              >
                <span className={`call-icon ${call.status === "completed" ? "complete" : ""}`}>
                  {call.direction === "outbound" ? (
                    <PhoneOutgoing className="size-4" />
                  ) : (
                    <PhoneCall className="size-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-bold">{call.caller_name}</p>
                    <span className="call-status">{call.direction}</span>
                    <span className="call-status">{call.status.replaceAll("_", " ")}</span>
                  </div>
                  <p className="mt-1 truncate text-sm text-[#73757f]">
                    {call.summary || call.intent || "No summary yet"}
                  </p>
                </div>
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-semibold">{duration(call.duration_seconds)}</p>
                  <p className="text-xs text-[#898a94]">{relative(call.started_at || call.created_at)}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCall(call);
                  }}
                  aria-label="Inspect call details"
                  className="grid size-9 place-items-center rounded-xl border border-[#dedfe6] text-[#7073aa] hover:bg-[#7073aa] hover:text-white transition-colors"
                >
                  <ArrowUpRight className="size-4" />
                </button>
              </article>
            ))
          ) : (
            <div className="p-10 text-center text-sm text-[#73757f]">
              {searchQuery || statusFilter !== "all"
                ? "No calls match your search filter."
                : "No calls have synced yet."}
            </div>
          )}
        </div>
      </section>

      {/* Slide-over Call Log Details Drawer */}
      <CallDetailsDrawer
        call={selectedCall}
        onClose={() => setSelectedCall(null)}
        onTakeOver={takeOver}
        takeoverPhone={takeoverPhone}
        busyTakeoverId={busy}
      />
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  subtext,
  accent = false,
}: {
  icon: typeof PhoneCall;
  label: string;
  value: string;
  subtext?: string;
  accent?: boolean;
}) {
  return (
    <div className={`metric-card ${accent ? "accent" : ""}`}>
      <span className="metric-icon">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-sm text-[#73757f]">{label}</p>
        <p className="font-display text-3xl font-bold">{value}</p>
        {subtext && <p className="mt-0.5 text-xs font-semibold text-[#8e8ea2]">{subtext}</p>}
      </div>
    </div>
  );
}
