-- Versioned MAP Academy story. Apply after 003. No changes to auth or admission tables.
begin;
create table public.academy_3d_assets (
  id uuid primary key default gen_random_uuid(),
  asset_type text not null check (asset_type in ('model','poster','video')),
  storage_path text unique not null check (storage_path ~ '^[0-9a-f-]{36}\.(glb|webp|jpg|png|mp4)$'),
  filename text not null, mime_type text not null,
  file_size integer not null check(file_size between 1 and 25165824),
  alt_text text not null default '', version int not null default 1,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.academy_animation_settings (
  id uuid primary key default gen_random_uuid(),
  state text not null check(state in ('draft','published','archived')),
  experience_enabled boolean not null,
  desktop_quality_preset text not null check(desktop_quality_preset in ('auto','low','high')),
  mobile_quality_preset text not null check(mobile_quality_preset in ('auto','low','high')),
  desktop_scroll_duration int not null check(desktop_scroll_duration between 250 and 900),
  mobile_scroll_duration int not null check(mobile_scroll_duration between 150 and 500),
  fallback_mode text not null check(fallback_mode in ('posters','video')),
  skip_story_enabled boolean not null,
  ctas jsonb not null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create unique index academy_current_version on public.academy_animation_settings(state) where state <> 'archived';
create table public.academy_story_scenes (
  id uuid primary key default gen_random_uuid(),
  settings_id uuid not null references public.academy_animation_settings on delete cascade,
  slug text not null check(slug in ('home','chennai','reception','classroom','graduation')),
  title text not null check(length(title) between 1 and 36),
  description text not null check(length(description) between 1 and 155),
  scene_order int not null check(scene_order between 1 and 5),
  progress_start numeric not null check(progress_start=(scene_order-1)/5.0),
  progress_end numeric not null check(progress_end=scene_order/5.0),
  model_asset_id uuid references public.academy_3d_assets,
  poster_asset_id uuid references public.academy_3d_assets,
  fallback_video_asset_id uuid references public.academy_3d_assets,
  configuration jsonb not null default '{}' check(configuration='{}'::jsonb),
  is_published boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique(settings_id,slug), unique(settings_id,scene_order)
);
alter table public.academy_animation_settings enable row level security;
alter table public.academy_story_scenes enable row level security;
alter table public.academy_3d_assets enable row level security;
revoke all on public.academy_animation_settings,public.academy_story_scenes,public.academy_3d_assets from anon,authenticated;
grant select on public.academy_animation_settings,public.academy_story_scenes,public.academy_3d_assets to anon,authenticated;
grant all on public.academy_animation_settings,public.academy_story_scenes,public.academy_3d_assets to service_role;
create policy story_versions on public.academy_animation_settings for select to anon,authenticated
  using(state='published' or public.is_admin());
create policy story_chapters on public.academy_story_scenes for select to anon,authenticated
  using(is_published or public.is_admin());
create policy story_files on public.academy_3d_assets for select to anon,authenticated
  using(public.is_admin() or exists(select 1 from public.academy_story_scenes s
    where s.is_published and academy_3d_assets.id in (s.model_asset_id,s.poster_asset_id,s.fallback_video_asset_id)));

-- Private even after publication. RLS controls which assets can receive short-lived signed URLs.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('academy-3d-assets','academy-3d-assets',false,25165824,
  array['image/jpeg','image/png','image/webp','video/mp4','model/gltf-binary']);
create policy academy_read on storage.objects for select to anon,authenticated using(
  bucket_id='academy-3d-assets' and exists(select 1 from public.academy_3d_assets a where a.storage_path=objects.name)
);

create function public.save_academy_story(actor uuid, payload jsonb, publish boolean) returns uuid
language plpgsql security invoker set search_path = '' as $$
declare
  rev uuid;
  email_address text;
  chapter jsonb;
  ordinal integer := 0;
begin
  select email into strict email_address from public.profiles where id=actor and is_active and role in ('admin','super_admin');
  perform pg_advisory_xact_lock(8734013);
  if jsonb_array_length(payload->'scenes') is distinct from 5 then raise exception 'Five scenes required'; end if;
  delete from public.academy_animation_settings where state='draft';
  if publish then
    update public.academy_story_scenes set is_published=false,updated_at=now() where is_published;
    update public.academy_animation_settings set state='archived',updated_at=now() where state='published';
  end if;
  insert into public.academy_animation_settings(state,experience_enabled,desktop_quality_preset,mobile_quality_preset,
    desktop_scroll_duration,mobile_scroll_duration,fallback_mode,skip_story_enabled,ctas)
  values(case when publish then 'published' else 'draft' end,(payload->>'enabled')::boolean,payload->>'desktop',payload->>'mobile',
    (payload->>'desktopDuration')::int,(payload->>'mobileDuration')::int,payload->>'fallback',(payload->>'skip')::boolean,
    jsonb_build_object('primary',payload->'primary','secondary',payload->'secondary')) returning id into rev;
  for chapter in select * from jsonb_array_elements(payload->'scenes') loop
    ordinal := ordinal+1;
    if exists(select 1 from public.academy_3d_assets a where
      (a.id=(chapter->>'model')::uuid and a.asset_type<>'model') or
      (a.id=(chapter->>'poster')::uuid and a.asset_type<>'poster') or
      (a.id=(chapter->>'video')::uuid and a.asset_type<>'video')) then raise exception 'Invalid file type'; end if;
    insert into public.academy_story_scenes(settings_id,slug,title,description,scene_order,progress_start,progress_end,
      model_asset_id,poster_asset_id,fallback_video_asset_id,is_published)
    values(rev,chapter->>'slug',chapter->>'title',chapter->>'description',ordinal,
      (chapter->>'start')::numeric,(chapter->>'end')::numeric,(chapter->>'model')::uuid,
      (chapter->>'poster')::uuid,(chapter->>'video')::uuid,publish);
  end loop;
  insert into public.audit_logs(brand_key,actor_id,actor_email,action,entity_type,entity_id,summary)
    values('academy',actor,email_address,case when publish then 'publish' else 'draft' end,'academy_story',rev::text,'Saved academy story');
  return rev;
end $$;
revoke all on function public.save_academy_story(uuid,jsonb,boolean) from public,anon,authenticated;
grant execute on function public.save_academy_story(uuid,jsonb,boolean) to service_role;
commit;
