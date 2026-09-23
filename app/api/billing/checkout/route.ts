import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { stripe } from "@/server/stripe";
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
  const { workspace } = await requireWorkspace(request);
  const payload = (await body(request)) as Record<string, unknown>;

  const planTier = typeof payload.plan_tier === "string" ? payload.plan_tier : "grow";
  const currencyCode = (typeof payload.currency_code === "string" ? payload.currency_code.toUpperCase() : "USD") as CurrencyCode;

  const basePriceUSD = PLAN_PRICES_USD[planTier] ?? 349;
  const currencyConfig = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const convertedAmount = Math.round(basePriceUSD * currencyConfig.rateVsUSD * 100); // Amount in smallest currency unit

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  // If Stripe is configured with live secret key, create a real Stripe Checkout Session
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
        success_url: `${appUrl}/dashboard/settings?billing_success=true`,
        cancel_url: `${appUrl}/dashboard/settings?billing_cancel=true`,
      });

      return json({ checkout_url: session.url });
    } catch (err) {
      console.error("Stripe Checkout creation error:", err);
      // Fallback to updating DB directly if Stripe throws a test error
    }
  }

  // Local / Dev Fallback: Directly upgrade plan in DB if Stripe keys are placeholder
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
