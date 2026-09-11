import { json, route, sameOrigin } from "@/server/http";
import { requireWorkspace } from "@/server/session";
import { syncAssistant } from "@/server/vapi/assistant";

export const runtime = "nodejs";

export const POST = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const assistant = await syncAssistant(workspace.id);
  return json({ assistant: { id: assistant.id }, status: "active" });
});
