import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { knowledgeSchema } from "@/server/validation";

export const runtime = "nodejs";

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  const result = await query(
    `SELECT id, title, content, category, is_published, created_at, updated_at
     FROM knowledge_entries WHERE organization_id = $1 ORDER BY updated_at DESC`,
    [workspace.id],
  );
  return json({ entries: result.rows });
});

export const POST = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const input = knowledgeSchema.parse(await body(request));
  const result = await query(
    `INSERT INTO knowledge_entries (organization_id, title, content, category, is_published)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, title, content, category, is_published, created_at, updated_at`,
    [workspace.id, input.title, input.content, input.category, input.is_published],
  );
  await query(`UPDATE receptionists SET status = 'draft', updated_at = now() WHERE organization_id = $1`, [workspace.id]);
  return json({ entry: result.rows[0] }, 201);
});
