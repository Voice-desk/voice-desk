BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Better Auth core tables. Names and casing match the Better Auth defaults.
CREATE TABLE IF NOT EXISTS "user" (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  "emailVerified" boolean NOT NULL DEFAULT false,
  image text,
  "businessName" text,
  role text NOT NULL DEFAULT 'owner' CHECK (role IN ('owner', 'admin', 'staff')),
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS session (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "expiresAt" timestamptz NOT NULL,
  token text NOT NULL UNIQUE,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now(),
  "ipAddress" text,
  "userAgent" text,
  "userId" uuid NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS session_user_id_idx ON session ("userId");

CREATE TABLE IF NOT EXISTS account (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "accountId" text NOT NULL,
  "providerId" text NOT NULL,
  "userId" uuid NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  "accessToken" text,
  "refreshToken" text,
  "idToken" text,
  "accessTokenExpiresAt" timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  scope text,
  password text,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now(),
  UNIQUE ("providerId", "accountId")
);

CREATE INDEX IF NOT EXISTS account_user_id_idx ON account ("userId");

CREATE TABLE IF NOT EXISTS verification (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  identifier text NOT NULL,
  value text NOT NULL,
  "expiresAt" timestamptz NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS verification_identifier_idx ON verification (identifier);

CREATE TABLE IF NOT EXISTS organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(100) NOT NULL,
  slug varchar(120) NOT NULL UNIQUE,
  business_type varchar(32) NOT NULL DEFAULT 'other',
  address text NOT NULL DEFAULT '',
  country char(2),
  timezone varchar(80),
  contact_email varchar(254) NOT NULL,
  email_notifications boolean NOT NULL DEFAULT true,
  description text NOT NULL DEFAULT '',
  services text NOT NULL DEFAULT '',
  policies text NOT NULL DEFAULT '',
  opening_hours jsonb NOT NULL DEFAULT '[{"day":0,"open":false,"from":"09:00","to":"17:00"},{"day":1,"open":false,"from":"09:00","to":"17:00"},{"day":2,"open":false,"from":"09:00","to":"17:00"},{"day":3,"open":false,"from":"09:00","to":"17:00"},{"day":4,"open":false,"from":"09:00","to":"17:00"},{"day":5,"open":false,"from":"09:00","to":"17:00"},{"day":6,"open":false,"from":"09:00","to":"17:00"}]'::jsonb,
  onboarding_step smallint NOT NULL DEFAULT 1 CHECK (onboarding_step BETWEEN 1 AND 4),
  onboarding_complete boolean NOT NULL DEFAULT false,
  plan_tier varchar(30) NOT NULL DEFAULT 'trial',
  trial_ends_at timestamptz NOT NULL DEFAULT (now() + interval '30 days'),
  used_minutes integer NOT NULL DEFAULT 0,
  extra_phone_numbers integer NOT NULL DEFAULT 0,
  extra_workspaces integer NOT NULL DEFAULT 0,
  active_addons jsonb NOT NULL DEFAULT '[]'::jsonb,
  currency_code varchar(10) NOT NULL DEFAULT 'USD',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Safe to rerun against databases created before monetization migration.
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS plan_tier varchar(30) NOT NULL DEFAULT 'trial';
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS trial_ends_at timestamptz NOT NULL DEFAULT (now() + interval '30 days');
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS used_minutes integer NOT NULL DEFAULT 0;
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS extra_phone_numbers integer NOT NULL DEFAULT 0;
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS extra_workspaces integer NOT NULL DEFAULT 0;
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS active_addons jsonb NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE organizations ADD COLUMN IF NOT EXISTS currency_code varchar(10) NOT NULL DEFAULT 'USD';

CREATE TABLE IF NOT EXISTS memberships (
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
  role varchar(20) NOT NULL DEFAULT 'staff' CHECK (role IN ('owner', 'admin', 'staff')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (organization_id, user_id)
);

CREATE INDEX IF NOT EXISTS memberships_user_id_idx ON memberships (user_id);

CREATE TABLE IF NOT EXISTS receptionists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL UNIQUE REFERENCES organizations(id) ON DELETE CASCADE,
  name varchar(80) NOT NULL DEFAULT 'Rina',
  language varchar(30) NOT NULL DEFAULT 'en',
  voice_id varchar(100) NOT NULL DEFAULT 'Elliot',
  greeting_message varchar(1500) NOT NULL DEFAULT 'Hello, thanks for calling. How can I help you today?',
  transfer_phone varchar(20),
  transfer_hours jsonb NOT NULL DEFAULT '[]'::jsonb,
  recording_enabled boolean NOT NULL DEFAULT false,
  after_hours_enabled boolean NOT NULL DEFAULT false,
  after_hours_greeting text NOT NULL DEFAULT 'Thank you for calling after business hours. Our office is currently closed, but I can record your message or urgent request.',
  after_hours_behavior varchar(40) NOT NULL DEFAULT 'record_message' CHECK (after_hours_behavior IN ('record_message', 'disallow_transfer', 'emergency_only')),
  vapi_assistant_id varchar(100) UNIQUE,
  status varchar(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'syncing', 'active', 'error')),
  last_sync_error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS phone_numbers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  twilio_phone_number_sid varchar(34),
  vapi_phone_number_id varchar(100) UNIQUE,
  number varchar(20) NOT NULL,
  label varchar(80) NOT NULL DEFAULT 'Main line',
  status varchar(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'inactive', 'error')),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Safe to rerun against databases created before Twilio inventory provisioning.
ALTER TABLE phone_numbers ADD COLUMN IF NOT EXISTS twilio_phone_number_sid varchar(34);
ALTER TABLE phone_numbers ALTER COLUMN vapi_phone_number_id DROP NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS phone_numbers_twilio_sid_key
  ON phone_numbers (twilio_phone_number_sid);
CREATE INDEX IF NOT EXISTS phone_numbers_org_idx
  ON phone_numbers (organization_id, created_at DESC);

ALTER TABLE receptionists ALTER COLUMN voice_id SET DEFAULT 'Elliot';

CREATE TABLE IF NOT EXISTS knowledge_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  title varchar(200) NOT NULL,
  content varchar(5000) NOT NULL,
  category varchar(40) NOT NULL DEFAULT 'General',
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS knowledge_org_idx ON knowledge_entries (organization_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS calls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  vapi_call_id varchar(120) NOT NULL UNIQUE,
  caller_name varchar(120) NOT NULL DEFAULT 'Unknown caller',
  phone_number varchar(40) NOT NULL DEFAULT 'Withheld',
  direction varchar(12) NOT NULL DEFAULT 'inbound' CHECK (direction IN ('inbound', 'outbound')),
  status varchar(30) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'missed', 'failed', 'transfer_requested', 'transfer_attempted', 'transferred', 'staff_takeover')),
  intent varchar(160),
  summary text,
  transcript text,
  ended_reason varchar(200),
  duration_seconds integer CHECK (duration_seconds IS NULL OR duration_seconds >= 0),
  event_rank smallint NOT NULL DEFAULT 0,
  control_url text,
  listen_url text,
  started_at timestamptz,
  ended_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS calls_org_started_idx ON calls (organization_id, started_at DESC);
CREATE INDEX IF NOT EXISTS calls_live_idx ON calls (organization_id, status) WHERE status IN ('in_progress', 'transfer_requested', 'staff_takeover');

CREATE TABLE IF NOT EXISTS call_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  call_id uuid NOT NULL REFERENCES calls(id) ON DELETE CASCADE,
  provider_tool_call_id varchar(200) NOT NULL,
  kind varchar(20) NOT NULL CHECK (kind IN ('booking', 'service', 'callback')),
  guest_name varchar(120) NOT NULL,
  guest_phone varchar(20) NOT NULL,
  guest_email varchar(254),
  details varchar(5000) NOT NULL,
  requested_date varchar(200),
  party_size integer,
  status varchar(20) NOT NULL DEFAULT 'captured' CHECK (status IN ('captured', 'confirmed', 'completed', 'cancelled', 'failed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS call_requests_org_idx ON call_requests (organization_id, created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS call_requests_provider_tool_idx ON call_requests (call_id, provider_tool_call_id);

CREATE TABLE IF NOT EXISTS takeover_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  call_id uuid NOT NULL REFERENCES calls(id) ON DELETE CASCADE,
  user_id uuid REFERENCES "user"(id) ON DELETE SET NULL,
  mode varchar(24) NOT NULL CHECK (mode IN ('transfer_to_phone', 'browser')),
  status varchar(20) NOT NULL CHECK (status IN ('requested', 'connected', 'failed', 'ended')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS webhook_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider varchar(30) NOT NULL,
  event_key char(64) NOT NULL,
  event_type varchar(100) NOT NULL,
  payload jsonb NOT NULL,
  processed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, event_key)
);

CREATE TABLE IF NOT EXISTS notification_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  call_id uuid REFERENCES calls(id) ON DELETE CASCADE,
  channel varchar(16) NOT NULL DEFAULT 'email' CHECK (channel IN ('email', 'sms', 'webhook')),
  destination text NOT NULL,
  payload jsonb NOT NULL,
  status varchar(16) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sending', 'sent', 'failed')),
  attempts smallint NOT NULL DEFAULT 0,
  next_attempt_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS notification_jobs_call_channel_idx
  ON notification_jobs (call_id, channel, destination) WHERE call_id IS NOT NULL;

COMMIT;
