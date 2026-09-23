import { NextResponse } from "next/server";
import { query } from "@/server/db";
import { stripe } from "@/server/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const bodyText = await request.text();
  const signature = request.headers.get("stripe-signature");

  let event: import("stripe").Stripe.Event;

  if (stripe && signature && process.env.STRIPE_WEBHOOK_SECRET) {
    try {
      event = stripe.webhooks.constructEvent(bodyText, signature, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      console.error("Stripe Webhook signature verification failed:", err);
      return NextResponse.json({ error: "Invalid Stripe webhook signature" }, { status: 400 });
    }
  } else {
    // Development fallback if raw JSON event is posted
    try {
      event = JSON.parse(bodyText);
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
    }
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as import("stripe").Stripe.Checkout.Session;
      const orgId = session.metadata?.organization_id;
      const planTier = session.metadata?.plan_tier || "grow";
      const currencyCode = session.metadata?.currency_code || "USD";

      if (orgId) {
        await query(
          `UPDATE organizations SET
             plan_tier = $2,
             currency_code = $3,
             updated_at = now()
           WHERE id = $1`,
          [orgId, planTier, currencyCode],
        );
        console.log(`Stripe Webhook: Updated organization ${orgId} to plan ${planTier} (${currencyCode})`);
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Stripe Webhook handler error:", err);
    return NextResponse.json({ error: "Webhook processing error" }, { status: 500 });
  }
}
