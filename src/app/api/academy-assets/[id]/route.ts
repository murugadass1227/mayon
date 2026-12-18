import { z } from "zod";
import { getSupabasePublicConfig } from "@/lib/supabase/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };
const missing = () => new Response(null, { status: 404, headers });

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) return missing();
  try {
    // Both the version lookup and the Storage signature use the caller's RLS policies.
    const db = await createServerSupabaseClient();
    if (!db) return missing();
    const { data } = await db.from("academy_3d_assets")
      .select("storage_path").eq("id", id).maybeSingle();
    const path = data?.storage_path;
    if (!path || !/^[0-9a-f-]{36}\.(glb|jpg|png|webp|mp4)$/.test(path)) return missing();

    const { data: link } = await db.storage.from("academy-3d-assets").createSignedUrl(path, 300);
    if (!link) return missing();
    const destination = new URL(link.signedUrl);
    const storage = new URL(getSupabasePublicConfig().url);
    if (destination.origin !== storage.origin || destination.username || destination.password ||
        !destination.pathname.endsWith("/storage/v1/object/sign/academy-3d-assets/" + path) ||
        !destination.searchParams.get("token")) return missing();

    return new Response(null, {
      status: 307,
      headers: { ...headers, Location: destination.href },
    });
  } catch {
    return missing();
  }
}
