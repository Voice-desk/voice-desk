"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  LoaderCircle,
  PhoneCall,
  PhoneIncoming,
  PhoneOutgoing,
  RefreshCw,
  ShieldAlert,
  User,
  X,
} from "lucide-react";
import type { CallRow } from "./CallsClient";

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
  requests?: Array<{
    id: string;
    kind: string;
    guest_name: string;
    guest_phone: string;
    details: string;
    status: string;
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

  // Parse transcript into turns if possible
  const transcriptLines = (details?.transcript || call.summary || "")
    .split("\n")
    .filter((line) => line.trim().length > 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm transition-opacity duration-300">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-label="Close modal overlay"
      />

      <div className="relative flex h-full w-full max-w-2xl flex-col bg-[#11121d] text-white shadow-2xl transition-transform duration-300 border-l border-white/10">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-white/10 p-6 bg-white/[.03]">
          <div className="flex items-center gap-3">
            <span
              className={`grid size-11 place-items-center rounded-2xl ${
                isLive
                  ? "bg-amber-500/20 text-amber-400 ring-2 ring-amber-500/30"
                  : call.direction === "outbound"
                  ? "bg-blue-500/20 text-blue-400"
                  : "bg-emerald-500/20 text-emerald-400"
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
                <h2 className="font-display text-xl font-bold">{call.caller_name}</h2>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#b9b8d2]">
                  {call.direction}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                    call.status === "completed"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : isLive
                      ? "bg-amber-500/20 text-amber-300 animate-pulse"
                      : isTransferred
                      ? "bg-purple-500/20 text-purple-300"
                      : "bg-white/10 text-gray-300"
                  }`}
                >
                  {call.status.replaceAll("_", " ")}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#b9b8d2] font-mono">{call.phone_number}</p>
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

        {/* Body content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Metadata Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[.04] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#8e8da8]">
                <Clock className="size-3.5 text-[#7073aa]" /> Duration
              </p>
              <p className="mt-1 font-display text-base font-bold text-white">
                {formatDuration(call.duration_seconds)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[.04] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#8e8da8]">
                <Calendar className="size-3.5 text-[#7073aa]" /> Time
              </p>
              <p className="mt-1 truncate font-display text-sm font-bold text-white">
                {formatDate(call.started_at || call.created_at)}
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1 rounded-2xl border border-white/10 bg-white/[.04] p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#8e8da8]">
                <ArrowLeftRight className="size-3.5 text-[#7073aa]" /> Handled By
              </p>
              <p className="mt-1 font-display text-sm font-bold text-emerald-400 flex items-center gap-1">
                <Bot className="size-4" /> AI Receptionist
              </p>
            </div>
          </div>

          {/* AI Intent & Summary */}
          <div className="rounded-2xl border border-white/10 bg-white/[.04] p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#aaa9cd]">
              <CheckCircle2 className="size-4 text-[#7073aa]" /> AI Call Summary
            </div>
            {call.intent && (
              <div className="inline-block rounded-xl bg-[#7073aa]/20 border border-[#7073aa]/30 px-3 py-1 text-xs font-medium text-indigo-200">
                Intent: {call.intent}
              </div>
            )}
            <p className="text-sm leading-relaxed text-[#d1d0e6]">
              {call.summary || "No summary available for this call."}
            </p>
          </div>

          {/* Captured Tool Actions / Requests */}
          {details?.requests && details.requests.length > 0 && (
            <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
                <ShieldAlert className="size-4 text-indigo-400" /> Captured Request Details
              </div>
              <div className="space-y-2">
                {details.requests.map((req) => (
                  <div key={req.id} className="rounded-xl bg-white/[.06] p-3 text-xs text-indigo-100 space-y-1">
                    <div className="flex justify-between font-bold">
                      <span className="capitalize text-indigo-300">{req.kind} request</span>
                      <span className="uppercase text-[10px] bg-indigo-500/30 px-2 py-0.5 rounded">{req.status}</span>
                    </div>
                    <p>Guest: {req.guest_name} ({req.guest_phone})</p>
                    <p className="text-white/80">{req.details}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Call Transcript */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#aaa9cd]">
                <FileText className="size-4 text-[#7073aa]" /> Conversation Transcript
              </div>
              {loading && (
                <span className="flex items-center gap-1.5 text-xs text-[#8e8da8]">
                  <LoaderCircle className="size-3.5 animate-spin" /> Syncing transcript...
                </span>
              )}
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            <div className="rounded-2xl border border-white/10 bg-[#0c0d14] p-4 max-h-[380px] overflow-y-auto space-y-3">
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
                            ? "bg-blue-600 text-white"
                            : "bg-[#7073aa] text-white"
                        }`}
                      >
                        {isUser ? <User className="size-3" /> : <Bot className="size-3" />}
                      </span>
                      <div
                        className={`max-w-[82%] rounded-2xl p-3 ${
                          isUser
                            ? "bg-blue-600/20 border border-blue-500/30 text-blue-100 rounded-tr-none"
                            : "bg-white/[.07] border border-white/10 text-gray-200 rounded-tl-none"
                        }`}
                      >
                        {cleanLine}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-8 text-center text-xs text-[#73757f]">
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
            className="secondary-button text-xs py-2 px-4"
          >
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
