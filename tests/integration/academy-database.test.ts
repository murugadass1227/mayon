import { Blob } from "node:buffer";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { pgcrypto } from "@electric-sql/pglite/contrib/pgcrypto";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { defaults, storySchema, type Story } from "@/lib/academy/story";

// No credentials or network. Only the Supabase-managed schema and roles are
// simulated. The profile trigger, is_admin(), policies and RPC all come from SQL.
const platform = `
create role anon;
create role authenticated;
create role service_role bypassrls;
create schema auth;
create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb);
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid;
$$;
create schema storage;
create table storage.buckets (
  id text primary key, name text unique, public boolean, file_size_limit bigint, allowed_mime_types text[]
);
create table storage.objects (
  bucket_id text references storage.buckets, name text, primary key (bucket_id, name)
);
alter table storage.objects enable row level security;
grant usage on schema auth, storage to anon, authenticated, service_role;
grant select, insert, update, delete on storage.objects to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
`;

const admin = "10000000-0000-4000-8000-000000000001";
const inactive = "10000000-0000-4000-8000-000000000002";
const model = "20000000-0000-4000-8000-000000000001";
const poster = "20000000-0000-4000-8000-000000000002";
const video = "20000000-0000-4000-8000-000000000003";

let db: PGlite;
async function as(role: "anon" | "authenticated" | "service_role", user = "") {
  await db.exec("set role " + role);
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [user]);
}

async function save(story: Story, publish: boolean, actor = admin) {
  const result = await db.query<{ id: string }>(
    "select public.save_academy_story($1, $2::jsonb, $3) as id",
    [actor, JSON.stringify(story), publish],
  );
  return result.rows[0]!.id;
}

async function visible() {
  const { rows } = await db.query(`
    select
      array(select state from public.academy_animation_settings order by state) as versions,
      array(select title from public.academy_story_scenes order by scene_order) as titles,
      array(select storage_path from public.academy_3d_assets order by storage_path) as files,
      array(select name from storage.objects order by name) as objects
  `);
  return rows[0];
}

beforeAll(async () => {
  // PGlite loads pgcrypto through Blob.arrayBuffer(), missing in jsdom.
  vi.stubGlobal("Blob", Blob);
  db = new PGlite({ extensions: { pgcrypto } });
  await db.exec(platform);
  for (const migration of [
    "001_initial_schema", "002_rls_and_storage", "003_multi_brand_elara_academy", "004_academy_story",
  ]) {
    await db.exec(await readFile("supabase/migrations/" + migration + ".sql", "utf8"));
  }
  await db.exec(`
    insert into auth.users (id,email) values
      ('${admin}', 'editor@example.invalid'), ('${inactive}', 'inactive@example.invalid');
    update public.profiles set is_active = true where id = '${admin}';
    insert into public.academy_3d_assets (id, asset_type, storage_path, filename, mime_type, file_size)
    values
      ('${model}', 'model', '${model}.glb', 'model.glb', 'model/gltf-binary', 500),
      ('${poster}', 'poster', '${poster}.webp', 'poster.webp', 'image/webp', 500),
      ('${video}', 'video', '${video}.mp4', 'video.mp4', 'video/mp4', 500);
    insert into storage.objects (bucket_id, name)
    select 'academy-3d-assets', storage_path from public.academy_3d_assets;
    insert into storage.objects (bucket_id, name) values ('academy-3d-assets', 'unregistered.glb');
  `);
}, 30000);

afterAll(async () => {
  vi.unstubAllGlobals();
  await db.close();
});

