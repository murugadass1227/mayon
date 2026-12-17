import { createAdminSupabaseClient } from "@/lib/supabase/server";
import type { BrandKey, Json } from "@/types/database";

export async function recordAuditLog(params: {
  brandKey?: BrandKey;
  actorId?: string | null;
  actorEmail?: string;
  action: string;
  entityType: string;
  entityId?: string;
  summary: string;
  metadata?: Record<string, Json>;
}): Promise<void> {
  try {
    const admin = createAdminSupabaseClient();
    if (!admin) return;
    await admin.from("audit_logs").insert({
      brand_key: params.brandKey ?? "mayon",
      actor_id: params.actorId ?? null,
      actor_email: params.actorEmail ?? "",
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId ?? "",
      summary: params.summary,
      metadata: params.metadata ?? {},
    });
  } catch {
    // Non-fatal audit fallback
  }
}
