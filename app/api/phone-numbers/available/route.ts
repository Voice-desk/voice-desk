import { json, route } from "@/server/http";
import { availablePhoneNumbers } from "@/server/phone-numbers";
import { requireWorkspace } from "@/server/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);
  return json({ phone_numbers: await availablePhoneNumbers(workspace.id) });
});
