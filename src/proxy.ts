import type { NextRequest } from "next/server";
import { updateSessionAndGuardAdmin } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return updateSessionAndGuardAdmin(request);
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/adminlogin",
    "/api/admin/:path*",
    "/map-academy",
    "/map-academy/preview",
  ],
};
