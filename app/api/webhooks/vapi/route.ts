import { body, json, route } from "@/server/http";
import { query } from "@/server/db";
import { ApiError } from "@/server/errors";
import { captureRequestSchema, isWithinHours } from "@/server/validation";
import { storeVapiCall } from "@/server/vapi/calls";
import { transferLiveCall } from "@/server/vapi/control";
import { asRecord, asText, authenticateVapi, eventKey, eventSchema, toolCalls } from "@/server/vapi/events";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type OrganizationRow = {
  id: string;
  timezone: string;
  transfer_phone: string | null;
  transfer_hours: Array<{ day: number; open: boolean; from: string; to: string }>;
};

async function organizationForCall(call: Record<string, unknown>): Promise<OrganizationRow> {
  const assistantId = asText(call.assistantId, 120);
  const phoneNumberId = asText(call.phoneNumberId, 120);
  const result = await query<OrganizationRow>(
    `SELECT o.id, o.timezone, r.transfer_phone, r.transfer_hours
     FROM organizations o
     JOIN receptionists r ON r.organization_id = o.id
     LEFT JOIN phone_numbers p ON p.organization_id = o.id
     WHERE ($1::text IS NOT NULL AND r.vapi_assistant_id = $1)
        OR ($2::text IS NOT NULL AND p.vapi_phone_number_id = $2)
     LIMIT 1`,
    [assistantId, phoneNumberId],
  );
  if (!result.rows[0]) throw new ApiError(404, "No workspace is connected to this Vapi call.", "workspace_not_found");
  return result.rows[0];
}

async function handleToolCalls(
  message: Record<string, unknown>,
  organization: OrganizationRow,
  storedCallId: string,
) {
  const call = asRecord(message.call);
  const monitor = asRecord(call.monitor);
  const controlUrl = asText(monitor.controlUrl, 2000);
  const results: Array<{ toolCallId: string; result: string }> = [];

  for (const tool of toolCalls(message)) {
    try {
      if (tool.name === "record_request") {
        const input = captureRequestSchema.parse(tool.parameters);
        await query(
          `INSERT INTO call_requests (organization_id, call_id, provider_tool_call_id, kind, guest_name, guest_phone, guest_email, details, requested_date, party_size)
           VALUES ($1,$2,$3,$4,$5,$6,NULLIF($7,''),$8,$9,$10)
           ON CONFLICT (call_id, provider_tool_call_id) DO NOTHING`,
          [organization.id, storedCallId, tool.id, input.kind, input.guest_name, input.guest_phone, input.guest_email || "",
            input.details, input.requested_date || null, input.party_size || null],
        );
        results.push({ toolCallId: tool.id, result: "The request was recorded successfully. Confirm that with the caller and continue helping." });
        continue;
      }

      if (tool.name === "request_staff_transfer") {
        if (!organization.transfer_phone) {
          results.push({ toolCallId: tool.id, result: "No staff transfer number is configured. Continue helping and record the caller's request." });
          continue;
        }
        if (!isWithinHours(organization.transfer_hours, organization.timezone)) {
          results.push({ toolCallId: tool.id, result: "Staff transfer hours are closed. Continue helping, record the request, and explain that staff are unavailable now." });
          continue;
        }
        if (!controlUrl) {
          results.push({ toolCallId: tool.id, result: "Live transfer is unavailable on this call. Continue helping and record the request." });
          continue;
        }
        await query(`UPDATE calls SET status = 'transfer_requested', updated_at = now() WHERE id = $1`, [storedCallId]);
        await transferLiveCall(controlUrl, organization.transfer_phone, "I’m connecting you with a team member now.");
        await query(`UPDATE calls SET status = 'transfer_attempted', updated_at = now() WHERE id = $1`, [storedCallId]);
        results.push({ toolCallId: tool.id, result: "The transfer has started." });
        continue;
      }

      results.push({ toolCallId: tool.id, result: "This tool is not available. Continue the conversation without it." });
    } catch (error) {
      results.push({
        toolCallId: tool.id,
        result: error instanceof Error
          ? `The action could not be completed: ${error.message.slice(0, 300)}. Do not claim it succeeded; continue helping.`
          : "The action could not be completed. Do not claim it succeeded; continue helping.",
      });
    }
  }
  return results;
}

export const POST = route(async request => {
  if (!authenticateVapi(request.headers.get("authorization"), process.env.VAPI_WEBHOOK_SECRET)) {
    throw new ApiError(401, "Invalid Vapi webhook credential.", "invalid_webhook_credential");
  }
  const event = eventSchema.parse(await body(request, 1024 * 1024));
  const message = event.message as Record<string, unknown>;
  const call = asRecord(message.call);
  const callId = asText(call.id, 120);
  if (!callId) throw new ApiError(400, "The Vapi call ID is missing.");
  const organization = await organizationForCall(call);
  const key = eventKey(callId, message);
  const reserved = await query<{ id: string }>(
    `INSERT INTO webhook_events (provider, event_key, event_type, payload)
     VALUES ('vapi', $1, $2, $3::jsonb)
     ON CONFLICT (provider, event_key) DO NOTHING RETURNING id`,
    [key, String(message.type), JSON.stringify(event)],
  );
  if (!reserved.rows[0]) return json({ received: true, duplicate: true });

  try {
    const stored = await storeVapiCall(organization.id, message);
    if (message.type === "tool-calls") {
      return json({ results: await handleToolCalls(message, organization, stored.id) });
    }
    if (message.type === "end-of-call-report") {
      await query(
        `INSERT INTO notification_jobs (organization_id, call_id, destination, payload)
         SELECT $1, $2, contact_email, $3::jsonb FROM organizations WHERE id = $1 AND email_notifications = true
         ON CONFLICT (call_id, channel, destination) WHERE call_id IS NOT NULL DO NOTHING`,
        [organization.id, stored.id, JSON.stringify({ type: "call_summary", callId: stored.id })],
      );
    }
    return json({ received: true });
  } catch (error) {
    await query(`DELETE FROM webhook_events WHERE provider = 'vapi' AND event_key = $1`, [key]);
    throw error;
  }
});
