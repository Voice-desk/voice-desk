import "server-only";
import { query } from "../db";
import { ApiError } from "../errors";
import { asRecord, asText, callUpdate } from "./events";
import { vapi } from "./client";

type VapiCall = Record<string, unknown> & { id: string };

type OutboundCallInput = {
  customer_name: string;
  customer_number: string;
  purpose: string;
};

function positiveLimit(value: string | undefined, fallback: number, maximum: number) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? Math.min(parsed, maximum) : fallback;
}

export async function startOutboundCall(organizationId: string, input: OutboundCallInput) {
  const [configuration, usage] = await Promise.all([
    query<{ business_name: string; receptionist_name: string; vapi_assistant_id: string | null; vapi_phone_number_id: string | null }>(
      `SELECT o.name AS business_name, r.name AS receptionist_name, r.vapi_assistant_id,
              p.vapi_phone_number_id
       FROM organizations o
       JOIN receptionists r ON r.organization_id = o.id
       LEFT JOIN LATERAL (
         SELECT vapi_phone_number_id FROM phone_numbers
         WHERE organization_id = o.id AND status = 'active' AND vapi_phone_number_id IS NOT NULL
         ORDER BY created_at DESC LIMIT 1
       ) p ON true
       WHERE o.id = $1`,
      [organizationId],
    ),
    query<{ minute_count: number; day_count: number }>(
      `SELECT
         COUNT(*) FILTER (WHERE created_at >= now() - interval '1 minute')::int AS minute_count,
         COUNT(*) FILTER (WHERE created_at >= now() - interval '24 hours')::int AS day_count
       FROM calls WHERE organization_id = $1 AND direction = 'outbound'`,
      [organizationId],
    ),
  ]);

  const setup = configuration.rows[0];
  if (!setup?.vapi_assistant_id) throw new ApiError(409, "Publish your receptionist before making an outbound call.", "assistant_required");
  if (!setup.vapi_phone_number_id) throw new ApiError(409, "Connect an active phone number before making an outbound call.", "phone_number_required");

  const perMinute = positiveLimit(process.env.OUTBOUND_CALLS_PER_MINUTE, 3, 30);
  const perDay = positiveLimit(process.env.OUTBOUND_CALLS_PER_DAY, 50, 10_000);
  if ((usage.rows[0]?.minute_count ?? 0) >= perMinute) throw new ApiError(429, "Too many calls were started. Wait a minute and retry.", "outbound_rate_limit");
  if ((usage.rows[0]?.day_count ?? 0) >= perDay) throw new ApiError(429, "This workspace has reached its daily outbound-call limit.", "outbound_daily_limit");

  const recipient = input.customer_name || "there";
  const firstMessage = `Hello ${recipient}, this is ${setup.receptionist_name} calling from ${setup.business_name}. I'm calling about ${input.purpose}. Is now a good time to talk?`.slice(0, 1500);
  const customer = {
    number: input.customer_number,
    ...(input.customer_name ? { name: input.customer_name } : {}),
  };
  const call = await vapi<VapiCall>("/call", "POST", {
    assistantId: setup.vapi_assistant_id,
    phoneNumberId: setup.vapi_phone_number_id,
    customer,
    name: `Ringlya · ${input.customer_name || input.customer_number}`.slice(0, 40),
    assistantOverrides: {
      firstMessage,
      firstMessageMode: "assistant-speaks-first",
    },
  });
  const normalizedCall: VapiCall = {
    ...call,
    type: call.type || "outboundPhoneCall",
    customer: call.customer || customer,
  };
  const stored = await storeVapiCall(organizationId, { type: "status-update", call: normalizedCall });
  await query(`UPDATE calls SET intent = $2 WHERE id = $1`, [stored.id, input.purpose]);
  return {
    id: stored.id,
    vapi_call_id: call.id,
    status: stored.update.status,
    customer_name: stored.update.caller_name,
    customer_number: stored.update.phone_number,
  };
}

export async function storeVapiCall(
  organizationId: string,
  message: Record<string, unknown>,
) {
  const call = asRecord(message.call);
  const vapiCallId = asText(call.id, 120);
  if (!vapiCallId) throw new ApiError(400, "The call service did not return a call ID.");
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
