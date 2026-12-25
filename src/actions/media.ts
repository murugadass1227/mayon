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

function validateMediaUploadMeta({
  fileName,
  mimeType,
  fileSize,
  bucket,
}: {
  fileName: string;
  mimeType: string;
  fileSize: number;
  bucket: MediaBucket;
}):
  | {
      ok: true;
      isImage: boolean;
      isVideo: boolean;
      isDoc: boolean;
      mediaType: "image" | "video" | "document";
      storagePath: string;
      baseSlug: string;
    }
  | { ok: false; error: string } {
  if (!fileName || fileSize <= 0) {
    return { ok: false, error: "Please choose a valid file to upload." };
  }

  if (!ALLOWED_BUCKETS.has(bucket)) {
    return { ok: false, error: "Invalid destination storage bucket." };
  }

  const isImage = IMAGE_MIME_TYPES.has(mimeType);
  const isVideo = VIDEO_MIME_TYPES.has(mimeType);
  const isDoc = DOC_MIME_TYPES.has(mimeType);

  if (!isImage && !isVideo && !isDoc) {
    return {
      ok: false,
      error:
        "Unsupported file format. Upload PNG, JPG, WebP, AVIF images, MP4/WebM videos, or PDF brochures.",
    };
  }

  if (isImage && fileSize > MAX_IMAGE_BYTES) {
    return { ok: false, error: "Images must be 15 MB or smaller." };
  }

  if (isDoc && fileSize > MAX_DOC_BYTES) {
    return { ok: false, error: "PDF documents must be 15 MB or smaller." };
  }

  if (isVideo && fileSize > MAX_VIDEO_BYTES) {
    return { ok: false, error: "Videos must be 50 MB or smaller." };
  }

  if (isDoc && bucket !== "general-media" && bucket !== "private-drafts") {
    return {
      ok: false,
      error: "PDF brochures must be uploaded to general-media or private-drafts.",
    };
  }

  if (
    bucket !== "clinic-videos" &&
    bucket !== "private-drafts" &&
    bucket !== "treatment-images" &&
    isVideo
  ) {
    return {
      ok: false,
      error: "Videos must be uploaded to clinic-videos, treatment-images, or private-drafts.",
    };
  }

  const baseSlug = fileName
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

  const uniqueName = `${baseSlug || "asset"}-${crypto.randomUUID().slice(0, 8)}${safeExtension(fileName, mimeType)}`;
  const storagePath = `uploads/${new Date().toISOString().slice(0, 7)}/${uniqueName}`;

  return {
    ok: true,
    isImage,
    isVideo,
    isDoc,
    mediaType: isVideo ? "video" : isDoc ? "document" : "image",
    storagePath,
    baseSlug,
  };
}

const VALID_UPLOAD_PATH_RE =
  /^uploads\/\d{4}-\d{2}\/[a-z0-9-]+-[a-f0-9]{8}\.(png|jpg|webp|avif|mp4|webm|pdf)$/;

export async function createMediaUploadUrlAction(input: {
  fileName: string;
  mimeType: string;
  fileSize: number;
  bucket: MediaBucket;
}): Promise<{
  error?: string;
  bucket?: MediaBucket;
  storagePath?: string;
  token?: string;
}> {
  await requireAdminAction();

  const check = validateMediaUploadMeta(input);
  if (!check.ok) return { error: check.error };

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Storage service unavailable." };

  const { data, error } = await admin.storage
    .from(input.bucket)
    .createSignedUploadUrl(check.storagePath, { upsert: false });

  if (error || !data?.token) {
    return { error: error?.message ?? "Could not create signed upload URL." };
  }

  return {
    bucket: input.bucket,
    storagePath: check.storagePath,
    token: data.token,
  };
}

