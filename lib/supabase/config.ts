const PLACEHOLDER_SUPABASE_URLS = [
  "https://placeholder-project.supabase.co",
  "https://your-project.supabase.co",
];

const PLACEHOLDER_SUPABASE_KEYS = [
  "placeholder-anon-key",
  "your-supabase-anon-key",
];

function normalizeSupabaseUrl(value: string) {
  return value.trim().replace(/\/+$/, "").replace(/\/rest\/v1\/?$/, "");
}

export function getSupabaseConfig() {
  const url = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "";
  const normalizedPlaceholders = PLACEHOLDER_SUPABASE_URLS.map((item) =>
    normalizeSupabaseUrl(item)
  );

  return {
    url,
    anonKey,
    isConfigured:
      Boolean(url) &&
      Boolean(anonKey) &&
      !normalizedPlaceholders.includes(url) &&
      !PLACEHOLDER_SUPABASE_KEYS.includes(anonKey),
  };
}

export function getAuthRedirectOrigin(fallbackOrigin: string) {
  const configuredOrigin = process.env.NEXT_PUBLIC_AUTH_REDIRECT_URL?.trim();
  return (configuredOrigin || fallbackOrigin).replace(/\/$/, "");
}

export function requireSupabaseConfig() {
  const config = getSupabaseConfig();

  if (!config.isConfigured) {
    throw new Error("Supabase authentication is not configured.");
  }

  return config;
}
