import "server-only";
import { query } from "../db";
import { ApiError } from "../errors";
import { asRecord, asText, callUpdate } from "./events";
import { vapi } from "./client";

type VapiCall = Record<string, unknown> & { id: string };

export async function storeVapiCall(
  organizationId: string,
  message: Record<string, unknown>,
) {
  const call = asRecord(message.call);
  const vapiCallId = asText(call.id, 120);
  if (!vapiCallId) throw new ApiError(400, "The Vapi call ID is missing.");
  const monitor = asRecord(call.monitor);
  const update = callUpdate(message);
  const result = await query<{ id: string }>(
    `INSERT INTO calls (
       organization_id, vapi_call_id, caller_name, phone_number, direction, status, summary,
       transcript, ended_reason, duration_seconds, event_rank, control_url, listen_url, started_at, ended_at
     ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
     ON CONFLICT (vapi_call_id) DO UPDATE SET
       caller_name = CASE WHEN EXCLUDED.caller_name = 'Unknown guest' THEN calls.caller_name ELSE EXCLUDED.caller_name END,
       phone_number = CASE WHEN EXCLUDED.phone_number = 'Withheld' THEN calls.phone_number ELSE EXCLUDED.phone_number END,
       status = CASE WHEN EXCLUDED.event_rank >= calls.event_rank THEN EXCLUDED.status ELSE calls.status END,
       summary = COALESCE(EXCLUDED.summary, calls.summary), transcript = COALESCE(EXCLUDED.transcript, calls.transcript),
       ended_reason = COALESCE(EXCLUDED.ended_reason, calls.ended_reason),
       duration_seconds = COALESCE(EXCLUDED.duration_seconds, calls.duration_seconds),
       event_rank = GREATEST(calls.event_rank, EXCLUDED.event_rank),
       control_url = COALESCE(EXCLUDED.control_url, calls.control_url), listen_url = COALESCE(EXCLUDED.listen_url, calls.listen_url),
       started_at = COALESCE(EXCLUDED.started_at, calls.started_at), ended_at = COALESCE(EXCLUDED.ended_at, calls.ended_at),
       updated_at = now()
     RETURNING id`,
    [organizationId, vapiCallId, update.caller_name, update.phone_number, update.direction, update.status,
      update.summary, update.transcript, update.ended_reason, update.duration_seconds, update.event_rank,
      asText(monitor.controlUrl, 2000), asText(monitor.listenUrl, 2000), update.started_at, update.ended_at],
  );
  return { id: result.rows[0].id, vapiCallId, update };
}

export async function syncVapiCallHistory(organizationId: string) {
  const [receptionist, phoneNumbers] = await Promise.all([
    query<{ vapi_assistant_id: string | null }>(
      `SELECT vapi_assistant_id FROM receptionists WHERE organization_id = $1`,
      [organizationId],
    ),
    query<{ vapi_phone_number_id: string | null }>(
      `SELECT vapi_phone_number_id FROM phone_numbers WHERE organization_id = $1`,
      [organizationId],
    ),
  ]);
  const assistantId = receptionist.rows[0]?.vapi_assistant_id || null;
  const phoneNumberIds = phoneNumbers.rows
    .map(row => row.vapi_phone_number_id)
    .filter((id): id is string => Boolean(id));
  const filters = [
    ...(assistantId ? [{ assistantId }] : []),
    ...phoneNumberIds.map(phoneNumberId => ({ phoneNumberId })),
  ];
  if (!filters.length) return { found: 0, synced: 0 };

  const batches = await Promise.all(filters.map(async filter => {
    const params = new URLSearchParams({ ...filter, limit: "100" });
    return vapi<VapiCall[]>(`/call?${params.toString()}`);
  }));
  const calls = new Map<string, VapiCall>();
  for (const call of batches.flat()) {
    if (!call?.id) continue;
    const belongsToWorkspace = call.assistantId === assistantId || phoneNumberIds.includes(String(call.phoneNumberId || ""));
    if (belongsToWorkspace) calls.set(call.id, call);
  }

  await Promise.all([...calls.values()].map(call => storeVapiCall(organizationId, {
    type: call.status === "ended" || Boolean(call.endedAt) ? "end-of-call-report" : "status-update",
    call,
  })));
  return { found: calls.size, synced: calls.size };
}
