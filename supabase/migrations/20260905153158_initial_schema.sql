-- ==============================================================================
-- VOICE DESK AI — ENTERPRISE MULTI-TENANT SUPABASE DATABASE SCHEMA & RLS
-- ==============================================================================
-- Complete production schema including Auth Triggers, Multi-Tenant Isolation, 
-- Core Entities, Call Logs, Reservations, Receptionists, RLS Policies & Sample Seed.
-- ==============================================================================

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. PROFILES TABLE (Extends Supabase Auth users)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  organization_name TEXT DEFAULT 'Grand Meridian Resort & Spa',
  role TEXT DEFAULT 'owner' CHECK (role IN ('owner', 'admin', 'staff', 'receptionist', 'manager', 'frontdesk', 'it', 'other')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 2. ORGANIZATIONS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  location TEXT DEFAULT 'Miami, FL',
  timezone TEXT DEFAULT 'America/New_York',
  pms_type TEXT DEFAULT 'Oracle Opera PMS 24.1',
  pms_integration_status TEXT DEFAULT 'connected' CHECK (pms_integration_status IN ('connected', 'disconnected', 'syncing')),
  sip_lines_active INT DEFAULT 4,
  plan_tier TEXT DEFAULT 'growth' CHECK (plan_tier IN ('starter', 'growth', 'enterprise')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 3. ORGANIZATION MEMBERSHIPS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.organization_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'staff' CHECK (role IN ('owner', 'admin', 'staff', 'viewer')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'invited')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(organization_id, user_id)
);

-- ==============================================================================
-- 4. AI VOICE RECEPTIONISTS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.ai_receptionists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT 'Victoria - AI Front Desk Executive',
  voice_provider TEXT DEFAULT 'elevenlabs',
  voice_id TEXT DEFAULT '21m00Tcm4TlvDq8ikWAM',
  greeting_message TEXT DEFAULT 'Welcome to Grand Meridian Resort & Spa. How may I assist with your stay today?',
  system_prompt TEXT DEFAULT 'You are a warm, highly professional 5-star hotel concierge and front desk AI assistant.',
  language TEXT DEFAULT 'en-US',
  temperature NUMERIC(3,2) DEFAULT 0.7,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 5. PHONE NUMBERS & SIP TRUNKS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.phone_numbers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  receptionist_id UUID REFERENCES public.ai_receptionists(id) ON DELETE SET NULL,
  phone_number TEXT NOT NULL UNIQUE,
  friendly_name TEXT,
  provider TEXT DEFAULT 'twilio',
  sip_uri TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'inactive')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 6. CALL LOGS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.call_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  receptionist_id UUID REFERENCES public.ai_receptionists(id) ON DELETE SET NULL,
  call_id_code TEXT NOT NULL,
  caller_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  direction TEXT DEFAULT 'inbound' CHECK (direction IN ('inbound', 'outbound')),
  intent TEXT NOT NULL,
  duration TEXT NOT NULL DEFAULT '2m 15s',
  duration_seconds INT DEFAULT 135,
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('completed', 'transferred', 'missed', 'escalated')),
  transcript TEXT,
  recording_url TEXT,
  sentiment_score NUMERIC(3,2) DEFAULT 0.95,
  pms_sync_status TEXT DEFAULT 'synced' CHECK (pms_sync_status IN ('synced', 'pending', 'failed')),
  pms_sync_note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 7. RESERVATIONS & BOOKINGS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.reservations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  call_log_id UUID REFERENCES public.call_logs(id) ON DELETE SET NULL,
  guest_name TEXT NOT NULL,
  guest_email TEXT,
  guest_phone TEXT,
  room_type TEXT NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests_count INT DEFAULT 2,
  amount NUMERIC(10,2) NOT NULL,
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'pending', 'cancelled', 'checked_in')),
  pms_reservation_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 8. KNOWLEDGE BASE TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.knowledge_base (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT DEFAULT 'Hotel Policy',
  content TEXT NOT NULL,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 9. CUSTOMERS / GUEST PROFILES TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  vip_tier TEXT DEFAULT 'gold' CHECK (vip_tier IN ('standard', 'gold', 'platinum', 'diamond')),
  total_stays INT DEFAULT 1,
  total_spent NUMERIC(10,2) DEFAULT 0.00,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 10. ESCALATIONS TABLE
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.escalations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  call_log_id UUID REFERENCES public.call_logs(id) ON DELETE SET NULL,
  reason TEXT NOT NULL,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  transferred_to_number TEXT,
  transferred_to_name TEXT DEFAULT 'Duty Manager',
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'resolved', 'in_progress')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 11. AUDIT LOGS TABLE (Platform & System Security Audit Trail)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  details JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 12. SUPER ADMINS TABLE (Platform Super-Admin Governance)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.super_admins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  email TEXT NOT NULL,
  admin_level TEXT DEFAULT 'super_admin' CHECK (admin_level IN ('super_admin', 'support_engineer', 'billing_admin')),
  granted_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- 13. SYSTEM AI TOOLS & EXECUTION CONTROL MATRIX
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.system_tools (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  purpose TEXT NOT NULL,
  category TEXT DEFAULT 'Booking' CHECK (category IN ('Booking', 'Guest Services', 'Telephony', 'Messaging', 'Financial')),
  target_system TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.tool_permissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE,
  tool_id UUID REFERENCES public.system_tools(id) ON DELETE CASCADE,
  permission TEXT DEFAULT 'Allowed' CHECK (permission IN ('Allowed', 'Restricted', 'Disabled')),
  requires_confirmation TEXT DEFAULT 'No' CHECK (requires_confirmation IN ('No', 'Yes', 'Policy-Based')),
  enabled BOOLEAN DEFAULT true,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(organization_id, tool_id)
);

