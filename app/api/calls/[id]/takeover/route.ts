import { json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { ApiError } from "@/server/errors";
import { requireWorkspace } from "@/server/session";
import { uuid } from "@/server/validation";
import { transferLiveCall } from "@/server/vapi/control";

export const runtime = "nodejs";

export const POST = route(async request => {
  sameOrigin(request);
  const { current, workspace } = await requireWorkspace(request);
  const path = new URL(request.url).pathname.split("/");
  const id = uuid.parse(path[path.length - 2]);
  const result = await query<{ control_url: string | null; transfer_phone: string | null }>(
    `UPDATE calls c SET status = 'staff_takeover', updated_at = now()
     FROM receptionists r
     WHERE c.id = $1 AND c.organization_id = $2 AND r.organization_id = c.organization_id
       AND c.status IN ('in_progress', 'transfer_requested')
     RETURNING c.control_url, r.transfer_phone`,
    [id, workspace.id],
  );
  const call = result.rows[0];
  if (!call) throw new ApiError(404, "Call not found.");
  if (!call.control_url || !call.transfer_phone) {
    await query(`UPDATE calls SET status = 'in_progress', updated_at = now() WHERE id = $1`, [id]);
    if (!call.control_url) throw new ApiError(409, "Live control is not available for this call.", "control_unavailable");
    throw new ApiError(409, "Add a staff transfer phone before taking over.", "transfer_phone_required");
  }

  await query(
    `INSERT INTO takeover_events (call_id, user_id, mode, status) VALUES ($1, $2, 'transfer_to_phone', 'requested')`,
    [id, current.user.id],
  );
  try {
    await transferLiveCall(call.control_url, call.transfer_phone, "A team member is taking over. I’m connecting you now.");
    await query(`UPDATE takeover_events SET status = 'connected' WHERE call_id = $1 AND status = 'requested'`, [id]);
    return json({ status: "staff_takeover" });
  } catch (error) {
    await query(`UPDATE calls SET status = 'in_progress', updated_at = now() WHERE id = $1`, [id]);
    await query(`UPDATE takeover_events SET status = 'failed' WHERE call_id = $1 AND status = 'requested'`, [id]);
    throw error;
  }
});
