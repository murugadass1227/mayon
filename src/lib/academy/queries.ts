import { createPublicSupabaseClient, createServerSupabaseClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";
import { storySchema } from "./story";

type Tables = Database["public"]["Tables"];
type Version = Tables["academy_animation_settings"]["Row"] & {
  academy_story_scenes: Tables["academy_story_scenes"]["Row"][];
};

export async function getStory(state: "published" | "draft" | "archived", revision?: string) {
  const db = state === "published" ? createPublicSupabaseClient() : await createServerSupabaseClient();
  if (!db) return null;
  let query = db.from("academy_animation_settings")
    .select("*,academy_story_scenes(*)").eq("state", state);
  if (revision) query = query.eq("id", revision);
  const { data, error } = await query.order("created_at", { ascending: false })
    .limit(1).abortSignal(AbortSignal.timeout(3500)).maybeSingle().overrideTypes<Version, { merge: false }>();
  if (error || !data) return null;
  const parsed = storySchema.safeParse({
    enabled: data.experience_enabled,
    skip: data.skip_story_enabled,
    desktop: data.desktop_quality_preset,
    mobile: data.mobile_quality_preset,
    desktopDuration: data.desktop_scroll_duration,
    mobileDuration: data.mobile_scroll_duration,
    fallback: data.fallback_mode,
    primary: data.ctas.primary,
    secondary: data.ctas.secondary,
    scenes: data.academy_story_scenes.sort((a, b) => a.scene_order - b.scene_order).map(row => ({
      slug: row.slug, title: row.title, description: row.description,
      start: row.progress_start, end: row.progress_end, model: row.model_asset_id,
      poster: row.poster_asset_id, video: row.fallback_video_asset_id,
    })),
  });
  return parsed.success ? parsed.data : null;
}
