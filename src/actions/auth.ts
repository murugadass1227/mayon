"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { requireAdminAction } from "@/lib/auth/admin";
import { ADMIN_BRAND_COOKIE } from "@/lib/auth/admin-brand";
import { createAdminSupabaseClient, createServerSupabaseClient } from "@/lib/supabase/server";
import { getSiteBaseUrl } from "@/lib/supabase/env";
import { adminLoginSchema, forgotPasswordSchema } from "@/lib/validations/cms";
import { sanitizeRedirectPath } from "@/lib/security/sanitize";
import { recordAuditLog } from "@/lib/security/audit";
import type { BrandKey } from "@/types/database";

export type AuthActionState = {
  success?: boolean;
  error?: string;
  message?: string;
  redirectTo?: string;
  requiresMfa?: boolean;
  factorId?: string;
};

export async function loginAdminAction(
  prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  void prevState;
  const parsed = adminLoginSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid login credentials." };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { error: "Authentication service is not configured." };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return { error: "Invalid email or password." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, role, is_active")
    .eq("id", data.user.id)
    .maybeSingle();

  if (!profile || !profile.is_active || (profile.role !== "super_admin" && profile.role !== "admin")) {
    await supabase.auth.signOut();
    return { error: "Your account is not authorized for clinic administration." };
  }

  // Check if user has verified MFA factors requiring challenge
  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal && aal.nextLevel === "aal2" && aal.currentLevel !== "aal2") {
    const { data: factors } = await supabase.auth.mfa.listFactors();
    const totpFactor = factors?.totp?.find((f) => f.status === "verified");
    if (totpFactor) {
      return {
        requiresMfa: true,
        factorId: totpFactor.id,
        message: "Enter the 6-digit verification code from your authenticator app.",
      };
    }
  }

  const admin = createAdminSupabaseClient();
  if (admin) {
    await admin
      .from("profiles")
      .update({ last_sign_in_at: new Date().toISOString() })
      .eq("id", data.user.id);
  }

  await recordAuditLog({
    actorId: data.user.id,
    actorEmail: data.user.email ?? parsed.data.email,
    action: "auth.login",
    entityType: "profile",
    entityId: data.user.id,
    summary: "Administrator signed in",
  });

  const nextPath = sanitizeRedirectPath(String(formData.get("next") ?? ""), "/admin");
  return { success: true, redirectTo: nextPath };
}

export async function verifyMfaChallengeAction(
  factorId: string,
  code: string,
  nextRaw?: string
): Promise<AuthActionState> {
  const cleanCode = code.replace(/\D/g, "");
  if (cleanCode.length !== 6) {
    return { error: "Please enter a valid 6-digit verification code.", requiresMfa: true, factorId };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: "Authentication service is not configured." };

  const { data: challenge, error: chalErr } = await supabase.auth.mfa.challenge({ factorId });
  if (chalErr || !challenge) {
    return { error: "Could not start MFA challenge.", requiresMfa: true, factorId };
  }

  const { error: verifyErr } = await supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.id,
    code: cleanCode,
  });

  if (verifyErr) {
    return { error: "Invalid verification code. Please try again.", requiresMfa: true, factorId };
  }

  const nextPath = sanitizeRedirectPath(nextRaw, "/admin");
  return { success: true, redirectTo: nextPath };
}

export async function requestPasswordResetAction(
  _prev: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = forgotPasswordSchema.safeParse({
    email: String(formData.get("email") ?? ""),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please enter a valid email address." };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: "Authentication service is not configured." };

  const siteUrl = getSiteBaseUrl();
  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${siteUrl}/adminlogin?mode=reset`,
  });

  // Always return neutral confirmation to prevent account enumeration
  return {
    success: true,
    message:
      "If an active administrator account matches this email, a password recovery link has been sent.",
  };
}

export async function updateAdminPasswordAction(newPassword: string): Promise<AuthActionState> {
  if (!newPassword || newPassword.length < 8) {
    return { error: "Password must be at least 8 characters long." };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: "Authentication service is not configured." };

  const { data: userRes } = await supabase.auth.getUser();
  if (!userRes.user) {
    return { error: "Recovery session expired. Please request a new reset link." };
  }

  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) {
    return { error: error.message };
  }

  return { success: true, message: "Password updated successfully. You may now sign in." };
}

export async function logoutAdminAction(): Promise<void> {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      await recordAuditLog({
        actorId: user.id,
        actorEmail: user.email ?? "",
        action: "auth.logout",
        entityType: "profile",
        entityId: user.id,
        summary: "Administrator signed out",
      });
    }
    await supabase.auth.signOut();
  }
  redirect("/adminlogin");
}

export async function switchAdminBrandAction(nextBrand: BrandKey): Promise<void> {
  await requireAdminAction();
  const safeBrand: BrandKey =
    nextBrand === "elara" || nextBrand === "academy" ? nextBrand : "mayon";
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_BRAND_COOKIE, safeBrand, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
    httpOnly: true,
  });
  revalidatePath("/admin", "layout");
}
