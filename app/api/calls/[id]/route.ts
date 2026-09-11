import { json, route } from "@/server/http";
import { query } from "@/server/db";
import { ApiError } from "@/server/errors";
import { requireWorkspace } from "@/server/session";
import { uuid } from "@/server/validation";

export const runtime = "nodejs";

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  const id = uuid.parse(new URL(request.url).pathname.split("/").at(-1));
  const result = await query(
    `SELECT id, caller_name, phone_number, direction, status, intent, summary, transcript,
            ended_reason, duration_seconds, started_at, ended_at, created_at,
            (control_url IS NOT NULL) AS can_take_over
     FROM calls WHERE id = $1 AND organization_id = $2`,
    [id, workspace.id],
  );
  if (!result.rows[0]) throw new ApiError(404, "Call not found.");
  return json({ call: result.rows[0] });
});
