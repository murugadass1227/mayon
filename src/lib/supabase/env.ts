export function getSupabasePublicConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return {
    url: url?.trim() ?? "",
    anonKey: anonKey?.trim() ?? "",
    configured: Boolean(url?.trim() && anonKey?.trim()),
  };
}

export function getSupabaseServiceRoleKey(): string {
  if (typeof window !== "undefined") {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY must never be accessed in browser code.");
  }
  return process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";
}

export function getSiteBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  return "https://www.mayonaesthetics.com";
}
