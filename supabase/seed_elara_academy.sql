-- MayonElara & MAP Academy Idempotent Seed Data
-- Safe to re-run repeatedly; preserves all existing Mayon Clinic rows ('mayon').

-- ---------------------------------------------------------------------------
-- 1. Brand Site Settings ('elara' & 'academy')
-- ---------------------------------------------------------------------------
INSERT INTO public.site_settings (
  setting_key, brand_key, clinic_name, brand_tagline, footer_tagline, footer_note, copyright_text,
  phone, phone_display, ivr_phone, ivr_phone_display, whatsapp_number, whatsapp_url,
  email, address, address_short, clinic_hours, maps_url, maps_embed_url,
  logo_url, logo_alt, about_logo_url, chat_avatar_url, header_cta_label, header_cta_phone,
  social_links, booking_categories, chat_widget_enabled, chat_intro_messages, enquiry_retention_days, metadata, is_published
)
VALUES
(
  'elara', 'elara', 'MayonElara', 'NAILS. BROWS. LASHES.',
  'Nails. Brows. Lashes. You are beauty, beautifully detailed — enhancing natural beauty through precision, artistry and personalised care.',
  'Your beauty, beautifully detailed.', '© {YEAR} MAYONELARA',
  '+917200605707', '+91-7200605707', '+917200605707', '+91-7200605707', '917200605707', 'https://wa.me/917200605707',
  'mayonaestheticcentre@gmail.com', '100 feet road, Velachery, Chennai, Tamil Nadu', '100 Feet Road, Velachery, Chennai',
  '10.30am to 7.30pm (Mondays off)',
  'https://maps.google.com/?q=100+Feet+Road+Velachery+Chennai',
  'https://www.google.com/maps?q=100+Feet+Road+Velachery+Chennai&output=embed',
  '/images/branding/mayon-elara-logo.jpg', 'MayonElara — Nails, Brows, Lashes',
  '/images/branding/mayon-elara-logo.jpg', '/images/branding/mayon-elara-logo.jpg',
  'Book Appointment', '+917200605707',
  '[
    {"platform":"instagram","label":"@mayonelara.chennai","url":"https://www.instagram.com/mayonelara.chennai"},
    {"platform":"instagram","label":"@mayon.chennai","url":"https://www.instagram.com/mayon.chennai"},
    {"platform":"instagram","label":"@mayon.aesthetic.centre","url":"https://www.instagram.com/mayon.aesthetic.centre?igsh=MW9xcDh3eHk5ZW9ybw=="}
  ]'::jsonb,
  '[
    "Eyebrows Microblading (PMU)",
    "Dark Lip Neutralisation / Smokers Lips Correction",
    "Lip Blush & Lip Vitiligo Camouflage",
    "Permanent Eyeliner",
    "Scalp Micropigmentation (SMP)",
    "Vitiligo, Scar & Stretch Mark Camouflage",
    "Brow Beauty & Enhancement",
    "Lash Services",
    "Nail Studio",
    "Specialised Hand & Foot Care"
  ]'::jsonb,
  true,
  '[
    "Welcome to **MayonElara** — Nails. Brows. Lashes.",
    "Discover flagship Feather Brows, Dark Lip Neutralisation, Waterline Eyeliner, Nail Studio, and specialised Hand & Foot Care rituals.",
    "Please type your **Phone Number***"
  ]'::jsonb,
  365,
  '{"instagram_handles":["mayonelara.chennai","mayon.chennai","mayon.aesthetic.centre"]}'::jsonb,
  true
),
(
  'academy', 'academy', 'MAP Academy', 'Masterstroke Advanced PMU Academy · Learn. Master. Transform.',
  'Masterstroke Advanced PMU Academy — Where beauty meets science, precision meets artistry, and education creates professionals.',
  'Empowering Artists Through Education, Expertise and Global Opportunities.', '© {YEAR} MAP Academy (Masterstroke Advanced PMU Academy)',
  '+919380836369', '+91 93808 36369', '+919380836369', '+91 93808 36369', '919380836369', 'https://wa.me/919380836369',
  'enquiry@iaasnacademy.com', 'Chennai, Tamil Nadu, India', 'Chennai, Tamil Nadu, India',
  'Mon–Sat · 10:00 AM – 6:30 PM',
  'https://maps.google.com/?q=Chennai+Tamil+Nadu+India',
  'https://www.google.com/maps?q=Velachery+Chennai+Tamil+Nadu+India&output=embed',
  '/images/branding/map-academy-logo.jpg', 'MAP Academy — MasterStroke Advanced PMU Academy',
  '/images/branding/map-academy-logo.jpg', '/images/branding/map-academy-logo.jpg',
  'Admissions', '+919380836369',
  '[
    {"platform":"instagram","label":"Academy Instagram","url":"https://www.instagram.com/mayon.aesthetic.centre?igsh=MW9xcDh3eHk5ZW9ybw=="}
  ]'::jsonb,
  '[
    "Fellowship in Cosmetic Science & Permanent Makeup (FCS & SPMU)",
    "Fellowship in Advanced Permanent Makeup (FAPMU)",
    "Fellowship in Permanent Makeup and Micropigmentation (FPMM)",
    "Professional Masterclasses",
    "Individual Workshops",
    "International Training & Brochure Enquiry"
  ]'::jsonb,
  true,
  '[
    "Welcome to **MAP Academy** — Masterstroke Advanced PMU Academy!",
    "Ask about Fellowship Programmes, Masterclasses, Individual Workshops, or Course Brochures.",
    "Please type your **Phone Number***"
  ]'::jsonb,
  365,
  '{"secondary_emails":["iaasnacademy@gmail.com","admissions.iaasn@gmail.com"],"brochure_url":"","upcoming_batches_note":"New fellowship and workshop batches open — contact admissions for curriculum, eligibility and fees."}'::jsonb,
  true
)
ON CONFLICT (setting_key) DO UPDATE SET
  brand_key = EXCLUDED.brand_key,
  clinic_name = EXCLUDED.clinic_name,
  brand_tagline = EXCLUDED.brand_tagline,
  footer_tagline = EXCLUDED.footer_tagline,
  footer_note = EXCLUDED.footer_note,
  copyright_text = EXCLUDED.copyright_text,
  phone = EXCLUDED.phone,
  phone_display = EXCLUDED.phone_display,
  ivr_phone = EXCLUDED.ivr_phone,
  ivr_phone_display = EXCLUDED.ivr_phone_display,
  whatsapp_number = EXCLUDED.whatsapp_number,
  whatsapp_url = EXCLUDED.whatsapp_url,
  email = EXCLUDED.email,
  address = EXCLUDED.address,
  address_short = EXCLUDED.address_short,
  clinic_hours = EXCLUDED.clinic_hours,
  maps_url = EXCLUDED.maps_url,
  maps_embed_url = EXCLUDED.maps_embed_url,
  logo_url = EXCLUDED.logo_url,
  logo_alt = EXCLUDED.logo_alt,
  about_logo_url = EXCLUDED.about_logo_url,
  chat_avatar_url = EXCLUDED.chat_avatar_url,
  header_cta_label = EXCLUDED.header_cta_label,
  header_cta_phone = EXCLUDED.header_cta_phone,
  social_links = EXCLUDED.social_links,
  booking_categories = EXCLUDED.booking_categories,
  chat_widget_enabled = EXCLUDED.chat_widget_enabled,
  chat_intro_messages = EXCLUDED.chat_intro_messages,
  metadata = EXCLUDED.metadata;

