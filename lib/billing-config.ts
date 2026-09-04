export type BillingPlanId = "starter" | "growth" | "enterprise";

export const BILLING_PLANS = [
  {
    id: "starter" as const,
    name: "Starter",
    price: 18,
    stripeLookupKey: "voicedesk_starter_monthly",
    includedMinutes: 500,
    overageRate: 0.08,
    lines: "1 Dedicated Line",
  },
  {
    id: "growth" as const,
    name: "Growth",
    price: 28,
    stripeLookupKey: "voicedesk_growth_monthly",
    includedMinutes: 1500,
    overageRate: 0.06,
    lines: "3 Dedicated Lines",
  },
  {
    id: "enterprise" as const,
    name: "Enterprise",
    price: 40,
    stripeLookupKey: "voicedesk_enterprise_monthly",
    includedMinutes: null,
    overageRate: 0.04,
    lines: "Custom Lines",
  },
] as const;

export const getBillingPlan = (id: BillingPlanId) =>
  BILLING_PLANS.find((plan) => plan.id === id) ?? BILLING_PLANS[1];