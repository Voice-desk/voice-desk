import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { z } from "zod";

export const runtime = "nodejs";
const inputSchema = z.object({ step: z.number().int().min(1).max(4), complete: z.boolean().optional() }).strict();

export const PUT = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const input = inputSchema.parse(await body(request));
  const result = await query(
    `UPDATE organizations SET onboarding_step = GREATEST(onboarding_step, $2),
       onboarding_complete = CASE WHEN $3::boolean THEN true ELSE onboarding_complete END,
       updated_at = now()
     WHERE id = $1 RETURNING onboarding_step, onboarding_complete`,
    [workspace.id, input.step, Boolean(input.complete)],
  );
  return json(result.rows[0]);
});
