import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Bot,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Frown,
  Meh,
  PhoneCall,
  Smile,
  Sparkles,
  Tag,
  User,
} from "lucide-react";
import { notFound } from "next/navigation";
import { query } from "@/server/db";
import { requirePageSession, workspaceFor } from "@/server/session";
import CallAudioPlayer from "@/components/dashboard/CallAudioPlayer";
import CallTimeline from "@/components/dashboard/CallTimeline";

export const dynamic = "force-dynamic";

function deriveSentiment(summary: string | null, transcript: string | null, endedReason: string | null): "positive" | "negative" | "neutral" {
  const text = `${summary || ""} ${transcript || ""} ${endedReason || ""}`.toLowerCase();
  if (/frustrated|angry|upset|error|failed|complaint|bad|terrible|annoyed|disappointed/.test(text)) {
    return "negative";
  }
  if (/thank|great|helpful|excellent|confirmed|booked|perfect|happy|awesome|satisfied|glad/.test(text)) {
    return "positive";
  }
  return "neutral";
}

export default async function CallDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const current = await requirePageSession();
  const workspace = await workspaceFor(current.user.id);
  const { id } = await params;

  const [callRes, requestsRes, takeoversRes, notificationsRes] = await Promise.all([
    query<{
      id: string;
      caller_name: string;
      phone_number: string;
      direction: string;
      status: string;
      intent: string | null;
      summary: string | null;
      transcript: string | null;
      ended_reason: string | null;
      duration_seconds: number | null;
      listen_url: string | null;
      started_at: string | null;
      ended_at: string | null;
      created_at: string;
    }>(
      `SELECT id, caller_name, phone_number, direction, status, intent, summary, transcript,
              ended_reason, duration_seconds, listen_url, started_at, ended_at, created_at
       FROM calls WHERE id = $1 AND organization_id = $2`,
      [id, workspace.id],
    ),
    query<{
      id: string;
      kind: string;
      guest_name: string;
      guest_phone: string;
      details: string;
      requested_date: string | null;
      status: string;
      created_at: string;
    }>(
      `SELECT id, kind, guest_name, guest_phone, details, requested_date, status, created_at
       FROM call_requests WHERE call_id = $1 AND organization_id = $2 ORDER BY created_at ASC`,
      [id, workspace.id],
    ),
    query<{
      id: string;
      mode: string;
      status: string;
      created_at: string;
    }>(
      `SELECT id, mode, status, created_at FROM takeover_events WHERE call_id = $1 ORDER BY created_at ASC`,
      [id],
    ),
    query<{
      id: string;
      channel: string;
      destination: string;
      status: string;
      created_at: string;
    }>(
      `SELECT id, channel, destination, status, created_at FROM notification_jobs WHERE call_id = $1 ORDER BY created_at ASC`,
      [id],
    ),
  ]);

  const call = callRes.rows[0];
  if (!call) notFound();

  const requests = requestsRes.rows;
  const takeovers = takeoversRes.rows;
  const notifications = notificationsRes.rows;

  const sentiment = deriveSentiment(call.summary, call.transcript, call.ended_reason);
  const isBooked = requests.some((r) => r.kind === "booking" || ["captured", "confirmed", "completed"].includes(r.status));

  const transcriptLines = (call.transcript || "")
    .split("\n")
    .filter((line) => line.trim().length > 0);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-[#62646e] hover:text-[#11121d]">
        <ArrowLeft className="size-4" /> Back to Call History
      </Link>

      <div className="page-heading">
        <div>
          <p className="eyebrow">Call Details</p>
          <h1>{call.caller_name}</h1>
          <p className="font-mono text-sm">{call.phone_number}</p>
        </div>
        <span className="status-pill capitalize">{call.status.replaceAll("_", " ")}</span>
      </div>

      {call.listen_url && <CallAudioPlayer src={call.listen_url} />}

      {/* Feature Tags Bar */}
      <div className="panel space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#656773]">
          <Tag className="size-4 text-[#7073aa]" /> Classification & Outcomes
        </div>
        <div className="flex flex-wrap gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-xs font-semibold text-indigo-700">
            <Sparkles className="size-3.5 text-indigo-600" />
            Intent: {call.intent || "General Inquiry"}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              sentiment === "positive"
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : sentiment === "negative"
                ? "bg-rose-50 border-rose-200 text-rose-700"
                : "bg-blue-50 border-blue-200 text-blue-700"
            }`}
          >
            {sentiment === "positive" && <Smile className="size-3.5" />}
            {sentiment === "negative" && <Frown className="size-3.5" />}
            {sentiment === "neutral" && <Meh className="size-3.5" />}
            Sentiment: <span className="capitalize">{sentiment}</span>
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              isBooked
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-gray-100 border-gray-200 text-gray-600"
            }`}
          >
            <Calendar className="size-3.5" />
            {isBooked ? "Calendar Booked" : "Not Booked"}
          </span>

          {call.ended_reason && (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-purple-50 border border-purple-200 px-3 py-1.5 text-xs font-semibold text-purple-700">
              <AlertCircle className="size-3.5 text-purple-600" />
              Reason: {call.ended_reason}
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column: Summary & Event Timeline */}
        <div className="space-y-6">
          <section className="panel">
            <div className="section-title">
              <span>
                <PhoneCall className="size-5" />
              </span>
              <div>
                <h2>AI Call Summary</h2>
                <p>
                  {call.duration_seconds
                    ? `${Math.floor(Number(call.duration_seconds) / 60)}m ${Number(call.duration_seconds) % 60}s`
                    : "Duration pending"}
                </p>
              </div>
            </div>
            <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-[#62646e]">
              {call.summary || "No summary was produced for this call."}
            </p>
          </section>

          <section className="panel">
            <CallTimeline
              startedAt={call.started_at}
              endedAt={call.ended_at}
              direction={call.direction}
              phoneNumber={call.phone_number}
              status={call.status}
              endedReason={call.ended_reason}
              durationSeconds={call.duration_seconds}
              requests={requests}
              takeovers={takeovers}
              notifications={notifications}
            />
          </section>
        </div>

        {/* Right Column: Transcript */}
        <section className="panel">
          <div className="section-title">
            <span>
              <FileText className="size-5" />
            </span>
            <div>
              <h2>Conversation Transcript</h2>
              <p>Speaker turns & conversation flow</p>
            </div>
          </div>

          <div className="mt-6 max-h-[620px] overflow-y-auto space-y-3 pr-1">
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
                          ? "bg-blue-50 border border-blue-200 text-blue-900 rounded-tr-none"
                          : "bg-slate-100 border border-slate-200 text-slate-800 rounded-tl-none"
                      }`}
                    >
                      {cleanLine}
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="mt-6 whitespace-pre-wrap text-sm leading-7 text-[#62646e]">
                {call.transcript || "The transcript is not available yet."}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
