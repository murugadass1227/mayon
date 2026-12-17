"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdminAction } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { CACHE_TAGS } from "@/lib/queries/public";
import { recordAuditLog } from "@/lib/security/audit";
import {
  navigationItemSchema,
  pageSectionItemSchema,
  pageSectionSchema,
  seoSettingsSchema,
  siteSettingsSchema,
} from "@/lib/validations/cms";
import type { ApprovedPageSlug, Json } from "@/types/database";

function revalidateAllPublic() {
  updateTag(CACHE_TAGS.site);
  updateTag(CACHE_TAGS.navigation);
  updateTag(CACHE_TAGS.home);
  updateTag(CACHE_TAGS.about);
  updateTag(CACHE_TAGS.services);
  updateTag(CACHE_TAGS.pmu);
  updateTag(CACHE_TAGS.elara);
  updateTag(CACHE_TAGS.academy);
  updateTag(CACHE_TAGS.contact);
  updateTag(CACHE_TAGS.privacy);
  updateTag(CACHE_TAGS.seo);
  revalidatePath("/", "layout");
}

function revalidatePageSlug(slug: ApprovedPageSlug) {
  switch (slug) {
    case "home":
      updateTag(CACHE_TAGS.home);
      revalidatePath("/");
      break;
    case "about":
      updateTag(CACHE_TAGS.about);
      revalidatePath("/about");
      break;
    case "services":
      updateTag(CACHE_TAGS.services);
      revalidatePath("/services");
      break;
    case "pmu":
      updateTag(CACHE_TAGS.pmu);
      revalidatePath("/pmu");
      break;
    case "mayon-elara":
      updateTag(CACHE_TAGS.elara);
      revalidatePath("/mayon-elara");
      break;
    case "map-academy":
      updateTag(CACHE_TAGS.academy);
      revalidatePath("/map-academy");
      break;
    case "contact":
      updateTag(CACHE_TAGS.contact);
      revalidatePath("/contact");
      break;
    case "privacy-policy":
      updateTag(CACHE_TAGS.privacy);
      revalidatePath("/privacy-policy");
      break;
  }
}

export async function updateSiteSettingsAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = siteSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid site settings payload." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { brand_key, metadata, ...rest } = parsed.data;
  const { error } = await admin
    .from("site_settings")
    .update({
      ...rest,
      brand_key,
      ...(metadata !== undefined ? { metadata: metadata as Record<string, Json> } : {}),
    })
    .eq("brand_key", brand_key);

  if (error) return { error: error.message };

  await recordAuditLog({
    brandKey: brand_key,
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "site_settings.updated",
    entityType: "site_settings",
    entityId: brand_key,
    summary: `Updated ${brand_key} website settings`,
  });

  revalidateAllPublic();
  revalidatePath("/admin/settings");
  return { success: true };
}

export async function upsertNavigationItemAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = navigationItemSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid navigation item." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  if (id) {
    const { error } = await admin.from("navigation_items").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("navigation_items").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "navigation.updated" : "navigation.created",
    entityType: "navigation_item",
    entityId: id ?? "new",
    summary: `${id ? "Updated" : "Added"} ${fields.placement} link "${fields.label}"`,
  });

  updateTag(CACHE_TAGS.navigation);
  revalidatePath("/", "layout");
  revalidatePath("/admin/content/header");
  revalidatePath("/admin/content/footer");
  return { success: true };
}

export async function deleteNavigationItemAction(id: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { error } = await admin.from("navigation_items").delete().eq("id", id);
  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "navigation.deleted",
    entityType: "navigation_item",
    entityId: id,
    summary: "Deleted navigation item",
  });

  updateTag(CACHE_TAGS.navigation);
  revalidatePath("/", "layout");
  revalidatePath("/admin/content/header");
  revalidatePath("/admin/content/footer");
  return { success: true };
}

export async function updatePageSectionAction(
  pageSlug: ApprovedPageSlug,
  input: unknown,
  saveAsDraft = false
) {
  const actor = await requireAdminAction();
  const parsed = pageSectionSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid section data." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  const updatePayload = saveAsDraft
    ? { draft_data: fields as unknown as Record<string, Json> }
    : {
        ...fields,
        metadata: (fields.metadata ?? {}) as Record<string, Json>,
        draft_data: null,
      };

  const { error } = await admin.from("page_sections").update(updatePayload).eq("id", id);
  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: saveAsDraft ? "page_section.draft_saved" : "page_section.updated",
    entityType: "page_section",
    entityId: id,
    summary: `${saveAsDraft ? "Saved draft for" : "Published"} section on ${pageSlug}`,
  });

  if (!saveAsDraft) {
    revalidatePageSlug(pageSlug);
  }
  revalidatePath(`/admin/content/${pageSlug}`);
  revalidatePath("/admin/pmu");
  return { success: true };
}

export async function upsertSectionItemAction(pageSlug: ApprovedPageSlug, input: unknown) {
  const actor = await requireAdminAction();
  const parsed = pageSectionItemSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid item fields." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  if (id) {
    const { error } = await admin.from("page_section_items").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("page_section_items").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "section_item.updated" : "section_item.created",
    entityType: "page_section_item",
    entityId: id ?? "new",
    summary: `${id ? "Updated" : "Created"} section item "${fields.title}" on ${pageSlug}`,
  });

  revalidatePageSlug(pageSlug);
  revalidatePath(`/admin/content/${pageSlug}`);
  revalidatePath("/admin/pmu");
  return { success: true };
}

export async function deleteSectionItemAction(pageSlug: ApprovedPageSlug, id: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { error } = await admin.from("page_section_items").delete().eq("id", id);
  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "section_item.deleted",
    entityType: "page_section_item",
    entityId: id,
    summary: `Deleted section item on ${pageSlug}`,
  });

  revalidatePageSlug(pageSlug);
  revalidatePath(`/admin/content/${pageSlug}`);
  revalidatePath("/admin/pmu");
  return { success: true };
}

export async function updateSeoSettingsAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = seoSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid SEO configuration." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  const { data: updated, error } = await admin
    .from("seo_settings")
    .update(fields)
    .eq("id", id)
    .select("route_path")
    .single();

  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "seo.updated",
    entityType: "seo_settings",
    entityId: id,
    summary: `Updated SEO metadata for ${updated.route_path}`,
  });

  updateTag(CACHE_TAGS.seo);
  revalidatePath(updated.route_path);
  revalidatePath("/admin/seo");
  return { success: true };
}
