import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { receptionistSchema } from "@/server/validation";

export const runtime = "nodejs";

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  const result = await query(
    `SELECT r.name, r.greeting_message, r.language, r.voice_id, r.transfer_phone,
            CASE WHEN jsonb_array_length(r.transfer_hours) = 7 THEN r.transfer_hours ELSE o.opening_hours END AS transfer_hours,
            r.recording_enabled, r.after_hours_enabled, r.after_hours_greeting, r.after_hours_behavior,
            r.vapi_assistant_id, r.status, r.last_sync_error
     FROM receptionists r JOIN organizations o ON o.id = r.organization_id
     WHERE r.organization_id = $1`,
    [workspace.id],
  );
  return json({ receptionist: result.rows[0] });
});

export const PUT = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const input = receptionistSchema.parse(await body(request));
  const result = await query(
    `UPDATE receptionists SET name = $2, greeting_message = $3, language = $4, voice_id = $5,
       transfer_phone = NULLIF($6, ''), transfer_hours = $7::jsonb, recording_enabled = $8,
       after_hours_enabled = $9, after_hours_greeting = $10, after_hours_behavior = $11,
       status = 'draft', last_sync_error = NULL, updated_at = now()
     WHERE organization_id = $1
     RETURNING name, greeting_message, language, voice_id, transfer_phone, transfer_hours,
               recording_enabled, after_hours_enabled, after_hours_greeting, after_hours_behavior,
               vapi_assistant_id, status, last_sync_error`,
    [workspace.id, input.name, input.greeting_message, input.language, input.voice_id,
      input.transfer_phone, JSON.stringify(input.transfer_hours), input.recording_enabled,
      input.after_hours_enabled, input.after_hours_greeting, input.after_hours_behavior],
  );
  return json({ receptionist: result.rows[0] });
});
