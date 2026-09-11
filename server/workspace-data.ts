import "server-only";
import { query } from "./db";
import { ApiError } from "./errors";

export async function businessContext(organizationId: string) {
  const [business, receptionist, knowledge] = await Promise.all([
    query(`SELECT id, name, business_type, address, country, timezone, contact_email,
                  description, services, policies, opening_hours, onboarding_step, onboarding_complete
           FROM organizations WHERE id = $1`, [organizationId]),
    query(`SELECT id, name, language, voice_id, greeting_message, transfer_phone,
                  transfer_hours, recording_enabled, vapi_assistant_id, status, last_sync_error
           FROM receptionists WHERE organization_id = $1`, [organizationId]),
    query(`SELECT id, title, content, category
           FROM knowledge_entries
           WHERE organization_id = $1 AND is_published = true
           ORDER BY category, title`, [organizationId]),
  ]);
  if (!business.rows[0] || !receptionist.rows[0]) throw new ApiError(404, "Workspace configuration was not found.");
  return { business: business.rows[0], receptionist: receptionist.rows[0], knowledge: knowledge.rows };
}

export function readableKnowledge(entries: Array<Record<string, unknown>>) {
  if (!entries.length) return "No extra knowledge entries have been published yet.";
  return entries.map(entry => `### ${entry.title}\n${entry.content}`).join("\n\n").slice(0, 30_000);
}
