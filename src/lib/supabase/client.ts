"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";
import { getSupabasePublicConfig } from "./env";

let browserClient: ReturnType<typeof createBrowserClient<Database>> | null = null;

export function createBrowserSupabaseClient() {
  if (browserClient) return browserClient;
  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured) {
    throw new Error("Supabase public configuration is missing.");
  }
  browserClient = createBrowserClient<Database>(url, anonKey);
  return browserClient;
}