-- ==============================================================================
-- SCHEMA MIGRATION / COLUMN GUARANTEES FOR PRE-EXISTING TABLES
-- ==============================================================================
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS full_name TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS organization_name TEXT DEFAULT 'Grand Meridian Resort & Spa';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'owner';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url TEXT;

ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS location TEXT DEFAULT 'Miami, FL';
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS timezone TEXT DEFAULT 'America/New_York';
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS pms_type TEXT DEFAULT 'Oracle Opera PMS 24.1';
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS pms_integration_status TEXT DEFAULT 'connected';
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS sip_lines_active INT DEFAULT 4;
ALTER TABLE public.organizations ADD COLUMN IF NOT EXISTS plan_tier TEXT DEFAULT 'growth';

ALTER TABLE public.organization_members ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.organization_members ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.organization_members ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'staff';
ALTER TABLE public.organization_members ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active';

ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS name TEXT DEFAULT 'Victoria - AI Front Desk Executive';
ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS voice_provider TEXT DEFAULT 'elevenlabs';
ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS voice_id TEXT DEFAULT '21m00Tcm4TlvDq8ikWAM';
ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS greeting_message TEXT DEFAULT 'Welcome to Grand Meridian Resort & Spa. How may I assist with your stay today?';
ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS system_prompt TEXT DEFAULT 'You are a warm, highly professional 5-star hotel concierge and front desk AI assistant.';
ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS language TEXT DEFAULT 'en-US';
ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS temperature NUMERIC(3,2) DEFAULT 0.7;
ALTER TABLE public.ai_receptionists ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

