import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { settingsSchema } from "@/server/validation";

export const runtime = "nodejs";

export const GET = route(async request => {
  const { current, workspace } = await requireWorkspace(request);
  const organization = await query<{ contact_email: string; email_notifications: boolean }>(`SELECT contact_email, email_notifications FROM organizations WHERE id = $1`, [workspace.id]);
  return json({
    settings: {
      full_name: current.user.name,
      notification_email: organization.rows[0]?.contact_email || current.user.email,
      email_notifications: organization.rows[0]?.email_notifications ?? true,
    },
  });
});

export const PUT = route(async request => {
  sameOrigin(request);
  const { current, workspace } = await requireWorkspace(request);
  const input = settingsSchema.parse(await body(request));
  await Promise.all([
    query(`UPDATE "user" SET name = $2, "updatedAt" = now() WHERE id = $1`, [current.user.id, input.full_name]),
    query(`UPDATE organizations SET contact_email = $2, email_notifications = $3, updated_at = now() WHERE id = $1`, [workspace.id, input.notification_email, input.email_notifications]),
  ]);
  return json({ settings: input });
});
