import { NextResponse } from "next/server";
import { query } from "@/server/db";
import { isPaystackConfigured, verifyPaystackSignature } from "@/server/paystack";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const bodyText = await request.text();
  const signature = request.headers.get("x-paystack-signature");

  if (isPaystackConfigured()) {
    const isValid = verifyPaystackSignature(bodyText, signature);
    if (!isValid) {
      console.error("Paystack Webhook signature verification failed.");
      return NextResponse.json({ error: "Invalid Paystack webhook signature" }, { status: 400 });
    }
  }

  try {
    const payload = JSON.parse(bodyText);
    const eventType = payload.event;

    if (eventType === "charge.success") {
      const data = payload.data || {};
      const metadata = data.metadata || {};
      const orgId = metadata.organization_id;
      const planTier = metadata.plan_tier || "grow";
      const currencyCode = metadata.currency_code || "NGN";

      if (orgId) {
        await query(
          `UPDATE organizations SET
             plan_tier = $2,
             currency_code = $3,
             updated_at = now()
           WHERE id = $1`,
          [orgId, planTier, currencyCode],
        );
        console.log(`Paystack Webhook: Upgraded organization ${orgId} to plan ${planTier} (${currencyCode})`);
      }
    }

    return NextResponse.json({ status: true, message: "Webhook processed successfully" });
  } catch (err) {
    console.error("Paystack Webhook handler error:", err);
    return NextResponse.json({ error: "Webhook processing error" }, { status: 500 });
  }
}
