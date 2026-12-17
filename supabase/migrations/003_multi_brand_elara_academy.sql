-- Mayon Multi-Brand Extension: Mayon Aesthetic Centre ('mayon'), Mayon Elara ('elara'), MAP Academy ('academy')
-- Preserves all existing Mayon clinic tables, rows, and security boundaries safely.

-- ---------------------------------------------------------------------------
-- 1. site_settings (One global settings profile per brand)
-- ---------------------------------------------------------------------------
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy')),
  ADD COLUMN IF NOT EXISTS metadata jsonb NOT NULL DEFAULT '{}'::jsonb;

CREATE UNIQUE INDEX IF NOT EXISTS idx_site_settings_brand_key
  ON public.site_settings (brand_key);

-- ---------------------------------------------------------------------------
-- 2. navigation_items (Header, Brand Switcher Pills, Footer, Mobile Extra)
-- ---------------------------------------------------------------------------
ALTER TABLE public.navigation_items
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

ALTER TABLE public.navigation_items
  DROP CONSTRAINT IF EXISTS navigation_items_placement_check;

ALTER TABLE public.navigation_items
  ADD CONSTRAINT navigation_items_placement_check
    CHECK (placement IN ('header', 'header_brand', 'footer_treatment', 'footer_clinic', 'mobile_extra'));

CREATE INDEX IF NOT EXISTS idx_navigation_items_brand_placement_order
  ON public.navigation_items (brand_key, placement, display_order);

-- ---------------------------------------------------------------------------
-- 3. pages (Expand approved routes with '/mayon-elara' and '/map-academy')
-- ---------------------------------------------------------------------------
ALTER TABLE public.pages
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

ALTER TABLE public.pages DROP CONSTRAINT IF EXISTS pages_slug_check;
ALTER TABLE public.pages
  ADD CONSTRAINT pages_slug_check
    CHECK (slug IN ('home', 'about', 'services', 'pmu', 'contact', 'privacy-policy', 'mayon-elara', 'map-academy'));

ALTER TABLE public.pages DROP CONSTRAINT IF EXISTS pages_route_path_check;
ALTER TABLE public.pages
  ADD CONSTRAINT pages_route_path_check
    CHECK (route_path IN ('/', '/about', '/services', '/pmu', '/contact', '/privacy-policy', '/mayon-elara', '/map-academy'));

-- ---------------------------------------------------------------------------
-- 4. treatment_categories & treatments (Supports Services, PMU, Elara & MAP Academy Programmes)
-- ---------------------------------------------------------------------------
ALTER TABLE public.treatment_categories
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

ALTER TABLE public.treatment_categories
  DROP CONSTRAINT IF EXISTS treatment_categories_page_scope_check;

ALTER TABLE public.treatment_categories
  ADD CONSTRAINT treatment_categories_page_scope_check
    CHECK (page_scope IN ('services', 'pmu', 'elara', 'academy'));

ALTER TABLE public.treatments
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

CREATE INDEX IF NOT EXISTS idx_treatments_brand_order
  ON public.treatments (brand_key, display_order);

-- ---------------------------------------------------------------------------
-- 5. Content & Assets tables (Scoped cleanly by brand_key)
-- ---------------------------------------------------------------------------
ALTER TABLE public.clinic_videos
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

ALTER TABLE public.testimonials
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

ALTER TABLE public.faqs
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

ALTER TABLE public.media_assets
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

ALTER TABLE public.seo_settings
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

ALTER TABLE public.audit_logs
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy'));

-- ---------------------------------------------------------------------------
-- 6. appointment_enquiries (Supports Clinic Appointments, Elara Bookings & Academy Admissions/Brochures)
-- ---------------------------------------------------------------------------
ALTER TABLE public.appointment_enquiries
  ADD COLUMN IF NOT EXISTS brand_key text NOT NULL DEFAULT 'mayon'
    CHECK (brand_key IN ('mayon', 'elara', 'academy')),
  ADD COLUMN IF NOT EXISTS enquiry_type text NOT NULL DEFAULT 'appointment'
    CHECK (enquiry_type IN ('appointment', 'admission', 'brochure', 'workshop', 'masterclass'));

CREATE INDEX IF NOT EXISTS idx_appointment_enquiries_brand_status_created
  ON public.appointment_enquiries (brand_key, status, created_at DESC);

-- Replace create_appointment_enquiry cleanly with brand_key + enquiry_type defaults
DROP FUNCTION IF EXISTS public.create_appointment_enquiry(text, text, text, date, text, text, uuid, text, text, boolean);
DROP FUNCTION IF EXISTS public.create_appointment_enquiry(text, text, text, date, text, text, uuid, text, text, boolean, text, text);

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
  p_consent_accepted boolean,
  p_brand_key text DEFAULT 'mayon',
  p_enquiry_type text DEFAULT 'appointment'
)
RETURNS TABLE (id uuid, reference_code text, created_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_row public.appointment_enquiries%ROWTYPE;
  v_safe_brand text;
  v_safe_type text;
BEGIN
  v_safe_brand := CASE WHEN p_brand_key IN ('mayon', 'elara', 'academy') THEN p_brand_key ELSE 'mayon' END;
  v_safe_type := CASE WHEN p_enquiry_type IN ('appointment', 'admission', 'brochure', 'workshop', 'masterclass') THEN p_enquiry_type ELSE 'appointment' END;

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
    brand_key,
    enquiry_type,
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
    v_safe_brand,
    v_safe_type,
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
    CASE
      WHEN v_safe_brand = 'academy' THEN 'Academy enquiry submitted via MAP Academy page'
      WHEN v_safe_brand = 'elara' THEN 'Booking enquiry submitted via Mayon Elara page'
      ELSE 'Enquiry submitted via clinic website'
    END,
    NULL
  );

  RETURN QUERY SELECT v_row.id, v_row.reference_code, v_row.created_at;
END;
$$;

REVOKE ALL ON FUNCTION public.create_appointment_enquiry(text, text, text, date, text, text, uuid, text, text, boolean, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_appointment_enquiry(text, text, text, date, text, text, uuid, text, text, boolean, text, text) TO service_role;

-- ---------------------------------------------------------------------------
-- 7. Expand general-media & private-drafts to allow PDFs (MAP Academy Course Brochure)
-- ---------------------------------------------------------------------------
UPDATE storage.buckets
SET allowed_mime_types = ARRAY['image/png','image/jpeg','image/webp','image/avif','application/pdf']
WHERE id = 'general-media';

UPDATE storage.buckets
SET allowed_mime_types = ARRAY['image/png','image/jpeg','image/webp','image/avif','video/mp4','video/webm','application/pdf']
WHERE id = 'private-drafts';

ALTER TABLE public.media_assets DROP CONSTRAINT IF EXISTS media_assets_media_type_check;
ALTER TABLE public.media_assets
  ADD CONSTRAINT media_assets_media_type_check
    CHECK (media_type IN ('image', 'video', 'document'));
