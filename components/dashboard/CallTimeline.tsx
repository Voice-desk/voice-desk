"use client";

import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  PhoneCall,
  PhoneForwarded,
} from "lucide-react";

export type TimelineEvent = {
  id: string;
  type: "started" | "transfer" | "request" | "notification" | "ended";
  title: string;
  description: string;
  time: string;
  badge?: string;
  status?: "success" | "warning" | "error" | "info";
};

type CallTimelineProps = {
  startedAt: string | null;
  endedAt: string | null;
  direction: string;
  phoneNumber: string;
  status: string;
  endedReason: string | null;
  durationSeconds: number | null;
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

function formatEventTime(dateStr: string | null | undefined) {
  if (!dateStr) return "";
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

export default function CallTimeline({
  startedAt,
  endedAt,
  direction,
  phoneNumber,
  status,
  endedReason,
  durationSeconds,
  requests = [],
  takeovers = [],
  notifications = [],
}: CallTimelineProps) {
  const events: TimelineEvent[] = [];

  // 1. Call Started
  events.push({
    id: "started",
    type: "started",
    title: `Call Started (${direction})`,
    description: `Incoming call connected from ${phoneNumber}`,
    time: formatEventTime(startedAt),
    status: "info",
  });

  // 2. Staff Transfers / Takeovers
  takeovers.forEach((takeover) => {
    events.push({
      id: takeover.id,
      type: "transfer",
      title: "Staff Takeover Attempted",
      description: `Call transferred via ${takeover.mode.replaceAll("_", " ")}`,
      time: formatEventTime(takeover.created_at),
      badge: takeover.status,
      status: takeover.status === "connected" ? "success" : "warning",
    });
  });

  if (["transfer_requested", "transfer_attempted", "transferred", "staff_takeover"].includes(status) && !takeovers.length) {
    events.push({
      id: "transfer-status",
      type: "transfer",
      title: "Staff Transfer Triggered",
      description: "Call forwarded to designated staff phone line",
      time: formatEventTime(startedAt),
      badge: status.replaceAll("_", " "),
      status: "warning",
    });
  }

  // 3. Requests / Booking Events
  requests.forEach((req) => {
    const isBooking = req.kind === "booking";
    events.push({
      id: req.id,
      type: "request",
      title: isBooking ? "Calendar Booking Captured" : `${req.kind.toUpperCase()} Request Recorded`,
      description: `${req.guest_name} (${req.guest_phone}): ${req.details}${req.requested_date ? ` · Date: ${req.requested_date}` : ""}`,
      time: formatEventTime(req.created_at || startedAt),
      badge: req.status,
      status: "success",
    });
  });

  // 4. Notifications (SMS / Email)
  notifications.forEach((notif) => {
    events.push({
      id: notif.id,
      type: "notification",
      title: `${notif.channel.toUpperCase()} Summary Notification`,
      description: `Sent call summary to ${notif.destination}`,
      time: formatEventTime(notif.created_at),
      badge: notif.status,
      status: notif.status === "sent" ? "success" : "info",
    });
  });

  // 5. Call Ended
  const durationText = durationSeconds !== null ? `Duration: ${Math.floor(durationSeconds / 60)}m ${durationSeconds % 60}s` : "";
  events.push({
    id: "ended",
    type: "ended",
    title: status === "completed" ? "Call Successfully Completed" : `Call Ended (${status.replaceAll("_", " ")})`,
    description: [durationText, endedReason ? `Reason: ${endedReason}` : null].filter(Boolean).join(" · ") || "Call session ended",
    time: formatEventTime(endedAt),
    status: status === "completed" ? "success" : status === "failed" ? "error" : "info",
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#b9b8d2]">
        <Clock className="size-3.5 text-[#8588bf]" /> Call Event Timeline
      </div>

      <div className="relative pl-6 space-y-3.5 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
        {events.map((evt) => (
          <div key={evt.id} className="relative flex items-start gap-3 group">
            {/* Dot Icon */}
            <span
              className={`absolute -left-6 top-0.5 grid size-5 place-items-center rounded-full text-[10px] ring-4 ring-[#18181c] ${
                evt.type === "started"
                  ? "bg-white/20 text-white"
                  : evt.type === "transfer"
                  ? "bg-[#8588bf] text-white"
                  : evt.type === "request"
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : evt.type === "notification"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                  : evt.status === "error"
                  ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                  : "bg-white/20 text-white"
              }`}
            >
              {evt.type === "started" && <PhoneCall className="size-2.5" />}
              {evt.type === "transfer" && <PhoneForwarded className="size-2.5" />}
              {evt.type === "request" && <Calendar className="size-2.5" />}
              {evt.type === "notification" && <Mail className="size-2.5" />}
              {evt.type === "ended" && <CheckCircle2 className="size-2.5" />}
            </span>

            {/* Event Card */}
            <div className="flex-1 rounded-xl border border-white/10 bg-white/[.03] p-3 text-xs space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-white flex items-center gap-1.5">
                  {evt.title}
                </span>
                {evt.time && <span className="font-mono text-[10px] text-[#8e8ea2]">{evt.time}</span>}
              </div>
              <p className="text-[#b9b8d2] leading-relaxed">{evt.description}</p>
              {evt.badge && (
                <span className="inline-block rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#dedcf2] uppercase">
                  {evt.badge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
