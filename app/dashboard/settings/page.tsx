import SettingsClient from "@/components/dashboard/SettingsClient";
import { query } from "@/server/db";
import { requirePageSession, workspaceFor } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const current = await requirePageSession(); const workspace = await workspaceFor(current.user.id);
  const [organization, numbers] = await Promise.all([
    query<{ contact_email: string; email_notifications: boolean }>(`SELECT contact_email, email_notifications FROM organizations WHERE id = $1`, [workspace.id]),
    query(`SELECT id, twilio_phone_number_sid, vapi_phone_number_id, number, label, status FROM phone_numbers WHERE organization_id = $1 ORDER BY created_at DESC`, [workspace.id]),
  ]);
  return <SettingsClient initial={{ full_name: current.user.name, notification_email: organization.rows[0]?.contact_email || current.user.email, email_notifications: organization.rows[0]?.email_notifications ?? true }} initialNumbers={numbers.rows as never} />;
}
