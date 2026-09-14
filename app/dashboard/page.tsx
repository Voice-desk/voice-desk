import CallsClient, { type CallRow } from "@/components/dashboard/CallsClient";
import { query } from "@/server/db";
import { requirePageSession, workspaceFor } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function CallsPage() {
  const current = await requirePageSession();
  const workspace = await workspaceFor(current.user.id);
  const [calls, receptionist] = await Promise.all([
    query<CallRow>(`SELECT id, caller_name, phone_number, direction, status, intent, summary, duration_seconds,
      started_at, ended_at, created_at, (control_url IS NOT NULL) AS can_take_over
      FROM calls WHERE organization_id = $1
      ORDER BY COALESCE(started_at, created_at) DESC, created_at DESC LIMIT 50`, [workspace.id]),
    query<{ transfer_phone: string | null; outbound_ready: boolean }>(
      `SELECT r.transfer_phone,
              (r.vapi_assistant_id IS NOT NULL AND EXISTS (
                SELECT 1 FROM phone_numbers p
                WHERE p.organization_id = r.organization_id
                  AND p.status = 'active' AND p.vapi_phone_number_id IS NOT NULL
              )) AS outbound_ready
       FROM receptionists r WHERE r.organization_id = $1`,
      [workspace.id],
    ),
  ]);
  return <CallsClient initialCalls={calls.rows.map(row => ({ ...row, started_at: row.started_at ? String(row.started_at) : null, ended_at: row.ended_at ? String(row.ended_at) : null, created_at: String(row.created_at) }))} takeoverPhone={receptionist.rows[0]?.transfer_phone || null} outboundReady={Boolean(receptionist.rows[0]?.outbound_ready)} onboardingComplete={workspace.onboarding_complete} />;
}
