import { getStory } from "@/lib/academy/queries";
import { requireAdminPage } from "@/lib/auth/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { StoryEditor } from "./StoryEditor";

export default async function AcademyStoryAdminPage() {
  await requireAdminPage();
  const db = await createServerSupabaseClient();
  if (!db) throw new Error("Academy story storage is unavailable.");

  // A null story may mean a new installation or a failed read. Avoid editing
  // starter content over an existing version that could not be loaded.
  const [versions, draft, published, archived] = await Promise.all([
    db.from("academy_animation_settings").select("state").in("state", ["draft", "published"]),
    getStory("draft"),
    getStory("published"),
    getStory("archived"),
  ]);

  if (versions.error || versions.data.some(({ state }) => !(state === "draft" ? draft : published))) {
    return (
      <div role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm">
        Could not load the MAP Academy story. Check the database connection and confirm that
        migration 004 has been applied, then reload this page.
      </div>
    );
  }

  return <StoryEditor draft={draft} published={published} archived={archived} />;
}
