import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { AdminRole, ProfileRow } from "@/types/database";

export type AuthenticatedAdmin = {
  userId: string;
  email: string;
  profile: ProfileRow;
};

/**
 * Fetches and verifies the current authenticated active administrator strictly from Supabase Auth + profiles table.
 * Never trusts client-supplied roles.
 */
export async function getCurrentAdminProfile(): Promise<AuthenticatedAdmin | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile) return null;
  if (!profile.is_active) return null;
  if (profile.role !== "super_admin" && profile.role !== "admin") return null;

  return {
    userId: user.id,
    email: user.email ?? profile.email,
    profile,
  };
}

/**
 * Server Component guard for /admin pages. Redirects unauthorized callers to /adminlogin.
 */
export async function requireAdminPage(requiredRole?: AdminRole): Promise<AuthenticatedAdmin> {
  const admin = await getCurrentAdminProfile();
  if (!admin) {
    redirect("/adminlogin");
  }
  if (requiredRole === "super_admin" && admin.profile.role !== "super_admin") {
    redirect("/admin?error=forbidden");
  }
  return admin;
}

/**
 * Server Action & API Route authorization guard. Throws when unauthenticated or lacking permissions.
 */
export async function requireAdminAction(requiredRole?: AdminRole): Promise<AuthenticatedAdmin> {
  const admin = await getCurrentAdminProfile();
  if (!admin) {
    throw new Error("Unauthorized: administrator sign-in required.");
  }
  if (requiredRole === "super_admin" && admin.profile.role !== "super_admin") {
    throw new Error("Forbidden: super administrator privileges required.");
  }
  return admin;
}
