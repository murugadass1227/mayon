-- Mayon Aesthetic Centre - Row Level Security & Storage Policies

-- ---------------------------------------------------------------------------
-- Security Helper Functions
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND is_active = true
      AND role IN ('super_admin', 'admin')
  );
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND is_active = true
      AND role = 'super_admin'
  );
$$;

-- Prevent non-super-admins (or self-service callers) from escalating roles or reactivating themselves
CREATE OR REPLACE FUNCTION public.guard_profile_privilege_escalation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Allow service-role / postgres migrations (where auth.uid() IS NULL)
  IF auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;

  IF NOT public.is_super_admin() THEN
    IF NEW.role IS DISTINCT FROM OLD.role OR NEW.is_active IS DISTINCT FROM OLD.is_active THEN
      RAISE EXCEPTION 'Unauthorized: only super_admin may modify role or active status.';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_profile_privileges ON public.profiles;
CREATE TRIGGER trg_guard_profile_privileges
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.guard_profile_privilege_escalation();

-- Lock down execute permissions on SECURITY DEFINER RPCs
REVOKE ALL ON FUNCTION public.create_appointment_enquiry(text, text, text, date, text, text, uuid, text, text, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_appointment_enquiry(text, text, text, date, text, text, uuid, text, text, boolean) TO service_role;

REVOKE ALL ON FUNCTION public.update_appointment_status(uuid, text, text, text, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_appointment_status(uuid, text, text, text, uuid) TO service_role, authenticated;

-- ---------------------------------------------------------------------------
-- Enable RLS on ALL 18 Application Tables
-- ---------------------------------------------------------------------------

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.navigation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_section_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.treatment_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.treatment_subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.treatments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinic_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointment_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointment_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- ---------------------------------------------------------------------------
-- 1. profiles
-- ---------------------------------------------------------------------------
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Super admins can read all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (public.is_super_admin());

CREATE POLICY "Users can update own safe profile fields"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

CREATE POLICY "Super admins can manage profiles"
  ON public.profiles FOR ALL
  TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- ---------------------------------------------------------------------------
-- 2. site_settings
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published site settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can manage site settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 3. navigation_items
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published navigation items"
  ON public.navigation_items FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can manage navigation items"
  ON public.navigation_items FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 4. pages
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published pages"
  ON public.pages FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can read and update approved pages"
  ON public.pages FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update approved pages"
  ON public.pages FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 5. page_sections
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published enabled sections"
  ON public.page_sections FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND is_enabled = true
    AND EXISTS (
      SELECT 1 FROM public.pages p WHERE p.id = page_id AND p.is_published = true
    )
  );

CREATE POLICY "Admins can manage page sections"
  ON public.page_sections FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 6. page_section_items
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published section items"
  ON public.page_section_items FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1
      FROM public.page_sections s
      JOIN public.pages p ON p.id = s.page_id
      WHERE s.id = section_id AND s.is_published = true AND s.is_enabled = true AND p.is_published = true
    )
  );

CREATE POLICY "Admins can manage page section items"
  ON public.page_section_items FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 7. treatment_categories
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published treatment categories"
  ON public.treatment_categories FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can manage treatment categories"
  ON public.treatment_categories FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 8. treatment_subcategories
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published treatment subcategories"
  ON public.treatment_subcategories FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1 FROM public.treatment_categories c WHERE c.id = category_id AND c.is_published = true
    )
  );

CREATE POLICY "Admins can manage treatment subcategories"
  ON public.treatment_subcategories FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 9. treatments
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published treatments"
  ON public.treatments FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1 FROM public.treatment_categories c WHERE c.id = category_id AND c.is_published = true
    )
  );

CREATE POLICY "Admins can manage treatments"
  ON public.treatments FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 10. clinic_videos
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published clinic videos"
  ON public.clinic_videos FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can manage clinic videos"
  ON public.clinic_videos FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 11. testimonials
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published testimonials"
  ON public.testimonials FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can manage testimonials"
  ON public.testimonials FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 12. blog_posts
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published blog posts"
  ON public.blog_posts FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can manage blog posts"
  ON public.blog_posts FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 13. faqs
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published faqs"
  ON public.faqs FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can manage faqs"
  ON public.faqs FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 14. appointment_enquiries (Closed to anon; writes go through hardened /api/appointments)
-- ---------------------------------------------------------------------------
CREATE POLICY "Admins can read appointment enquiries"
  ON public.appointment_enquiries FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can update appointment enquiries"
  ON public.appointment_enquiries FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 15. appointment_status_history
-- ---------------------------------------------------------------------------
CREATE POLICY "Admins can read appointment status history"
  ON public.appointment_status_history FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can insert appointment status history"
  ON public.appointment_status_history FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 16. media_assets
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read public media assets"
  ON public.media_assets FOR SELECT
  TO anon, authenticated
  USING (is_public = true AND bucket <> 'private-drafts');

CREATE POLICY "Admins can manage media assets"
  ON public.media_assets FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 17. seo_settings
-- ---------------------------------------------------------------------------
CREATE POLICY "Public can read published seo settings"
  ON public.seo_settings FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can manage seo settings"
  ON public.seo_settings FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- 18. audit_logs (Immutable audit trail; admin read & append only)
-- ---------------------------------------------------------------------------
CREATE POLICY "Admins can read audit logs"
  ON public.audit_logs FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can insert audit logs"
  ON public.audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

-- ---------------------------------------------------------------------------
-- Supabase Storage Buckets & Policies
-- ---------------------------------------------------------------------------

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('branding', 'branding', true, 10485760, ARRAY['image/png','image/jpeg','image/webp','image/avif']),
  ('hero-images', 'hero-images', true, 15728640, ARRAY['image/png','image/jpeg','image/webp','image/avif']),
  ('treatment-images', 'treatment-images', true, 15728640, ARRAY['image/png','image/jpeg','image/webp','image/avif','video/mp4']),
  ('clinic-videos', 'clinic-videos', true, 52428800, ARRAY['video/mp4','video/webm','image/jpeg','image/png','image/webp']),
  ('blog-images', 'blog-images', true, 10485760, ARRAY['image/png','image/jpeg','image/webp','image/avif']),
  ('general-media', 'general-media', true, 15728640, ARRAY['image/png','image/jpeg','image/webp','image/avif']),
  ('private-drafts', 'private-drafts', false, 52428800, ARRAY['image/png','image/jpeg','image/webp','image/avif','video/mp4','video/webm'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "Public read for published clinic media buckets"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (
    bucket_id IN ('branding', 'hero-images', 'treatment-images', 'clinic-videos', 'blog-images', 'general-media')
  );

CREATE POLICY "Admins can read private drafts"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'private-drafts' AND public.is_admin());

CREATE POLICY "Admins can upload to clinic buckets"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id IN ('branding', 'hero-images', 'treatment-images', 'clinic-videos', 'blog-images', 'general-media', 'private-drafts')
    AND public.is_admin()
  );

CREATE POLICY "Admins can update clinic bucket objects"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id IN ('branding', 'hero-images', 'treatment-images', 'clinic-videos', 'blog-images', 'general-media', 'private-drafts')
    AND public.is_admin()
  );

CREATE POLICY "Admins can delete clinic bucket objects"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id IN ('branding', 'hero-images', 'treatment-images', 'clinic-videos', 'blog-images', 'general-media', 'private-drafts')
    AND public.is_admin()
  );