describe("Academy story migration and RLS", () => {
  it("preserves admission enquiries and keeps the records private", async () => {
    await as("service_role");
    const result = await db.query<{ id: string }>(`
      select id from public.create_appointment_enquiry(
        'Local test', '0000000000', 'local@example.invalid', current_date + 7, '14:00',
        'Fellowship Programmes', null, '', '/map-academy', true, 'academy', 'admission'
      )
    `);
    const enquiry = `
      select e.brand_key, e.enquiry_type, h.new_status from public.appointment_enquiries e
      join public.appointment_status_history h on h.enquiry_id=e.id where e.id=$1
    `;
    const params = [result.rows[0]!.id];
    expect((await db.query(enquiry, params)).rows).toEqual([
      { brand_key: "academy", enquiry_type: "admission", new_status: "new" },
    ]);
    await as("anon");
    expect((await db.query(enquiry, params)).rows).toEqual([]);
  });

  it("allows writes only through the server and rejects inactive authors", async () => {
    await as("service_role");
    await expect(save(defaults, true, inactive)).rejects.toMatchObject({ code: "P0002" });

    for (const user of ["", inactive, admin]) {
      await as(user ? "authenticated" : "anon", user);
      await expect(save(defaults, true)).rejects.toMatchObject({ code: "42501" });
      for (const sql of [
        "delete from public.academy_animation_settings",
        "update public.academy_story_scenes set is_published=true",
        "delete from public.academy_3d_assets",
        "insert into storage.objects (bucket_id,name) values ('academy-3d-assets','upload.glb')",
      ]) {
        await expect(db.exec(sql)).rejects.toMatchObject({ code: "42501" });
      }
    }
  });

  it("exposes only published chapters and their registered files, including after restoration", async () => {
    const original = storySchema.parse(defaults);
    Object.assign(original.scenes[0]!, { model, poster });
    const replacement = storySchema.parse(defaults);
    replacement.scenes.reverse().forEach((scene, i) => {
      scene.start = i / 5;
      scene.end = (i + 1) / 5;
    });
    Object.assign(replacement.scenes[0]!, { title: "Revised chapter", video });
    replacement.fallback = "video";
    const published = (story: Story, files: string[]) => ({
      versions: ["published"], titles: story.scenes.map(s => s.title), files, objects: files,
    });
    const first = published(original, [model + ".glb", poster + ".webp"]);

    await as("service_role");
    const firstDraft = await save(original, false);
    for (const user of ["", inactive]) {
      await as(user ? "authenticated" : "anon", user);
      expect(await visible()).toEqual({ versions: [], titles: [], files: [], objects: [] });
    }
    await as("authenticated", admin);
    expect(await visible()).toMatchObject({
      versions: ["draft"], objects: [...first.files, video + ".mp4"],
    });
    await as("service_role");
    const firstPublication = await save(original, true);
    const nextDraft = await save(replacement, false);
    await as("anon");
    expect(await visible()).toEqual(first);

    // Reject bad data even after the RPC has begun archiving the live revision.
    await as("service_role");
    for (const [invalid, code] of [
      [{ start: 0.31 }, "23514"],
      [{ model: video }, "P0001"],
      [{ poster: "00000000-0000-4000-8000-000000000000" }, "23503"],
      [{ slug: replacement.scenes[0]!.slug }, "23505"],
    ] as const) {
      const story = storySchema.parse(replacement);
      Object.assign(story.scenes[4]!, invalid);
      await expect(save(story, true)).rejects.toMatchObject({ code });
    }
    expect((await db.query("select id from public.academy_animation_settings order by state")).rows)
      .toEqual([{ id: nextDraft }, { id: firstPublication }]);
    await as("anon");
    expect(await visible()).toEqual(first);

    await as("service_role");
    const secondPublication = await save(replacement, true);
    await as("anon");
    expect(await visible()).toEqual(published(replacement, [video + ".mp4"]));
    await as("authenticated", admin);
    const archived = await db.query(`
      select a.id, s.model_asset_id, s.poster_asset_id from public.academy_animation_settings a
      join public.academy_story_scenes s on s.settings_id=a.id
      where state='archived' and scene_order=1
    `);
    expect(archived.rows).toEqual([{ id: firstPublication, model_asset_id: model, poster_asset_id: poster }]);

    await as("service_role");
    const restoration = await save(original, true);
    await as("anon");
    expect(await visible()).toEqual(first);
    await as("authenticated", admin);
    const audit = await db.query(`
      select action, entity_id from public.audit_logs
      where brand_key='academy' and entity_type='academy_story'
        and actor_id='${admin}' and actor_email='editor@example.invalid'
      order by created_at
    `);
    expect(audit.rows).toEqual([
      { action: "draft", entity_id: firstDraft }, { action: "publish", entity_id: firstPublication },
      { action: "draft", entity_id: nextDraft }, { action: "publish", entity_id: secondPublication },
      { action: "publish", entity_id: restoration },
    ]);
  });
});
