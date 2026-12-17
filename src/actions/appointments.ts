"use server";

import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { appointmentStatusUpdateSchema } from "@/lib/validations/appointment";
import { recordAuditLog } from "@/lib/security/audit";

export async function updateAppointmentStatusAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = appointmentStatusUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid status update." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { enquiryId, status, adminNotes, historyNote } = parsed.data;
  const { data, error } = await admin.rpc("update_appointment_status", {
    p_enquiry_id: enquiryId,
    p_new_status: status,
    p_admin_notes: adminNotes ?? null,
    p_history_note: historyNote,
    p_actor_id: actor.userId,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/appointments");
  return { success: true, enquiry: data };
}

export async function purgeExpiredAppointmentsAction() {
  const actor = await requireAdminAction("super_admin");
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { data: settings } = await admin
    .from("site_settings")
    .select("enquiry_retention_days")
    .eq("setting_key", "global")
    .maybeSingle();

  const days = settings?.enquiry_retention_days ?? 365;
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

  const { data: removed, error } = await admin
    .from("appointment_enquiries")
    .delete()
    .in("status", ["completed", "cancelled"])
    .lt("created_at", cutoff)
    .select("id");

  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "appointments.retention_purge",
    entityType: "appointment_enquiry",
    entityId: "retention",
    summary: `Purged ${removed?.length ?? 0} completed/cancelled enquiries older than ${days} days`,
  });

  revalidatePath("/admin");
  revalidatePath("/admin/appointments");
  return { success: true, count: removed?.length ?? 0 };
}
