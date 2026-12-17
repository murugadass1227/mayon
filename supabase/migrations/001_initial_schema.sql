-- Mayon Aesthetic Centre - Initial Database Schema
-- Covers all 18 required application tables, constraints, triggers, indexes, and transactional RPCs.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ---------------------------------------------------------------------------
-- Reusable Trigger Functions
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Sequence & trigger for unique human-readable enquiry references (MAY-YYYY-NNNNNN)
CREATE SEQUENCE IF NOT EXISTS public.appointment_enquiry_seq START WITH 1001 INCREMENT BY 1;

CREATE OR REPLACE FUNCTION public.generate_enquiry_reference()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  seq_num bigint;
BEGIN
  IF NEW.reference_code IS NULL OR btrim(NEW.reference_code) = '' THEN
    seq_num := nextval('public.appointment_enquiry_seq');
    NEW.reference_code := 'MAY-' || to_char(now(), 'YYYY') || '-' || lpad(seq_num::text, 6, '0');
  END IF;
  RETURN NEW;
END;
$$;

-- ---------------------------------------------------------------------------
-- 1. profiles (Admin & Super Admin RBAC)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  full_name text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin')),
  is_active boolean NOT NULL DEFAULT true,
  avatar_url text,
  last_sign_in_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Auto-create profile row only when invited/created in auth.users; defaults to inactive non-privileged until verified,
-- or if created with metadata in trusted admin script/invite.
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, is_active)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    'admin',
    false
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();

-- ---------------------------------------------------------------------------
-- 2. site_settings (Global singleton settings)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key text NOT NULL UNIQUE DEFAULT 'global',
  clinic_name text NOT NULL DEFAULT 'Mayon Aesthetic Centre',
  brand_tagline text NOT NULL DEFAULT '',
  footer_tagline text NOT NULL DEFAULT '',
  footer_note text NOT NULL DEFAULT '',
  copyright_text text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  phone_display text NOT NULL DEFAULT '',
  ivr_phone text NOT NULL DEFAULT '',
  ivr_phone_display text NOT NULL DEFAULT '',
  whatsapp_number text NOT NULL DEFAULT '',
  whatsapp_url text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  address_short text NOT NULL DEFAULT '',
  clinic_hours text NOT NULL DEFAULT '',
  maps_url text NOT NULL DEFAULT '',
  maps_embed_url text NOT NULL DEFAULT '',
  logo_url text NOT NULL DEFAULT '/images/mayonlogo.PNG',
  logo_alt text NOT NULL DEFAULT 'Mayon Aesthetic Centre',
  about_logo_url text NOT NULL DEFAULT '/images/logo.jpeg',
  chat_avatar_url text NOT NULL DEFAULT '/images/chatlogo.png',
  header_cta_label text NOT NULL DEFAULT 'Call Now',
  header_cta_phone text NOT NULL DEFAULT '08044481920',
  social_links jsonb NOT NULL DEFAULT '[]'::jsonb,
  booking_categories jsonb NOT NULL DEFAULT '[]'::jsonb,
  chat_widget_enabled boolean NOT NULL DEFAULT true,
  chat_intro_messages jsonb NOT NULL DEFAULT '[]'::jsonb,
  enquiry_retention_days integer NOT NULL DEFAULT 365 CHECK (enquiry_retention_days BETWEEN 30 AND 3650),
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 3. navigation_items (Header, Footer & Mobile navigation links)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.navigation_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  placement text NOT NULL CHECK (placement IN ('header', 'footer_treatment', 'footer_clinic', 'mobile_extra')),
  label text NOT NULL CHECK (char_length(btrim(label)) > 0),
  href text NOT NULL CHECK (char_length(btrim(href)) > 0),
  open_in_new_tab boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_navigation_items_placement_order
  ON public.navigation_items (placement, display_order);

CREATE TRIGGER trg_navigation_items_updated_at
  BEFORE UPDATE ON public.navigation_items
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 4. pages (Locked strictly to the 6 approved public routes)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug IN ('home', 'about', 'services', 'pmu', 'contact', 'privacy-policy')),
  route_path text NOT NULL UNIQUE CHECK (route_path IN ('/', '/about', '/services', '/pmu', '/contact', '/privacy-policy')),
  title text NOT NULL,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_pages_updated_at
  BEFORE UPDATE ON public.pages
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 5. page_sections (Typed structured CMS sections within approved pages)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES public.pages(id) ON DELETE CASCADE,
  section_key text NOT NULL,
  eyebrow text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  subtitle text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  body_paragraphs jsonb NOT NULL DEFAULT '[]'::jsonb,
  primary_cta_label text NOT NULL DEFAULT '',
  primary_cta_href text NOT NULL DEFAULT '',
  secondary_cta_label text NOT NULL DEFAULT '',
  secondary_cta_href text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  badges jsonb NOT NULL DEFAULT '[]'::jsonb,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  draft_data jsonb,
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (page_id, section_key)
);

