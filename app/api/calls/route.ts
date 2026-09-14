import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { outboundCallSchema } from "@/server/validation";
import { startOutboundCall } from "@/server/vapi/calls";

export const runtime = "nodejs";
export const maxDuration = 60;

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  const params = new URL(request.url).searchParams;
  const limit = Math.min(100, Math.max(1, Number(params.get("limit")) || 30));
  const result = await query(
    `SELECT id, caller_name, phone_number, direction, status, intent, summary, duration_seconds,
            started_at, ended_at, created_at, (control_url IS NOT NULL) AS can_take_over
     FROM calls WHERE organization_id = $1
     ORDER BY COALESCE(started_at, created_at) DESC, created_at DESC LIMIT $2`,
    [workspace.id, limit],
  );
  return json({ calls: result.rows });
});

export const POST = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const input = outboundCallSchema.parse(await body(request));
  return json({ call: await startOutboundCall(workspace.id, input) }, 201);
});
