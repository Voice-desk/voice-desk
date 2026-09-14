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
    accountSid: requireValue(process.env.TWILIO_ACCOUNT_SID, "Twilio Account SID"),
    authToken: requireValue(process.env.TWILIO_AUTH_TOKEN, "Twilio Auth Token"),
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
    throw new ApiError(502, "Twilio is unavailable right now. Please retry.", "twilio_unavailable");
  }
  if (!response.ok) {
    console.error("Twilio API rejected request", { status: response.status });
    throw new ApiError(
      502,
      response.status === 401
        ? "The Twilio account credentials need to be checked."
        : "Twilio could not load the phone-number inventory. Please retry.",
      "twilio_request_failed",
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
    throw new ApiError(409, "That Twilio number cannot receive voice calls.", "voice_not_supported");
  }
  return number;
}
