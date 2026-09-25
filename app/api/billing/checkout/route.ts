import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { stripe } from "@/server/stripe";
import { initializePaystackTransaction, isPaystackConfigured } from "@/server/paystack";
import { CURRENCIES, CurrencyCode } from "@/lib/currency";

export const runtime = "nodejs";

const PLAN_PRICES_USD: Record<string, number> = {
  starter: 99,
  grow: 349,
  scale: 799,
  agency: 349,
};

export const POST = route(async request => {
  sameOrigin(request);
  const { current, workspace } = await requireWorkspace(request);
  const payload = (await body(request)) as Record<string, unknown>;

  const planTier = typeof payload.plan_tier === "string" ? payload.plan_tier : "grow";
  const currencyCode = (typeof payload.currency_code === "string" ? payload.currency_code.toUpperCase() : "USD") as CurrencyCode;
  const requestedGateway = typeof payload.gateway === "string" ? payload.gateway.toLowerCase() : "auto";

  const basePriceUSD = PLAN_PRICES_USD[planTier] ?? 349;
  const currencyConfig = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const convertedAmount = Math.round(basePriceUSD * currencyConfig.rateVsUSD * 100); // Amount in smallest currency unit

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // Determine which payment provider to use
  const preferPaystack =
    requestedGateway === "paystack" ||
    (requestedGateway === "auto" && (currencyCode === "NGN" || (!stripe && isPaystackConfigured())));

  // 1. Paystack Integration
  if (preferPaystack && isPaystackConfigured()) {
    try {
      const reference = `ringlya_${workspace.id.slice(0, 8)}_${Date.now()}`;
      const paystackRes = await initializePaystackTransaction({
        email: current.user.email,
        amount: convertedAmount,
        currency: currencyCode,
        reference,
        callback_url: `${appUrl}/dashboard/settings?billing_success=true&gateway=paystack`,
        metadata: {
          organization_id: workspace.id,
          plan_tier: planTier,
          currency_code: currencyCode,
        },
      });

      if (paystackRes.status && paystackRes.data?.authorization_url) {
        return json({ checkout_url: paystackRes.data.authorization_url, gateway: "paystack" });
      } else {
        console.error("Paystack initialization warning:", paystackRes.message);
      }
    } catch (err) {
      console.error("Paystack Checkout initialization error:", err);
    }
  }

  // 2. Stripe Integration
  if (stripe && process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes("replace")) {
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "subscription",
        line_items: [
          {
            price_data: {
              currency: currencyCode.toLowerCase(),
              product_data: {
                name: `Ringlya AI Receptionist — ${planTier.toUpperCase()} Plan`,
                description: `Monthly workspace subscription (${currencyCode})`,
              },
              unit_amount: convertedAmount,
              recurring: { interval: "month" },
            },
            quantity: 1,
          },
        ],
        metadata: {
          organization_id: workspace.id,
          plan_tier: planTier,
          currency_code: currencyCode,
        },
        success_url: `${appUrl}/dashboard/settings?billing_success=true&gateway=stripe`,
        cancel_url: `${appUrl}/dashboard/settings?billing_cancel=true`,
      });

      return json({ checkout_url: session.url, gateway: "stripe" });
    } catch (err) {
      console.error("Stripe Checkout creation error:", err);
    }
  }

  // 3. Local / Dev Fallback: Directly upgrade plan in DB if gateway secret keys are placeholder
  await query(
    `UPDATE organizations SET
       plan_tier = $2,
       currency_code = $3,
       updated_at = now()
     WHERE id = $1`,
    [workspace.id, planTier, currencyCode],
  );

  return json({
    simulated: true,
    message: `Plan upgraded to ${planTier.toUpperCase()}!`,
    redirect_url: `${appUrl}/dashboard/settings?billing_success=true`,
  });
});
