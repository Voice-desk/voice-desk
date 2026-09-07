"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  initials: string;
  role: string;
}

export interface OrganizationInfo {
  id?: string;
  name: string;
  location: string;
  timezone: string;
  pmsType: string;
  sipLinesActive: number;
  planTier: string;
}

export interface AIReceptionistInfo {
  id?: string;
  name: string;
  voiceProvider: string;
  greetingMessage: string;
}

export function useUserOrg() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [organization, setOrganization] = useState<OrganizationInfo>({
    name: "My Hospitality Organization",
    location: "Miami, FL",
    timezone: "America/New_York",
    pmsType: "Oracle Opera PMS 24.1",
    sipLinesActive: 4,
    planTier: "growth",
  });
  const [receptionist, setReceptionist] = useState<AIReceptionistInfo | null>(null);
  const [hasCallLogs, setHasCallLogs] = useState<boolean>(false);
  const [hasReservations, setHasReservations] = useState<boolean>(false);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);

  const getInitials = (name: string) => {
    if (!name) return "US";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const fetchUserData = useCallback(async () => {
    setLoading(true);

    if (!getSupabaseConfig().isConfigured) {
      setUser(null);
      setOrganization({
        name: "My Hospitality Organization",
        location: "Miami, FL",
        timezone: "America/New_York",
        pmsType: "Oracle Opera PMS 24.1",
        sipLinesActive: 4,
        planTier: "growth",
      });
      setReceptionist(null);
      setHasCallLogs(false);
      setHasReservations(false);
      setIsDemoMode(false);
      setLoading(false);
      return;
    }

    const supabase = createClient();

    try {
      const { data: authData, error: authError } = await supabase.auth.getUser();

      if (authError || !authData?.user) {
        setLoading(false);
        return;
      }

      const authUser = authData.user;
      const metaName = authUser.user_metadata?.full_name || authUser.email?.split("@")[0] || "Account Owner";
      const metaOrg = authUser.user_metadata?.organization_name || "My Hospitality Hotel";
      const metaRole = authUser.user_metadata?.role || "owner";

      // 1. Fetch Profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authUser.id)
        .maybeSingle();

      const fullName = profile?.full_name || metaName;
      const orgName = profile?.organization_name || metaOrg;
      const userRole = profile?.role || metaRole;

      setUser({
        id: authUser.id,
        email: authUser.email || "",
        fullName,
        initials: getInitials(fullName),
        role: userRole,
      });

      // 2. Fetch Organization owned by user or membership
      let orgData = null;
      const { data: ownedOrg } = await supabase
        .from("organizations")
        .select("*")
        .eq("owner_id", authUser.id)
        .maybeSingle();

      if (ownedOrg) {
        orgData = ownedOrg;
      } else {
        const { data: memberRecord } = await supabase
          .from("organization_members")
          .select("organization_id")
          .eq("user_id", authUser.id)
          .maybeSingle();

        if (memberRecord?.organization_id) {
          const { data: memberOrg } = await supabase
            .from("organizations")
            .select("*")
            .eq("id", memberRecord.organization_id)
            .maybeSingle();
          orgData = memberOrg;
        }
      }

      if (orgData) {
        setOrganization({
          id: orgData.id,
          name: orgData.name || orgName,
          location: orgData.location || "Miami, FL",
          timezone: orgData.timezone || "America/New_York",
          pmsType: orgData.pms_type || "Oracle Opera PMS 24.1",
          sipLinesActive: orgData.sip_lines_active ?? 4,
          planTier: orgData.plan_tier || "growth",
        });

        // Check if there are call logs
        const { count: callLogsCount } = await supabase
          .from("call_logs")
          .select("id", { count: "exact", head: true })
          .eq("organization_id", orgData.id);

        setHasCallLogs((callLogsCount ?? 0) > 0);

        // Check if there are reservations
        const { count: reservationsCount } = await supabase
          .from("reservations")
          .select("id", { count: "exact", head: true })
          .eq("organization_id", orgData.id);

        setHasReservations((reservationsCount ?? 0) > 0);

        // Fetch Receptionist
        const { data: recep } = await supabase
          .from("ai_receptionists")
          .select("*")
          .eq("organization_id", orgData.id)
          .maybeSingle();

        if (recep) {
          setReceptionist({
            id: recep.id,
            name: recep.name || "Victoria - Front Desk Executive",
            voiceProvider: recep.voice_provider || "elevenlabs",
            greetingMessage: recep.greeting_message || `Welcome to ${orgData.name || orgName}. How may I assist with your stay today?`,
          });
        }
      } else {
        setOrganization((prev) => ({
          ...prev,
          name: orgName,
        }));
      }
    } catch (e) {
      console.warn("useUserOrg fetch warning:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  const toggleDemoMode = () => {
    setIsDemoMode((prev) => !prev);
  };

  return {
    loading,
    user,
    organization,
    receptionist,
    hasCallLogs,
    hasReservations,
    isDemoMode,
    toggleDemoMode,
    refetch: fetchUserData,
  };
}
