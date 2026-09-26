import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { buildReceptionistReply, OrgSummary, RecSummary, KnowledgeEntry } from "@/server/receptionist";

export const runtime = "nodejs";

export const POST = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const rawBody = (await body(request)) as Record<string, unknown>;
  const userMsg = typeof rawBody.message === "string" ? rawBody.message.trim() : "";
  const simulateAfterHours = typeof rawBody.simulateAfterHours === "boolean" ? rawBody.simulateAfterHours : undefined;
  const conversationContext = typeof rawBody.conversationContext === "object" && rawBody.conversationContext !== null
    ? rawBody.conversationContext as { last_topic?: string; booking_stage?: string }
    : undefined;

  if (!userMsg) {
    return json({ error: "Message is required." }, 400);
  }

  const [orgRes, recRes, kbRes] = await Promise.all([
    query<OrgSummary>(
      `SELECT name, business_type, description, services, policies, opening_hours, COALESCE(timezone, 'UTC') as timezone
       FROM organizations WHERE id = $1`,
      [workspace.id],
    ),
    query<RecSummary>(
      `SELECT name, greeting_message, after_hours_enabled, after_hours_greeting, after_hours_behavior
       FROM receptionists WHERE organization_id = $1`,
      [workspace.id],
    ),
    query<KnowledgeEntry>(
      `SELECT id, title, content, category FROM knowledge_entries
       WHERE organization_id = $1 AND is_published = true`,
      [workspace.id],
    ),
  ]);

  const org = orgRes.rows[0];
  const rec = recRes.rows[0];
  const kbEntries = kbRes.rows;

  if (!org || !rec) {
    return json({ error: "Receptionist setup is incomplete. Add your business details first." }, 400);
  }

  return json(buildReceptionistReply({ message: userMsg, simulateAfterHours, org, rec, kbEntries, conversationContext }));
});
