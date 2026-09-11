import OnboardingClient from "@/components/OnboardingClient";
import { query } from "@/server/db";
import { requirePageSession, workspaceFor } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function OnboardingPage() {
  const current = await requirePageSession(); const workspace = await workspaceFor(current.user.id);
  const [business, receptionist] = await Promise.all([
    query(`SELECT name, business_type, address, country, timezone, contact_email, description, opening_hours, services, policies, onboarding_step FROM organizations WHERE id = $1`, [workspace.id]),
    query(`SELECT name, greeting_message, language, voice_id, transfer_phone, transfer_hours, recording_enabled FROM receptionists WHERE organization_id = $1`, [workspace.id]),
  ]);
  return <OnboardingClient business={business.rows[0] as never} receptionist={receptionist.rows[0] as never} startStep={Number(business.rows[0]?.onboarding_step || 1)} />;
}