ALTER TABLE public.phone_numbers ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.phone_numbers ADD COLUMN IF NOT EXISTS receptionist_id UUID REFERENCES public.ai_receptionists(id) ON DELETE SET NULL;
ALTER TABLE public.phone_numbers ADD COLUMN IF NOT EXISTS phone_number TEXT;
ALTER TABLE public.phone_numbers ADD COLUMN IF NOT EXISTS friendly_name TEXT;
ALTER TABLE public.phone_numbers ADD COLUMN IF NOT EXISTS provider TEXT DEFAULT 'twilio';
ALTER TABLE public.phone_numbers ADD COLUMN IF NOT EXISTS sip_uri TEXT;
ALTER TABLE public.phone_numbers ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active';

ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS receptionist_id UUID REFERENCES public.ai_receptionists(id) ON DELETE SET NULL;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS call_id_code TEXT;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS caller_name TEXT;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS phone_number TEXT;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS direction TEXT DEFAULT 'inbound';
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS intent TEXT;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS duration TEXT DEFAULT '2m 15s';
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS duration_seconds INT DEFAULT 135;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'completed';
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS transcript TEXT;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS recording_url TEXT;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS sentiment_score NUMERIC(3,2) DEFAULT 0.95;
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS pms_sync_status TEXT DEFAULT 'synced';
ALTER TABLE public.call_logs ADD COLUMN IF NOT EXISTS pms_sync_note TEXT;

ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS call_log_id UUID REFERENCES public.call_logs(id) ON DELETE SET NULL;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS guest_name TEXT;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS guest_email TEXT;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS guest_phone TEXT;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS room_type TEXT;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS check_in DATE;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS check_out DATE;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS guests_count INT DEFAULT 2;
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS amount NUMERIC(10,2);
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'confirmed';
ALTER TABLE public.reservations ADD COLUMN IF NOT EXISTS pms_reservation_id TEXT;

ALTER TABLE public.knowledge_base ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.knowledge_base ADD COLUMN IF NOT EXISTS title TEXT;
ALTER TABLE public.knowledge_base ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'Hotel Policy';
ALTER TABLE public.knowledge_base ADD COLUMN IF NOT EXISTS content TEXT;
ALTER TABLE public.knowledge_base ADD COLUMN IF NOT EXISTS is_published BOOLEAN DEFAULT true;

ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS vip_tier TEXT DEFAULT 'gold';
ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS total_stays INT DEFAULT 1;
ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS total_spent NUMERIC(10,2) DEFAULT 0.00;
ALTER TABLE public.customers ADD COLUMN IF NOT EXISTS notes TEXT;

ALTER TABLE public.escalations ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.escalations ADD COLUMN IF NOT EXISTS call_log_id UUID REFERENCES public.call_logs(id) ON DELETE SET NULL;
ALTER TABLE public.escalations ADD COLUMN IF NOT EXISTS reason TEXT;
ALTER TABLE public.escalations ADD COLUMN IF NOT EXISTS priority TEXT DEFAULT 'medium';
ALTER TABLE public.escalations ADD COLUMN IF NOT EXISTS transferred_to_number TEXT;
ALTER TABLE public.escalations ADD COLUMN IF NOT EXISTS transferred_to_name TEXT DEFAULT 'Duty Manager';
ALTER TABLE public.escalations ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';

ALTER TABLE public.audit_logs ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.audit_logs ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.audit_logs ADD COLUMN IF NOT EXISTS action TEXT;
ALTER TABLE public.audit_logs ADD COLUMN IF NOT EXISTS details JSONB;
ALTER TABLE public.audit_logs ADD COLUMN IF NOT EXISTS ip_address TEXT;

ALTER TABLE public.super_admins ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.super_admins ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE public.super_admins ADD COLUMN IF NOT EXISTS admin_level TEXT DEFAULT 'super_admin';
ALTER TABLE public.super_admins ADD COLUMN IF NOT EXISTS granted_by UUID REFERENCES auth.users(id);

ALTER TABLE public.system_tools ADD COLUMN IF NOT EXISTS name TEXT;
ALTER TABLE public.system_tools ADD COLUMN IF NOT EXISTS purpose TEXT;
ALTER TABLE public.system_tools ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'Booking';
ALTER TABLE public.system_tools ADD COLUMN IF NOT EXISTS target_system TEXT;