CREATE INDEX IF NOT EXISTS idx_page_sections_page_order
  ON public.page_sections (page_id, display_order);

CREATE TRIGGER trg_page_sections_updated_at
  BEFORE UPDATE ON public.page_sections
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 6. page_section_items (Repeatable structured items inside a section)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.page_section_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_id uuid NOT NULL REFERENCES public.page_sections(id) ON DELETE CASCADE,
  item_key text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  subtitle text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  badge_text text NOT NULL DEFAULT '',
  icon_name text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  link_label text NOT NULL DEFAULT '',
  link_href text NOT NULL DEFAULT '',
  bullets jsonb NOT NULL DEFAULT '[]'::jsonb,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_page_section_items_section_order
  ON public.page_section_items (section_id, display_order);

CREATE TRIGGER trg_page_section_items_updated_at
  BEFORE UPDATE ON public.page_section_items
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 7. treatment_categories
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.treatment_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  anchor_id text NOT NULL,
  name text NOT NULL CHECK (char_length(btrim(name)) > 0),
  nav_label text NOT NULL,
  eyebrow text NOT NULL DEFAULT '',
  title text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  page_scope text NOT NULL DEFAULT 'services' CHECK (page_scope IN ('services', 'pmu')),
  icon_name text NOT NULL DEFAULT 'Sparkles',
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_treatment_categories_scope_order
  ON public.treatment_categories (page_scope, display_order);

CREATE TRIGGER trg_treatment_categories_updated_at
  BEFORE UPDATE ON public.treatment_categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 8. treatment_subcategories
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.treatment_subcategories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.treatment_categories(id) ON DELETE CASCADE,
  slug text NOT NULL UNIQUE,
  name text NOT NULL CHECK (char_length(btrim(name)) > 0),
  description text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_treatment_subcategories_cat_order
  ON public.treatment_subcategories (category_id, display_order);

CREATE TRIGGER trg_treatment_subcategories_updated_at
  BEFORE UPDATE ON public.treatment_subcategories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 9. treatments
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.treatments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL CHECK (char_length(btrim(name)) > 0),
  category_id uuid NOT NULL REFERENCES public.treatment_categories(id) ON DELETE RESTRICT,
  subcategory_id uuid REFERENCES public.treatment_subcategories(id) ON DELETE SET NULL,
  short_description text NOT NULL DEFAULT '',
  full_description text NOT NULL DEFAULT '',
  follow_up_description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  gallery_images jsonb NOT NULL DEFAULT '[]'::jsonb,
  benefits jsonb NOT NULL DEFAULT '[]'::jsonb,
  badge text NOT NULL DEFAULT '',
  is_featured boolean NOT NULL DEFAULT false,
  is_trademarked boolean NOT NULL DEFAULT false,
  whatsapp_message text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_treatments_cat_sub_order
  ON public.treatments (category_id, subcategory_id, display_order);

CREATE TRIGGER trg_treatments_updated_at
  BEFORE UPDATE ON public.treatments
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 10. clinic_videos (Inside Mayon)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.clinic_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (char_length(btrim(title)) > 0),
  caption text NOT NULL DEFAULT '',
  video_url text NOT NULL CHECK (char_length(btrim(video_url)) > 0),
  poster_url text NOT NULL DEFAULT '',
  storage_path text NOT NULL DEFAULT '',
  poster_storage_path text NOT NULL DEFAULT '',
  mime_type text NOT NULL DEFAULT 'video/mp4',
  file_size_bytes bigint,
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_clinic_videos_order
  ON public.clinic_videos (display_order);

CREATE TRIGGER trg_clinic_videos_updated_at
  BEFORE UPDATE ON public.clinic_videos
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 11. testimonials
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reviewer_name text NOT NULL CHECK (char_length(btrim(reviewer_name)) > 0),
  quote text NOT NULL CHECK (char_length(btrim(quote)) > 0),
  rating integer NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  treatment_tag text NOT NULL DEFAULT '',
  photo_url text NOT NULL DEFAULT '',
  photo_alt text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_testimonials_order
  ON public.testimonials (display_order);

