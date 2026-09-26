import ReceptionistClient from "@/components/dashboard/ReceptionistClient";
import { query } from "@/server/db";
import { requirePageSession, workspaceFor } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function ReceptionistPage() {
  const current = await requirePageSession();
  const workspace = await workspaceFor(current.user.id);
  const result = await query(`SELECT r.name, r.greeting_message, r.language, r.voice_id, r.transfer_phone,
    CASE WHEN jsonb_array_length(r.transfer_hours) = 7 THEN r.transfer_hours ELSE o.opening_hours END AS transfer_hours,
    r.recording_enabled, r.after_hours_enabled, r.after_hours_greeting, r.after_hours_behavior,
    r.status, r.last_sync_error
    FROM receptionists r JOIN organizations o ON o.id = r.organization_id
    WHERE r.organization_id = $1`, [workspace.id]);
  return <ReceptionistClient initial={result.rows[0] as never} />;
}