-- ---------------------------------------------------------------------------
-- 2. Header Brand Buttons + Footer Brand Links
-- ---------------------------------------------------------------------------
DELETE FROM public.navigation_items WHERE placement = 'header_brand';
INSERT INTO public.navigation_items (brand_key, placement, label, href, open_in_new_tab, display_order, is_published)
VALUES
  ('elara', 'header_brand', 'MAYONELARA', '/mayon-elara', false, 1, true),
  ('academy', 'header_brand', 'MAP ACADEMY', '/map-academy', false, 2, true);

DELETE FROM public.navigation_items WHERE brand_key IN ('elara', 'academy') AND placement <> 'header_brand';
INSERT INTO public.navigation_items (brand_key, placement, label, href, open_in_new_tab, display_order, is_published)
VALUES
  ('elara', 'footer_treatment', 'Permanent Makeup Flagships', '/mayon-elara#elara-pmu', false, 1, true),
  ('elara', 'footer_treatment', 'Scalp Micropigmentation (SMP)', '/mayon-elara#elara-smp', false, 2, true),
  ('elara', 'footer_treatment', 'Vitiligo & Skin Camouflage', '/mayon-elara#elara-camouflage', false, 3, true),
  ('elara', 'footer_treatment', 'Brow & Lash Studio', '/mayon-elara#elara-brow-beauty', false, 4, true),
  ('elara', 'footer_treatment', 'Nail Studio', '/mayon-elara#elara-nails', false, 5, true),
  ('elara', 'footer_treatment', 'Hand & Foot Protocols', '/mayon-elara#elara-hand-foot', false, 6, true),
  ('elara', 'footer_clinic', 'About MayonElara', '/mayon-elara#elara-about', false, 1, true),
  ('elara', 'footer_clinic', 'Book Appointment', '/mayon-elara#elara-booking', false, 2, true),
  ('elara', 'footer_clinic', 'Mayon Aesthetic Centre', '/', false, 3, true),
  ('elara', 'footer_clinic', 'MAP Academy', '/map-academy', false, 4, true),

  ('academy', 'footer_treatment', 'Fellowship Programmes', '/map-academy#academy-fellowships', false, 1, true),
  ('academy', 'footer_treatment', 'Professional Masterclasses', '/map-academy#academy-masterclasses', false, 2, true),
  ('academy', 'footer_treatment', 'Individual Workshops', '/map-academy#academy-workshops', false, 3, true),
  ('academy', 'footer_treatment', 'International Training', '/map-academy#academy-international', false, 4, true),
  ('academy', 'footer_clinic', 'About MAP Academy', '/map-academy#academy-about', false, 1, true),
  ('academy', 'footer_clinic', 'Admissions & Enquiries', '/map-academy#academy-admissions', false, 2, true),
  ('academy', 'footer_clinic', 'Mayon Aesthetic Centre', '/', false, 3, true),
  ('academy', 'footer_clinic', 'MayonElara', '/mayon-elara', false, 4, true);

-- ---------------------------------------------------------------------------
-- 3. Pages & SEO Settings
-- ---------------------------------------------------------------------------
INSERT INTO public.pages (brand_key, slug, route_path, title, is_published)
VALUES
  ('elara', 'mayon-elara', '/mayon-elara', 'MayonElara', true),
  ('academy', 'map-academy', '/map-academy', 'MAP Academy', true)
ON CONFLICT (slug) DO UPDATE SET
  brand_key = EXCLUDED.brand_key,
  route_path = EXCLUDED.route_path,
  title = EXCLUDED.title,
  is_published = EXCLUDED.is_published;

INSERT INTO public.seo_settings (
  brand_key, page_id, route_path, meta_title, meta_description, keywords, canonical_url, og_title, og_description, og_image_url, allow_indexing, is_published
)
SELECT
  'elara', p.id, '/mayon-elara',
  'MayonElara | Nails. Brows. Lashes. & Signature PMU Studio Chennai',
  'MayonElara — You are beauty, beautifully detailed. Feather Brows, Dark Lip Neutralisation, Waterline Eyeliner, Nail Studio, Lash Services & Specialised Hand & Foot Care at 100 Feet Road, Velachery, Chennai.',
  'MayonElara, Nails Brows Lashes Chennai, Feather Brows Velachery, Dark Lip Neutralisation, Nail Studio Velachery',
  '/mayon-elara',
  'MayonElara | Nails. Brows. Lashes.',
  'You are beauty, beautifully detailed. Permanent Makeup, Nails, Brows, Lashes & Restorative Care in Velachery, Chennai.',
  '/images/branding/mayon-elara-logo.jpg',
  true, true
FROM public.pages p WHERE p.slug = 'mayon-elara'
ON CONFLICT (route_path) DO UPDATE SET
  brand_key = EXCLUDED.brand_key,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  keywords = EXCLUDED.keywords,
  canonical_url = EXCLUDED.canonical_url,
  og_title = EXCLUDED.og_title,
  og_description = EXCLUDED.og_description,
  og_image_url = EXCLUDED.og_image_url;

INSERT INTO public.seo_settings (
  brand_key, page_id, route_path, meta_title, meta_description, keywords, canonical_url, og_title, og_description, og_image_url, allow_indexing, is_published
)
SELECT
  'academy', p.id, '/map-academy',
  'MAP Academy | Masterstroke Advanced PMU Academy Chennai',
  'MAP Academy (Masterstroke Advanced PMU Academy) — Learn. Master. Transform. Fellowship Programmes (FCS & SPMU, FAPMU, FPMM), Professional Masterclasses & International PMU Training in Chennai.',
  'MAP Academy Chennai, Masterstroke Advanced PMU Academy, PMU Fellowship India, Permanent Makeup Course Chennai',
  '/map-academy',
  'MAP Academy | Masterstroke Advanced PMU Academy',
  'Learn. Master. Transform. Structured Permanent Makeup Fellowships, Masterclasses & Workshops in Chennai, India.',
  '/images/branding/map-academy-logo.jpg',
  true, true
