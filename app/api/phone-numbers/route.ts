import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { phoneNumberSchema } from "@/server/validation";
import { provisionPhoneNumber } from "@/server/phone-numbers";

export const runtime = "nodejs";
export const maxDuration = 60;

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  const result = await query(
    `SELECT id, twilio_phone_number_sid, vapi_phone_number_id, number, label, status, created_at
     FROM phone_numbers WHERE organization_id = $1 ORDER BY created_at`,
    [workspace.id],
  );
  return json({ phone_numbers: result.rows });
});

export const POST = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const input = phoneNumberSchema.parse(await body(request));
  const phoneNumber = await provisionPhoneNumber(workspace.id, input.twilio_phone_number_sid, input.label);
  return json({ phone_number: phoneNumber }, 201);
});
