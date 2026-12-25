"use client";

import {
  createMediaUploadUrlAction,
  finalizeMediaUploadAction,
} from "@/actions/media";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import type { BrandKey, MediaAssetRow, MediaBucket } from "@/types/database";

/**
 * Uploads media directly from the browser to Supabase Storage via a one-time
 * signed upload URL so high-resolution images (>1 MB), PDFs, and videos bypass
 * both Next.js's 1 MB Server Action default and Vercel's 4.5 MB function body limit.
 */
export async function uploadMediaFileDirect({
  file,
  bucket,
  brandKey,
  altText,
}: {
  file: File;
  bucket: MediaBucket;
  brandKey: BrandKey;
  altText?: string;
}): Promise<{ asset?: MediaAssetRow; error?: string }> {
  try {
    const init = await createMediaUploadUrlAction({
      fileName: file.name,
      mimeType: file.type,
      fileSize: file.size,
      bucket,
    });

    if (init.error || !init.storagePath || !init.token || !init.bucket) {
      return { error: init.error ?? "Unable to prepare upload." };
    }

    const supabase = createBrowserSupabaseClient();
    const { error: uploadErr } = await supabase.storage
      .from(init.bucket)
      .uploadToSignedUrl(init.storagePath, init.token, file, {
        contentType: file.type,
        cacheControl: "31536000",
        upsert: false,
      });

    if (uploadErr) {
      return { error: uploadErr.message };
    }

    const done = await finalizeMediaUploadAction({
      bucket: init.bucket,
      storagePath: init.storagePath,
      fileName: file.name,
      mimeType: file.type,
      fileSize: file.size,
      brandKey,
      altText,
    });

    if (done.error || !done.asset) {
      return { error: done.error ?? "File uploaded, but saving metadata failed." };
    }

    return { asset: done.asset };
  } catch (err) {
    return {
      error:
        err instanceof Error && err.message
          ? err.message
          : "Upload failed. Please check your connection and try again.",
    };
  }
}
