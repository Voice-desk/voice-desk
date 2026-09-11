import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { ApiError } from "@/server/errors";
import { requireWorkspace } from "@/server/session";
import { knowledgeSchema, uuid } from "@/server/validation";

export const runtime = "nodejs";

export const PUT = route(async (request: Request) => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const id = uuid.parse(new URL(request.url).pathname.split("/").at(-1));
  const input = knowledgeSchema.parse(await body(request));
  const result = await query(
    `UPDATE knowledge_entries SET title = $3, content = $4, category = $5, is_published = $6, updated_at = now()
     WHERE id = $1 AND organization_id = $2
     RETURNING id, title, content, category, is_published, created_at, updated_at`,
    [id, workspace.id, input.title, input.content, input.category, input.is_published],
  );
  if (!result.rows[0]) throw new ApiError(404, "Knowledge entry not found.");
  await query(`UPDATE receptionists SET status = 'draft', updated_at = now() WHERE organization_id = $1`, [workspace.id]);
  return json({ entry: result.rows[0] });
});

export const DELETE = route(async (request: Request) => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const id = uuid.parse(new URL(request.url).pathname.split("/").at(-1));
  const result = await query(`DELETE FROM knowledge_entries WHERE id = $1 AND organization_id = $2 RETURNING id`, [id, workspace.id]);
  if (!result.rows[0]) throw new ApiError(404, "Knowledge entry not found.");
  await query(`UPDATE receptionists SET status = 'draft', updated_at = now() WHERE organization_id = $1`, [workspace.id]);
  return json({ deleted: true });
});
