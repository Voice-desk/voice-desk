import "server-only";
import { ApiError } from "../errors";

function verifiedControlUrl(value: string) {
  let url: URL;
  try { url = new URL(value); } catch { throw new ApiError(409, "Live call control is unavailable for this call.", "control_unavailable"); }
  if (url.protocol !== "https:" || !(url.hostname === "vapi.ai" || url.hostname.endsWith(".vapi.ai")) || !url.pathname.endsWith("/control")) {
    throw new ApiError(409, "The live call control address is invalid.", "invalid_control_url");
  }
  return url;
}

export async function transferLiveCall(controlUrl: string, phone: string, content: string) {
  const response = await fetch(verifiedControlUrl(controlUrl), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "transfer", destination: { type: "number", number: phone }, content }),
    signal: AbortSignal.timeout(12_000),
    cache: "no-store",
  });
  if (!response.ok) throw new ApiError(502, "The call could not be transferred. The receptionist is still connected.", "transfer_failed");
}
