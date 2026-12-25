"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { requireAdminAction } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { CACHE_TAGS } from "@/lib/queries/public";
import { recordAuditLog } from "@/lib/security/audit";
import { sanitizeUrl } from "@/lib/security/sanitize";
import type { ApprovedPageSlug, BrandKey, Json, MediaAssetRow, MediaBucket } from "@/types/database";

const safeOptionalUrl = z
  .string()
  .trim()
  .refine((val) => val === "" || Boolean(sanitizeUrl(val)), {
    message: "Enter a valid https:// URL or internal / path.",
  });

const updateImageSlotSchema = z.object({
  slotKind: z.enum([
    "site_settings_logo",
    "site_settings_about_logo",
    "site_settings_chat_avatar",
    "site_settings_meta",
    "page_section",
    "page_section_item",
    "treatment",
    "blog_post",
    "seo_settings",
    "testimonial",
    "clinic_video_poster",
  ]),
  entityId: z.string().trim().min(1),
  brandKey: z.enum(["mayon", "elara", "academy"]),
  metaKey: z.string().trim().max(80).optional(),
  pageSlug: z.string().trim().max(80).optional(),
  imageUrl: safeOptionalUrl,
  altText: z.string().trim().max(220).optional(),
  label: z.string().trim().max(160).optional(),
});

export type UpdateImageSlotInput = z.infer<typeof updateImageSlotSchema>;

export async function listMediaAssetsForPickerAction(params?: {
  brandFilter?: BrandKey | "all";
  bucket?: MediaBucket | "all";
  mediaType?: "image" | "video" | "document" | "all";
  search?: string;
}): Promise<{ assets: MediaAssetRow[]; error?: string }> {
  await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { assets: [], error: "Database service unavailable." };

  let query = admin
    .from("media_assets")
    .select("*")
    .eq("is_public", true)
    .order("created_at", { ascending: false })
    .limit(200);

  if (params?.brandFilter && params.brandFilter !== "all") {
    query = query.eq("brand_key", params.brandFilter);
  }
  if (params?.bucket && params.bucket !== "all") {
    query = query.eq("bucket", params.bucket);
  }
  if (params?.mediaType && params.mediaType !== "all") {
    query = query.eq("media_type", params.mediaType);
  }

  const { data, error } = await query;
  if (error) return { assets: [], error: error.message };

  const term = params?.search?.trim().toLowerCase() ?? "";
  const assets = (data ?? []).filter((a) => {
    if (!a.public_url) return false;
    if (!term) return true;
    return (
      a.file_name.toLowerCase().includes(term) ||
      a.alt_text.toLowerCase().includes(term) ||
      a.storage_path.toLowerCase().includes(term)
    );
  });

  return { assets };
}

function revalidateForBrandOrPage(pageSlug?: string) {
  switch (pageSlug as ApprovedPageSlug | undefined) {
    case "home":
      updateTag(CACHE_TAGS.home);
      revalidatePath("/");
      return;
    case "about":
      updateTag(CACHE_TAGS.about);
      revalidatePath("/about");
      return;
    case "services":
      updateTag(CACHE_TAGS.services);
      revalidatePath("/services");
      return;
    case "pmu":
      updateTag(CACHE_TAGS.pmu);
      revalidatePath("/pmu");
      return;
    case "mayon-elara":
      updateTag(CACHE_TAGS.elara);
      revalidatePath("/mayon-elara");
      return;
    case "map-academy":
      updateTag(CACHE_TAGS.academy);
      revalidatePath("/map-academy");
      return;
    case "contact":
      updateTag(CACHE_TAGS.contact);
      revalidatePath("/contact");
      return;
    case "privacy-policy":
      updateTag(CACHE_TAGS.privacy);
      revalidatePath("/privacy-policy");
      return;
    default:
      updateTag(CACHE_TAGS.site);
      updateTag(CACHE_TAGS.home);
      updateTag(CACHE_TAGS.about);
      updateTag(CACHE_TAGS.services);
      updateTag(CACHE_TAGS.pmu);
      updateTag(CACHE_TAGS.elara);
      updateTag(CACHE_TAGS.academy);
      revalidatePath("/", "layout");
  }
}

