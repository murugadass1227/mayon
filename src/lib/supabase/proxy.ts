import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { Database } from "@/types/database";
import { getSupabasePublicConfig } from "./env";
import { sanitizeRedirectPath } from "@/lib/security/sanitize";

export async function updateSessionAndGuardAdmin(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const { pathname, search } = request.nextUrl;
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const isLegacyAdminLogin = normalizedPath === "/admin/login";
  const isLegacyAdminDashboard = normalizedPath === "/admin/dashboard";
  const isAdminRoute =
    (normalizedPath === "/admin" || normalizedPath.startsWith("/admin/")) && !isLegacyAdminLogin;
  const isAdminLoginRoute = normalizedPath === "/adminlogin" || isLegacyAdminLogin;
  const storyPreview = request.nextUrl.searchParams.get("storyPreview");
  const isStoryPreview =
    normalizedPath === "/map-academy" && request.nextUrl.searchParams.has("storyPreview");
  const isAcademyPreviewRoute = normalizedPath === "/map-academy/preview";
  const requiresAdminGuard = isAdminRoute || isStoryPreview || isAcademyPreviewRoute;

  if (normalizedPath === "/map-academy" && !isStoryPreview) {
    return response;
  }

  if (requiresAdminGuard || isAdminLoginRoute) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured) {
    if (requiresAdminGuard) {
      return NextResponse.redirect(new URL("/adminlogin?error=config", request.url));
    }
    if (isLegacyAdminLogin) {
      return NextResponse.redirect(new URL("/adminlogin", request.url));
    }
    return response;
  }

  const supabase = createServerClient<Database>(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        if (requiresAdminGuard || isAdminLoginRoute) {
          response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
        }
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  // Always validate session via Supabase Auth server (never trust getSession alone in proxy)
  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    user = null;
  }

  if (isLegacyAdminLogin) {
    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role, is_active")
        .eq("id", user.id)
        .maybeSingle();
      if (profile?.is_active && (profile.role === "super_admin" || profile.role === "admin")) {
        return NextResponse.redirect(new URL("/admin", request.url));
      }
    }
    return NextResponse.redirect(new URL("/adminlogin", request.url));
  }

  if (requiresAdminGuard) {
    if (!user) {
      const nextTarget = sanitizeRedirectPath(`${pathname}${search}`, "/admin");
      const loginUrl = new URL("/adminlogin", request.url);
      if (nextTarget !== "/admin") {
        loginUrl.searchParams.set("next", nextTarget);
      }
      return NextResponse.redirect(loginUrl);
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, is_active")
      .eq("id", user.id)
      .maybeSingle();

    const isAuthorized =
      Boolean(profile?.is_active) &&
      (profile?.role === "super_admin" || profile?.role === "admin");

    if (!isAuthorized) {
      const loginUrl = new URL("/adminlogin", request.url);
      loginUrl.searchParams.set("error", "unauthorized");
      return NextResponse.redirect(loginUrl);
    }

    if (isLegacyAdminDashboard) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }

    if (isStoryPreview) {
      const previewUrl = request.nextUrl.clone();
      previewUrl.pathname = "/map-academy/preview";
      previewUrl.search = "";
      if (storyPreview !== null) {
        previewUrl.searchParams.set("revision", storyPreview);
      }
      const rewrite = NextResponse.rewrite(previewUrl, {
        request: { headers: request.headers },
      });
      rewrite.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
      response.cookies.getAll().forEach((cookie) => rewrite.cookies.set(cookie));
      return rewrite;
    }
  }

  if (isAdminLoginRoute && user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, is_active")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.is_active && (profile.role === "super_admin" || profile.role === "admin")) {
      const requestedNext = request.nextUrl.searchParams.get("next");
      const safeTarget = sanitizeRedirectPath(requestedNext, "/admin");
      return NextResponse.redirect(new URL(safeTarget, request.url));
    }
  }

  return response;
}