FROM public.pages p WHERE p.slug = 'map-academy'
ON CONFLICT (route_path) DO UPDATE SET
  brand_key = EXCLUDED.brand_key,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  keywords = EXCLUDED.keywords,
  canonical_url = EXCLUDED.canonical_url,
  og_title = EXCLUDED.og_title,
  og_description = EXCLUDED.og_description,
  og_image_url = EXCLUDED.og_image_url;

-- ---------------------------------------------------------------------------
-- 4. MayonElara Sections & Items
-- ---------------------------------------------------------------------------
INSERT INTO public.page_sections (
  page_id, section_key, eyebrow, title, subtitle, description, body_paragraphs, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, image_url, image_alt, badges, display_order, is_published, is_enabled
)
SELECT
  p.id, v.section_key, v.eyebrow, v.title, v.subtitle, v.description, v.body_paragraphs, v.primary_cta_label, v.primary_cta_href, v.secondary_cta_label, v.secondary_cta_href, v.image_url, v.image_alt, v.badges, v.display_order, true, (v.section_key <> 'elara_about')
FROM public.pages p
CROSS JOIN (
  VALUES
  ('elara_hero', 'NAILS. BROWS. LASHES.', 'You are beauty, beautifully detailed.', 'Beauty Is in the Details. We Perfect Them.',
   'MayonElara is a premium beauty and aesthetic destination dedicated to enhancing natural beauty through precision, artistry and personalised care.',
   '["Combining advanced Permanent Makeup expertise with specialised nail, brow, lash and restorative hand and foot-care treatments, we offer a comprehensive range of beauty services designed around individual needs.","Our approach brings together professional expertise, advanced techniques, quality products and meticulous attention to detail — from perfectly defined brows and beautifully enhanced lips to refined nail artistry and intensive heel restoration.","At MayonElara, we believe beauty is not about changing who you are. It is about enhancing what makes you uniquely beautiful."]'::jsonb, 'Book Your Appointment', '#elara-booking', 'Explore Our Services', '#elara-services',
   'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/elara/elara-hero-modern.jpg', 'Modern luxury MayonElara studio editorial portrait featuring sculpted brows, lip blush, and manicured nails',
   '["MAYONELARA","Flagship PMU & Beauty Studio","100 Feet Road, Velachery"]'::jsonb, 1),
  ('elara_about', 'About The Brand', 'Beauty Is in the Details. We Perfect Them.', '', '',
   '["MayonElara is a premium beauty and aesthetic destination dedicated to enhancing natural beauty through precision, artistry and personalised care.","Combining advanced Permanent Makeup expertise with specialised nail, brow, lash and restorative hand and foot-care treatments, we offer a comprehensive range of beauty services designed around individual needs.","Our approach brings together professional expertise, advanced techniques, quality products and meticulous attention to detail.","From perfectly defined brows and beautifully enhanced lips to refined nail artistry and intensive heel restoration, every treatment is thoughtfully designed to deliver results that complement your individuality.","At MayonElara, we believe beauty is not about changing who you are. It is about enhancing what makes you uniquely beautiful."]'::jsonb,
   '', '', '', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/elara/elara-hero-modern.jpg', 'Natural brow artistry and luminous Indian skin finishing at MayonElara', '[]'::jsonb, 2),
  ('elara_signature_pmu', 'Our Signature Services', 'Permanent Makeup and Paramedical Micro Pigmentation', 'Advanced Artistry. Beautifully Defined. Lasting Confidence.',
   'Discover advanced Permanent Makeup and paramedical micropigmentation procedures designed to enhance facial features, restore definition and create beautifully balanced results. Our services combine artistic precision, pigment expertise and personalised treatment planning.',
   '[]'::jsonb, '', '', '', '', '', '', '[]'::jsonb, 3),
  ('elara_why_choose', 'Why Choose MayonElara?', 'Expertise That Goes Beyond Beauty.', '',
   'We believe every individual deserves a treatment experience that is professional, personalised and thoughtfully delivered.',
   '[]'::jsonb, '', '', '', '', '', '', '[]'::jsonb, 4),
  ('elara_booking', 'How To Book', 'Your Beauty Appointment Starts Here',
   'For advanced Permanent Makeup, micropigmentation and camouflage procedures, a prior consultation and suitability assessment are recommended.',
   'Whether you are looking for beautifully defined brows, enhanced lips, perfectly styled lashes, specialised micropigmentation or restorative nail and foot care, our team is here to guide you.',
   '[]'::jsonb, 'Book Your Appointment', '#booking', 'Chat With Us on WhatsApp', 'https://wa.me/917200605707', '', '', '[]'::jsonb, 5)
) AS v(section_key, eyebrow, title, subtitle, description, body_paragraphs, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, image_url, image_alt, badges, display_order)
WHERE p.slug = 'mayon-elara'
ON CONFLICT (page_id, section_key) DO UPDATE SET
  eyebrow = EXCLUDED.eyebrow,
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  description = EXCLUDED.description,
  body_paragraphs = EXCLUDED.body_paragraphs,
  primary_cta_label = EXCLUDED.primary_cta_label,
  primary_cta_href = EXCLUDED.primary_cta_href,
  secondary_cta_label = EXCLUDED.secondary_cta_label,
  secondary_cta_href = EXCLUDED.secondary_cta_href,
  image_url = EXCLUDED.image_url,
  image_alt = EXCLUDED.image_alt,
  badges = EXCLUDED.badges,
  is_enabled = EXCLUDED.is_enabled,
  display_order = EXCLUDED.display_order;

DELETE FROM public.page_section_items WHERE section_id IN (
  SELECT s.id FROM public.page_sections s JOIN public.pages p ON p.id = s.page_id WHERE p.slug = 'mayon-elara'
);

INSERT INTO public.page_section_items (section_id, item_key, title, icon_name, display_order, is_published)
SELECT s.id, v.item_key, v.title, v.icon_name, v.display_order, true
FROM public.page_sections s
JOIN public.pages p ON p.id = s.page_id
JOIN (
  VALUES
  ('elara_why_choose', 'elara-why-1', 'Advanced Permanent Makeup and Micropigmentation Expertise.', 'Award', 1),
  ('elara_why_choose', 'elara-why-2', 'Signature and Flagship Beauty Procedures.', 'Sparkles', 2),
  ('elara_why_choose', 'elara-why-3', 'Personalised Treatment Planning.', 'ClipboardCheck', 3),
  ('elara_why_choose', 'elara-why-4', 'Specialised Skin and Pigment Assessment.', 'HeartPulse', 4),
  ('elara_why_choose', 'elara-why-5', 'Professional-Grade Products and Materials.', 'ShieldCheck', 5),
  ('elara_why_choose', 'elara-why-6', 'Hygiene-Focused Treatment Protocols.', 'CheckCircle2', 6),
  ('elara_why_choose', 'elara-why-7', 'Advanced Hand and Foot-Care Treatments.', 'Gem', 7),
  ('elara_why_choose', 'elara-why-8', 'Skilled Beauty Professionals.', 'UserCheck', 8),
  ('elara_why_choose', 'elara-why-9', 'Precision, Quality and Attention to Detail.', 'Star', 9),
  ('elara_booking', 'elara-step-1', 'Explore our range of beauty and aesthetic services.', 'Sparkles', 1),
  ('elara_booking', 'elara-step-2', 'Select your preferred treatment.', 'CheckCircle2', 2),
  ('elara_booking', 'elara-step-3', 'Contact our team through WhatsApp or phone.', 'Phone', 3),
  ('elara_booking', 'elara-step-4', 'Schedule your consultation or appointment.', 'CalendarDays', 4),
  ('elara_booking', 'elara-step-5', 'Receive personalised treatment guidance and booking confirmation.', 'ShieldCheck', 5)
) AS v(section_key, item_key, title, icon_name, display_order) ON v.section_key = s.section_key
WHERE p.slug = 'mayon-elara';

-- ---------------------------------------------------------------------------
-- 5. MAP Academy Sections & Items
-- ---------------------------------------------------------------------------
INSERT INTO public.page_sections (
  page_id, section_key, eyebrow, title, subtitle, description, body_paragraphs, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, image_url, image_alt, badges, display_order, is_published, is_enabled
)
SELECT
  p.id, v.section_key, v.eyebrow, v.title, v.subtitle, v.description, v.body_paragraphs, v.primary_cta_label, v.primary_cta_href, v.secondary_cta_label, v.secondary_cta_href, v.image_url, v.image_alt, v.badges, v.display_order, true, (v.section_key <> 'elara_about')
FROM public.pages p
CROSS JOIN (
  VALUES
  ('academy_hero', 'Masterstroke Advanced PMU Academy', 'Learn. Master. Transform.',
   'Where beauty meets science, precision meets artistry, and education creates professionals.',
   'MAP Academy is a specialised professional training institution focused on Permanent Makeup, advanced aesthetic techniques and professional skill development. We are committed to developing technically skilled, confident and industry-ready professionals through structured education, practical exposure and expert mentorship.',
   '[]'::jsonb, 'Explore Our Programmes', '#academy-programmes', 'Register Now', '#academy-admissions',
   'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/academy/academy-hero.jpg', 'Indian master educator demonstrating eyebrow calibration to PMU academy trainees',
   '["Fellowships","Masterclasses","25+ Countries Network"]'::jsonb, 1),
  ('academy_about', 'About MAP Academy', 'Building the Next Generation of Beauty and Aesthetic Professionals.', '', '',
   '["MAP Academy (Masterstroke Advanced PMU Academy) is dedicated to delivering high-quality education in Permanent Makeup and advanced beauty techniques.","Our training philosophy goes beyond teaching procedures. We focus on understanding skin, colour theory, facial aesthetics, pigment science, technique selection, client assessment, safety protocols and practical execution.","Through structured learning pathways, hands-on training and individual mentorship, we help aspiring artists and practising professionals develop the knowledge and confidence required to establish themselves in the global beauty industry.","Whether you are beginning your journey or looking to advance your existing skills, MAP Academy provides an educational environment designed to support your professional growth."]'::jsonb,
   '', '', '', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-about-modern.webp', 'PMU practical skills lab at MAP Academy India', '[]'::jsonb, 2),
  ('academy_international', 'International Training Opportunities', 'Taking Indian Talent to the Global Beauty Industry.', '',
   'At MAP Academy, we believe professional education should create opportunities beyond geographical boundaries. Through international training initiatives, professional collaborations, industry networking and exposure to global techniques, we aim to connect our students with the evolving international Permanent Makeup industry. Our professional network and industry connections extend across 25+ countries, creating opportunities for knowledge exchange, international exposure and professional development.',
   '[]'::jsonb, 'Explore International Opportunities', '#academy-admissions', '', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/academy/story-reception.jpg', 'Modern blue and marble reception lobby at MAP Academy India', '["25+ Countries Network"]'::jsonb, 3),
  ('academy_stories', 'Student Achievements & Success Stories', 'Every Successful Artist Begins with the Right Education.', '',
   'We take pride in the growth, achievements and professional journeys of our students. From their first practical session to becoming independent PMU artists, every milestone represents dedication, technical development and continuous learning.',
   '[]'::jsonb, 'Explore Our Student Stories', '#academy-admissions', '', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-stories.jpg', 'Indian PMU fellowship graduates celebrating certification at MAP Academy', '[]'::jsonb, 4),
  ('academy_why_choose', 'Why Choose MAP Academy?', 'Structured Science Meets Precision PMU Mentorship.', '', '',
   '[]'::jsonb, '', '', '', '', '', '', '[]'::jsonb, 5),
  ('academy_admissions', 'Admissions & Enquiries', 'Your Professional Journey Starts Here.', '',
   'Whether you are an aspiring PMU artist, a practising beauty professional or someone looking to build a career in the global Permanent Makeup industry, MAP Academy can help you take the next step. Our admissions team will guide you in selecting the right programme based on your background, experience and career goals.',
   '[]'::jsonb, 'Apply for Admission', '#booking', 'Chat With Admissions Team', 'https://wa.me/919380836369', '', '', '[]'::jsonb, 6)
) AS v(section_key, eyebrow, title, subtitle, description, body_paragraphs, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, image_url, image_alt, badges, display_order)
WHERE p.slug = 'map-academy'
ON CONFLICT (page_id, section_key) DO UPDATE SET
  eyebrow = EXCLUDED.eyebrow,
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  description = EXCLUDED.description,
  body_paragraphs = EXCLUDED.body_paragraphs,
  primary_cta_label = EXCLUDED.primary_cta_label,
  primary_cta_href = EXCLUDED.primary_cta_href,
  secondary_cta_label = EXCLUDED.secondary_cta_label,
  secondary_cta_href = EXCLUDED.secondary_cta_href,
  image_url = EXCLUDED.image_url,
  image_alt = EXCLUDED.image_alt,
  badges = EXCLUDED.badges,
  is_enabled = EXCLUDED.is_enabled,
  display_order = EXCLUDED.display_order;

DELETE FROM public.page_section_items WHERE section_id IN (
  SELECT s.id FROM public.page_sections s JOIN public.pages p ON p.id = s.page_id WHERE p.slug = 'map-academy'
);

INSERT INTO public.page_section_items (section_id, item_key, title, icon_name, display_order, is_published)
SELECT s.id, v.item_key, v.title, v.icon_name, v.display_order, true
FROM public.page_sections s
JOIN public.pages p ON p.id = s.page_id
JOIN (
  VALUES
  ('academy_international', 'acad-intl-1', 'International Masterclasses.', 'Globe', 1),
  ('academy_international', 'acad-intl-2', 'Global PMU Training Opportunities.', 'Award', 2),
  ('academy_international', 'acad-intl-3', 'Professional Networking and Industry Collaborations.', 'Users', 3),
  ('academy_international', 'acad-intl-4', 'Exposure to International Techniques and Standards.', 'Sparkles', 4),
  ('academy_international', 'acad-intl-5', 'Opportunities to Connect with Global PMU Professionals.', 'CheckCircle2', 5),
  ('academy_stories', 'acad-st-1', 'Student Testimonials.', 'MessageCircle', 1),
  ('academy_stories', 'acad-st-2', 'Before-and-After Practical Work.', 'Image', 2),
  ('academy_stories', 'acad-st-3', 'Student Certifications and Achievements.', 'Award', 3),
  ('academy_stories', 'acad-st-4', 'Professional Success Stories.', 'Star', 4),
  ('academy_stories', 'acad-st-5', 'International Exposure and Participation.', 'Globe', 5),
  ('academy_stories', 'acad-st-6', 'Academy Events and Recognitions.', 'Sparkles', 6),
  ('academy_why_choose', 'acad-why-1', 'Specialised Permanent Makeup Education.', 'Award', 1),
  ('academy_why_choose', 'acad-why-2', 'Science-Oriented and Technique-Focused Curriculum.', 'HeartPulse', 2),
  ('academy_why_choose', 'acad-why-3', 'Comprehensive Theoretical and Practical Learning.', 'CheckCircle2', 3),
  ('academy_why_choose', 'acad-why-4', 'Expert Mentorship and Personalised Guidance.', 'UserCheck', 4),
  ('academy_why_choose', 'acad-why-5', 'Advanced Training in Modern PMU Techniques.', 'Sparkles', 5),
  ('academy_why_choose', 'acad-why-6', 'Professional Development and Industry Exposure.', 'ShieldCheck', 6),
  ('academy_why_choose', 'acad-why-7', 'International Networking Opportunities.', 'Globe', 7),
  ('academy_why_choose', 'acad-why-8', 'Learning Pathways for Beginners and Experienced Artists.', 'GraduationCap', 8),
  ('academy_admissions', 'acad-adm-1', 'Choose your preferred programme.', 'CheckCircle2', 1),
  ('academy_admissions', 'acad-adm-2', 'Submit your enquiry.', 'FileText', 2),
  ('academy_admissions', 'acad-adm-3', 'Connect with our academic counsellor.', 'Phone', 3),
  ('academy_admissions', 'acad-adm-4', 'Understand the curriculum, eligibility and fees.', 'ShieldCheck', 4),
  ('academy_admissions', 'acad-adm-5', 'Confirm your admission and batch schedule.', 'CalendarDays', 5)
) AS v(section_key, item_key, title, icon_name, display_order) ON v.section_key = s.section_key
WHERE p.slug = 'map-academy';

-- ---------------------------------------------------------------------------
-- 6. Categories, Subcategories & Treatments/Programmes ('elara' & 'academy')
-- ---------------------------------------------------------------------------
INSERT INTO public.treatment_categories (brand_key, slug, anchor_id, name, nav_label, eyebrow, title, description, page_scope, icon_name, display_order, is_published)
VALUES
  ('elara', 'elara-pmu', 'elara-pmu', 'Permanent Makeup and Paramedical Micro Pigmentation', 'PMU', 'Permanent Makeup and Paramedical Micro Pigmentation', 'Advanced Artistry. Beautifully Defined. Lasting Confidence.', 'Our services combine artistic precision, pigment expertise and personalised treatment planning.', 'elara', 'Award', 10, true),
  ('elara', 'elara-smp', 'elara-smp', 'Scalp Micropigmentation (SMP)', 'SMP', 'Scalp Micropigmentation', 'Restoring the Appearance of Hair Density. Rebuilding Confidence.', 'Scalp Micropigmentation is an advanced cosmetic pigmentation procedure designed to create the appearance of fuller hair density and improve the visual coverage of thinning areas.', 'elara', 'HeartPulse', 11, true),
  ('elara', 'elara-camouflage', 'elara-camouflage', 'Vitiligo & Skin Camouflage', 'Camouflage', 'Vitiligo & Skin Camouflage', 'Restoring Visual Uniformity Through Precision Pigmentation.', 'All camouflage procedures are subject to skin assessment, condition stability, medical suitability and professional consultation. Results vary between individuals.', 'elara', 'ShieldCheck', 12, true),
  ('elara', 'elara-brow-beauty', 'elara-brow-beauty', 'Brow Beauty & Enhancement', 'Brow Beauty', 'Non-Permanent Brows', 'Beautifully Defined Brows, Without the Commitment of Permanent Makeup.', 'For clients who prefer non-permanent brow enhancement, we offer specialised brow treatments designed to improve definition, appearance and overall brow presentation.', 'elara', 'Sparkles', 13, true),
  ('elara', 'elara-lashes', 'elara-lashes', 'Lash Services', 'Lashes', 'Lash Services', 'Beautifully Enhanced Eyes. Effortlessly Defined.', 'Every lash service is customised according to individual eye shape, natural lash condition and desired appearance.', 'elara', 'Eye', 14, true),
  ('elara', 'elara-nails', 'elara-nails', 'Nail Studio', 'Nail Studio', 'Nail Studio', 'Beautiful Nails. Impeccable Finishing.', 'Discover professional nail services designed to complement your personal style and enhance your overall beauty experience.', 'elara', 'Gem', 15, true),
  ('elara', 'elara-hand-foot', 'elara-hand-foot', 'Specialised Hand & Foot Care', 'Hand & Foot Care', 'Specialised Hand & Foot Care', 'Intensive Restoration. Professional Maintenance. Beautifully Cared-For Hands and Feet.', 'Beyond conventional manicure and pedicure services with specialised protocols focused on nail bed health, cuticle care, heel restoration and overall maintenance.', 'elara', 'Star', 16, true),

  ('academy', 'academy-fellowships', 'academy-fellowships', 'Fellowship Programmes', 'Fellowships', 'Fellowship Programmes', 'Professional Education. Advanced Expertise. Structured Learning.', 'Programme eligibility, duration, curriculum and certification details will be communicated during admissions.', 'academy', 'GraduationCap', 20, true),
  ('academy', 'academy-masterclasses', 'academy-masterclasses', 'Professional Masterclasses', 'Masterclasses', 'Professional Masterclasses', 'Specialised Learning for Professionals Who Want to Move Ahead.', 'Our masterclasses offer focused, intensive learning experiences combining theoretical understanding, technical demonstrations and practical learning.', 'academy', 'Award', 21, true),
  ('academy', 'academy-workshops', 'academy-workshops', 'Individual Workshops', 'Workshops', 'Individual Workshops', 'Focused Training. Personal Attention. Skill-Specific Learning.', 'Each workshop is structured around the selected subject, learning objectives and practical requirements.', 'academy', 'Sparkles', 22, true)
ON CONFLICT (slug) DO UPDATE SET
  brand_key = EXCLUDED.brand_key,
  anchor_id = EXCLUDED.anchor_id,
  name = EXCLUDED.name,
  nav_label = EXCLUDED.nav_label,
  eyebrow = EXCLUDED.eyebrow,
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  page_scope = EXCLUDED.page_scope,
  icon_name = EXCLUDED.icon_name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.treatment_subcategories (category_id, slug, name, description, display_order, is_published)
SELECT c.id, v.slug, v.name, v.description, v.display_order, true
FROM public.treatment_categories c
JOIN (
  VALUES
  ('elara-pmu', 'elara-eyebrow-enhancement', 'Eyebrow Enhancement', 'Beautiful brows begin with the right technique. Our eyebrow procedures are customised according to facial structure, skin characteristics, natural brow patterns and individual preferences.', 1),
  ('elara-pmu', 'elara-lip-enhancement', 'Lip Enhancement & Neutralisation', 'Beautifully Balanced Lips. Naturally Enhanced Colour. Our specialised lip procedures focus on enhancing natural lip colour, correcting uneven pigmentation and creating a more balanced appearance.', 2),
  ('elara-pmu', 'elara-permanent-eyeliner', 'Permanent Eyeliner', 'Define Your Eyes. Elevate Your Expression. Enhance your eyes with specialised Permanent Eyeliner procedures designed to complement your eye shape and preferred style.', 3),
  ('elara-smp', 'elara-male-smp', 'Male Scalp Micropigmentation', 'Every treatment is planned according to individual scalp characteristics, hair patterns and desired outcomes.', 1),
  ('elara-smp', 'elara-female-smp', 'Female Scalp Micropigmentation', 'Every treatment is planned according to individual scalp characteristics, hair patterns and desired outcomes.', 2),
  ('elara-camouflage', 'elara-vitiligo-camouflage', 'Vitiligo Camouflage', 'Individualised camouflage options for suitable, stable and professionally assessed areas.', 1),
  ('elara-camouflage', 'elara-scar-stretch-camouflage', 'Scar & Stretch Mark Camouflage', 'Individualised pigment selection and blending subject to skin assessment and consultation.', 2),
  ('elara-hand-foot', 'elara-specialised-foot-care', 'A. Specialised Foot Care', 'Focused on heel restoration, nail matrix health, and sole renewal.', 1),
  ('elara-hand-foot', 'elara-specialised-hand-care', 'B. Specialised Hand Care', 'Professional hand, nail bed and cuticle care combining maintenance with targeted hydration.', 2),
  ('academy-fellowships', 'academy-fellowship-tracks', 'Fellowship Tracks', 'Structured comprehensive programmes in cosmetic science and advanced PMU.', 1),
  ('academy-masterclasses', 'academy-masterclass-topics', 'Masterclass Categories', 'Intensive clinical masterclasses for working aesthetic professionals.', 1),
  ('academy-workshops', 'academy-workshop-audience', 'Who Workshops Serve', 'Tailored 1-on-1 or small-group technical mentorship tracks.', 1)
) AS v(cat_slug, slug, name, description, display_order) ON v.cat_slug = c.slug
ON CONFLICT (slug) DO UPDATE SET
  category_id = EXCLUDED.category_id,
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  display_order = EXCLUDED.display_order;

DELETE FROM public.treatments WHERE slug = 'elara-lip-colour-correction';

INSERT INTO public.treatments (
  brand_key, slug, name, category_id, subcategory_id, short_description, full_description, follow_up_description,
  image_url, image_alt, benefits, badge, is_featured, is_trademarked, display_order, is_published
)
SELECT
  c.brand_key, v.slug, v.name, c.id, s.id, v.full_description, v.full_description, v.follow_up_description,
  v.image_url, v.name, v.benefits, v.badge, v.is_featured, (v.name LIKE '%™%'), v.display_order, true
FROM (
  VALUES
  ('elara-pmu', 'elara-eyebrow-enhancement', 'elara-feather-brows', 'Feather Brows', 'Our Flagship Procedure', true, 'Experience beautifully detailed, natural-looking eyebrows created through precision hair-stroke artistry. Designed to replicate the appearance of natural brow hair while enhancing shape, definition and symmetry.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-feather-brows-v2.jpg', '[]'::jsonb, 1),
  ('elara-pmu', 'elara-eyebrow-enhancement', 'elara-ombre-shading', 'Ombré Shading', '', false, 'A soft, gradient brow enhancement technique that creates a beautifully shaded and defined eyebrow appearance.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/ombre-brows-modern.jpg', '[]'::jsonb, 2),
  ('elara-pmu', 'elara-eyebrow-enhancement', 'elara-combination-brows', 'Combination Brows', '', false, 'A combination of delicate hair strokes and soft shading to achieve dimension, definition and a naturally enhanced finish.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/combination-brows-modern.jpg', '[]'::jsonb, 3),
  ('elara-pmu', 'elara-eyebrow-enhancement', 'elara-microblading', 'Microblading', '', false, 'A precision-based manual hair-stroke technique designed to enhance sparse eyebrows and create the appearance of fuller brows.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-microblading-v2.jpg', '[]'::jsonb, 4),
  ('elara-pmu', 'elara-eyebrow-enhancement', 'elara-nanoblading', 'Nanoblading', '', false, 'Ultra-fine digital machine hair-stroke artistry delivering crisp, feathery brow realism with gentle skin trauma and soft healed retention.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/feather-brows-modern.jpg', '[]'::jsonb, 5),
  ('elara-pmu', 'elara-lip-enhancement', 'elara-dark-lip-neutralisation', 'Dark Lip Neutralisation', 'Our Flagship Lip Procedure', true, 'A specialised pigmentation correction approach designed to address darker and uneven lip tones through carefully selected neutralisation techniques.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-dark-lip.jpg', '[]'::jsonb, 5),
  ('elara-pmu', 'elara-lip-enhancement', 'elara-smokers-lips-correction', 'Smokers Lips Correction', '', false, 'Targeted corrective neutralisation designed to lighten dark borders and uneven lip discolouration for a naturally even, healthy-looking lip tone.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-lips-indian.jpg', '[]'::jsonb, 6),
  ('elara-pmu', 'elara-lip-enhancement', 'elara-lip-blush', 'Lip Blush', '', false, 'A semi-permanent lip enhancement procedure designed to add soft colour, improve definition and create a naturally refreshed lip appearance.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lip-blush.jpg', '[]'::jsonb, 7),
  ('elara-pmu', 'elara-lip-enhancement', 'elara-lip-vitiligo-camouflage', 'Lip Vitiligo Camouflage', '', false, 'Precision restorative pigmentation designed to blend stable depigmented lip patches seamlessly with the surrounding natural lip tone.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lip-correction.jpg', '[]'::jsonb, 8),
  ('elara-pmu', 'elara-permanent-eyeliner', 'elara-waterline-eyeliner', 'Waterline Eyeliner', 'Flagship & Best-Selling', true, 'A refined eyeliner enhancement designed to define the waterline and create a beautifully enhanced eye appearance.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-waterline.jpg', '[]'::jsonb, 8),
  ('elara-pmu', 'elara-permanent-eyeliner', 'elara-classic-eyeliner', 'Classic Eyeliner', '', false, 'A timeless eyeliner enhancement for a naturally defined look.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-eyeliner-modern.jpg', '[]'::jsonb, 9),
  ('elara-pmu', 'elara-permanent-eyeliner', 'elara-short-wing-eyeliner', 'Short Wing Eyeliner', '', false, 'A subtle wing extension for a softly lifted and defined appearance.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-short-wing.jpg', '[]'::jsonb, 10),
  ('elara-pmu', 'elara-permanent-eyeliner', 'elara-long-wing-eyeliner', 'Long Wing Eyeliner', '', false, 'A more pronounced wing for clients who prefer a bolder, elongated eyeliner style.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-long-wing.jpg', '[]'::jsonb, 11),
  ('elara-pmu', 'elara-permanent-eyeliner', 'elara-powder-eyeliner', 'Powder Eyeliner', '', false, 'A soft, diffused eyeliner effect that creates a beautifully shaded and blended finish.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-powder-liner.jpg', '[]'::jsonb, 12),

  ('elara-smp', 'elara-male-smp', 'elara-male-smp', 'Male Scalp Micropigmentation', '', false, 'Customised hairline, crown and buzz-cut density pigmentation tailored for male scalp characteristics.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-smp-male.jpg', '["Hairline Enhancement.","Receding Hairline Camouflage.","Crown Density Enhancement.","Hair Loss Camouflage.","Buzz-Cut Effect."]'::jsonb, 13),
  ('elara-smp', 'elara-female-smp', 'elara-female-smp', 'Female Scalp Micropigmentation', '', false, 'Refined density camouflage focused on parting lines, crown areas, and reduced scalp visibility.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-smp-female.jpg', '["Diffuse Hair Thinning Camouflage.","Parting Line Density Enhancement.","Crown Thinning Camouflage.","Scalp Visibility Reduction.","Hair Density Appearance Enhancement."]'::jsonb, 14),

  ('elara-camouflage', 'elara-vitiligo-camouflage', 'elara-vitiligo-camouflage', 'Vitiligo Camouflage', '', false, 'Individualised camouflage options for suitable, stable and professionally assessed areas.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-vitiligo.jpg', '["Localised Vitiligo Camouflage.","Peripheral Area Camouflage.","Facial Vitiligo Camouflage.","Lip Area Camouflage.","Selected Body Area Camouflage."]'::jsonb, 15),
  ('elara-camouflage', 'elara-scar-stretch-camouflage', 'elara-scar-camouflage', 'Scar Camouflage', '', false, 'A specialised cosmetic pigmentation approach designed to improve the visual appearance of suitable scars by blending their colour with the surrounding skin.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-paramedical-modern.jpg', '[]'::jsonb, 16),
  ('elara-camouflage', 'elara-scar-stretch-camouflage', 'elara-stretch-mark-camouflage', 'Stretch Mark Camouflage', '', false, 'A specialised camouflage procedure designed to improve the visual appearance of suitable stretch marks through individualised pigment selection and application.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-stretch.jpg', '[]'::jsonb, 17),

  ('elara-brow-beauty', '', 'elara-eyebrow-tinting', 'Eyebrow Tinting', '', false, 'A colour-enhancement treatment designed to improve brow definition and create a more prominent appearance.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-brow-tint.jpg', '[]'::jsonb, 18),
  ('elara-brow-beauty', '', 'elara-brow-lamination', 'Brow Lamination', '', false, 'A brow styling treatment designed to create a fuller, more structured and lifted appearance.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-brow-lamination.jpg', '[]'::jsonb, 19),

  ('elara-lashes', '', 'elara-classic-eyelash-extensions', 'Classic Eyelash Extensions', '', false, 'Customised individual lash extensions tailored to natural eye shape for soft, clean lengthening.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-classic.jpg', '[]'::jsonb, 20),
  ('elara-lashes', '', 'elara-hybrid-lash-extensions', 'Hybrid Lash Extensions', '', false, 'A textured blend of classic and volume fans crafted for balanced wispy fullness.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-hybrid.jpg', '[]'::jsonb, 21),
  ('elara-lashes', '', 'elara-volume-lash-extensions', 'Volume Lash Extensions', '', false, 'Customised dimensional lash fans designed for plush eye framing and lift.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-volume.jpg', '[]'::jsonb, 22),
  ('elara-lashes', '', 'elara-lash-lift', 'Lash Lift', '', false, 'Natural lash curl and elevation tailored to your eyelid architecture.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-lift.jpg', '[]'::jsonb, 23),
  ('elara-lashes', '', 'elara-lash-tinting', 'Lash Tinting', '', false, 'Deep pigment tinting for naturally darker, more visible upper and lower lashes.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-tint.jpg', '[]'::jsonb, 24),
  ('elara-lashes', '', 'elara-lash-removal-maintenance', 'Lash Removal and Maintenance', '', false, 'Gentle removal, infills, and conditioning care supporting healthy natural lash retention.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-removal.jpg', '[]'::jsonb, 25),

  ('elara-nails', '', 'elara-classic-manicure', 'Classic Manicure', '', false, 'Detailed cuticle refinement, nail shaping, buffing and nourishing finish.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-manicure-modern.jpg', '[]'::jsonb, 26),
  ('elara-nails', '', 'elara-gel-polish', 'Gel Polish Application', '', false, 'Gloss-rich UV cured colour application for chip-resistant elegance.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-gel-polish.jpg', '[]'::jsonb, 27),
  ('elara-nails', '', 'elara-nail-extensions', 'Nail Extensions', '', false, 'Precision sculpted extensions balanced cleanly to nail anatomy.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-nail-extensions.jpg', '[]'::jsonb, 28),
  ('elara-nails', '', 'elara-nail-refills', 'Nail Refills and Maintenance', '', false, 'Structured infills and structural maintenance to extend extension wear safely.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-nail-refill.jpg', '[]'::jsonb, 29),
  ('elara-nails', '', 'elara-french-nails', 'French Nails', '', false, 'Crisp bespoke micro-French and classic French smile-line detailing.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-french-nails-modern.jpg', '[]'::jsonb, 30),
  ('elara-nails', '', 'elara-nail-art', 'Nail Art and Custom Designs', '', false, 'Bespoke hand-painted accents, metallic detailing and editorial bridal artistry.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-nail-art-modern.jpg', '[]'::jsonb, 31),
  ('elara-nails', '', 'elara-nail-removal-care', 'Nail Removal and Nail Care', '', false, 'Careful soak-off removal paired with nail plate nourishment.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-nail-removal.jpg', '[]'::jsonb, 32),

  ('elara-hand-foot', 'elara-specialised-foot-care', 'elara-heel-regenesis-protocol', 'Heel Regeneresis Protocol™', 'Specialised Foot Care', false, 'An intensive heel-repair treatment designed to address rough, dry, thickened and compromised heel skin. This specialised protocol focuses on exfoliation, skin conditioning, intensive hydration and restoration of smoother-looking heels.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/Heel-Regenesis-Protocol.jpg', '[]'::jsonb, 33),
  ('elara-hand-foot', 'elara-specialised-foot-care', 'elara-nail-matrix-restore', 'Nail Matrix Restore Therapy™', 'Specialised Foot Care', false, 'A specialised nail bed and cuticle care treatment designed to support the appearance and maintenance of healthy-looking nails and surrounding tissues. The protocol focuses on nail bed conditioning, cuticle care, surface maintenance and intensive nourishment.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/Nail-Matrix-Restore-Therapy.jpg', '[]'::jsonb, 34),
  ('elara-hand-foot', 'elara-specialised-foot-care', 'elara-soul-renewal-protocol', 'Soul Renewal Protocol™', 'Specialised Foot Care', false, 'A complete foot maintenance regimen designed to provide comprehensive foot care. This protocol incorporates professional foot cleansing, exfoliation, nail bed care, cuticle maintenance, heel conditioning and hydration for an overall refreshed and well-maintained appearance.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/Sole-Renewal-Protocol.jpg', '[]'::jsonb, 35),
  ('elara-hand-foot', 'elara-specialised-hand-care', 'elara-specialised-hand-care', 'Specialised Hand Care Protocols', 'Hand & Cuticle Care', false, 'Our hand-care approach combines professional nail maintenance with targeted conditioning and hydration for beautifully maintained hands.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-hand-care.jpg', '["Nail Bed Conditioning.","Cuticle Restoration and Care.","Nail Surface Maintenance.","Intensive Hand Hydration.","Professional Hand Exfoliation.","Nail Nourishment and Conditioning."]'::jsonb, 36),

  ('academy-fellowships', 'academy-fellowship-tracks', 'academy-fcs-spmu', 'Fellowship in Cosmetic Science & Permanent Makeup (FCS & SPMU)', 'Fellowship A', true, 'A comprehensive programme integrating cosmetic science fundamentals with Permanent Makeup education.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-paramedical-modern.jpg', '["Fundamentals of Cosmetic Science.","Skin Anatomy and Physiology.","Pigment Chemistry and Colour Theory.","Facial Aesthetics and Design Principles.","Permanent Makeup Techniques.","Client Assessment and Consultation.","Hygiene, Safety and Professional Practice."]'::jsonb, 1),
  ('academy-fellowships', 'academy-fellowship-tracks', 'academy-fapmu', 'Fellowship in Advanced Permanent Makeup (FAPMU)', 'Fellowship B', true, 'An advanced learning programme for professionals seeking to refine their technical skills and expand their procedural expertise.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-masterclass.jpg', '["Advanced Eyebrow Techniques.","Microblading and Nano-blading.","Ombre and Powder Brows.","Lip Blush and Lip Neutralisation.","Advanced Pigment Selection.","Colour Correction and Touch-up Strategies.","Advanced Client Management."]'::jsonb, 2),
  ('academy-fellowships', 'academy-fellowship-tracks', 'academy-fpmm', 'Fellowship in Permanent Makeup and Micropigmentation (FPMM)', 'Fellowship C', false, 'A professional development pathway focused on advanced Permanent Makeup and micropigmentation knowledge, technical application and practical competency.', 'Programme eligibility, duration, curriculum and certification details will be communicated during admissions.', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/vitiligo.jpg', '[]'::jsonb, 3),
  ('academy-masterclasses', 'academy-masterclass-topics', 'academy-professional-masterclasses', 'Intensive PMU Masterclasses', '', false, 'Our masterclasses offer focused, intensive learning experiences designed to upgrade technical expertise and introduce advanced approaches to Permanent Makeup.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/scar-camouflage.jpg', '["Advanced Eyebrow Techniques.","Hyper-realistic Nano Brows.","Microblading and Advanced Hairstrokes.","Ombre Powder Brows.","Lip Blush Techniques.","Dark Lip Neutralisation.","Advanced Pigmentology and Colour Correction.","Scar Camouflage and Micropigmentation."]'::jsonb, 4),
  ('academy-workshops', 'academy-workshop-audience', 'academy-individual-workshops', 'Individual Skill Workshops', '', false, 'For professionals who prefer specialised training in a particular technique, we offer individual workshops with focused mentorship.', '', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/stretch-mark.jpg', '["Beginners entering the PMU industry.","Existing artists upgrading their skills.","Professionals interested in learning new techniques.","Artists seeking personalised technical guidance."]'::jsonb, 5)
) AS v(cat_slug, sub_slug, slug, name, badge, is_featured, full_description, follow_up_description, image_url, benefits, display_order)
JOIN public.treatment_categories c ON c.slug = v.cat_slug
LEFT JOIN public.treatment_subcategories s ON s.slug = NULLIF(v.sub_slug, '')
ON CONFLICT (slug) DO UPDATE SET
  brand_key = EXCLUDED.brand_key,
  name = EXCLUDED.name,
  category_id = EXCLUDED.category_id,
  subcategory_id = EXCLUDED.subcategory_id,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  follow_up_description = EXCLUDED.follow_up_description,
  image_url = EXCLUDED.image_url,
  benefits = EXCLUDED.benefits,
  badge = EXCLUDED.badge,
  is_featured = EXCLUDED.is_featured,
  is_trademarked = EXCLUDED.is_trademarked,
  display_order = EXCLUDED.display_order;
