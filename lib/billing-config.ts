export type BillingPlanId = "starter" | "growth" | "enterprise";

export interface BillingPlan {
  id: BillingPlanId;
  name: string;
  price: number;
  stripeLookupKey: string;
  includedMinutes: number | null;
  overageRate: number;
  lines: string;
  popular?: boolean;
}

export const BILLING_PLANS: readonly BillingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 18,
    stripeLookupKey: "voicedesk_starter_monthly",
    includedMinutes: 500,
    overageRate: 0.08,
    lines: "1 Dedicated Line",
  },
  {
    id: "growth",
    name: "Growth",
    price: 28,
    stripeLookupKey: "voicedesk_growth_monthly",
    includedMinutes: 1500,
    overageRate: 0.06,
    lines: "3 Dedicated Lines",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 40,
    stripeLookupKey: "voicedesk_enterprise_monthly",
    includedMinutes: null,
    overageRate: 0.04,
    lines: "Custom Lines",
  },
];

export const getBillingPlan = (id: BillingPlanId) =>
  BILLING_PLANS.find((plan) => plan.id === id) ?? BILLING_PLANS[1];