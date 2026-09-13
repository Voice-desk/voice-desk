import { json, route, sameOrigin } from "@/server/http";
import { requireWorkspace } from "@/server/session";
import { syncVapiCallHistory } from "@/server/vapi/calls";

export const runtime = "nodejs";

export const POST = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const result = await syncVapiCallHistory(workspace.id);
  return json(result);
});
