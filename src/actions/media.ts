"use server";

import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { recordAuditLog } from "@/lib/security/audit";
import type { BrandKey, MediaAssetRow, MediaBucket } from "@/types/database";

const IMAGE_MIME_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/avif"]);
const VIDEO_MIME_TYPES = new Set(["video/mp4", "video/webm"]);
const DOC_MIME_TYPES = new Set(["application/pdf"]);
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
const MAX_DOC_BYTES = 15 * 1024 * 1024;

const ALLOWED_BUCKETS: Set<MediaBucket> = new Set([
  "branding",
  "hero-images",
  "treatment-images",
  "clinic-videos",
  "blog-images",
  "general-media",
  "private-drafts",
]);

function safeExtension(filename: string, mimeType: string): string {
  const fromMime: Record<string, string> = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "image/avif": ".avif",
    "video/mp4": ".mp4",
    "video/webm": ".webm",
    "application/pdf": ".pdf",
  };
  return fromMime[mimeType] ?? ".bin";
}

export async function uploadMediaAssetAction(
  formData: FormData,
): Promise<{ success?: boolean; error?: string; asset?: MediaAssetRow }> {
  const actor = await requireAdminAction();
  const file = formData.get("file");
  const bucketRaw = String(formData.get("bucket") ?? "general-media") as MediaBucket;
  const rawBrand = String(formData.get("brandKey") ?? "mayon");
  const brandKey: BrandKey = rawBrand === "elara" || rawBrand === "academy" ? rawBrand : "mayon";
  const altText = String(formData.get("altText") ?? "").trim().slice(0, 200);

  if (!(file instanceof File) || file.size === 0) {
    return { error: "Please choose a valid file to upload." };
  }

  if (!ALLOWED_BUCKETS.has(bucketRaw)) {
    return { error: "Invalid destination storage bucket." };
  }

  const isImage = IMAGE_MIME_TYPES.has(file.type);
  const isVideo = VIDEO_MIME_TYPES.has(file.type);
  const isDoc = DOC_MIME_TYPES.has(file.type);

  if (!isImage && !isVideo && !isDoc) {
    return {
      error: "Unsupported file format. Upload PNG, JPG, WebP, AVIF images, MP4/WebM videos, or PDF brochures.",
    };
  }

  if (isImage && file.size > MAX_IMAGE_BYTES) {
    return { error: "Images must be 15 MB or smaller." };
  }

  if (isDoc && file.size > MAX_DOC_BYTES) {
    return { error: "PDF documents must be 15 MB or smaller." };
  }

  if (isVideo && file.size > MAX_VIDEO_BYTES) {
    return { error: "Videos must be 50 MB or smaller." };
  }

  if (isDoc && bucketRaw !== "general-media" && bucketRaw !== "private-drafts") {
    return { error: "PDF brochures must be uploaded to general-media or private-drafts." };
  }

  if (bucketRaw !== "clinic-videos" && bucketRaw !== "private-drafts" && bucketRaw !== "treatment-images" && isVideo) {
    return { error: "Videos must be uploaded to clinic-videos, treatment-images, or private-drafts." };
  }

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Storage service unavailable." };

  const baseSlug = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

  const uniqueName = `${baseSlug || "asset"}-${crypto.randomUUID().slice(0, 8)}${safeExtension(file.name, file.type)}`;
  const storagePath = `uploads/${new Date().toISOString().slice(0, 7)}/${uniqueName}`;

  const buffer = Buffer.from(await file.arrayBuffer());
  const { error: uploadErr } = await admin.storage
    .from(bucketRaw)
    .upload(storagePath, buffer, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadErr) {
    return { error: uploadErr.message };
  }

  const isPublic = bucketRaw !== "private-drafts";
  const publicUrl = isPublic
    ? admin.storage.from(bucketRaw).getPublicUrl(storagePath).data.publicUrl
    : "";

  const { data: asset, error: dbErr } = await admin
    .from("media_assets")
    .insert({
      brand_key: brandKey,
      bucket: bucketRaw,
      storage_path: storagePath,
      public_url: publicUrl,
      file_name: file.name,
      alt_text: altText || baseSlug.replace(/-/g, " "),
      mime_type: file.type,
      file_size_bytes: file.size,
      media_type: isVideo ? "video" : isDoc ? "document" : "image",
      is_public: isPublic,
      uploaded_by: actor.userId,
    })
    .select("*")
    .single();

  if (dbErr) {
    return { error: dbErr.message };
  }

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "media.uploaded",
    entityType: "media_asset",
    entityId: asset.id,
    summary: `Uploaded ${asset.media_type} "${file.name}" to ${bucketRaw}`,
  });

  revalidatePath("/admin/media");
  return { success: true, asset };
}

export async function updateMediaAltAction(id: string, altText: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { error } = await admin
    .from("media_assets")
    .update({ alt_text: altText.trim().slice(0, 200) })
    .eq("id", id);

  if (error) return { error: error.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "media.updated_alt",
    entityType: "media_asset",
    entityId: id,
    summary: "Updated media alt text",
  });

  revalidatePath("/admin/media");
  return { success: true };
}

export async function deleteMediaAssetAction(id: string) {
  const actor = await requireAdminAction();
  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Database service unavailable." };

  const { data: asset, error: findErr } = await admin
    .from("media_assets")
    .select("*")
    .eq("id", id)
    .single();

  if (findErr || !asset) {
    return { error: "Media asset not found." };
  }

  // Prevent accidentally breaking live references if public URL is actively referenced
  if (asset.public_url) {
    const [{ count: treatCount }, { count: videoCount }, { count: blogCount }] =
      await Promise.all([
        admin
          .from("treatments")
          .select("id", { count: "exact", head: true })
          .eq("image_url", asset.public_url),
        admin
          .from("clinic_videos")
          .select("id", { count: "exact", head: true })
          .or(`video_url.eq.${asset.public_url},poster_url.eq.${asset.public_url}`),
        admin
          .from("blog_posts")
          .select("id", { count: "exact", head: true })
          .eq("image_url", asset.public_url),
      ]);

    const refs = (treatCount ?? 0) + (videoCount ?? 0) + (blogCount ?? 0);
    if (refs > 0) {
      return {
        error: `This media file is currently referenced by ${refs} published/draft item(s). Replace its usage before deleting.`,
      };
    }
  }

  await admin.storage.from(asset.bucket).remove([asset.storage_path]);
  const { error: delErr } = await admin.from("media_assets").delete().eq("id", id);
  if (delErr) return { error: delErr.message };

  await recordAuditLog({
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "media.deleted",
    entityType: "media_asset",
    entityId: id,
    summary: `Deleted media "${asset.file_name}" from ${asset.bucket}`,
  });

  revalidatePath("/admin/media");
  return { success: true };
}
