import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { query } from "./db";
import { ApiError } from "./errors";

export type Workspace = {
  id: string;
  name: string;
  slug: string;
  role: "owner" | "admin" | "staff";
  onboarding_complete: boolean;
};

export async function session() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requirePageSession() {
  const current = await session();
  if (!current) redirect("/login");
  return current;
}

export async function requireApiSession(request: Request) {
  const current = await auth.api.getSession({ headers: request.headers });
  if (!current) throw new ApiError(401, "Sign in to continue.", "unauthorized");
  return current;
}

export async function workspaceFor(userId: string): Promise<Workspace> {
  const result = await query<Workspace>(
    `SELECT o.id, o.name, o.slug, m.role, o.onboarding_complete
     FROM memberships m
     JOIN organizations o ON o.id = m.organization_id
     WHERE m.user_id = $1
     ORDER BY m.created_at ASC
     LIMIT 1`,
    [userId],
  );
  const workspace = result.rows[0];
  if (!workspace) throw new ApiError(409, "Your workspace is still being prepared. Please sign in again.", "workspace_missing");
  return workspace;
}

export async function requireWorkspace(request: Request) {
  const current = await requireApiSession(request);
  return { current, workspace: await workspaceFor(current.user.id) };
}
