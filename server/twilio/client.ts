import "server-only";
import { ApiError, requireValue } from "../errors";

export type TwilioIncomingPhoneNumber = {
  sid: string;
  account_sid: string;
  phone_number: string;
  friendly_name: string;
  capabilities?: { voice?: boolean; sms?: boolean; mms?: boolean; fax?: boolean };
};

function credentials() {
  return {
    accountSid: requireValue(process.env.TWILIO_ACCOUNT_SID, "Phone-number service"),
    authToken: requireValue(process.env.TWILIO_AUTH_TOKEN, "Phone-number service"),
  };
}

async function twilio<T>(path: string): Promise<T> {
  const { accountSid, authToken } = credentials();
  let response: Response;
  try {
    response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(accountSid)}${path}`, {
      headers: { Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}` },
      signal: AbortSignal.timeout(20_000),
      cache: "no-store",
    });
  } catch {
    throw new ApiError(502, "The phone-number service is unavailable right now. Please retry.", "phone_service_unavailable");
  }
  if (!response.ok) {
    console.error("Phone-number provider rejected request", { status: response.status });
    throw new ApiError(
      502,
      response.status === 401
        ? "The phone-number service needs attention. Please contact support."
        : "Phone numbers could not be loaded. Please retry.",
      "phone_service_request_failed",
    );
  }
  return response.json() as Promise<T>;
}

export function twilioCredentials() {
  return credentials();
}

export async function listOwnedVoiceNumbers() {
  const result = await twilio<{ incoming_phone_numbers?: TwilioIncomingPhoneNumber[] }>(
    "/IncomingPhoneNumbers.json?PageSize=1000",
  );
  return (result.incoming_phone_numbers ?? []).filter(item => item.capabilities?.voice !== false);
}

export async function getOwnedVoiceNumber(sid: string) {
  const number = await twilio<TwilioIncomingPhoneNumber>(`/IncomingPhoneNumbers/${encodeURIComponent(sid)}.json`);
  if (number.capabilities?.voice === false) {
    throw new ApiError(409, "That phone number cannot receive voice calls.", "voice_not_supported");
  }
  return number;
}
