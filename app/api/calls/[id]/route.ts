import { json, route } from "@/server/http";
import { query } from "@/server/db";
import { ApiError } from "@/server/errors";
import { requireWorkspace } from "@/server/session";
import { uuid } from "@/server/validation";

export const runtime = "nodejs";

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

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  const id = uuid.parse(new URL(request.url).pathname.split("/").at(-1));

  const [callResult, requestsResult, takeoversResult, notificationsResult] = await Promise.all([
    query(
      `SELECT id, caller_name, phone_number, direction, status, intent, summary, transcript,
              ended_reason, duration_seconds, listen_url, started_at, ended_at, created_at,
              (control_url IS NOT NULL) AS can_take_over
       FROM calls WHERE id = $1 AND organization_id = $2`,
      [id, workspace.id],
    ),
    query(
      `SELECT id, kind, guest_name, guest_phone, guest_email, details, requested_date, party_size, status, created_at
       FROM call_requests WHERE call_id = $1 AND organization_id = $2
       ORDER BY created_at ASC`,
      [id, workspace.id],
    ),
    query(
      `SELECT id, mode, status, created_at FROM takeover_events WHERE call_id = $1
       ORDER BY created_at ASC`,
      [id],
    ),
    query(
      `SELECT id, channel, destination, status, created_at FROM notification_jobs WHERE call_id = $1
       ORDER BY created_at ASC`,
      [id],
    ),
  ]);

  const call = callResult.rows[0];
  if (!call) throw new ApiError(404, "Call not found.");

  const requests = requestsResult.rows;
  const takeovers = takeoversResult.rows;
  const notifications = notificationsResult.rows;

  const isBooked = requests.some(r => r.kind === "booking" || ["captured", "confirmed", "completed"].includes(r.status));
  const sentiment = deriveSentiment(call.summary, call.transcript, call.ended_reason);

  return json({
    call: {
      ...call,
      sentiment,
      is_booked: isBooked,
      requests,
      takeovers,
      notifications,
    },
  });
});