CREATE TRIGGER trg_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 12. blog_posts (Rendered in Homepage /#blog preview section only)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL CHECK (char_length(btrim(title)) > 0),
  category text NOT NULL CHECK (char_length(btrim(category)) > 0),
  summary text NOT NULL CHECK (char_length(btrim(summary)) > 0),
  body_html text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blog_posts_order
  ON public.blog_posts (display_order);

CREATE TRIGGER trg_blog_posts_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 13. faqs (Rendered in Homepage /#faq accordion section)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL CHECK (char_length(btrim(question)) > 0),
  answer text NOT NULL CHECK (char_length(btrim(answer)) > 0),
  category text NOT NULL DEFAULT 'General',
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_faqs_order
  ON public.faqs (display_order);

CREATE TRIGGER trg_faqs_updated_at
  BEFORE UPDATE ON public.faqs
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 14. appointment_enquiries
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.appointment_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE,
  full_name text NOT NULL CHECK (char_length(btrim(full_name)) >= 2),
  phone text NOT NULL CHECK (char_length(btrim(phone)) >= 10),
  email text NOT NULL DEFAULT '',
  preferred_date date NOT NULL,
  preferred_time text NOT NULL DEFAULT '',
  treatment_category text NOT NULL CHECK (char_length(btrim(treatment_category)) > 0),
  treatment_id uuid REFERENCES public.treatments(id) ON DELETE SET NULL,
  notes text NOT NULL DEFAULT '',
  source_page text NOT NULL DEFAULT '/',
  consent_accepted boolean NOT NULL DEFAULT false CHECK (consent_accepted = true),
  whatsapp_opened boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  admin_notes text NOT NULL DEFAULT '',
  assigned_to uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_appointment_enquiries_status_created
  ON public.appointment_enquiries (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_appointment_enquiries_preferred_date
  ON public.appointment_enquiries (preferred_date);

CREATE TRIGGER trg_appointment_enquiries_ref
  BEFORE INSERT ON public.appointment_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.generate_enquiry_reference();

CREATE TRIGGER trg_appointment_enquiries_updated_at
  BEFORE UPDATE ON public.appointment_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 15. appointment_status_history
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.appointment_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id uuid NOT NULL REFERENCES public.appointment_enquiries(id) ON DELETE CASCADE,
  previous_status text CHECK (previous_status IN ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  new_status text NOT NULL CHECK (new_status IN ('new', 'contacted', 'confirmed', 'completed', 'cancelled')),
  note text NOT NULL DEFAULT '',
  changed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_appointment_status_history_enquiry
  ON public.appointment_status_history (enquiry_id, created_at DESC);

-- ---------------------------------------------------------------------------
-- 16. media_assets
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  bucket text NOT NULL CHECK (
    bucket IN (
      'branding',
      'hero-images',
      'treatment-images',
      'clinic-videos',
      'blog-images',
      'general-media',
      'private-drafts'
    )
  ),
  storage_path text NOT NULL,
  public_url text NOT NULL DEFAULT '',
  file_name text NOT NULL,
  alt_text text NOT NULL DEFAULT '',
  mime_type text NOT NULL,
  file_size_bytes bigint NOT NULL CHECK (file_size_bytes >= 0),
  media_type text NOT NULL CHECK (media_type IN ('image', 'video')),
  width integer,
  height integer,
  is_public boolean NOT NULL DEFAULT true,
  uploaded_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (bucket, storage_path)
);

CREATE INDEX IF NOT EXISTS idx_media_assets_bucket_type
  ON public.media_assets (bucket, media_type, created_at DESC);

CREATE TRIGGER trg_media_assets_updated_at
  BEFORE UPDATE ON public.media_assets
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 17. seo_settings
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.seo_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL UNIQUE REFERENCES public.pages(id) ON DELETE CASCADE,
  route_path text NOT NULL UNIQUE,
  meta_title text NOT NULL CHECK (char_length(btrim(meta_title)) > 0),
  meta_description text NOT NULL DEFAULT '',
  keywords text NOT NULL DEFAULT '',
  canonical_url text NOT NULL DEFAULT '',
  og_title text NOT NULL DEFAULT '',
  og_description text NOT NULL DEFAULT '',
  og_image_url text NOT NULL DEFAULT '/images/logo.jpeg',
  allow_indexing boolean NOT NULL DEFAULT true,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_seo_settings_updated_at
  BEFORE UPDATE ON public.seo_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 18. audit_logs
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  actor_email text NOT NULL DEFAULT '',
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text NOT NULL DEFAULT '',
  summary text NOT NULL DEFAULT '',
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_created
  ON public.audit_logs (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_audit_logs_entity
  ON public.audit_logs (entity_type, entity_id);

-- ---------------------------------------------------------------------------
-- Transactional RPC Functions
-- ---------------------------------------------------------------------------

-- Atomic creation of enquiry + initial status history row
CREATE OR REPLACE FUNCTION public.create_appointment_enquiry(
  p_full_name text,
  p_phone text,
  p_email text,
  p_preferred_date date,
  p_preferred_time text,
  p_treatment_category text,
  p_treatment_id uuid,
  p_notes text,
  p_source_page text,
  p_consent_accepted boolean
)
RETURNS TABLE (id uuid, reference_code text, created_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_row public.appointment_enquiries%ROWTYPE;
BEGIN
  INSERT INTO public.appointment_enquiries (
    full_name,
    phone,
    email,
    preferred_date,
    preferred_time,
    treatment_category,
    treatment_id,
    notes,
    source_page,
    consent_accepted,
    status
  )
  VALUES (
    p_full_name,
    p_phone,
    COALESCE(p_email, ''),
    p_preferred_date,
    COALESCE(p_preferred_time, ''),
    p_treatment_category,
    p_treatment_id,
    COALESCE(p_notes, ''),
    COALESCE(p_source_page, '/'),
    p_consent_accepted,
    'new'
  )
  RETURNING * INTO v_row;

  INSERT INTO public.appointment_status_history (
    enquiry_id,
    previous_status,
    new_status,
    note,
    changed_by
  )
  VALUES (
    v_row.id,
    NULL,
    'new',
    'Enquiry submitted via clinic website',
    NULL
  );

  RETURN QUERY SELECT v_row.id, v_row.reference_code, v_row.created_at;
END;
$$;

-- Atomic update of appointment status + status history + audit log
CREATE OR REPLACE FUNCTION public.update_appointment_status(
  p_enquiry_id uuid,
  p_new_status text,
  p_admin_notes text DEFAULT NULL,
  p_history_note text DEFAULT '',
  p_actor_id uuid DEFAULT NULL
)
RETURNS public.appointment_enquiries
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_prev public.appointment_enquiries%ROWTYPE;
  v_updated public.appointment_enquiries%ROWTYPE;
  v_actor_email text := '';
BEGIN
  IF p_new_status NOT IN ('new', 'contacted', 'confirmed', 'completed', 'cancelled') THEN
    RAISE EXCEPTION 'Invalid appointment status: %', p_new_status;
  END IF;

  SELECT * INTO v_prev
  FROM public.appointment_enquiries
  WHERE id = p_enquiry_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Appointment enquiry not found: %', p_enquiry_id;
  END IF;

  UPDATE public.appointment_enquiries
  SET
    status = p_new_status,
    admin_notes = COALESCE(p_admin_notes, admin_notes)
  WHERE id = p_enquiry_id
  RETURNING * INTO v_updated;

  IF v_prev.status <> p_new_status OR NULLIF(btrim(COALESCE(p_history_note, '')), '') IS NOT NULL THEN
    INSERT INTO public.appointment_status_history (
      enquiry_id,
      previous_status,
      new_status,
      note,
      changed_by
    )
    VALUES (
      p_enquiry_id,
      v_prev.status,
      p_new_status,
      COALESCE(p_history_note, ''),
      p_actor_id
    );
  END IF;

  IF p_actor_id IS NOT NULL THEN
    SELECT email INTO v_actor_email FROM public.profiles WHERE id = p_actor_id;
  END IF;

  INSERT INTO public.audit_logs (
    actor_id,
    actor_email,
    action,
    entity_type,
    entity_id,
    summary,
    metadata
  )
  VALUES (
    p_actor_id,
    COALESCE(v_actor_email, ''),
    'appointment.status_updated',
    'appointment_enquiry',
    p_enquiry_id::text,
    'Updated enquiry ' || v_updated.reference_code || ' from ' || v_prev.status || ' to ' || p_new_status,
    jsonb_build_object(
      'reference_code', v_updated.reference_code,
      'previous_status', v_prev.status,
      'new_status', p_new_status
    )
  );

  RETURN v_updated;
END;
$$;
