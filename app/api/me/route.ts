import { json, route } from "@/server/http";
import { requireWorkspace } from "@/server/session";

export const runtime = "nodejs";

export const GET = route(async request => {
  const { current, workspace } = await requireWorkspace(request);
  return json({
    user: { id: current.user.id, name: current.user.name, email: current.user.email, image: current.user.image },
    workspace,
  });
});
