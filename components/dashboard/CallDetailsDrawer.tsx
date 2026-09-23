"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeftRight,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Frown,
  Headphones,
  LoaderCircle,
  Meh,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  RefreshCw,
  ShieldAlert,
  Smile,
  Sparkles,
  Tag,
  User,
  X,
} from "lucide-react";
import type { CallRow } from "./CallsClient";
import CallAudioPlayer from "./CallAudioPlayer";
import CallTimeline from "./CallTimeline";

type CallDetailsDrawerProps = {
  call: CallRow | null;
  onClose: () => void;
  onTakeOver?: (callId: string) => Promise<void>;
  takeoverPhone?: string | null;
  busyTakeoverId?: string | null;
};

type FullCallData = CallRow & {
  transcript?: string | null;
  ended_reason?: string | null;
  listen_url?: string | null;
  sentiment?: "positive" | "negative" | "neutral";
  is_booked?: boolean;
  requests?: Array<{
    id: string;
    kind: string;
    guest_name: string;
    guest_phone: string;
    details: string;
    requested_date?: string | null;
    status: string;
    created_at?: string;
  }>;
  takeovers?: Array<{
    id: string;
    mode: string;
    status: string;
    created_at: string;
  }>;
  notifications?: Array<{
    id: string;
    channel: string;
    destination: string;
    status: string;
    created_at: string;
  }>;
};

function formatDuration(seconds: number | null) {
  if (seconds === null) return "Live in progress";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "N/A";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(dateStr));
}

