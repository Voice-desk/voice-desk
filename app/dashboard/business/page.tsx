import BusinessClient from "@/components/dashboard/BusinessClient";
import { query } from "@/server/db";
import { requirePageSession, workspaceFor } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function BusinessPage() {
  const current = await requirePageSession(); const workspace = await workspaceFor(current.user.id);
  const [business, entries] = await Promise.all([
    query(`SELECT name, business_type, address, country, timezone, contact_email, description, opening_hours, services, policies FROM organizations WHERE id = $1`, [workspace.id]),
    query(`SELECT id, title, content, category, is_published FROM knowledge_entries WHERE organization_id = $1 ORDER BY updated_at DESC`, [workspace.id]),
  ]);
  return <BusinessClient initial={business.rows[0] as never} initialEntries={entries.rows as never} />;
}
