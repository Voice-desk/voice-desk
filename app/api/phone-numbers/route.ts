import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { phoneNumberSchema } from "@/server/validation";
import { vapi, vapiServer } from "@/server/vapi/client";
import { ApiError } from "@/server/errors";

export const runtime = "nodejs";

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  const result = await query(
    `SELECT id, vapi_phone_number_id, number, label, status, created_at
     FROM phone_numbers WHERE organization_id = $1 ORDER BY created_at`,
    [workspace.id],
  );
  return json({ phone_numbers: result.rows });
});

export const POST = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const input = phoneNumberSchema.parse(await body(request));
  const existing = await query<{ organization_id: string }>(
    `SELECT organization_id FROM phone_numbers WHERE vapi_phone_number_id = $1`,
    [input.vapi_phone_number_id],
  );
  if (existing.rows[0] && existing.rows[0].organization_id !== workspace.id) throw new ApiError(409, "That Vapi phone number belongs to another workspace.", "phone_number_in_use");
  const receptionist = await query<{ vapi_assistant_id: string | null }>(
    `SELECT vapi_assistant_id FROM receptionists WHERE organization_id = $1`,
    [workspace.id],
  );
  const assistantId = receptionist.rows[0]?.vapi_assistant_id;
  if (!assistantId) throw new ApiError(409, "Publish the receptionist before connecting a phone number.", "assistant_required");
  await vapi(`/phone-number/${encodeURIComponent(input.vapi_phone_number_id)}`, "PATCH", {
    assistantId,
    server: vapiServer(),
  });
  const result = await query(
    `INSERT INTO phone_numbers (organization_id, vapi_phone_number_id, number, label, status)
     VALUES ($1,$2,$3,$4,'active')
     ON CONFLICT (vapi_phone_number_id) DO UPDATE SET
       number = EXCLUDED.number, label = EXCLUDED.label, status = 'active'
     RETURNING id, vapi_phone_number_id, number, label, status, created_at`,
    [workspace.id, input.vapi_phone_number_id, input.number, input.label],
  );
  return json({ phone_number: result.rows[0] }, 201);
});
