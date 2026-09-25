BEGIN;

ALTER TABLE organizations
  ADD COLUMN IF NOT EXISTS plan_tier varchar(30) NOT NULL DEFAULT 'trial',
  ADD COLUMN IF NOT EXISTS trial_ends_at timestamptz NOT NULL DEFAULT (now() + interval '30 days'),
  ADD COLUMN IF NOT EXISTS used_minutes integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS extra_phone_numbers integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS extra_workspaces integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS active_addons jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS currency_code varchar(10) NOT NULL DEFAULT 'USD';

COMMIT;
