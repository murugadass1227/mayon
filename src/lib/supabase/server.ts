import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import type { Database } from "@/types/database";
import { getSupabasePublicConfig, getSupabaseServiceRoleKey } from "./env";

export async function createServerSupabaseClient() {
  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured) return null;

  const cookieStore = await cookies();
  return createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Safe no-op when invoked from a pure Server Component render
        }
      },
    },
  });
}

/**
 * Cookie-less anonymous client safe inside Next.js cached queries (`unstable_cache`)
 * and public SSG/ISR rendering. Strictly obeys anon RLS policies.
 */
export function createPublicSupabaseClient() {
  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured) return null;

  return createClient<Database>(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

/**
 * Server-only privileged client. Caller MUST verify authentication & authorization first
 * (except explicitly hardened public ingestion endpoints like POST /api/appointments).
 */
export function createAdminSupabaseClient() {
  const { url, configured } = getSupabasePublicConfig();
  const serviceKey = getSupabaseServiceRoleKey();
  if (!configured || !serviceKey) return null;

  return createClient<Database>(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
