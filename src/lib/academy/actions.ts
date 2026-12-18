"use server";

import { requireAdminAction } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { storySchema } from "./story";

export async function saveStory(input: unknown, publish: boolean): Promise<{error?: string; revision?: string}> {
  const admin = await requireAdminAction();
  const result = storySchema.safeParse(input);
  if (!result.success || typeof publish !== "boolean") return { error: "Check chapter copy, timing and link settings." };
  const db = createAdminSupabaseClient();
  if (!db) return { error: "The server storage key is unavailable." };
  const { data, error } = await db.rpc("save_academy_story", {
    actor: admin.userId, payload: result.data, publish,
  });
  if (error || !data) return { error: "Could not save. Verify migration 004 and the selected assets." };
  if (publish) revalidatePath("/map-academy");
  revalidatePath("/admin/map-academy/story");
  return { revision: data };
}
