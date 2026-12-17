"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdminAction } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { CACHE_TAGS } from "@/lib/queries/public";
import { recordAuditLog } from "@/lib/security/audit";
import {
  treatmentCategorySchema,
  treatmentSchema,
  treatmentSubcategorySchema,
} from "@/lib/validations/cms";

function revalidateTreatmentsAndPages() {
  updateTag(CACHE_TAGS.treatments);
  updateTag(CACHE_TAGS.services);
  updateTag(CACHE_TAGS.pmu);
  updateTag(CACHE_TAGS.elara);
  updateTag(CACHE_TAGS.academy);
  updateTag(CACHE_TAGS.home);
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/pmu");
  revalidatePath("/mayon-elara");
  revalidatePath("/map-academy");
  revalidatePath("/admin/services");
  revalidatePath("/admin/pmu");
}

export async function upsertTreatmentCategoryAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = treatmentCategorySchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid category data." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  if (id) {
    const { error } = await admin.from("treatment_categories").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("treatment_categories").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "treatment_category.updated" : "treatment_category.created",
    entityType: "treatment_category",
    entityId: id ?? fields.slug,
    summary: `${id ? "Updated" : "Created"} treatment category "${fields.name}"`,
  });

  revalidateTreatmentsAndPages();
  return { success: true };
}

export async function upsertTreatmentSubcategoryAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = treatmentSubcategorySchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid subcategory data." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  if (id) {
    const { error } = await admin.from("treatment_subcategories").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("treatment_subcategories").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "treatment_subcategory.updated" : "treatment_subcategory.created",
    entityType: "treatment_subcategory",
    entityId: id ?? fields.slug,
    summary: `${id ? "Updated" : "Created"} subcategory "${fields.name}"`,
  });

  revalidateTreatmentsAndPages();
  return { success: true };
}

export async function upsertTreatmentAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = treatmentSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid treatment fields." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  if (id) {
    const { error } = await admin.from("treatments").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("treatments").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "treatment.updated" : "treatment.created",
    entityType: "treatment",
    entityId: id ?? fields.slug,
    summary: `${id ? "Updated" : "Created"} treatment "${fields.name}"`,
  });

  revalidateTreatmentsAndPages();
  return { success: true };
}

export async function toggleTreatmentPublishAction(id: string, isPublished: boolean) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { data: updated, error } = await admin
    .from("treatments")
    .update({ is_published: isPublished })
    .eq("id", id)
    .select("name")
    .single();

  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "treatment.visibility_changed",
    entityType: "treatment",
    entityId: id,
    summary: `${isPublished ? "Published" : "Unpublished"} treatment "${updated.name}"`,
  });

  revalidateTreatmentsAndPages();
  return { success: true };
}

export async function deleteTreatmentAction(id: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { data: deleted, error } = await admin
    .from("treatments")
    .delete()
    .eq("id", id)
    .select("name")
    .single();

  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "treatment.deleted",
    entityType: "treatment",
    entityId: id,
    summary: `Deleted treatment "${deleted.name}"`,
  });

  revalidateTreatmentsAndPages();
  return { success: true };
}