export default function CallDetailsDrawer({
  call,
  onClose,
  onTakeOver,
  takeoverPhone,
  busyTakeoverId,
}: CallDetailsDrawerProps) {
  const [details, setDetails] = useState<FullCallData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!call) {
      setDetails(null);
      return;
    }
    setDetails(call);
    let mounted = true;
    setLoading(true);
    setError("");

    fetch(`/api/calls/${call.id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch full call log details.");
        return res.json();
      })
      .then((data) => {
        if (mounted && data.call) {
          setDetails((prev) => ({ ...prev, ...data.call }));
        }
      })
      .catch((err) => {
        if (mounted) setError(err.message || "Could not load call details.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [call]);

  if (!call) return null;

  const isLive = ["in_progress", "transfer_requested"].includes(call.status);
  const isTransferred = ["transferred", "staff_takeover", "transfer_attempted"].includes(call.status);

  // Parse transcript lines
  const rawTranscript = details?.transcript || "";
  const transcriptLines = rawTranscript
    .split("\n")
    .filter((line) => line.trim().length > 0);

  const sentiment = details?.sentiment || "neutral";
  const isBooked = Boolean(details?.is_booked || details?.requests?.some(r => r.kind === "booking"));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity duration-300">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-label="Close modal overlay"
      />

      <div className="relative flex h-full w-full max-w-2xl flex-col bg-[#18181c] text-white shadow-2xl transition-transform duration-300 border-l border-white/10 font-sans">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/10 p-6 bg-white/[.02]">
          <div className="flex items-center gap-3">
            <span
              className={`grid size-11 place-items-center rounded-2xl ${
                isLive
                  ? "bg-amber-500/20 text-amber-300 ring-2 ring-amber-500/30"
                  : call.direction === "outbound"
                  ? "bg-white/10 text-white"
                  : "bg-white/10 text-[#dedcf2]"
              }`}
            >
              {call.direction === "outbound" ? (
                <PhoneOutgoing className="size-5" />
              ) : (
                <PhoneIncoming className="size-5" />
              )}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-bold tracking-tight">{call.caller_name}</h2>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#b9b8d2]">
                  {call.direction}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                    call.status === "completed"
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20"
                      : isLive
                      ? "bg-amber-500/20 text-amber-300 animate-pulse border border-amber-500/30"
                      : isTransferred
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      : "bg-white/10 text-gray-300 border border-white/10"
                  }`}
                >
                  {call.status.replaceAll("_", " ")}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#8e8ea2] font-mono">{call.phone_number}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="grid size-9 place-items-center rounded-xl bg-white/10 text-[#b9b8d2] hover:bg-white/20 hover:text-white transition-colors"
            aria-label="Close drawer"
          >
            <X className="size-5" />
          </button>
        </header>

        {/* Live Takeover Bar if Active */}
        {isLive && onTakeOver && (
          <div className="flex items-center justify-between border-b border-amber-500/30 bg-amber-500/10 px-6 py-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <span className="live-dot" />
              Call is live now! You can take over immediately.
            </div>
            <button
              disabled={busyTakeoverId === call.id || !takeoverPhone || !call.can_take_over}
              onClick={() => onTakeOver(call.id)}
              className="takeover-button text-xs py-1.5 px-3"
            >
              {busyTakeoverId === call.id ? (
                <RefreshCw className="size-3.5 animate-spin" />
              ) : (
                <Headphones className="size-3.5" />
              )}
              Take over call
            </button>
          </div>
        )}

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Audio Player */}
          {details?.listen_url && (
            <CallAudioPlayer src={details.listen_url} />
          )}

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[.03] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#8e8ea2]">
                <Clock className="size-3.5 text-[#8588bf]" /> Duration
              </p>
              <p className="mt-1 font-display text-base font-bold text-white">
                {formatDuration(call.duration_seconds)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[.03] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#8e8ea2]">
                <Calendar className="size-3.5 text-[#8588bf]" /> Time
              </p>
              <p className="mt-1 truncate font-display text-sm font-bold text-white">
                {formatDate(call.started_at || call.created_at)}
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 rounded-2xl border border-white/10 bg-white/[.03] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#8e8ea2]">
                <ArrowLeftRight className="size-3.5 text-[#8588bf]" /> Handled By
              </p>
              <p className="mt-1 font-display text-sm font-bold text-[#dedcf2] flex items-center gap-1.5">
                <Bot className="size-4 text-[#8588bf]" /> AI Receptionist
              </p>
            </div>
          </div>

          {/* Classification Tags Bar */}
          <div className="rounded-2xl border border-white/10 bg-white/[.03] p-4 space-y-3">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#b9b8d2]">
              <Tag className="size-3.5 text-[#8588bf]" /> Call Classification Tags
            </div>

            <div className="flex flex-wrap gap-2">
              {/* Intent Tag */}
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/10 px-3 py-1 text-xs font-semibold text-[#dedcf2]">
                <Sparkles className="size-3.5 text-[#8588bf]" />
                Intent: {call.intent || "General Inquiry"}
              </span>

              {/* Sentiment Tag */}
              <span
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold ${
                  sentiment === "positive"
                    ? "bg-emerald-500/15 border-emerald-500/25 text-emerald-300"
                    : sentiment === "negative"
                    ? "bg-rose-500/15 border-rose-500/25 text-rose-300"
                    : "bg-white/10 border-white/10 text-[#b9b8d2]"
                }`}
              >
                {sentiment === "positive" && <Smile className="size-3.5" />}
                {sentiment === "negative" && <Frown className="size-3.5" />}
                {sentiment === "neutral" && <Meh className="size-3.5" />}
                Sentiment: <span className="capitalize">{sentiment}</span>
              </span>

              {/* Booked Status Tag */}
              <span
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold ${
                  isBooked
                    ? "bg-emerald-500/15 border-emerald-500/25 text-emerald-300"
                    : "bg-white/10 border-white/10 text-[#8e8ea2]"
                }`}
              >
                <Calendar className="size-3.5" />
                {isBooked ? "Calendar Booked" : "Not Booked"}
              </span>

              {/* Reason Tag */}
              {details?.ended_reason && (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/10 px-3 py-1 text-xs font-semibold text-[#b9b8d2]">
                  <AlertCircle className="size-3.5 text-[#8588bf]" />
                  Reason: {details.ended_reason}
                </span>
              )}
            </div>
          </div>

          {/* AI Call Summary */}
          <div className="rounded-2xl border border-white/10 bg-white/[.03] p-5 space-y-3">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#b9b8d2]">
              <CheckCircle2 className="size-3.5 text-[#8588bf]" /> AI Call Summary
            </div>
            <p className="text-sm leading-relaxed text-[#d1d0e6]">
              {call.summary || "No summary available for this call."}
            </p>
          </div>

          {/* Captured Tool Actions / Requests */}
          {details?.requests && details.requests.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/[.03] p-5 space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#b9b8d2]">
                <ShieldAlert className="size-3.5 text-[#8588bf]" /> Captured Request Details
              </div>
              <div className="space-y-2.5">
                {details.requests.map((req) => (
                  <div key={req.id} className="rounded-xl border border-white/10 bg-white/[.04] p-3.5 text-xs space-y-1.5">
                    <div className="flex items-center justify-between font-bold">
                      <span className="capitalize text-white">{req.kind} Request</span>
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] uppercase font-semibold text-[#dedcf2]">
                        {req.status}
                      </span>
                    </div>
                    <p className="text-[#b9b8d2]">Guest: {req.guest_name} ({req.guest_phone})</p>
                    {req.requested_date && <p className="text-[#dedcf2] font-semibold">Date: {req.requested_date}</p>}
                    <p className="text-[#8e8ea2]">{req.details}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Event Timeline */}
          <CallTimeline
            startedAt={call.started_at}
            endedAt={call.ended_at}
            direction={call.direction}
            phoneNumber={call.phone_number}
            status={call.status}
            endedReason={details?.ended_reason || null}
            durationSeconds={call.duration_seconds}
            requests={details?.requests}
            takeovers={details?.takeovers}
            notifications={details?.notifications}
          />

          {/* Conversation Transcript */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#b9b8d2]">
                <FileText className="size-3.5 text-[#8588bf]" /> Conversation Transcript
              </div>
              {loading && (
                <span className="flex items-center gap-1.5 text-xs text-[#8e8ea2]">
                  <LoaderCircle className="size-3.5 animate-spin" /> Syncing...
                </span>
              )}
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            <div className="rounded-2xl border border-white/10 bg-[#121216] p-4 max-h-[380px] overflow-y-auto space-y-3">
              {transcriptLines.length > 0 ? (
                transcriptLines.map((line, idx) => {
                  const isUser = line.toLowerCase().startsWith("user:") || line.toLowerCase().startsWith("caller:");
                  const cleanLine = line.replace(/^(user|caller|assistant|ai|bot):/i, "").trim();

                  return (
                    <div
                      key={idx}
                      className={`flex items-start gap-2.5 text-xs leading-relaxed ${
                        isUser ? "flex-row-reverse" : ""
                      }`}
                    >
                      <span
                        className={`grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                          isUser
                            ? "bg-[#8588bf] text-white"
                            : "bg-white/20 text-white"
                        }`}
                      >
                        {isUser ? <User className="size-3" /> : <Bot className="size-3" />}
                      </span>
                      <div
                        className={`max-w-[82%] rounded-2xl p-3 ${
                          isUser
                            ? "bg-white/[.12] border border-white/15 text-white rounded-tr-none"
                            : "bg-white/[.05] border border-white/10 text-gray-200 rounded-tl-none"
                        }`}
                      >
                        {cleanLine}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-8 text-center text-xs text-[#8e8ea2]">
                  No audio transcript recorded for this call.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 p-4 bg-white/[.02] flex justify-end">
          <button
            onClick={onClose}
            className="secondary-button text-xs py-2 px-5 bg-white text-[#1b1b1f] hover:bg-slate-200 border-0"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
