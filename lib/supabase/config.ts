const PLACEHOLDER_SUPABASE_URLS = [
  "https://placeholder-project.supabase.co",
  "https://your-project.supabase.co",
];

const PLACEHOLDER_SUPABASE_KEYS = [
  "placeholder-anon-key",
  "your-supabase-anon-key",
];

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";

  return {
    url,
    anonKey,
    isConfigured:
      Boolean(url) &&
      Boolean(anonKey) &&
      !PLACEHOLDER_SUPABASE_URLS.includes(url) &&
      !PLACEHOLDER_SUPABASE_KEYS.includes(anonKey),
  };
}

export function requireSupabaseConfig() {
  const config = getSupabaseConfig();

  if (!config.isConfigured) {
    throw new Error("Supabase authentication is not configured.");
  }

  return config;
}