export async function updateImageSlotAction(
  input: UpdateImageSlotInput
): Promise<{ success?: boolean; error?: string }> {
  const actor = await requireAdminAction();
  const parsed = updateImageSlotSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid image update payload." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { slotKind, entityId, brandKey, metaKey, pageSlug, imageUrl, altText, label } = parsed.data;
  const safeAlt = (altText ?? "").trim();

  let updateError: string | null = null;

  switch (slotKind) {
    case "site_settings_logo": {
      if (!imageUrl) return { error: "Primary brand logo URL cannot be empty." };
      const { error } = await admin
        .from("site_settings")
        .update({
          logo_url: imageUrl,
          ...(altText !== undefined ? { logo_alt: safeAlt } : {}),
        })
        .eq("brand_key", brandKey);
      updateError = error?.message ?? null;
      updateTag(CACHE_TAGS.site);
      revalidatePath("/", "layout");
      revalidatePath("/admin/settings");
      revalidatePath("/admin/content/header");
      break;
    }

    case "site_settings_about_logo": {
      const { error } = await admin
        .from("site_settings")
        .update({ about_logo_url: imageUrl })
        .eq("brand_key", brandKey);
      updateError = error?.message ?? null;
      updateTag(CACHE_TAGS.site);
      revalidatePath("/", "layout");
      revalidatePath("/about");
      revalidatePath("/map-academy");
      revalidatePath("/admin/settings");
      break;
    }

    case "site_settings_chat_avatar": {
      const { error } = await admin
        .from("site_settings")
        .update({ chat_avatar_url: imageUrl })
        .eq("brand_key", brandKey);
      updateError = error?.message ?? null;
      updateTag(CACHE_TAGS.site);
      revalidatePath("/", "layout");
      revalidatePath("/admin/settings");
      break;
    }

    case "site_settings_meta": {
      const ALLOWED_META_KEYS = new Set([
        "logo_ivory_url",
        "crest_logo_url",
        "hand_foot_banner_url",
      ]);
      if (!metaKey || !ALLOWED_META_KEYS.has(metaKey)) {
        return { error: "Unsupported brand branding image slot." };
      }
      const { data: current, error: fetchErr } = await admin
        .from("site_settings")
        .select("metadata")
        .eq("brand_key", brandKey)
        .single();
      if (fetchErr || !current) return { error: fetchErr?.message ?? "Brand settings not found." };

      const nextMeta: Record<string, Json> = { ...(current.metadata ?? {}) };
      nextMeta[metaKey] = imageUrl;

      const { error } = await admin
        .from("site_settings")
        .update({ metadata: nextMeta })
        .eq("brand_key", brandKey);
      updateError = error?.message ?? null;
      updateTag(CACHE_TAGS.site);
      updateTag(CACHE_TAGS.elara);
      updateTag(CACHE_TAGS.academy);
      revalidatePath("/", "layout");
      revalidatePath("/admin/settings");
      break;
    }

    case "page_section": {
      const { error } = await admin
        .from("page_sections")
        .update({
          image_url: imageUrl,
          ...(altText !== undefined ? { image_alt: safeAlt } : {}),
          draft_data: null,
        })
        .eq("id", entityId);
      updateError = error?.message ?? null;
      revalidateForBrandOrPage(pageSlug);
      if (pageSlug) revalidatePath(`/admin/content/${pageSlug}`);
      revalidatePath("/admin/pmu");
      break;
    }

    case "page_section_item": {
      const { error } = await admin
        .from("page_section_items")
        .update({
          image_url: imageUrl,
          ...(altText !== undefined ? { image_alt: safeAlt } : {}),
        })
        .eq("id", entityId);
      updateError = error?.message ?? null;
      revalidateForBrandOrPage(pageSlug);
      if (pageSlug) revalidatePath(`/admin/content/${pageSlug}`);
      revalidatePath("/admin/pmu");
      break;
    }

    case "treatment": {
      const { error } = await admin
        .from("treatments")
        .update({
          image_url: imageUrl,
          ...(altText !== undefined ? { image_alt: safeAlt } : {}),
        })
        .eq("id", entityId);
      updateError = error?.message ?? null;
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
      break;
    }

    case "blog_post": {
      const { error } = await admin
        .from("blog_posts")
        .update({
          image_url: imageUrl,
          ...(altText !== undefined ? { image_alt: safeAlt } : {}),
        })
        .eq("id", entityId);
      updateError = error?.message ?? null;
      updateTag(CACHE_TAGS.blogs);
      updateTag(CACHE_TAGS.home);
      revalidatePath("/");
      revalidatePath("/admin/blogs");
      break;
    }

    case "seo_settings": {
      const { data: updated, error } = await admin
        .from("seo_settings")
        .update({ og_image_url: imageUrl })
        .eq("id", entityId)
        .select("route_path")
        .single();
      updateError = error?.message ?? null;
      updateTag(CACHE_TAGS.seo);
      if (updated?.route_path) revalidatePath(updated.route_path);
      revalidatePath("/admin/seo");
      break;
    }

    case "testimonial": {
      const { error } = await admin
        .from("testimonials")
        .update({
          photo_url: imageUrl,
          ...(altText !== undefined ? { photo_alt: safeAlt } : {}),
        })
        .eq("id", entityId);
      updateError = error?.message ?? null;
      updateTag(CACHE_TAGS.testimonials);
      updateTag(CACHE_TAGS.home);
      updateTag(CACHE_TAGS.elara);
      updateTag(CACHE_TAGS.academy);
      revalidatePath("/");
      revalidatePath("/mayon-elara");
      revalidatePath("/map-academy");
      revalidatePath("/admin/testimonials");
      break;
    }

    case "clinic_video_poster": {
      const { error } = await admin
        .from("clinic_videos")
        .update({ poster_url: imageUrl })
        .eq("id", entityId);
      updateError = error?.message ?? null;
      updateTag(CACHE_TAGS.videos);
      updateTag(CACHE_TAGS.home);
      revalidatePath("/");
      revalidatePath("/admin/videos");
      break;
    }
  }

  if (updateError) {
    return { error: updateError };
  }

  await recordAuditLog({
    brandKey,
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "image_slot.updated",
    entityType: slotKind,
    entityId,
    summary: `Updated image for "${label || metaKey || entityId}"`,
  });

  revalidatePath("/admin/images");
  revalidatePath("/admin/media");
  return { success: true };
}
