import { randomUUID } from "node:crypto";
import { InvalidAsset, parseAcademyUpload } from "@/lib/academy/upload";
import { requireAdminAction } from "@/lib/auth/admin";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { createAdminSupabaseClient } from "@/lib/supabase/server";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const actor = await requireAdminAction().catch(() => null);
  if (!actor) return fail("An active administrator account is required.", 401);

  // Multipart forms can be submitted cross-origin without CORS preflight.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") ?? new URL(request.url).host;
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host ||
      !/^https?:\/\//i.test(origin) || request.headers.get("sec-fetch-site") === "cross-site") {
    return fail("Upload from the academy editor on this site.", 403);
  }
  if (!checkRateLimit("academy-assets:" + actor.userId, 30, 10 * 60 * 1000).allowed) {
    return fail("Too many uploads. Please try again in a few minutes.", 429);
  }

  let asset;
  try {
    asset = await parseAcademyUpload(request);
  } catch (error) {
    if (error instanceof InvalidAsset) return fail(error.message, error.status);
    return fail("Invalid upload. Check the file format and description.", 400);
  }

  const db = createAdminSupabaseClient();
  if (!db) return fail("Academy storage is unavailable.", 503);
  const bucket = db.storage.from("academy-3d-assets");
  const id = randomUUID();
  const path = id + "." + asset.ext;
  let uploaded = false;
  try {
    const file = await bucket.upload(path, asset.bytes, {
      contentType: asset.type, upsert: false, cacheControl: "0",
    });
    if (file.error) return fail("Could not store the file. Check the academy bucket.", 502);
    uploaded = true;

    const row = await db.from("academy_3d_assets").insert({
      id, asset_type: asset.kind, storage_path: path, filename: asset.filename,
      mime_type: asset.type, file_size: asset.bytes.length, alt_text: asset.alt,
    });
    if (row.error) throw row.error;

    const audit = await db.from("audit_logs").insert({
      brand_key: "academy", actor_id: actor.userId, actor_email: actor.email,
      action: "upload", entity_type: "academy_3d_asset", entity_id: id,
      summary: "Uploaded academy story " + asset.kind,
      metadata: { mime_type: asset.type, file_size: asset.bytes.length },
    });
    if (audit.error) throw audit.error;
    return Response.json({ id }, { status: 201 });
  } catch {
    // Storage and PostgREST are separate services. Clean up only this request's new object.
    if (uploaded) {
      await Promise.allSettled([
        db.from("academy_3d_assets").delete().eq("id", id),
        bucket.remove([path]),
      ]);
    }
    return fail("Could not save the asset and its audit entry.", 502);
  }
}