export async function finalizeMediaUploadAction(input: {
  bucket: MediaBucket;
  storagePath: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  brandKey?: BrandKey;
  altText?: string;
}): Promise<{ success?: boolean; error?: string; asset?: MediaAssetRow }> {
  const actor = await requireAdminAction();

  if (!ALLOWED_BUCKETS.has(input.bucket)) {
    return { error: "Invalid destination storage bucket." };
  }
  if (!VALID_UPLOAD_PATH_RE.test(input.storagePath)) {
    return { error: "Invalid upload storage path." };
  }

  const check = validateMediaUploadMeta({
    fileName: input.fileName,
    mimeType: input.mimeType,
    fileSize: input.fileSize,
    bucket: input.bucket,
  });
  if (!check.ok) return { error: check.error };

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Storage service unavailable." };

  const slashIdx = input.storagePath.lastIndexOf("/");
  const folder = input.storagePath.slice(0, slashIdx);
  const fileObjName = input.storagePath.slice(slashIdx + 1);
  const { data: listed, error: listErr } = await admin.storage
    .from(input.bucket)
    .list(folder, { search: fileObjName, limit: 1 });

  const uploadedObj = listed?.find((o) => o.name === fileObjName);
  if (listErr || !uploadedObj) {
    return { error: "Uploaded file could not be verified in storage. Please try again." };
  }

  const brandKey: BrandKey =
    input.brandKey === "elara" || input.brandKey === "academy" ? input.brandKey : "mayon";
  const isPublic = input.bucket !== "private-drafts";
  const publicUrl = isPublic
    ? admin.storage.from(input.bucket).getPublicUrl(input.storagePath).data.publicUrl
    : "";

  const verifiedSize =
    typeof uploadedObj.metadata?.size === "number" && uploadedObj.metadata.size > 0
      ? uploadedObj.metadata.size
      : input.fileSize;
  const altText = String(input.altText ?? "").trim().slice(0, 200);

  const { data: asset, error: dbErr } = await admin
    .from("media_assets")
    .insert({
      brand_key: brandKey,
      bucket: input.bucket,
      storage_path: input.storagePath,
      public_url: publicUrl,
      file_name: input.fileName.slice(0, 180),
      alt_text: altText || check.baseSlug.replace(/-/g, " "),
      mime_type: input.mimeType,
      file_size_bytes: verifiedSize,
      media_type: check.mediaType,
      is_public: isPublic,
      uploaded_by: actor.userId,
    })
    .select("*")
    .single();

  if (dbErr) {
    await admin.storage.from(input.bucket).remove([input.storagePath]);
    return { error: dbErr.message };
  }

  await recordAuditLog({
    brandKey,
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "media.uploaded",
    entityType: "media_asset",
    entityId: asset.id,
    summary: `Uploaded ${asset.media_type} "${input.fileName}" to ${input.bucket}`,
  });

  revalidatePath("/admin/media");
  revalidatePath("/admin/images");
  return { success: true, asset };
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

  const check = validateMediaUploadMeta({
    fileName: file.name,
    mimeType: file.type,
    fileSize: file.size,
    bucket: bucketRaw,
  });
  if (!check.ok) return { error: check.error };

  const admin = createAdminSupabaseClient();
  if (!admin) return { error: "Storage service unavailable." };

  const buffer = Buffer.from(await file.arrayBuffer());
  const { error: uploadErr } = await admin.storage
    .from(bucketRaw)
    .upload(check.storagePath, buffer, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadErr) {
    return { error: uploadErr.message };
  }

  const isPublic = bucketRaw !== "private-drafts";
  const publicUrl = isPublic
    ? admin.storage.from(bucketRaw).getPublicUrl(check.storagePath).data.publicUrl
    : "";

  const { data: asset, error: dbErr } = await admin
    .from("media_assets")
    .insert({
      brand_key: brandKey,
      bucket: bucketRaw,
      storage_path: check.storagePath,
      public_url: publicUrl,
      file_name: file.name,
      alt_text: altText || check.baseSlug.replace(/-/g, " "),
      mime_type: file.type,
      file_size_bytes: file.size,
      media_type: check.mediaType,
      is_public: isPublic,
      uploaded_by: actor.userId,
    })
    .select("*")
    .single();

  if (dbErr) {
    return { error: dbErr.message };
  }

  await recordAuditLog({
    brandKey,
    actorId: actor.userId,
    actorEmail: actor.email,
    action: "media.uploaded",
    entityType: "media_asset",
    entityId: asset.id,
    summary: `Uploaded ${asset.media_type} "${file.name}" to ${bucketRaw}`,
  });

  revalidatePath("/admin/media");
  revalidatePath("/admin/images");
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
  revalidatePath("/admin/images");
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
    const url = asset.public_url;
    const [
      { count: treatCount },
      { count: videoCount },
      { count: blogCount },
      { count: secCount },
      { count: itemCount },
      { count: siteCount },
      { count: seoCount },
      { count: testCount },
    ] = await Promise.all([
      admin.from("treatments").select("id", { count: "exact", head: true }).eq("image_url", url),
      admin
        .from("clinic_videos")
        .select("id", { count: "exact", head: true })
        .or(`video_url.eq.${url},poster_url.eq.${url}`),
      admin.from("blog_posts").select("id", { count: "exact", head: true }).eq("image_url", url),
      admin.from("page_sections").select("id", { count: "exact", head: true }).eq("image_url", url),
      admin
        .from("page_section_items")
        .select("id", { count: "exact", head: true })
        .eq("image_url", url),
      admin
        .from("site_settings")
        .select("id", { count: "exact", head: true })
        .or(`logo_url.eq.${url},about_logo_url.eq.${url},chat_avatar_url.eq.${url}`),
      admin
        .from("seo_settings")
        .select("id", { count: "exact", head: true })
        .eq("og_image_url", url),
      admin.from("testimonials").select("id", { count: "exact", head: true }).eq("photo_url", url),
    ]);

    const refs =
      (treatCount ?? 0) +
      (videoCount ?? 0) +
      (blogCount ?? 0) +
      (secCount ?? 0) +
      (itemCount ?? 0) +
      (siteCount ?? 0) +
      (seoCount ?? 0) +
      (testCount ?? 0);
    if (refs > 0) {
      return {
        error: `This media file is currently referenced by ${refs} live item(s). Replace its usage in Image Manager before deleting.`,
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
  revalidatePath("/admin/images");
  return { success: true };
}
