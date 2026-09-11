import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { businessSchema } from "@/server/validation";

export const runtime = "nodejs";

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  const result = await query(
    `SELECT name, business_type, address, country, timezone, contact_email, description,
            opening_hours, services, policies, onboarding_step, onboarding_complete
     FROM organizations WHERE id = $1`,
    [workspace.id],
  );
  return json({ business: result.rows[0] });
});

export const PUT = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const input = businessSchema.parse(await body(request));
  const result = await query(
    `UPDATE organizations SET name = $2, business_type = $3, address = $4, country = $5,
       timezone = $6, contact_email = $7, description = $8, opening_hours = $9::jsonb,
       services = $10, policies = $11, updated_at = now()
     WHERE id = $1
     RETURNING name, business_type, address, country, timezone, contact_email, description,
               opening_hours, services, policies, onboarding_step, onboarding_complete`,
    [workspace.id, input.name, input.business_type, input.address, input.country, input.timezone,
      input.contact_email, input.description, JSON.stringify(input.opening_hours), input.services, input.policies],
  );
  await query(
    `UPDATE receptionists
     SET status = 'draft',
         transfer_hours = $2::jsonb,
         updated_at = now()
     WHERE organization_id = $1`,
    [workspace.id, JSON.stringify(input.opening_hours)],
  );
  return json({ business: result.rows[0] });
});