ALTER TABLE public.tool_permissions ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE;
ALTER TABLE public.tool_permissions ADD COLUMN IF NOT EXISTS tool_id UUID REFERENCES public.system_tools(id) ON DELETE CASCADE;
ALTER TABLE public.tool_permissions ADD COLUMN IF NOT EXISTS permission TEXT DEFAULT 'Allowed';
ALTER TABLE public.tool_permissions ADD COLUMN IF NOT EXISTS requires_confirmation TEXT DEFAULT 'No';
ALTER TABLE public.tool_permissions ADD COLUMN IF NOT EXISTS enabled BOOLEAN DEFAULT true;

-- ==============================================================================
-- 14. AUTOMATIC PROFILE & ORGANIZATION PROVISIONING TRIGGER
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  new_org_id UUID;
  org_title TEXT;
  user_full_name TEXT;
  user_role TEXT;
  user_phone_num TEXT;
BEGIN
  -- Extract metadata passed from sign-up form
  user_full_name := COALESCE(new.raw_user_meta_data->>'full_name', 'Executive Lead');
  org_title := COALESCE(new.raw_user_meta_data->>'organization_name', 'Grand Meridian Resort');
  user_role := COALESCE(new.raw_user_meta_data->>'role', 'owner');
  user_phone_num := new.raw_user_meta_data->>'phone';

  -- Sanitize role to ensure valid profile role
  IF user_role NOT IN ('owner', 'admin', 'staff', 'receptionist', 'manager', 'frontdesk', 'it', 'other') THEN
    user_role := 'owner';
  END IF;

  -- 1. Insert User Profile
  INSERT INTO public.profiles (id, email, full_name, phone, organization_name, role)
  VALUES (
    new.id,
    new.email,
    user_full_name,
    user_phone_num,
    org_title,
    user_role
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    organization_name = EXCLUDED.organization_name;

  -- 2. Create Default Organization
  INSERT INTO public.organizations (owner_id, name, location, pms_type, sip_lines_active)
  VALUES (
    new.id,
    org_title,
    'Miami, FL',
    'Oracle Opera PMS 24.1',
    4
  )
  RETURNING id INTO new_org_id;

  -- 3. Associate User in Organization Memberships
  INSERT INTO public.organization_members (organization_id, user_id, role, status)
  VALUES (new_org_id, new.id, 'owner', 'active');

  -- 4. Create Default AI Voice Receptionist for the new Organization
  INSERT INTO public.ai_receptionists (organization_id, name, voice_provider, voice_id, greeting_message)
  VALUES (
    new_org_id,
    'Victoria - Front Desk Executive',
    'elevenlabs',
    '21m00Tcm4TlvDq8ikWAM',
    'Welcome to ' || org_title || '. How may I assist with your stay today?'
  );

  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Re-create Trigger safely
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==============================================================================
-- 13. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS across all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_receptionists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phone_numbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.call_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_base ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.escalations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.super_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tool_permissions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-executing
DROP POLICY IF EXISTS "Users can view their own profile." ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile." ON public.profiles;

DROP POLICY IF EXISTS "Owners and members can view organization." ON public.organizations;
DROP POLICY IF EXISTS "Owners can update organization." ON public.organizations;
DROP POLICY IF EXISTS "Owners and Admins can update organization." ON public.organizations;
DROP POLICY IF EXISTS "Members can view team roster." ON public.organization_members;
DROP POLICY IF EXISTS "Owners and Admins can manage team roster." ON public.organization_members;

DROP POLICY IF EXISTS "Members can view call logs." ON public.call_logs;
DROP POLICY IF EXISTS "Members can view reservations." ON public.reservations;
DROP POLICY IF EXISTS "Members can view AI receptionists." ON public.ai_receptionists;
DROP POLICY IF EXISTS "Members can view knowledge base." ON public.knowledge_base;
DROP POLICY IF EXISTS "Members can view phone numbers." ON public.phone_numbers;
DROP POLICY IF EXISTS "Members can view customers." ON public.customers;
DROP POLICY IF EXISTS "Members can view escalations." ON public.escalations;
DROP POLICY IF EXISTS "Members can view audit logs." ON public.audit_logs;

-- Profiles Policies
CREATE POLICY "Users can view their own profile."
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile."
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- Organizations Policies
CREATE POLICY "Owners and members can view organization."
  ON public.organizations FOR SELECT
  USING (
    auth.uid() = owner_id OR
    id IN (SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid())
  );

CREATE POLICY "Owners and Admins can update organization."
  ON public.organizations FOR UPDATE
  USING (
    auth.uid() = owner_id OR
    id IN (
      SELECT organization_id FROM public.organization_members 
      WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

-- Organization Members Policies
CREATE POLICY "Members can view team roster."
  ON public.organization_members FOR SELECT
  USING (
    organization_id IN (
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Owners and Admins can manage team roster."
  ON public.organization_members FOR ALL
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
    )
  );

-- Call Logs Policies
CREATE POLICY "Members can view call logs."
  ON public.call_logs FOR ALL
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

-- Reservations Policies
CREATE POLICY "Members can view reservations."
  ON public.reservations FOR ALL
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

-- AI Receptionists Policies
CREATE POLICY "Members can view AI receptionists."
  ON public.ai_receptionists FOR ALL
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

-- Phone Numbers Policies
CREATE POLICY "Members can view phone numbers."
  ON public.phone_numbers FOR ALL
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

-- Knowledge Base Policies
CREATE POLICY "Members can view knowledge base."
  ON public.knowledge_base FOR ALL
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

-- Customers Policies
CREATE POLICY "Members can view customers."
  ON public.customers FOR ALL
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

-- Escalations Policies
CREATE POLICY "Members can view escalations."
  ON public.escalations FOR ALL
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

-- Audit Logs Policies
CREATE POLICY "Members can view audit logs."
  ON public.audit_logs FOR SELECT
  USING (
    organization_id IN (
      SELECT id FROM public.organizations WHERE owner_id = auth.uid()
      UNION
      SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
    )
  );

-- ==============================================================================
-- 14. PERFORMANCE INDEXES & VECTOR EMBEDDING EXTENSION
-- ==============================================================================
CREATE EXTENSION IF NOT EXISTS vector;

CREATE INDEX IF NOT EXISTS idx_call_logs_org ON public.call_logs(organization_id);
CREATE INDEX IF NOT EXISTS idx_call_logs_created ON public.call_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reservations_org ON public.reservations(organization_id);
CREATE INDEX IF NOT EXISTS idx_reservations_checkin ON public.reservations(check_in);
CREATE INDEX IF NOT EXISTS idx_org_members_user ON public.organization_members(user_id);
CREATE INDEX IF NOT EXISTS idx_org_members_org ON public.organization_members(organization_id);
CREATE INDEX IF NOT EXISTS idx_ai_receptionists_org ON public.ai_receptionists(organization_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_org ON public.audit_logs(organization_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- ==============================================================================
-- 15. SEED DEMO DATA FOR INITIAL ACTIVATION
-- ==============================================================================
DO $$
DECLARE
  demo_org_id UUID;
  demo_rec_id UUID;
  demo_call_id UUID;
BEGIN
  -- Insert Default Demo Organization if not exists
  IF NOT EXISTS (SELECT 1 FROM public.organizations WHERE name = 'Grand Meridian Oceanfront Resort') THEN
    INSERT INTO public.organizations (name, location, timezone, pms_type, pms_integration_status, sip_lines_active, plan_tier)
    VALUES (
      'Grand Meridian Oceanfront Resort',
      'Miami, FL',
      'America/New_York',
      'Oracle Opera PMS 24.1',
      'connected',
      4,
      'growth'
    )
    RETURNING id INTO demo_org_id;

    -- Insert Default AI Receptionist
    INSERT INTO public.ai_receptionists (organization_id, name, voice_provider, voice_id, greeting_message, system_prompt)
    VALUES (
      demo_org_id,
      'Victoria - Voice Desk AI Concierge',
      'elevenlabs',
      '21m00Tcm4TlvDq8ikWAM',
      'Welcome to Grand Meridian Oceanfront Resort. My name is Victoria. How may I assist with your stay today?',
      'You are a warm, highly professional 5-star hotel concierge and front desk AI assistant.'
    )
    RETURNING id INTO demo_rec_id;

    -- Insert Default Phone Line
    INSERT INTO public.phone_numbers (organization_id, receptionist_id, phone_number, friendly_name, provider, sip_uri, status)
    VALUES (
      demo_org_id,
      demo_rec_id,
      '+1 (888) 400-8942',
      'Grand Meridian Main Concierge Line',
      'Twilio SIP',
      'sip:miami-main@voicedesk-cloud.net',
      'active'
    );

    -- Insert Sample Call Logs
    INSERT INTO public.call_logs (organization_id, receptionist_id, call_id_code, caller_name, phone_number, intent, duration, duration_seconds, status, transcript, sentiment_score, pms_sync_status, pms_sync_note)
    VALUES
      (demo_org_id, demo_rec_id, 'CALL-894101', 'Dr. Sarah Jenkins', '+1 (415) 892-0199', 'Deluxe Ocean Suite Reservation', '02:14', 134, 'completed', 'Guest requested Deluxe Ocean Suite check-in for next Friday. Room locked.', 0.98, 'synced', 'Opera PMS Res ID #OP-9018 Locked'),
      (demo_org_id, demo_rec_id, 'CALL-894102', 'Chief Emeka Okafor', '+234 803 555 9911', 'Penthouse Room Deposit SMS Link', '04:32', 272, 'completed', 'Sent instant SMS payment link for Penthouse deposit.', 0.96, 'synced', 'Paystack Deposit Link Delivered'),
      (demo_org_id, demo_rec_id, 'CALL-894103', 'Lady Brenda Vance', '+44 20 7946 0912', 'Terrace Dining Table #14 Booking', '01:45', 105, 'completed', 'Table #14 booked for 8:00 PM at Terrace Bistro.', 0.99, 'synced', 'OpenTable Res #OT-4412 Pushed');

    -- Insert Sample Knowledge Articles
    INSERT INTO public.knowledge_base (organization_id, title, category, content)
    VALUES
      (demo_org_id, 'Check-in & Check-out Times', 'Policies', 'Standard check-in is 3:00 PM and check-out is 11:00 AM. Early check-in available upon request.'),
      (demo_org_id, 'Valet Parking', 'Amenities', 'Underground valet parking is $15 per night with 24/7 in/out access.'),
      (demo_org_id, 'Pet Policy', 'Policies', 'Small dogs up to 25 lbs welcome with a $75 pet deposit.'),
      (demo_org_id, 'Seafood Bistro Operating Hours', 'Dining & Bistro', 'Open daily from 5:30 PM to 11:00 PM. Gluten-free options available.');

    -- Insert Sample Reservations
    INSERT INTO public.reservations (organization_id, guest_name, guest_email, guest_phone, room_type, check_in, check_out, amount, status, pms_reservation_id)
    VALUES
      (demo_org_id, 'Dr. Sarah Jenkins', 'sarah.j@example.com', '+1 (415) 892-0199', 'Deluxe Ocean Suite', CURRENT_DATE + INTERVAL '5 days', CURRENT_DATE + INTERVAL '8 days', 1850.00, 'confirmed', 'OP-9018'),
      (demo_org_id, 'Chief Emeka Okafor', 'emeka.o@example.com', '+234 803 555 9911', 'Royal Penthouse Suite', CURRENT_DATE + INTERVAL '10 days', CURRENT_DATE + INTERVAL '14 days', 5400.00, 'confirmed', 'OP-9022');

    -- Insert Sample Audit Logs
    INSERT INTO public.audit_logs (organization_id, action, details, ip_address)
    VALUES
      (demo_org_id, 'receptionist.updated', '{"name": "Victoria - AI Concierge", "changes": ["greeting_message"]}'::jsonb, '192.168.1.100'),
      (demo_org_id, 'pms.sync', '{"provider": "Oracle Opera", "status": "success", "records_synced": 14}'::jsonb, '10.0.0.4');
  END IF;
END $$;
