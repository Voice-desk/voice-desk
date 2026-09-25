import "server-only";
import crypto from "crypto";

export const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || "";

export function isPaystackConfigured(): boolean {
  return Boolean(
    PAYSTACK_SECRET_KEY &&
      !PAYSTACK_SECRET_KEY.includes("replace") &&
      PAYSTACK_SECRET_KEY.startsWith("sk_")
  );
}

export function verifyPaystackSignature(rawBody: string, signature: string | null): boolean {
  if (!PAYSTACK_SECRET_KEY || !signature) return false;
  try {
    const hash = crypto
      .createHmac("sha512", PAYSTACK_SECRET_KEY)
      .update(rawBody)
      .digest("hex");
    return hash === signature;
  } catch {
    return false;
  }
}

export type InitializePaystackParams = {
  email: string;
  amount: number; // in smallest currency unit (e.g. kobo / cents)
  currency: string;
  reference: string;
  callback_url: string;
  metadata: Record<string, unknown>;
};

export type PaystackInitResponse = {
  status: boolean;
  message: string;
  data?: {
    authorization_url: string;
    access_code: string;
    reference: string;
  };
};

export async function initializePaystackTransaction(
  params: InitializePaystackParams
): Promise<PaystackInitResponse> {
  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  const data = (await response.json()) as PaystackInitResponse;
  return data;
}
