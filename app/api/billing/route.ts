import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";

export const runtime = "nodejs";

type PlanTier = "trial" | "starter" | "grow" | "scale" | "agency";

const PLAN_SPECS: Record<PlanTier, { name: string; priceUSD: number; minutes: number; overageUSD: number }> = {
  trial: { name: "30-Day Free Trial", priceUSD: 0, minutes: 100, overageUSD: 0.36 },
  starter: { name: "Starter", priceUSD: 99, minutes: 250, overageUSD: 0.36 },
  grow: { name: "Grow (Popular)", priceUSD: 349, minutes: 1000, overageUSD: 0.19 },
  scale: { name: "Scale Custom", priceUSD: 799, minutes: 2500, overageUSD: 0.12 },
  agency: { name: "Agency / Reseller", priceUSD: 349, minutes: 5000, overageUSD: 0.10 },
};

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);

  const [orgRes, usageRes] = await Promise.all([
    query<{
      plan_tier: PlanTier;
      trial_ends_at: string;
      used_minutes: number;
      extra_phone_numbers: number;
      extra_workspaces: number;
      active_addons: string[];
      currency_code: string;
    }>(
      `SELECT COALESCE(plan_tier, 'trial') as plan_tier,
              COALESCE(trial_ends_at, now() + interval '30 days') as trial_ends_at,
              COALESCE(used_minutes, 0) as used_minutes,
              COALESCE(extra_phone_numbers, 0) as extra_phone_numbers,
              COALESCE(extra_workspaces, 0) as extra_workspaces,
              COALESCE(active_addons, '[]'::jsonb) as active_addons,
              COALESCE(currency_code, 'USD') as currency_code
       FROM organizations WHERE id = $1`,
      [workspace.id],
    ),
    query<{ total_seconds: number }>(
      `SELECT COALESCE(SUM(duration_seconds), 0)::int as total_seconds
       FROM calls WHERE organization_id = $1`,
      [workspace.id],
    ),
  ]);

  const org = orgRes.rows[0];
  const totalMinutes = Math.max(org.used_minutes, Math.ceil((usageRes.rows[0]?.total_seconds || 0) / 60));
  const planTier = (org.plan_tier in PLAN_SPECS ? org.plan_tier : "trial") as PlanTier;
  const spec = PLAN_SPECS[planTier];

  const overageMinutes = Math.max(0, totalMinutes - spec.minutes);
  const estimatedOverageUSD = Math.round(overageMinutes * spec.overageUSD * 100) / 100;

  return json({
    billing: {
      plan_tier: planTier,
      plan_name: spec.name,
      base_price_usd: spec.priceUSD,
      included_minutes: spec.minutes,
      overage_rate_usd: spec.overageUSD,
      used_minutes: totalMinutes,
      overage_minutes: overageMinutes,
      estimated_overage_usd: estimatedOverageUSD,
      trial_ends_at: org.trial_ends_at,
      extra_phone_numbers: org.extra_phone_numbers,
      extra_workspaces: org.extra_workspaces,
      active_addons: Array.isArray(org.active_addons) ? org.active_addons : [],
      currency_code: org.currency_code,
    },
  });
});

export const PUT = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const raw = (await body(request)) as Record<string, unknown>;

  const plan_tier = typeof raw.plan_tier === "string" ? raw.plan_tier : undefined;
  const extra_phone_numbers = typeof raw.extra_phone_numbers === "number" ? Math.max(0, raw.extra_phone_numbers) : undefined;
  const extra_workspaces = typeof raw.extra_workspaces === "number" ? Math.max(0, raw.extra_workspaces) : undefined;
  const active_addons = Array.isArray(raw.active_addons) ? raw.active_addons : undefined;
  const currency_code = typeof raw.currency_code === "string" ? raw.currency_code.toUpperCase() : undefined;

  const result = await query(
    `UPDATE organizations SET
       plan_tier = COALESCE($2, plan_tier),
       extra_phone_numbers = COALESCE($3, extra_phone_numbers),
       extra_workspaces = COALESCE($4, extra_workspaces),
       active_addons = COALESCE($5::jsonb, active_addons),
       currency_code = COALESCE($6, currency_code),
       updated_at = now()
     WHERE id = $1
     RETURNING plan_tier, trial_ends_at, used_minutes, extra_phone_numbers, extra_workspaces, active_addons, currency_code`,
    [workspace.id, plan_tier, extra_phone_numbers, extra_workspaces,
      active_addons ? JSON.stringify(active_addons) : null, currency_code],
  );

  return json({ billing: result.rows[0] });
});
