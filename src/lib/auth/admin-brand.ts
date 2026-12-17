import { cookies } from "next/headers";
import { normalizeBrandKey } from "@/config/brands";
import type { BrandKey } from "@/types/database";

export const ADMIN_BRAND_COOKIE = "mayon_admin_brand";

export async function getActiveAdminBrand(explicit?: string | null): Promise<BrandKey> {
  if (explicit === "mayon" || explicit === "elara" || explicit === "academy") {
    return explicit;
  }
  const cookieStore = await cookies();
  return normalizeBrandKey(cookieStore.get(ADMIN_BRAND_COOKIE)?.value);
}
