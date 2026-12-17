"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdminAction } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { CACHE_TAGS } from "@/lib/queries/public";
import { recordAuditLog } from "@/lib/security/audit";
import { sanitizeRichText } from "@/lib/security/sanitize";
import {
  blogPostSchema,
  clinicVideoSchema,
  faqSchema,
  testimonialSchema,
} from "@/lib/validations/cms";

export async function upsertClinicVideoAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = clinicVideoSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid video data." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  if (id) {
    const { error } = await admin.from("clinic_videos").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("clinic_videos").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "clinic_video.updated" : "clinic_video.created",
    entityType: "clinic_video",
    entityId: id ?? "new",
    summary: `${id ? "Updated" : "Added"} clinic video "${fields.title}"`,
  });

  updateTag(CACHE_TAGS.videos);
  updateTag(CACHE_TAGS.home);
  revalidatePath("/");
  revalidatePath("/admin/videos");
  return { success: true };
}

export async function deleteClinicVideoAction(id: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { data: video, error: fetchErr } = await admin
    .from("clinic_videos")
    .select("*")
    .eq("id", id)
    .single();
  if (fetchErr || !video) return { error: "Video not found." };

  const { error } = await admin.from("clinic_videos").delete().eq("id", id);
  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "clinic_video.deleted",
    entityType: "clinic_video",
    entityId: id,
    summary: `Removed clinic video "${video.title}"`,
  });

  updateTag(CACHE_TAGS.videos);
  updateTag(CACHE_TAGS.home);
  revalidatePath("/");
  revalidatePath("/admin/videos");
  return { success: true };
}

export async function upsertTestimonialAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = testimonialSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid testimonial fields." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  if (id) {
    const { error } = await admin.from("testimonials").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("testimonials").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "testimonial.updated" : "testimonial.created",
    entityType: "testimonial",
    entityId: id ?? "new",
    summary: `${id ? "Updated" : "Added"} testimonial by "${fields.reviewer_name}"`,
  });

  updateTag(CACHE_TAGS.testimonials);
  updateTag(CACHE_TAGS.home);
  updateTag(CACHE_TAGS.elara);
  updateTag(CACHE_TAGS.academy);
  revalidatePath("/");
  revalidatePath("/mayon-elara");
  revalidatePath("/map-academy");
  revalidatePath("/admin/testimonials");
  return { success: true };
}

export async function deleteTestimonialAction(id: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { error } = await admin.from("testimonials").delete().eq("id", id);
  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "testimonial.deleted",
    entityType: "testimonial",
    entityId: id,
    summary: "Deleted testimonial",
  });

  updateTag(CACHE_TAGS.testimonials);
  updateTag(CACHE_TAGS.home);
  updateTag(CACHE_TAGS.elara);
  updateTag(CACHE_TAGS.academy);
  revalidatePath("/");
  revalidatePath("/mayon-elara");
  revalidatePath("/map-academy");
  revalidatePath("/admin/testimonials");
  return { success: true };
}

export async function upsertBlogPostAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = blogPostSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid blog post fields." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, body_html, ...rest } = parsed.data;
  const sanitizedHtml = sanitizeRichText(body_html);
  const fields = { ...rest, body_html: sanitizedHtml };

  if (id) {
    const { error } = await admin.from("blog_posts").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("blog_posts").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "blog_post.updated" : "blog_post.created",
    entityType: "blog_post",
    entityId: id ?? fields.slug,
    summary: `${id ? "Updated" : "Created"} homepage blog preview "${fields.title}"`,
  });

  updateTag(CACHE_TAGS.blogs);
  updateTag(CACHE_TAGS.home);
  revalidatePath("/");
  revalidatePath("/admin/blogs");
  return { success: true };
}

export async function deleteBlogPostAction(id: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { error } = await admin.from("blog_posts").delete().eq("id", id);
  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "blog_post.deleted",
    entityType: "blog_post",
    entityId: id,
    summary: "Deleted blog post",
  });

  updateTag(CACHE_TAGS.blogs);
  updateTag(CACHE_TAGS.home);
  revalidatePath("/");
  revalidatePath("/admin/blogs");
  return { success: true };
}

export async function upsertFaqAction(input: unknown) {
  const actor = await requireAdminAction();
  const parsed = faqSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid FAQ fields." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { id, ...fields } = parsed.data;
  if (id) {
    const { error } = await admin.from("faqs").update(fields).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await admin.from("faqs").insert(fields);
    if (error) return { error: error.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: id ? "faq.updated" : "faq.created",
    entityType: "faq",
    entityId: id ?? "new",
    summary: `${id ? "Updated" : "Created"} FAQ "${fields.question}"`,
  });

  updateTag(CACHE_TAGS.faqs);
  updateTag(CACHE_TAGS.home);
  updateTag(CACHE_TAGS.elara);
  updateTag(CACHE_TAGS.academy);
  revalidatePath("/");
  revalidatePath("/mayon-elara");
  revalidatePath("/map-academy");
  revalidatePath("/admin/faqs");
  return { success: true };
}

export async function deleteFaqAction(id: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { error } = await admin.from("faqs").delete().eq("id", id);
  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "faq.deleted",
    entityType: "faq",
    entityId: id,
    summary: "Deleted FAQ",
  });

  updateTag(CACHE_TAGS.faqs);
  updateTag(CACHE_TAGS.home);
  updateTag(CACHE_TAGS.elara);
  updateTag(CACHE_TAGS.academy);
  revalidatePath("/");
  revalidatePath("/mayon-elara");
  revalidatePath("/map-academy");
  revalidatePath("/admin/faqs");
  return { success: true };
}

const REORDERABLE_TABLES = [
  "clinic_videos",
  "testimonials",
  "blog_posts",
  "faqs",
  "treatments",
  "navigation_items",
  "page_section_items",
] as const;

export type ReorderableTable = (typeof REORDERABLE_TABLES)[number];

export async function reorderRecordsAction(table: ReorderableTable, orderedIds: string[]) {
  const actor = await requireAdminAction();
  if (!REORDERABLE_TABLES.includes(table)) {
    return { error: "Invalid reorder target." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  for (let idx = 0; idx < orderedIds.length; idx += 1) {
    const id = orderedIds[idx]!;
    await admin.from(table).update({ display_order: idx + 1 }).eq("id", id);
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: `${table}.reordered`,
    entityType: table,
    entityId: "batch",
    summary: `Reordered ${orderedIds.length} records in ${table}`,
  });

  updateTag(CACHE_TAGS.home);
  updateTag(CACHE_TAGS.videos);
  updateTag(CACHE_TAGS.testimonials);
  updateTag(CACHE_TAGS.blogs);
  updateTag(CACHE_TAGS.faqs);
  updateTag(CACHE_TAGS.treatments);
  updateTag(CACHE_TAGS.navigation);
  revalidatePath("/", "layout");
  return { success: true };
}
