import "server-only";
import { ApiError, requireValue } from "../errors";

type VapiRecord = Record<string, unknown> & { id: string };

export async function vapi<T = VapiRecord>(path: string, method = "GET", payload?: unknown): Promise<T> {
  const key = requireValue(process.env.VAPI_PRIVATE_API_KEY, "Vapi");
  let response: Response;
  try {
    response = await fetch(`https://api.vapi.ai${path}`, {
      method,
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      ...(payload === undefined ? {} : { body: JSON.stringify(payload) }),
      signal: AbortSignal.timeout(20_000),
      cache: "no-store",
    });
  } catch { throw new ApiError(502, "The voice service is unavailable. Your saved settings are safe; please retry.", "voice_unavailable"); }
  if (!response.ok) {
    console.error("Vapi API rejected request", { method, status: response.status });
    throw new ApiError(502, response.status === 401 ? "The voice service credentials need to be checked." : "The voice service couldn't apply this change. Check your provider configuration and retry.", "voice_request_failed");
  }
  if (response.status === 204) return {} as T;
  return response.json() as Promise<T>;
}

export function vapiServer() {
  const appUrl = requireValue(process.env.NEXT_PUBLIC_APP_URL, "Application URL");
  if (!appUrl.startsWith("https://")) throw new ApiError(503, "Set a public HTTPS application URL before connecting the phone service.", "https_required");
  return { url: `${appUrl.replace(/\/$/, "")}/api/webhooks/vapi`, credentialId: requireValue(process.env.VAPI_SERVER_CREDENTIAL_ID, "Vapi webhook credential") };
}
