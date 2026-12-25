-- Mayon Aesthetic Centre - Idempotent Seed Data
-- Preserves all verified approved content, routes, treatments, videos, testimonials, blog previews, and FAQs
-- from https://www.mayonaesthetics.com/. Zero fabricated content or fake statistics.

-- ---------------------------------------------------------------------------
-- 1. Global Site Settings
-- ---------------------------------------------------------------------------
INSERT INTO public.site_settings (
  setting_key,
  clinic_name,
  brand_tagline,
  footer_tagline,
  footer_note,
  copyright_text,
  phone,
  phone_display,
  ivr_phone,
  ivr_phone_display,
  whatsapp_number,
  whatsapp_url,
  email,
  address,
  address_short,
  clinic_hours,
  maps_url,
  maps_embed_url,
  logo_url,
  logo_alt,
  about_logo_url,
  chat_avatar_url,
  header_cta_label,
  header_cta_phone,
  social_links,
  booking_categories,
  chat_widget_enabled,
  chat_intro_messages,
  enquiry_retention_days,
  is_published
)
VALUES (
  'global',
  'Mayon Aesthetic Centre',
  'Premium Aesthetic • Skin • Hair • Laser • PMU Clinic',
  'A premium destination for advanced aesthetic, skin, hair, laser and permanent makeup care — led by clinical expertise.',
  'Crafted with precision · Dermatologist-led care',
  '© {YEAR} MAYON Aesthetic Centre',
  '+917200605707',
  '+91 72006 05707',
  '08044481920',
  '080-44481920',
  '917200605707',
  'https://wa.me/917200605707',
  'mayonaestheticcentre@gmail.com',
  '1st Floor, Lingavel Towers, Velachery Bypass Rd, Velachery, Chennai, Tamil Nadu 600042',
  'Velachery, Chennai',
  'Mon–Sat · 10:30 – 07:30',
  'https://maps.google.com/?q=Mayon+Aesthetic+Centre+Velachery+Chennai',
  'https://www.google.com/maps?q=Mayon+Aesthetic+Centre+Velachery+Chennai&output=embed',
  '/images/mayonlogo.PNG',
  'Mayon Aesthetic Centre',
  '/images/logo.jpeg',
  '/images/chatlogo.png',
  'Call Now',
  '08044481920',
  '[
    {"platform": "instagram", "label": "Instagram", "url": "https://www.instagram.com/mayon.aesthetic.centre?igsh=MW9xcDh3eHk5ZW9ybw=="},
    {"platform": "youtube", "label": "YouTube", "url": "https://youtube.com/@mayonaestheticcentre?si=EV8cuBYRanT7Y1Nb"},
    {"platform": "facebook", "label": "Facebook", "url": ""},
    {"platform": "x", "label": "X", "url": ""}
  ]'::jsonb,
  '[
    "Permanent Makeup",
    "Skin Rejuvenation",
    "Hair & Scalp",
    "Laser Therapies",
    "Heel & Foot Care",
    "Body Contouring",
    "General Consultation"
  ]'::jsonb,
  true,
  '[
    "Looking for **Dermatologist-Led** aesthetic care?",
    "Welcome to **Mayon Aesthetic Centre!** Experience luxury skin, hair, laser and PMU treatments with clinical precision and natural, refined results.",
    "Please type your **Phone Number***"
  ]'::jsonb,
  365,
  true
)
ON CONFLICT (setting_key) DO UPDATE SET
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
  chat_intro_messages = EXCLUDED.chat_intro_messages;

-- ---------------------------------------------------------------------------
-- 2. Navigation Items (Idempotent reset for seed)
-- ---------------------------------------------------------------------------
DELETE FROM public.navigation_items;
INSERT INTO public.navigation_items (placement, label, href, open_in_new_tab, display_order, is_published)
VALUES
  ('header', 'Home', '/', false, 1, true),
  ('header', 'About', '/about', false, 2, true),
  ('header', 'Services', '/services', false, 3, true),
  ('header', 'Blog', '/#blog', false, 4, true),
  ('header', 'Contact', '/contact', false, 5, true),

  ('footer_treatment', 'All Services', '/services', false, 1, true),
  ('footer_treatment', 'Skin Rejuvenation', '/services#skin', false, 2, true),
  ('footer_treatment', 'Hair & Scalp', '/services#hair-scalp', false, 3, true),
  ('footer_treatment', 'Foot Care', '/services#foot', false, 4, true),
  ('footer_treatment', 'Laser Therapies', '/services#laser', false, 5, true),
  ('footer_treatment', 'Permanent Makeup', '/pmu', false, 6, true),

  ('footer_clinic', 'About Us', '/about', false, 1, true),
  ('footer_clinic', 'Contact Us', '/contact', false, 2, true),
  ('footer_clinic', 'Privacy Policy', '/privacy-policy', false, 3, true),
  ('footer_clinic', 'FAQ', '/#faq', false, 4, true);

-- ---------------------------------------------------------------------------
-- 3. Pages (Locked 6 Public Routes)
-- ---------------------------------------------------------------------------
INSERT INTO public.pages (slug, route_path, title, is_published)
VALUES
  ('home', '/', 'Home', true),
  ('about', '/about', 'About Us', true),
  ('services', '/services', 'Services', true),
  ('pmu', '/pmu', 'Permanent Makeup (PMU)', true),
  ('contact', '/contact', 'Contact Us', true),
  ('privacy-policy', '/privacy-policy', 'Privacy Policy', true)
ON CONFLICT (slug) DO UPDATE SET
  route_path = EXCLUDED.route_path,
  title = EXCLUDED.title,
  is_published = EXCLUDED.is_published;

-- ---------------------------------------------------------------------------
-- 4. SEO Settings for All 6 Public Routes
-- ---------------------------------------------------------------------------
INSERT INTO public.seo_settings (
  page_id, route_path, meta_title, meta_description, keywords, canonical_url, og_title, og_description, og_image_url, allow_indexing, is_published
)
SELECT
  p.id,
  p.route_path,
  v.meta_title,
  v.meta_description,
  v.keywords,
  v.canonical_url,
  v.og_title,
  v.og_description,
  '/images/logo.jpeg',
  true,
  true
FROM (
  VALUES
    (
      'home',
      'Mayon Aesthetic Centre | India''s 1st Hyper Realistic PMU',
      'Mayon Aesthetic Centre — India''s 1st hyper realistic PMU. Premium dermatologist-led PMU, skin, hair, laser and aesthetic treatments in Chennai.',
      'India''s 1st hyper realistic PMU, hyper realistic PMU India, permanent makeup Chennai, PMU clinic India, dermatologist-led PMU, Mayon Aesthetic Centre',
      '/',
      'Mayon Aesthetic Centre | India''s 1st Hyper Realistic PMU',
      'India''s 1st hyper realistic PMU. Premium dermatologist-led treatments in Chennai.'
    ),
    (
      'about',
      'About Us | Mayon Aesthetic Centre',
      'Mayon Aesthetic Centre is a luxury aesthetic and PMU clinic — home to India''s 1st hyper realistic PMU — dedicated to enhancing confidence through advanced beauty, skin, scalp, and rejuvenation treatments.',
      'About Mayon Aesthetic Centre, luxury aesthetic clinic Chennai, hyper realistic PMU clinic',
      '/about',
      'About Us | Mayon Aesthetic Centre',
      'Advanced aesthetic care with precision, modern technology, and dermatologist-led expertise.'
    ),
    (
      'services',
      'Services | Mayon Aesthetic Centre',
      'Explore dermatologist-led skin enhancement, scalp therapies, foot restoration, laser treatments, and permanent makeup at Mayon Aesthetic Centre, Chennai.',
      'Skin rejuvenation Chennai, scalp facial, heel restoration, Q switch laser, Pico laser, laser hair removal Chennai',
      '/services',
      'Services | Mayon Aesthetic Centre',
      'Dermatologist-led skin, hair & scalp, foot restoration, and laser treatments in Chennai.'
    ),
    (
      'pmu',
      'Permanent Makeup (PMU) | Mayon Aesthetic Centre',
      'India''s 1st Hyper Realistic PMU — Home to India''s 1st hyper realistic PMU, with Guinness World Record artistry and dermatologist-led care. Explore Mayon Feather Brows™, lip blush, eyeliner, scalp micropigmentation and paramedical PMU in Chennai.',
      'Mayon Feather Brows, Ombre brows, lip blush, dark lip neutralization, scalp micropigmentation, vitiligo camouflage, scar camouflage',
      '/pmu',
      'Permanent Makeup (PMU) | Mayon Aesthetic Centre',
      'Hyper realistic cosmetic and paramedical PMU artistry in Chennai.'
    ),
    (
      'contact',
      'Contact Us | Mayon Aesthetic Centre',
      'Book a consultation at Mayon Aesthetic Centre in Velachery, Chennai. Contact us by phone, email, or WhatsApp.',
      'Book aesthetic consultation Chennai, Mayon Aesthetic Centre Velachery address, phone, WhatsApp',
      '/contact',
      'Contact Us | Mayon Aesthetic Centre',
      'Reserve your consultation and visit Mayon Aesthetic Centre in Velachery, Chennai.'
    ),
    (
      'privacy-policy',
      'Privacy Policy | Mayon Aesthetic Centre',
      'How Mayon Aesthetic Centre protects your personal, medical, and contact information during consultations, appointments, and treatments.',
      'Mayon Aesthetic Centre privacy policy, patient confidentiality, enquiry data protection',
      '/privacy-policy',
      'Privacy Policy | Mayon Aesthetic Centre',
      'How Mayon Aesthetic Centre safeguards client privacy and enquiry records.'
    )
) AS v(slug, meta_title, meta_description, keywords, canonical_url, og_title, og_description)
JOIN public.pages p ON p.slug = v.slug
ON CONFLICT (page_id) DO UPDATE SET
  route_path = EXCLUDED.route_path,
  meta_title = EXCLUDED.meta_title,
  meta_description = EXCLUDED.meta_description,
  keywords = EXCLUDED.keywords,
  canonical_url = EXCLUDED.canonical_url,
  og_title = EXCLUDED.og_title,
  og_description = EXCLUDED.og_description,
  og_image_url = EXCLUDED.og_image_url;

-- ---------------------------------------------------------------------------
-- 5. Page Sections & Items
-- ---------------------------------------------------------------------------
DO $$
DECLARE
  v_home_id uuid;
  v_about_id uuid;
  v_services_id uuid;
  v_pmu_id uuid;
  v_contact_id uuid;
  v_privacy_id uuid;
  v_sec_id uuid;
BEGIN
  SELECT id INTO v_home_id FROM public.pages WHERE slug = 'home';
  SELECT id INTO v_about_id FROM public.pages WHERE slug = 'about';
  SELECT id INTO v_services_id FROM public.pages WHERE slug = 'services';
  SELECT id INTO v_pmu_id FROM public.pages WHERE slug = 'pmu';
  SELECT id INTO v_contact_id FROM public.pages WHERE slug = 'contact';
  SELECT id INTO v_privacy_id FROM public.pages WHERE slug = 'privacy-policy';

  -- Reset sections for idempotency
  DELETE FROM public.page_sections WHERE page_id IN (v_home_id, v_about_id, v_services_id, v_pmu_id, v_contact_id, v_privacy_id);

  -- HOME: Hero
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, body_paragraphs, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href,
    image_url, image_alt, badges, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'hero',
    'Premium Aesthetic • Skin • Hair • Laser • PMU Clinic',
    'Where Medical Aesthetics Meets Luxury Beauty',
    '["Welcome to Mayon Aesthetic Centre — India''s 1st hyper realistic PMU destination and a premium clinic for advanced aesthetic treatments, global-standard PMU artistry, skin correction, scalp wellness, laser therapies, and dermatologist-led rejuvenation procedures.", "We combine clinical expertise, modern technology, and luxury care to deliver refined, natural-looking transformations tailored to every individual."]'::jsonb,
    'Book Consultation',
    '#booking',
    'Explore Treatments',
    '#treatments',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/mayon/hero-indian-luxury-modern.jpg',
    'Radiant modern Indian woman in minimalist ivory attire at Mayon Aesthetic Centre',
    '["Dermatologist-Led Aesthetic Procedures", "India''s 1st Hyper Realistic PMU"]'::jsonb,
    1, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (section_id, item_key, title, subtitle, icon_name, display_order, is_published)
  VALUES
    (v_sec_id, 'stat_expertise', '12+', 'Years Expertise', 'Award', 1, true),
    (v_sec_id, 'stat_results', '10K+', 'Refined Results', 'Sparkles', 2, true),
    (v_sec_id, 'stat_led', '100%', 'Dermatologist Led', 'ShieldCheck', 3, true);

  -- HOME: Credibility Strip
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id, 'credibility_stats', 'Clinic Credibility', 'Trusted clinical artistry', 2, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (section_id, item_key, title, subtitle, icon_name, display_order, is_published)
  VALUES
    (v_sec_id, 'cred_clients', '25,000+', 'Happy Clients', 'HeartPulse', 1, true),
    (v_sec_id, 'cred_care', 'Dermatologist-Led', 'Clinical Care', 'ShieldCheck', 2, true),
    (v_sec_id, 'cred_pmu', 'Global PMU', 'Educator Expertise', 'Award', 3, true);

  -- HOME: Marquee
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'marquee',
    'Brand Highlights',
    'India''s 1st Hyper Realistic PMU ✦ Dermatologist-Led PMU & GFC ✦ Advanced Skin & Hair Technologies ✦ Luxury Clinical Experience ✦ Natural, Refined Results ✦',
    'Scrolling clinical highlights strip',
    3, true, true
  );

  -- HOME: Why Choose Us
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'why_choose_us',
    'Why Choose Us',
    'Why Choose Mayon Aesthetic Centre',
    'Premium safety, personalized planning, and natural refined results — crafted around you at every visit.',
    4, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (section_id, title, icon_name, display_order, is_published)
  VALUES
    (v_sec_id, 'Dermatologist-Led Procedures', 'ShieldCheck', 1, true),
    (v_sec_id, 'India''s 1st Hyper Realistic PMU', 'Award', 2, true),
    (v_sec_id, 'Advanced Skin & Hair Technologies', 'Sparkles', 3, true),
    (v_sec_id, 'Luxury Clinical Experience', 'HeartPulse', 4, true),
    (v_sec_id, 'Personalized Treatment Planning', 'CheckCircle2', 5, true),
    (v_sec_id, 'Premium Safety & Hygiene Standards', 'ShieldCheck', 6, true),
    (v_sec_id, 'Natural, Refined Results', 'Sparkles', 7, true),
    (v_sec_id, 'Customized Corrective Protocols', 'Stethoscope', 8, true),
    (v_sec_id, 'Global PMU Educator Expertise', 'Award', 9, true);

  -- HOME: Inside Mayon
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'inside_mayon',
    'Inside Mayon',
    'Step inside our Velachery clinic',
    'Experience our clinical precision, hygiene standards, and hyper-realistic treatment artistry.',
    5, true, true
  );

  -- HOME: Treatments Overview
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'treatments_overview',
    'Treatments',
    'A complete spectrum of refined aesthetic care.',
    'Each discipline has its own dedicated specialty — explore the niche, then book directly on WhatsApp.',
    6, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (
    section_id, item_key, title, subtitle, description, badge_text, image_url, image_alt, link_label, link_href, bullets, metadata, display_order, is_published
  ) VALUES
    (
      v_sec_id, 'hair-scalp', 'Hair & Scalp', 'Visibly denser hair through dermatologist-led trichology.',
      'GFC, Derma Root infusion and detox protocols formulated to restore healthier scalp, denser hair and lasting confidence.',
      'Scalp', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-hair-indian.jpg', 'Hair and scalp treatments at Mayon Aesthetic Centre',
      'Explore Scalp Treatments', '/services#hair-scalp',
      '["GFC growth factor", "Scalp detox & infusion", "Hair density protocols"]'::jsonb,
      '{"category": "Hair & Scalp"}'::jsonb,
      1, true
    ),
    (
      v_sec_id, 'skin', 'Skin Rejuvenation', 'Dermatologist-led facials & advanced skin correction.',
      'Hydrafacials, medi-facials, pigmentation correction and youth-restoring programs designed for clarity, hydration and refined radiance.',
      'Face', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-modern.jpg', 'Skin rejuvenation at Mayon Aesthetic Centre',
      'Explore Face Treatments', '/services#skin',
      '["Hydrafacial & medi-facials", "Pigmentation correction", "Anti-ageing programs"]'::jsonb,
      '{"category": "Skin Rejuvenation"}'::jsonb,
      2, true
    ),
    (
      v_sec_id, 'laser', 'Laser Therapies', 'Comfortable, precision laser for skin & hair.',
      'Painless full-body laser hair reduction, Pico for pigmentation and Q-Switch toning — performed on premium platforms.',
      'Body', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-laser-body-indian.jpg', 'Body and leg diode laser hair reduction therapy at Mayon Aesthetic Centre',
      'Explore Body Treatments', '/services#laser',
      '["Full-body LHR", "Pico pigmentation", "Q-Switch skin toning"]'::jsonb,
      '{"category": "Laser Therapies"}'::jsonb,
      3, true
    ),
    (
      v_sec_id, 'foot', 'Heel & Foot Care', 'Restorative care for cracked heels & tired feet.',
      'Medical foot therapies and luxury heel restoration designed to soften, smooth and renew — clinic-grade comfort.',
      'Heel', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-foot-modern.jpg', 'Heel and foot care at Mayon Aesthetic Centre',
      'Explore Heel Treatments', '/services#foot',
      '["Heel crack restoration", "Foot rejuvenation", "Medical pedicure"]'::jsonb,
      '{"category": "Heel & Foot Care"}'::jsonb,
      4, true
    ),
    (
      v_sec_id, 'pmu', 'Permanent Makeup', 'India''s 1st Hyper Realistic PMU — naturally refined.',
      'Home to India''s 1st hyper realistic PMU, with Guinness World Record artistry and dermatologist-led care. Microblading, lip blush, eyeliner and paramedical pigmentation performed by a Guinness World Record PMU specialist with premium pigments and luxury healed results.',
      'PMU', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-showcase-composite.jpg', 'Permanent Makeup portrait showcasing feathered brows, fine eyeliner and rose-nude lip blush',
      'Explore PMU Treatments', '/pmu',
      '["Hyper realistic brows & ombré", "Lip blush & eyeliner PMU", "Paramedical camouflage"]'::jsonb,
      '{"category": "Permanent Makeup"}'::jsonb,
      5, true
    );

  -- HOME: Testimonials Header
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id, 'testimonials_header', 'Voices of Trust', 'Loved by clients who value refined results.', 7, true, true
  );

  -- HOME: Booking Section
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, subtitle, description, primary_cta_label, metadata, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'booking_section',
    'Book & Visit',
    'Reserve your consultation and find us in Velachery.',
    'Prior appointment is mandatory.',
    'Fill in your details and send a friendly, ready-to-go message on WhatsApp — or visit us using the map and contact info below.',
    'Send on WhatsApp',
    '{"form_title": "Book Appointment", "helper_text": "Your enquiry is securely recorded and opens WhatsApp with a clear booking message — just review and tap send. Clinic staff will confirm your slot.", "consent_label": "I consent to Mayon Aesthetic Centre storing my contact and enquiry details solely to schedule and coordinate my consultation."}'::jsonb,
    8, true, true
  );

  -- HOME: All Treatments Header + Accordion Extras (5 groups in exact order)
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'all_treatments_header',
    'All Treatments',
    'Every signature service, one tap away.',
    'Browse our full catalogue of dermatologist-led skin, hair & scalp, permanent makeup, laser, and heel & foot care services.',
    9, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (section_id, item_key, title, link_href, bullets, display_order, is_published)
  VALUES
    (
      v_sec_id, 'skin', 'Skin Rejuvenation', '/services#skin',
      '["Hydrafacial", "Medi Facials", "Advanced Skin Enhancement", "Event-Based Prep", "Condition-Based Correction", "Derma Polish Renewal", "Follicular Smoothening", "Back Acne Control Protocol"]'::jsonb,
      1, true
    ),
    (
      v_sec_id, 'hair-scalp', 'Hair & Scalp', '/services#hair-scalp',
      '["GFC + Derma Root", "GFC Elite", "Scalp Density Plans", "Trico Detox", "Folly Revive", "Derma Root Infusion", "Active Hair Fall", "Early-Stage Thinning", "Post-Pregnancy Hair Loss", "Hairline Recession", "Weak Follicles", "Scalp Imbalance"]'::jsonb,
      2, true
    ),
    (
      v_sec_id, 'pmu', 'Permanent Makeup', '/pmu',
      '["Microblading", "Ombré Brows", "Powder Brows", "Combination Brows", "Lip Blush", "Dark Lip Neutralisation", "Smokers Lips Correction", "Lip Vitiligo Camouflage", "Eyeliner PMU", "SMP — Scalp Micropigmentation", "Hairline Refinement", "Vitiligo Camouflage Correction", "Scar Camouflage", "Stretch Mark Camouflage", "Areola Restoration", "Burn Mark Camouflage"]'::jsonb,
      3, true
    ),
    (
      v_sec_id, 'laser', 'Laser Therapies', '/services#laser',
      '["Q Switch Laser", "Pico Laser", "Tattoo Lightening", "Face & Upper Lip", "Underarms & Bikini", "Arms & Legs", "Full Body Plans"]'::jsonb,
      4, true
    ),
    (
      v_sec_id, 'foot', 'Heel & Foot Care', '/services#foot',
      '["Heel Regenesis Protocol™", "Nail Matrix Restore Therapy™", "Sole Renewal Protocol™", "Medical Pedicure & Cracked Heel Restoration", "Foot Exfoliation & Hydration"]'::jsonb,
      5, true
    );

  -- HOME: Blog Header
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'blog_header',
    'Blog',
    'Guidance that feels calm and clinical.',
    'Short, practical reads — designed to help you choose the right treatment with confidence.',
    10, true, true
  );

  -- HOME: FAQ Header
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id, 'faq_header', 'FAQ', 'Frequently Asked Questions', 11, true, true
  );

  -- HOME: Final CTA
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, image_url, image_alt, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'final_cta',
    'Begin Your Journey',
    'Experience Refined Aesthetic Excellence',
    'Discover advanced aesthetic treatments designed with luxury, precision, and medical expertise at Mayon Aesthetic Centre.',
    'Book Your Personalized Consultation Today',
    '#booking',
    'Explore All Treatments',
    '#all-treatments',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-modern.jpg',
    'Mayon Aesthetic Centre refined treatment ambience',
    12, true, true
  );

  -- ABOUT PAGE
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, subtitle, body_paragraphs, primary_cta_label, primary_cta_href, image_url, image_alt, badges, display_order, is_published, is_enabled
  ) VALUES (
    v_about_id,
    'about_main',
    'About Us',
    'Advanced Aesthetic Care with Precision & Expertise',
    'Our clinic combines clinical expertise, modern technology, and luxury care to deliver refined, natural-looking transformations tailored to every individual.',
    '["Mayon Aesthetic Centre is a luxury aesthetic and PMU clinic — home to India''s 1st hyper realistic PMU — dedicated to enhancing confidence through advanced beauty, skin, scalp, and rejuvenation treatments.", "Our clinic is recognized for delivering sophisticated, customized aesthetic solutions using premium technologies, international techniques, and personalized treatment planning.", "From flawless PMU artistry and corrective skin therapies to dermatologist-led hair restoration and body contouring procedures, every treatment is designed to achieve elegant, natural-looking results while maintaining the highest standards of safety and care."]'::jsonb,
    'Why Choose Us',
    '/#why',
    '/images/logo.jpeg',
    'Mayon Aesthetic Centre',
    '["India''s 1st Hyper Realistic PMU", "Dermatologist-Led Aesthetic Procedures"]'::jsonb,
    1, true, true
  );

  -- SERVICES PAGE
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_services_id,
    'services_intro',
    'Our Services',
    'Dermatologist-led treatments, curated for you.',
    'Explore skin enhancement, scalp therapies, foot restoration, and laser care — or visit our dedicated PMU experience for permanent makeup artistry.',
    1, true, true
  );

  -- PMU PAGE: Hero
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, image_url, image_alt, badges, display_order, is_published, is_enabled
  ) VALUES (
    v_pmu_id,
    'pmu_hero',
    'Permanent Makeup',
    'Hyper Realistic PMU Artistry',
    'Permanent Makeup (PMU) is an advanced cosmetic artistry procedure designed to enhance facial features using semi-permanent pigments for naturally refined and long-lasting results — performed with advanced facial mapping, customized pigment selection, and precision artistry at Mayon Aesthetic Centre.',
    'Book Consultation',
    '#booking',
    'All Services',
    '/services',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-paramedical-modern.jpg',
    'Permanent makeup artistry at Mayon Aesthetic Centre',
    '["India''s 1st Hyper Realistic PMU"]'::jsonb,
    1, true, true
  );

  -- PMU PAGE: Cosmetic Intro
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_pmu_id,
    'pmu_cosmetic_intro',
    'Cosmetic PMU',
    'Precision artistry for brows, lips, eyes & scalp.',
    'From our signature Mayon Feather Brows™ to lip blush, eyeliner and scalp micropigmentation — every treatment is tailored for natural, refined, long-lasting results.',
    2, true, true
  );

  -- PMU PAGE: Aftercare
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_pmu_id,
    'pmu_aftercare',
    'Healing & Longevity',
    'Aftercare, healing & lasting results.',
    'Beautiful PMU results depend on expert application and dedicated aftercare. Here is everything you need to know for a smooth healing journey and long-lasting colour.',
    3, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (section_id, title, description, icon_name, display_order, is_published)
  VALUES
    (
      v_sec_id,
      'Aftercare Instructions',
      'Keep the treated area completely dry for the first 7–10 days — this is the most important step for beautiful results. Avoid sweating, swimming, saunas, and steam rooms during the healing period as moisture affects pigment retention. Do not pick, scratch, or peel any flaking skin — let it shed naturally to avoid patchy or uneven results. Stay away from skincare actives such as retinol, AHAs, and exfoliants near the treated area until fully healed.',
      'ShieldCheck', 1, true
    ),
    (
      v_sec_id,
      'What to Expect During Healing',
      'Some swelling, redness, and tenderness in the first 24–48 hours is completely normal and will settle quickly. The colour will appear very bold and intense immediately after — don''t panic, it will soften and fade by up to 40% during healing. Light flaking and peeling between days 5–10 is part of the natural process — trust it and leave it alone. Full healing and true colour results are visible at around 4–6 weeks, which is when your touch-up is scheduled.',
      'HeartPulse', 2, true
    ),
    (
      v_sec_id,
      'How Long Does It Last',
      'A perfecting touch-up at 6–8 weeks after your first appointment is essential and included in your treatment plan. Most PMU treatments last beautifully for 1–3 years depending on your skin type, lifestyle, and aftercare. Oily skin, sun exposure, and use of actives can cause faster fading — mineral SPF is your pigment''s best friend. Annual or bi-annual maintenance sessions will keep your results looking fresh, defined, and flawless year after year.',
      'Clock', 3, true
    );

  -- PMU PAGE: Paramedical Intro
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, subtitle, description, display_order, is_published, is_enabled
  ) VALUES (
    v_pmu_id,
    'pmu_paramedical_intro',
    'Paramedical PMU',
    'Advanced Corrective & Restorative Pigmentation Solutions',
    'Why Choose Our Paramedical PMU Procedures',
    'Paramedical PMU is a specialized branch of permanent makeup focused on corrective and restorative pigmentation procedures designed to improve the appearance of skin irregularities and restore confidence through advanced camouflage techniques. At Mayon Aesthetic Centre, our paramedical procedures are performed with precision pigment matching, customized correction planning, and advanced restorative techniques to achieve natural and seamless-looking results.',
    4, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (section_id, title, icon_name, display_order, is_published)
  VALUES
    (v_sec_id, 'Advanced Corrective Techniques', 'Sparkles', 1, true),
    (v_sec_id, 'Customized Pigment Matching', 'CheckCircle2', 2, true),
    (v_sec_id, 'Precision-Based Treatment Planning', 'Stethoscope', 3, true),
    (v_sec_id, 'Natural & Refined Results', 'Award', 4, true),
    (v_sec_id, 'Luxury Clinical Environment', 'HeartPulse', 5, true),
    (v_sec_id, 'Expert-Led Restorative Procedures', 'ShieldCheck', 6, true);

  -- PMU PAGE: Final CTA
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, primary_cta_label, primary_cta_href, display_order, is_published, is_enabled
  ) VALUES (
    v_pmu_id,
    'pmu_final_cta',
    'Ready to Begin?',
    'Book your personalised PMU consultation today.',
    'Discover hyper realistic PMU artistry with dermatologist-led care, premium pigments, and naturally refined healed results.',
    'Book Consultation',
    '#booking',
    5, true, true
  );

  -- CONTACT PAGE
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, subtitle, description, display_order, is_published, is_enabled
  ) VALUES (
    v_contact_id,
    'contact_booking',
    'Book & Visit',
    'Reserve your consultation and find us in Velachery.',
    'Prior appointment is mandatory.',
    'Fill in your details and send a friendly, ready-to-go message on WhatsApp — or visit us using the map and contact info below.',
    1, true, true
  );

  -- PRIVACY POLICY PAGE
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, metadata, display_order, is_published, is_enabled
  ) VALUES (
    v_privacy_id,
    'privacy_main',
    'Legal',
    'Privacy Policy',
    'Your trust matters to us. This policy outlines how we handle your information with care, discretion, and respect at every step of your journey with Mayon Aesthetic Centre.',
    '{"last_updated": "May 31, 2026", "contact_heading": "Questions about your privacy?", "contact_body": "Reach us anytime through the details on our Contact page."}'::jsonb,
    1, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (section_id, title, description, icon_name, display_order, is_published)
  VALUES
    (
      v_sec_id,
      'Our commitment to your privacy',
      'At Mayon Aesthetic Centre, we respect and protect your privacy. Any personal, medical, or contact information shared with us during consultations, appointments, or treatments will be kept strictly confidential and used only for treatment planning, appointment management, and client communication.',
      'ShieldCheck', 1, true
    ),
    (
      v_sec_id,
      'Appointment enquiry records & WhatsApp handoff',
      'When you submit an appointment enquiry through our website, your name, phone number, optional email, preferred date/time, selected treatment category, and optional consultation notes are securely stored in our protected clinic enquiry system so our team can coordinate and confirm your appointment, alongside preparing your optional WhatsApp consultation message.',
      'CalendarDays', 2, true
    ),
    (
      v_sec_id,
      'Records, photographs & disclosure',
      'Client photographs and treatment records will not be shared or used for promotional purposes without prior consent. We do not sell, rent, or disclose your personal information to third parties unless required by law.',
      'FileText', 3, true
    ),
    (
      v_sec_id,
      'Using our website & services',
      'By using our website and services, you agree to the terms of this Privacy Policy.',
      'Clock', 4, true
    );
END $$;

-- ---------------------------------------------------------------------------
-- 6. Treatment Categories, Subcategories & Treatments
-- ---------------------------------------------------------------------------
INSERT INTO public.treatment_categories (slug, anchor_id, name, nav_label, eyebrow, title, description, page_scope, icon_name, display_order, is_published)
VALUES
  (
    'skin', 'skin', 'Skin Rejuvenation', 'Skin', 'Skin Rejuvenation',
    'Advanced skin enhancement & back refinement',
    'Dermatologist-led protocols for facial radiance, tone correction, occasion-ready conditioning, and targeted back skin clarity.',
    'services', 'Sparkles', 1, true
  ),
  (
    'hair-scalp', 'hair-scalp', 'Hair & Scalp', 'Hair & Scalp', 'Scalp Facial',
    'Scalp therapies for healthier roots & comfort',
    'Clinical scalp purification, oxygenation, nourishment, and growth-factor protocols designed to support follicular health and long-term scalp balance.',
    'services', 'HeartPulse', 2, true
  ),
  (
    'foot', 'foot', 'Heel & Nail Restoration', 'Foot', 'Heel & Nail Restoration',
    'Foot, heel & nail restoration',
    'Medical foot therapies focused on cracked heels, nail matrix care, and complete sole renewal for smoother, healthier feet.',
    'services', 'ShieldCheck', 3, true
  ),
  (
    'laser', 'laser', 'Laser Therapies', 'Laser', 'Laser Therapies',
    'Precision laser for skin & hair',
    'Comfortable, dermatologist-supervised laser treatments for hair reduction, pigmentation, and skin toning on premium platforms.',
    'services', 'Zap', 4, true
  ),
  (
    'pmu-cosmetic', 'pmu-treatments', 'Cosmetic PMU', 'Cosmetic PMU', 'Cosmetic PMU',
    'Precision artistry for brows, lips, eyes & scalp.',
    'From our signature Mayon Feather Brows™ to lip blush, eyeliner and scalp micropigmentation — every treatment is tailored for natural, refined, long-lasting results.',
    'pmu', 'Award', 5, true
  ),
  (
    'pmu-paramedical', 'pmu-paramedical', 'Paramedical PMU', 'Paramedical PMU', 'Paramedical PMU',
    'Advanced Corrective & Restorative Pigmentation Solutions',
    'Specialized corrective and restorative pigmentation procedures designed to improve the appearance of skin irregularities with customized pigment matching.',
    'pmu', 'HeartPulse', 6, true
  )
ON CONFLICT (slug) DO UPDATE SET
  anchor_id = EXCLUDED.anchor_id,
  name = EXCLUDED.name,
  nav_label = EXCLUDED.nav_label,
  eyebrow = EXCLUDED.eyebrow,
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  page_scope = EXCLUDED.page_scope,
  icon_name = EXCLUDED.icon_name,
  display_order = EXCLUDED.display_order;

DO $$
DECLARE
  c_skin uuid;
  c_hair uuid;
  c_foot uuid;
  c_laser uuid;
  c_pmu_cos uuid;
  c_pmu_para uuid;
  s_adv_skin uuid;
  s_back_skin uuid;
  s_scalp uuid;
  s_foot uuid;
  s_laser uuid;
  s_cos_pmu uuid;
  s_para_pmu uuid;
BEGIN
  SELECT id INTO c_skin FROM public.treatment_categories WHERE slug = 'skin';
  SELECT id INTO c_hair FROM public.treatment_categories WHERE slug = 'hair-scalp';
  SELECT id INTO c_foot FROM public.treatment_categories WHERE slug = 'foot';
  SELECT id INTO c_laser FROM public.treatment_categories WHERE slug = 'laser';
  SELECT id INTO c_pmu_cos FROM public.treatment_categories WHERE slug = 'pmu-cosmetic';
  SELECT id INTO c_pmu_para FROM public.treatment_categories WHERE slug = 'pmu-paramedical';

  INSERT INTO public.treatment_subcategories (category_id, slug, name, display_order, is_published)
  VALUES
    (c_skin, 'advanced-skin-enhancement-protocols', 'Advanced Skin Enhancement Protocols', 1, true),
    (c_skin, 'back-skin-refinement-correction', 'Back Skin Refinement Correction', 2, true),
    (c_hair, 'scalp-therapies', 'Scalp Therapies', 1, true),
    (c_foot, 'foot-heel-nail-restoration', 'Foot Heel & Nail Restoration', 1, true),
    (c_laser, 'laser-therapies-sub', 'Laser Therapies', 1, true),
    (c_pmu_cos, 'cosmetic-pmu-sub', 'Cosmetic PMU Treatments', 1, true),
    (c_pmu_para, 'paramedical-pmu-sub', 'Paramedical PMU Treatments', 1, true)
  ON CONFLICT (slug) DO UPDATE SET
    category_id = EXCLUDED.category_id,
    name = EXCLUDED.name,
    display_order = EXCLUDED.display_order;

  SELECT id INTO s_adv_skin FROM public.treatment_subcategories WHERE slug = 'advanced-skin-enhancement-protocols';
  SELECT id INTO s_back_skin FROM public.treatment_subcategories WHERE slug = 'back-skin-refinement-correction';
  SELECT id INTO s_scalp FROM public.treatment_subcategories WHERE slug = 'scalp-therapies';
  SELECT id INTO s_foot FROM public.treatment_subcategories WHERE slug = 'foot-heel-nail-restoration';
  SELECT id INTO s_laser FROM public.treatment_subcategories WHERE slug = 'laser-therapies-sub';
  SELECT id INTO s_cos_pmu FROM public.treatment_subcategories WHERE slug = 'cosmetic-pmu-sub';
  SELECT id INTO s_para_pmu FROM public.treatment_subcategories WHERE slug = 'paramedical-pmu-sub';

  -- Skin: Advanced Skin Enhancement Protocols
  INSERT INTO public.treatments (
    slug, name, category_id, subcategory_id, short_description, full_description, image_url, image_alt, badge, is_trademarked, display_order, is_published
  ) VALUES
    (
      'tone-balance-therapy', 'Tone Balance Therapy™', c_skin, s_adv_skin,
      'A targeted skin correction protocol designed to improve uneven skin tone, restore radiance, and enhance overall skin uniformity.',
      'A targeted skin correction protocol designed to improve uneven skin tone, restore radiance, and enhance overall skin uniformity.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/tone-balance.jpg', 'Tone balance skin therapy at Mayon Aesthetic Centre', 'Dermatologist-Led', true, 1, true
    ),
    (
      'radiance-boost-protocol', 'Radiance Boost Protocol™', c_skin, s_adv_skin,
      'A glow-enhancing treatment that revitalizes tired-looking skin, improves brightness, and promotes a fresh, luminous appearance.',
      'A glow-enhancing treatment that revitalizes tired-looking skin, improves brightness, and promotes a fresh, luminous appearance.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/radiance-boost.jpg', 'Radiance boost facial treatment at Mayon Aesthetic Centre', '', true, 2, true
    ),
    (
      'glass-skin-refinement', 'Glass Skin Refinement™', c_skin, s_adv_skin,
      'An advanced hydration-focused therapy that improves skin smoothness, enhances clarity, and creates a healthy, radiant glow.',
      'An advanced hydration-focused therapy that improves skin smoothness, enhances clarity, and creates a healthy, radiant glow.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/glass-skin.jpg', 'Glass skin refinement treatment at Mayon Aesthetic Centre', '', true, 3, true
    ),
    (
      'bridal-skin-prep-program', 'Bridal Skin Prep Program™', c_skin, s_adv_skin,
      'A structured skin-conditioning program created to enhance glow, refine texture, and prepare the skin for important occasions.',
      'A structured skin-conditioning program created to enhance glow, refine texture, and prepare the skin for important occasions.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/skin-bridal-modern.jpg', 'Bridal skin preparation program at Mayon Aesthetic Centre', '', true, 4, true
    ),
    (
      'groom-skin-reset', 'Groom Skin Reset™', c_skin, s_adv_skin,
      'A customized men''s skin therapy focused on oil control, skin refinement, hydration balance, and a healthy, refreshed appearance.',
      'A customized men''s skin therapy focused on oil control, skin refinement, hydration balance, and a healthy, refreshed appearance.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/skin-groom-indian.jpg', 'Groom skin reset treatment at Mayon Aesthetic Centre', '', true, 5, true
    ),
    -- Skin: Back Skin Refinement Correction
    (
      'derma-polish-renewal', 'Derma Polish Renewal™', c_skin, s_back_skin,
      'A skin-refining protocol that improves back skin clarity, brightness, and texture while restoring a smoother appearance.',
      'A skin-refining protocol that improves back skin clarity, brightness, and texture while restoring a smoother appearance.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/derma-polish.jpg', 'Derma polish back skin renewal at Mayon Aesthetic Centre', '', true, 6, true
    ),
    (
      'follicular-smoothening-therapy', 'Follicular Smoothening Therapy™', c_skin, s_back_skin,
      'A corrective treatment for rough, bumpy, or strawberry skin that helps improve texture and overall skin uniformity.',
      'A corrective treatment for rough, bumpy, or strawberry skin that helps improve texture and overall skin uniformity.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/follicular-smoothening.jpg', 'Follicular smoothening skin therapy at Mayon Aesthetic Centre', '', true, 7, true
    ),
    (
      'clarifying-back-acne-control', 'Clarifying Back Acne Control™', c_skin, s_back_skin,
      'A targeted therapy designed to manage back acne, reduce congestion, control excess oil, and improve skin clarity.',
      'A targeted therapy designed to manage back acne, reduce congestion, control excess oil, and improve skin clarity.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/back-acne.jpg', 'Clarifying back acne control treatment at Mayon Aesthetic Centre', '', true, 8, true
    ),
    -- Hair & Scalp
    (
      'trico-detox', 'Trico Detox™', c_hair, s_scalp,
      'Advanced scalp purification therapy designed to deeply cleanse follicles, regulate excess oil, remove buildup, and create a healthier scalp environment.',
      'Advanced scalp purification therapy designed to deeply cleanse follicles, regulate excess oil, remove buildup, and create a healthier scalp environment.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/trico-detox-modern.jpg', 'Trico detox scalp purification at Mayon Aesthetic Centre', '', true, 1, true
    ),
    (
      'folly-revive', 'Folly Revive™', c_hair, s_scalp,
      'Oxygenating scalp therapy that helps rebalance the scalp, soothe irritation, reduce oiliness, and support long-term scalp comfort.',
      'Oxygenating scalp therapy that helps rebalance the scalp, soothe irritation, reduce oiliness, and support long-term scalp comfort.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/folly-revive.jpg', 'Folly revive oxygenating scalp therapy at Mayon Aesthetic Centre', '', true, 2, true
    ),
    (
      'derma-root-infusion', 'Derma Root Infusion™', c_hair, s_scalp,
      'A scalp nutrition therapy focused on improving follicular nourishment, strengthening weak roots, and enhancing the overall scalp ecosystem.',
      'A scalp nutrition therapy focused on improving follicular nourishment, strengthening weak roots, and enhancing the overall scalp ecosystem.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/derma-root.jpg', 'Derma root infusion scalp therapy at Mayon Aesthetic Centre', '', true, 3, true
    ),
    (
      'gfc-derma-root-protocol', 'GFC + Derma Root Protocol™', c_hair, s_scalp,
      'Bio-stimulated scalp restoration therapy combining advanced infusion techniques and growth factor activation to support healthier, stronger hair growth.',
      'Bio-stimulated scalp restoration therapy combining advanced infusion techniques and growth factor activation to support healthier, stronger hair growth.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/gfc-derma-root.jpg', 'GFC and derma root scalp protocol at Mayon Aesthetic Centre', 'Dermatologist-Led', true, 4, true
    ),
    (
      'gfc-elite', 'GFC Elite™', c_hair, s_scalp,
      'Doctor-performed growth factor therapy designed to stimulate follicles, improve scalp health, and support visible hair density improvement.',
      'Doctor-performed growth factor therapy designed to stimulate follicles, improve scalp health, and support visible hair density improvement.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/gfc-elite.jpg', 'GFC elite growth factor scalp therapy at Mayon Aesthetic Centre', 'Dermatologist-Led', true, 5, true
    ),
    -- Foot
    (
      'heel-regenesis-protocol', 'Heel Regenesis Protocol™', c_foot, s_foot,
      'An intensive heel restoration treatment designed to soften thickened skin, repair cracks, and improve overall heel health.',
      'An intensive heel restoration treatment designed to soften thickened skin, repair cracks, and improve overall heel health.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/heel-regenesis-modern.jpg', 'Heel regenesis foot restoration at Mayon Aesthetic Centre', '', true, 1, true
    ),
    (
      'nail-matrix-restore-therapy', 'Nail Matrix Restore Therapy™', c_foot, s_foot,
      'A nail and cuticle care protocol focused on hygiene, nourishment, and maintaining healthy-looking nails.',
      'A nail and cuticle care protocol focused on hygiene, nourishment, and maintaining healthy-looking nails.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/nail-matrix.jpg', 'Nail matrix restore foot therapy at Mayon Aesthetic Centre', '', true, 2, true
    ),
    (
      'sole-renewal-protocol', 'Sole Renewal Protocol™', c_foot, s_foot,
      'A complete foot maintenance therapy combining softening, exfoliation, hydration, and nail care for healthier, smoother feet.',
      'A complete foot maintenance therapy combining softening, exfoliation, hydration, and nail care for healthier, smoother feet.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/sole-renewal.jpg', 'Sole renewal foot care protocol at Mayon Aesthetic Centre', '', true, 3, true
    ),
    -- Laser
    (
      'q-switch-laser', 'Q Switch Laser', c_laser, s_laser,
      'Advanced Q-Switch toning for clearer, more even skin texture and refined pigmentation control.',
      'Advanced Q-Switch toning for clearer, more even skin texture and refined pigmentation control.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/q-switch.jpg', 'Q switch laser skin treatment at Mayon Aesthetic Centre', '', false, 1, true
    ),
    (
      'pico-laser', 'Pico Laser', c_laser, s_laser,
      'Pico technology for stubborn pigmentation, melasma support, and overall skin brightening with minimal downtime.',
      'Pico technology for stubborn pigmentation, melasma support, and overall skin brightening with minimal downtime.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/pico-laser.jpg', 'Pico laser pigmentation treatment at Mayon Aesthetic Centre', '', false, 2, true
    ),
    (
      'tattoo-lightening', 'Tattoo Lightening', c_laser, s_laser,
      'Targeted laser sessions to gradually lighten unwanted tattoo pigment with a structured treatment plan.',
      'Targeted laser sessions to gradually lighten unwanted tattoo pigment with a structured treatment plan.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/tattoo-lightening.jpg', 'Laser tattoo lightening at Mayon Aesthetic Centre', '', false, 3, true
    ),
    (
      'face-upper-lip-laser', 'Face & Upper Lip', c_laser, s_laser,
      'Precise facial laser hair reduction tailored for sensitive areas with comfort-focused settings.',
      'Precise facial laser hair reduction tailored for sensitive areas with comfort-focused settings.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/face-upper-lip.jpg', 'Face and upper lip laser hair removal at Mayon Aesthetic Centre', '', false, 4, true
    ),
    (
      'underarms-bikini-laser', 'Underarms & Bikini', c_laser, s_laser,
      'Hygienic, efficient laser hair reduction for underarms and intimate zones with dermatologist oversight.',
      'Hygienic, efficient laser hair reduction for underarms and intimate zones with dermatologist oversight.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/underarm-laser.jpg', 'Underarm and bikini laser hair removal at Mayon Aesthetic Centre', '', false, 5, true
    ),
    (
      'arms-legs-laser', 'Arms & Legs', c_laser, s_laser,
      'Full-area laser plans for smooth, long-lasting hair reduction on arms and legs.',
      'Full-area laser plans for smooth, long-lasting hair reduction on arms and legs.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/arms-legs.jpg', 'Arms and legs laser hair removal at Mayon Aesthetic Centre', '', false, 6, true
    ),
    (
      'full-body-laser-plans', 'Full Body Plans', c_laser, s_laser,
      'Comprehensive full-body laser hair reduction packages designed for convenience and consistent results.',
      'Comprehensive full-body laser hair reduction packages designed for convenience and consistent results.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/full-body-laser.jpg', 'Full body laser hair removal at Mayon Aesthetic Centre', '', false, 7, true
    )
  ON CONFLICT (slug) DO UPDATE SET
    name = EXCLUDED.name,
    category_id = EXCLUDED.category_id,
    subcategory_id = EXCLUDED.subcategory_id,
    short_description = EXCLUDED.short_description,
    full_description = EXCLUDED.full_description,
    image_url = EXCLUDED.image_url,
    image_alt = EXCLUDED.image_alt,
    badge = EXCLUDED.badge,
    is_trademarked = EXCLUDED.is_trademarked,
    display_order = EXCLUDED.display_order;

  -- Cosmetic PMU Treatments
  INSERT INTO public.treatments (
    slug, name, category_id, subcategory_id, short_description, full_description, image_url, image_alt, badge, is_featured, is_trademarked, display_order, is_published
  ) VALUES
    (
      'mayon-feather-brows', 'Mayon Feather Brows™', c_pmu_cos, s_cos_pmu,
      'Our signature trademarked technique, Mayon Feather Brows™, redefines natural brow artistry with hand-crafted hair strokes.',
      'Our signature trademarked technique, Mayon Feather Brows™, redefines natural brow artistry. Each hair stroke is hand-crafted to mimic the exact texture and direction of your real brows. Designed for those who want effortlessly flawless brows that look undetectably real. Trust the specialists — this is our most refined and exclusive offering.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/feather-brows-modern.jpg', 'Mayon Feather Brows permanent makeup at Mayon Aesthetic Centre',
      'Signature', true, true, 1, true
    ),
    (
      'ombre-brows', 'Ombré Brows', c_pmu_cos, s_cos_pmu,
      'Soft, powdered brow finish transitioning from light to deep for a perfectly dimensional, low-maintenance look.',
      'Ombré brows deliver a soft, powdered finish that transitions from light to deep for a perfectly dimensional look. Ideal for oily or combination skin types where hair strokes may not hold as well. Wake up every morning with brows that look freshly filled in — no pencil needed. A long-lasting, low-maintenance solution for bold yet beautiful brows.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/ombre-brows-modern.jpg', 'Ombré brow permanent makeup at Mayon Aesthetic Centre',
      'Brows', false, false, 2, true
    ),
    (
      'combination-brows', 'Combination Brows', c_pmu_cos, s_cos_pmu,
      'Delicate hair strokes at the front blended with a soft powder finish throughout for structured, realistic brows.',
      'Combination brows blend the best of both worlds — delicate hair strokes at the front with a soft powder finish throughout. This technique creates incredible depth, definition, and a naturally full appearance. Perfect for anyone wanting structured yet realistic-looking brows that suit every occasion. The ultimate brow style for those who can''t choose between natural and glamorous.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/combination-brows-modern.jpg', 'Combination brow permanent makeup at Mayon Aesthetic Centre',
      'Brows', false, false, 3, true
    ),
    (
      'lip-blush', 'Lip Blush', c_pmu_cos, s_cos_pmu,
      'Enhances your natural lip shape with a wash of soft, custom colour for subtle definition and symmetry.',
      'Lip blush enhances your natural lip shape with a wash of soft, custom colour that flatters your skin tone. This technique adds subtle definition, symmetry, and the illusion of fuller lips. Say goodbye to constant lip liner touch-ups and hello to effortlessly pretty lips around the clock. A gentle, semi-permanent treatment that enhances — never overpowers — your natural beauty.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/lip-blush.jpg', 'Lip blush permanent makeup at Mayon Aesthetic Centre',
      'Lips', false, false, 4, true
    ),
    (
      'dark-lip-neutralization', 'Dark Lip Neutralization', c_pmu_cos, s_cos_pmu,
      'Corrects and balances deeper or uneven lip tones using carefully selected corrective pigments.',
      'Designed specifically for deeper or uneven lip tones, dark lip neutralization corrects and balances your natural lip colour. Using carefully selected corrective pigments, we create a smooth, even base that allows your true lip colour to shine. This transformative treatment gives you the confidence to wear any lip shade with ease. Finally, a solution that celebrates and enhances every skin tone beautifully.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/dark-lip.jpg', 'Dark lip neutralization PMU at Mayon Aesthetic Centre',
      'Lips', false, false, 5, true
    ),
    (
      'eyeliner-pmu', 'Eyeliner', c_pmu_cos, s_cos_pmu,
      'Defines your eyes with precision and long-lasting colour tailored from subtle lash enhancement to classic liner.',
      'Our PMU eyeliner treatment defines your eyes with precision and long-lasting colour that never smudges or fades. Choose from a subtle lash enhancement to a more defined liner look — completely tailored to your eye shape. Wake up looking polished and put-together without reaching for a single makeup brush. A game-changing treatment for anyone who loves defined eyes every single day.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-eyeliner-modern.jpg', 'Permanent eyeliner PMU at Mayon Aesthetic Centre',
      'Eyes', false, false, 6, true
    ),
    (
      'scalp-micropigmentation', 'Scalp Micropigmentation', c_pmu_cos, s_cos_pmu,
      'Non-surgical procedure replicating natural hair follicles to create the appearance of fuller scalp density.',
      'Scalp micropigmentation is a non-surgical solution that replicates the natural appearance of hair follicles on the scalp. Whether you''re experiencing thinning hair or full hair loss, SMP creates the look of a fuller, denser head of hair. Our precise pigment application is customised to match your natural hair colour and skin tone seamlessly. Regain your confidence with a treatment that delivers natural, lasting results.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-smp-indian.jpg', 'Scalp micropigmentation at Mayon Aesthetic Centre',
      'Scalp', false, false, 7, true
    )
  ON CONFLICT (slug) DO UPDATE SET
    name = EXCLUDED.name,
    short_description = EXCLUDED.short_description,
    full_description = EXCLUDED.full_description,
    image_url = EXCLUDED.image_url,
    image_alt = EXCLUDED.image_alt,
    badge = EXCLUDED.badge,
    is_featured = EXCLUDED.is_featured,
    is_trademarked = EXCLUDED.is_trademarked,
    display_order = EXCLUDED.display_order;

  -- Paramedical PMU Treatments
  INSERT INTO public.treatments (
    slug, name, category_id, subcategory_id, short_description, full_description, follow_up_description,
    image_url, image_alt, gallery_images, benefits, badge, is_featured, display_order, is_published
  ) VALUES
    (
      'vitiligo-camouflage-correction', 'Vitiligo Camouflage Correction', c_pmu_para, s_para_pmu,
      'An advanced corrective pigmentation procedure designed to help blend depigmented areas with surrounding natural skin tone.',
      'An advanced corrective pigmentation procedure designed to help blend depigmented areas with the surrounding natural skin tone for a more balanced and refined appearance.',
      'Using customized pigment matching techniques, this treatment helps reduce the visibility of vitiligo patches while maintaining natural-looking skin harmony.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/vitiligo.jpg', 'Vitiligo Camouflage Correction at Mayon Aesthetic Centre',
      '["https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/vitiligo.jpg"]'::jsonb,
      '["Skin tone blending correction", "Customized pigment matching", "Natural-looking camouflage results", "Improves appearance of depigmented areas", "Confidence-enhancing corrective solution"]'::jsonb,
      'Correction', true, 1, true
    ),
    (
      'scar-camouflage', 'Scar Camouflage', c_pmu_para, s_para_pmu,
      'A corrective pigmentation treatment designed to reduce the visibility of scars by blending them with surrounding skin tone.',
      'A corrective pigmentation treatment designed to reduce the visibility of scars by blending them with the surrounding skin tone using customized pigments.',
      '',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/scar-camouflage.jpg', 'Scar Camouflage at Mayon Aesthetic Centre',
      '["https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/scar-camouflage.jpg"]'::jsonb,
      '["Scar tone blending correction", "Customized pigment matching", "Natural-looking camouflage finish"]'::jsonb,
      'Precision', false, 2, true
    ),
    (
      'stretch-mark-camouflage', 'Stretch Mark Camouflage', c_pmu_para, s_para_pmu,
      'An advanced corrective procedure focused on minimizing the appearance of stretch marks through skin tone blending.',
      'An advanced corrective procedure focused on minimizing the appearance of stretch marks through skin tone blending techniques.',
      '',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/stretch-mark.jpg',
      'Stretch Mark Camouflage at Mayon Aesthetic Centre',
      '["https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/stretch-mark.jpg"]'::jsonb,
      '["Stretch mark tone refinement", "Skin tone blending techniques", "Subtle, natural-looking results"]'::jsonb,
      'Refinement', false, 3, true
    ),
    (
      'areola-restoration', 'Areola Restoration', c_pmu_para, s_para_pmu,
      'A restorative pigmentation procedure designed to recreate or enhance the natural appearance of the areola.',
      'A restorative pigmentation procedure designed to recreate or enhance the natural appearance of the areola with customized color and symmetry correction.',
      '',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/areola-consult.jpg',
      'Areola Restoration at Mayon Aesthetic Centre',
      '["https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/areola-consult.jpg"]'::jsonb,
      '["Color & symmetry correction", "Customized restorative shading", "Natural areola appearance"]'::jsonb,
      'Artistry', false, 4, true
    ),
    (
      'burn-mark-camouflage', 'Burn Mark Camouflage', c_pmu_para, s_para_pmu,
      'A specialized corrective pigmentation treatment designed to improve the visual appearance of healed burn marks.',
      'A specialized corrective pigmentation treatment designed to improve the visual appearance of healed burn marks through advanced skin tone restoration techniques.',
      '',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/burn-mark.jpg',
      'Burn Mark Camouflage at Mayon Aesthetic Centre',
      '["https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/burn-mark.jpg"]'::jsonb,
      '["Healed burn mark camouflage", "Advanced tone restoration", "Precision pigment placement"]'::jsonb,
      'Restore', false, 5, true
    )
  ON CONFLICT (slug) DO UPDATE SET
    name = EXCLUDED.name,
    short_description = EXCLUDED.short_description,
    full_description = EXCLUDED.full_description,
    follow_up_description = EXCLUDED.follow_up_description,
    image_url = EXCLUDED.image_url,
    image_alt = EXCLUDED.image_alt,
    gallery_images = EXCLUDED.gallery_images,
    benefits = EXCLUDED.benefits,
    badge = EXCLUDED.badge,
    is_featured = EXCLUDED.is_featured,
    display_order = EXCLUDED.display_order;
END $$;

-- ---------------------------------------------------------------------------
-- 7. Clinic Videos (Inside Mayon)
-- ---------------------------------------------------------------------------
DELETE FROM public.clinic_videos;
INSERT INTO public.clinic_videos (title, caption, video_url, poster_url, display_order, is_published)
VALUES
  (
    'Clinic Reel 1',
    'Inside Mayon Aesthetic Centre',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054625/Clinic_Reel_1_bak70s.mp4',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/so_0,w_720,q_auto,f_jpg/v1780054625/Clinic_Reel_1_bak70s.jpg',
    1, true
  ),
  (
    'Clinic Reel 2',
    'Dermatologist-led clinical precision',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054681/Clinic_Reel_2_pvh6s3.mp4',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/so_0,w_720,q_auto,f_jpg/v1780054681/Clinic_Reel_2_pvh6s3.jpg',
    2, true
  ),
  (
    'Clinic Reel 3',
    'Hyper realistic PMU artistry',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054660/Clinic_Reel_3_n599ku.mp4',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/so_0,w_720,q_auto,f_jpg/v1780054660/Clinic_Reel_3_n599ku.jpg',
    3, true
  ),
  (
    'Model 3',
    'Natural healed transformation',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054665/model_3_tqo9ha.mp4',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/so_0,w_720,q_auto,f_jpg/v1780054665/model_3_tqo9ha.jpg',
    4, true
  ),
  (
    'Model 4',
    'Refined aesthetic excellence',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/v1780054674/model_4_znzurt.mp4',
    'https://res.cloudinary.com/dd1gfzuki/video/upload/so_0,w_720,q_auto,f_jpg/v1780054674/model_4_znzurt.jpg',
    5, true
  );

-- ---------------------------------------------------------------------------
-- 8. Testimonials (Verified existing reviews only)
-- ---------------------------------------------------------------------------
DELETE FROM public.testimonials;
INSERT INTO public.testimonials (reviewer_name, quote, rating, treatment_tag, display_order, is_published)
VALUES
  (
    'Arsh',
    'I had an amazing experience at the Mayon Aesthetic Centre. The doctor carefully listened to my skin concerns and explained the treatment plan clearly. Within a few sessions, I noticed visible improvement in my acne and pigmentation. The clinic is very clean, the staff is friendly, and the overall service is highly professional. I truly feel more confident about my skin now.',
    5, 'Skin Rejuvenation', 1, true
  ),
  (
    'Varsha Rajan',
    'I''ve done my eyebrow microblading at Mayon Aesthetic Centre — trust me, the final output looks so natural and enhances my overall appearance rather than looking artificial. As a new mom, due to hormonal changes I had acne, pigmentation and skin texture issues. I underwent combination treatment with the doctor''s advice and in a span of 3 months I can see tremendous changes. Dr. Subashini Balaraman is such a sweetheart — 10/10 for the consultation and service.',
    5, 'Permanent Makeup', 2, true
  ),
  (
    'Sashikala Vijaykumar',
    'I recently got my Hydra Facial done here, and the results were amazing! My skin feels deeply cleansed, hydrated, and glowing. The staff explained each step clearly and made sure I was comfortable throughout the procedure. The clinic is very clean and hygienic. Highly recommend this place for anyone looking for professional skin treatments.',
    5, 'Hydra Facial', 3, true
  ),
  (
    'Priya Dharshini',
    'I underwent dark lip neutralization treatment at Mayon Aesthetic Centre, Chennai and the improvement is clearly visible. My lip pigmentation has reduced significantly, and the tone looks more even and natural. The procedure was explained properly and carried out in a very professional manner. Highly recommended for lip pigmentation treatment in Chennai.',
    5, 'Dark Lip Neutralization', 4, true
  ),
  (
    'Suprajaa Chandru',
    'I had my non-surgical nose filler done at Mayon Aesthetic Centre and I''m extremely happy with the outcome. The results look very natural and well balanced with my face. The procedure was comfortable with minimal downtime. A great place for anyone searching for nose fillers in Chennai or non-surgical rhinoplasty with natural results.',
    5, 'Aesthetic Consultation', 5, true
  );

-- ---------------------------------------------------------------------------
-- 9. Blog Posts (Homepage /#blog preview cards — 18 unique segmented guides)
-- ---------------------------------------------------------------------------
INSERT INTO public.blog_posts (slug, title, category, summary, body_html, image_url, image_alt, display_order, is_published)
VALUES
  (
    'glow-protocols-facials-vs-medi-facials',
    'Glow protocols: facials vs medi-facials',
    'Skin',
    'Hydration, pigmentation, texture — learn which facial route works best based on your goal and skin behaviour.',
    '<p>While salon facials focus on surface relaxation, dermatologist-led medi-facials and Hydrafacial protocols target hydration, uneven tone, congestion, and cellular renewal using medical-grade serums and personalized clinical assessment.</p><p>At Mayon Aesthetic Centre in Velachery, Chennai, Glass Skin Refinement™ and Tone Balance Therapy™ are customised after evaluating barrier health, pigmentation depth, and sensitivity.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/Glass-Skin-Refinement.jpg',
    'Hydrating glass skin facial glow guide',
    1, true
  ),
  (
    'bridal-skin-prep-timeline-chennai',
    'Bridal skin prep: a 90-day clinical timeline',
    'Skin',
    'How to pace medi-facials, barrier repair, and radiance sessions before your wedding without last-minute irritation.',
    '<p>Lasting bridal luminosity comes from steady skin conditioning rather than aggressive peels the week of the wedding. Starting 8–12 weeks ahead allows gentle pigment balancing, hydration layering, and predictable recovery before makeup trials.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/bridal-skin-prep-modern.jpg',
    'Bridal skin preparation program in Chennai',
    2, true
  ),
  (
    'radiance-boost-pigmentation-and-tone-guide',
    'Uneven skin tone & pigmentation: choosing gentle correction',
    'Skin',
    'Understand melasma, tanning, and dullness triggers on Indian skin tones and why sun protection anchors every plan.',
    '<p>Indian melanin-rich skin responds best to measured, dermatologist-guided brightening protocols combined with broad-spectrum mineral SPF. Over-exfoliation can trigger rebound pigmentation, which is why Tone Balance Therapy™ pairs gentle resurfacing with calming hydration.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/radiance-boost.jpg',
    'Radiance boost skin brightening treatment',
    3, true
  ),
  (
    'scalp-detox-and-follicular-health-guide',
    'Scalp detox & trichoscopy: why root clarity comes first',
    'Hair & Scalp',
    'Buildup, humidity, and excess sebum can suffocate hair follicles. Learn how clinical scalp detox prepares roots for growth care.',
    '<p>In Chennai''s humid climate, sweat, hard water residue, and styling buildup accumulate around follicular openings. Trico Detox™ deeply cleanses and rebalances the scalp environment before nourishment serums or growth factor infusions are introduced.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/Trico-Detox.jpg',
    'Scalp assessment with magnifying glass for trichology care',
    4, true
  ),
  (
    'oxygenating-scalp-therapy-for-thinning-hair',
    'Oxygenating scalp therapy for itchy, oily or stressed scalps',
    'Hair & Scalp',
    'When hair feels flat and roots feel irritated, targeted oxygenation soothes inflammation and restores scalp comfort.',
    '<p>Folly Revive™ uses fine oxygenation mist and soothing clinical actives to calm scalp sensitivity, reduce excess oiliness, and support healthier root resilience across seasonal shedding or stress-induced hair fall.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/folly-revive.jpg',
    'Oxygenating scalp therapy session',
    5, true
  ),
  (
    'gfc-and-derma-root-hair-fall-recovery',
    'GFC vs Derma Root Infusion for active hair fall',
    'Hair & Scalp',
    'Compare autologous growth factor concentrate (GFC) with targeted nutrient infusions for early thinning and post-pregnancy shedding.',
    '<p>GFC Elite™ delivers concentrated growth factors directly to active follicles under dermatologist supervision, while Derma Root Infusion™ replenishes essential scalp nutrients. Combining both often delivers stronger support for early-stage thinning and receding hairlines.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/derma-root.jpg',
    'Derma Root scalp serum infusion',
    6, true
  ),
  (
    'body-polishing-and-back-skin-renewal',
    'Clinical body polishing for smoother, brighter back skin',
    'Body Treatments',
    'Move beyond gritty scrubs with structured exfoliation and hydration tailored for occasion wear and uneven body tan.',
    '<p>Derma Polish Renewal™ refines dull, congested back and shoulder skin without micro-tears. It is especially popular before sleeveless bridal outfits, pairing gentle resurfacing with barrier-replenishing moisturisers.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/derma-polish.jpg',
    'Derma Polish body skin renewal session',
    7, true
  ),
  (
    'smoothing-rough-arms-strawberry-skin-guide',
    'Managing strawberry skin & bumpy upper arms clinically',
    'Body Treatments',
    'Why keratosis pilaris and ingrown hair bumps persist — and how follicular smoothening restores soft texture safely.',
    '<p>Rough, dotty skin on arms and legs often stems from trapped keratin around hair follicles. Follicular Smoothening Therapy™ combines gentle keratolytic care, calming hydration, and optional laser hair reduction advice to refine skin texture gradually.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/follicular-smoothening.jpg',
    'Follicular smoothening upper arm therapy',
    8, true
  ),
  (
    'back-acne-and-body-pigmentation-consultation',
    'Clearing back acne and post-breakout marks calmly',
    'Body Treatments',
    'A practical look at sweat, friction, and follicle congestion — and how dermatologist-led body peels reduce dark spots.',
    '<p>Back acne responds best to consistent pore-clearing protocols rather than harsh drying washes. During consultation, our clinicians assess active breakouts alongside post-inflammatory pigmentation to tailor a gentle multi-session clarifying plan.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/skin-peel-back-indian.jpg',
    'Dermatologist consultation for body and back skin care',
    9, true
  ),
  (
    'laser-hair-reduction-what-to-expect',
    'Laser hair reduction: what to expect',
    'Laser Treatments',
    'Comfort, safety, and timelines — a clear guide to body sessions, aftercare, and why device quality matters.',
    '<p>Dermatologist-supervised laser hair reduction uses cooled platforms calibrated for comfort and safety across arms, legs, and full-body zones. Structured 4–6 week intervals target active growth phases for smooth, long-lasting reduction with minimal downtime.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/legs-and-arms-laser.jpeg',
    'Diode laser hair reduction on lower leg',
    10, true
  ),
  (
    'underarm-and-sensitive-zone-laser-safety',
    'Underarm & intimate laser hair reduction: hygiene & comfort',
    'Laser Treatments',
    'How skin-tone calibration, sterile protocols, and cooling tips make sensitive-area laser fast and comfortable.',
    '<p>Sensitive areas require gentler fluences, single-use hygiene prep, and attentive dermatologist oversight. Most clients notice reduced ingrown hairs and smoother skin after just a few scheduled sessions.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/underarm-laser.jpg',
    'Underarm laser hair reduction session',
    11, true
  ),
  (
    'pico-vs-q-switch-laser-for-pigmentation',
    'Pico Laser vs Q-Switch Laser for pigmentation & toning',
    'Laser Treatments',
    'Compare pulse speed, pigment shattering, and downtime when choosing between Q-Switch toning and Pico rejuvenation.',
    '<p>Both Q-Switch and Pico lasers break down excess melanin safely without ablating the surface barrier. Pico''s ultra-short pulses generate less heat, making it ideal for stubborn spots and deeper pigment, while Q-Switch excels at gentle overall brightening and maintenance toning.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/pico-laser.jpg',
    'Pico laser pigmentation and toning treatment',
    12, true
  ),
  (
    'how-to-choose-right-pmu-brow-style',
    'How to choose the right PMU brow style',
    'Permanent Makeup',
    'Microblading vs Feather Brows vs Ombré vs Combination — find what suits your face, skin type, and lifestyle.',
    '<p>Choosing between Feather Brows, Microblading, Ombré Shading, and Combination Brows depends on oiliness, natural brow density, and desired softness. Detailed facial mapping and custom undertone matching ensure naturally healed results that age gracefully.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/combination-brows-modern.jpg',
    'Close-up of natural combination PMU brows',
    13, true
  ),
  (
    'lip-blush-vs-dark-lip-neutralisation-guide',
    'Lip Blush vs Dark Lip Neutralisation & Smokers Lips Correction',
    'Permanent Makeup',
    'Why melanin-rich or uneven lips need neutralisation first before adding soft rose-nude lip blush colour.',
    '<p>Darker or two-toned lips require warm corrective pigments first to cancel cool purple or brown undertones evenly. Once healed, optional soft lip blush can brighten the overall finish for naturally balanced lips with zero lipstick smudge.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-dark-lip.jpg',
    'Dark lip neutralisation healed side profile',
    14, true
  ),
  (
    'waterline-eyeliner-and-smp-aftercare-essentials',
    'Permanent eyeliner & aftercare: keeping lines crisp and soft',
    'Permanent Makeup',
    'From subtle waterline lash enhancement to classic wing styles — what healing looks like week by week.',
    '<p>Permanent eyeliner enhances lash density effortlessly every morning. Keeping the eye area dry and oil-free for 7–10 days, avoiding mascara during initial flaking, and scheduling your 6-week perfecting touch-up lock in refined definition.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-eyeliner-modern.jpg',
    'Subtle permanent waterline eyeliner enhancement',
    15, true
  ),
  (
    'repairing-cracked-heels-with-clinical-care',
    'Repairing cracked heels with Heel Regenesis Protocol™',
    'Heel & Foot Care',
    'Why filing alone makes fissures worse — and how clinical softening, gentle exfoliation, and lipid sealing rebuild smooth heels.',
    '<p>Deep heel cracks form when thickened, dry skin splits under daily pressure. Heel Regenesis Protocol™ softens hyperkeratotic buildup safely before sealing moisture into renewed skin layers for lasting walking comfort.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/heel-regenesis-modern.jpg',
    'Clinical heel restoration session',
    16, true
  ),
  (
    'nail-matrix-health-and-cuticle-restoration',
    'Nail Matrix Restore Therapy™: caring for brittle toenails',
    'Heel & Foot Care',
    'Sterile instruments, cuticle preservation, and targeted nourishment for stronger, healthier-looking nail plates.',
    '<p>Aggressive cutting weakens the nail matrix and invites ridges or discoloration. Nail Matrix Restore Therapy™ relies on medical-grade sterilisation, gentle cuticle conditioning, and restorative oils to support healthy nail growth.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/nail-matrix.jpg',
    'Sterile nail matrix restore care',
    17, true
  ),
  (
    'medical-pedicure-vs-salon-pedicure-sole-renewal',
    'Medical pedicure vs salon pedicure: why hygiene matters',
    'Heel & Foot Care',
    'How Sole Renewal Protocol™ prioritises clinical sterilisation, dry callus smoothing, and deep hydration over soaking alone.',
    '<p>Unlike routine salon pedicures that rely on communal soaking tubs and razor blades, medical-grade Sole Renewal Protocol™ uses sterilised clinical tools and evidence-based hydration balms for safer, smoother feet.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/sole-renewal.jpg',
    'Sole Renewal medical foot care session',
    18, true
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  summary = EXCLUDED.summary,
  body_html = EXCLUDED.body_html,
  image_url = EXCLUDED.image_url,
  image_alt = EXCLUDED.image_alt,
  display_order = EXCLUDED.display_order;

-- ---------------------------------------------------------------------------
-- 10. FAQs (Homepage /#faq section — 24 keyword-rich FAQs)
-- ---------------------------------------------------------------------------
DELETE FROM public.faqs WHERE brand_key = 'mayon';
INSERT INTO public.faqs (brand_key, question, answer, category, display_order, is_published)
VALUES
  ('mayon', 'Why is Mayon known for hyper realistic PMU in India?', 'Mayon Aesthetic Centre is recognised for India''s 1st hyper realistic PMU, with Guinness World Record artistry, dermatologist-led protocols, custom pigment matching for Indian undertones, and naturally refined healed results.', 'PMU', 1, true),
  ('mayon', 'What is the difference between Microblading, Feather Brows, Ombré Shading and Combination Brows?', 'Microblading creates crisp manual hair strokes best for dry-to-normal skin. Feather Brows™ replicate ultra-fine natural hair growth with softer density. Ombré Shading delivers an airy powder gradient suitable for oily or combination skin, while Combination Brows blend front hair strokes with soft shaded tails.', 'PMU', 2, true),
  ('mayon', 'Is PMU permanent and how long do results last?', 'PMU is semi-permanent and fades softly over 1–3 years depending on skin type, sun exposure, skincare actives, and aftercare. A perfecting touch-up at 6–8 weeks locks in even colour retention.', 'PMU', 3, true),
  ('mayon', 'Are PMU procedures dermatologist-led and safe?', 'Yes. All cosmetic and paramedical PMU procedures at Mayon Aesthetic Centre and MayonElara follow dermatologist-guided assessment, medical-grade sterilisation, single-use cartridges, and high-grade pigments.', 'PMU', 4, true),
  ('mayon', 'How does Dark Lip Neutralisation differ from Lip Blush and Smokers Lips Correction?', 'Dark Lip Neutralisation uses warm corrective pigments to balance deeper or purple-brown lip tones. Smokers Lips Correction targets darkened borders and uneven discolouration for a healthier even shade. Lip Blush adds a sheer wash of rosy-nude colour once undertones are balanced.', 'PMU', 5, true),
  ('mayon', 'Can Lip Vitiligo Camouflage and skin camouflage blend depigmented patches naturally?', 'Yes, for stable and professionally assessed vitiligo patches, scars, or stretch marks, custom pigment matching blends the area toward surrounding skin tone. Suitability and session count are confirmed after an in-clinic evaluation.', 'PMU', 6, true),
  ('mayon', 'What Permanent Eyeliner and Scalp Micropigmentation (SMP) styles are offered?', 'We offer Waterline Eyeliner, Classic Eyeliner, Short Wing, Long Wing, and Powder Eyeliner, plus customised Male and Female Scalp Micropigmentation (SMP) for hairline refinement, parting-line density, crown coverage, and buzz-cut illusions.', 'PMU', 7, true),
  ('mayon', 'What is the difference between a Hydrafacial / medi-facial and a regular salon facial?', 'Clinical medi-facials such as Glass Skin Refinement™, Tone Balance Therapy™, and Radiance Boost Protocol™ use medical-grade serums, controlled exfoliation, and dermatologist diagnosis to target pigmentation, hydration, and barrier health — beyond temporary surface pampering.', 'Skin & Body', 8, true),
  ('mayon', 'How far in advance should I book the Bridal Skin Prep Program™ or Groom Skin Reset™?', 'We recommend starting 8–12 weeks before the wedding for calm, progressive glow, oil balance, and pigmentation refinement without rushing treatments close to event days.', 'Skin & Body', 9, true),
  ('mayon', 'Do you treat back acne, bumpy arms, and strawberry skin?', 'Yes. Clarifying Back Acne Control™, Derma Polish Renewal™, and Follicular Smoothening Therapy™ target back breakouts, body tan, keratosis pilaris bumps, and rough texture safely.', 'Skin & Body', 10, true),
  ('mayon', 'Are vitiligo, scar, burn mark, and stretch mark camouflage permanent?', 'Paramedical camouflage is semi-permanent corrective pigmentation that softens colour contrast over multiple subtle layers. Longevity depends on sun protection, skin area, and healing stability.', 'Skin & Body', 11, true),
  ('mayon', 'Are skin treatments safe for sensitive and melanin-rich Indian skin tones?', 'Every protocol is customised to Fitzpatrick skin types III–VI with calm, non-aggressive actives, patch testing when needed, and clear home-care guidance to protect the skin barrier.', 'Skin & Body', 12, true),
  ('mayon', 'Is GFC suitable for hair fall and early hair thinning?', 'Yes. GFC Elite™ and GFC + Derma Root Protocol™ are designed for active hair fall, post-pregnancy shedding, and early-stage thinning to nourish follicles and support visibly denser growth.', 'Hair & Scalp', 13, true),
  ('mayon', 'How do Trico Detox™, Folly Revive™, and Derma Root Infusion™ work together?', 'Trico Detox™ clears buildup and excess sebum, Folly Revive™ oxygenates and soothes irritated scalps, and Derma Root Infusion™ delivers targeted nutrition directly to support stronger hair roots.', 'Hair & Scalp', 14, true),
  ('mayon', 'How many scalp or GFC sessions are usually recommended?', 'Most clients start with 4–6 sessions spaced 3–4 weeks apart, followed by maintenance visits determined after dermatologist scalp review.', 'Hair & Scalp', 15, true),
  ('mayon', 'When should I consider SMP vs GFC hair restoration?', 'GFC targets active follicles to support natural hair density where hair is still present. Scalp Micropigmentation (SMP) offers immediate visual density camouflage for wider thinning areas, scars, or receding hairlines.', 'Hair & Scalp', 16, true),
  ('mayon', 'Do laser treatments require downtime?', 'Most laser procedures — including diode laser hair reduction, Q-Switch toning, and Pico laser — involve minimal to no downtime. Mild warmth or redness settles quickly with cooling care and sunscreen.', 'Laser', 17, true),
  ('mayon', 'Is full-body laser hair reduction painless and safe for Indian skin?', 'Yes. Our medical-grade cooled laser platforms are calibrated specifically for Indian skin tones across face, upper lip, underarms, bikini, arms, legs, and full-body plans for comfortable, progressive reduction.', 'Laser', 18, true),
  ('mayon', 'What is the difference between Q-Switch Laser and Pico Laser?', 'Q-Switch Laser provides reliable skin toning and mild pigmentation lightening, while Pico Laser delivers ultra-short pulses with minimal heat — ideal for stubborn melasma support, acne marks, and targeted tattoo lightening.', 'Laser', 19, true),
  ('mayon', 'Can unwanted old eyebrow microblading or tattoos be lightened with laser?', 'Yes. Targeted laser tattoo lightening sessions gradually fade unwanted body tattoos or old pigments over a structured, skin-safe schedule before optional re-work.', 'Laser', 20, true),
  ('mayon', 'What makes Heel Regenesis Protocol™ different from a salon pedicure?', 'Heel Regenesis Protocol™, Nail Matrix Restore Therapy™, and Sole Renewal Protocol™ use medical-grade sterilised tools, gentle clinical exfoliation, and deep restorative hydration specifically designed for cracked heels, dry soles, and brittle nails.', 'Heel & Foot Care', 21, true),
  ('mayon', 'How often should I book medical heel and foot care?', 'For severely cracked heels, an initial intensive visit followed by a 3–4 week maintenance session keeps soles smooth, supple, and fissure-free.', 'Heel & Foot Care', 22, true),
  ('mayon', 'Where is Mayon Aesthetic Centre located and what are the clinic hours?', 'We are located at 1st Floor, Lingavel Towers, Velachery Bypass Rd, Velachery, Chennai 600042 (MayonElara Studio at 100 Feet Road, Velachery). Open 10:30 AM to 7:30 PM, Mondays off. Prior appointment is mandatory.', 'Booking & Clinic', 23, true),
  ('mayon', 'How do I book an appointment or explore MAP Academy courses?', 'Use the WhatsApp booking form on any page, call us directly, or explore MayonElara (Nails, Brows, Lashes & PMU Studio) and MAP Academy (Fellowships, Masterclasses & Workshops) from the top brand switcher.', 'Booking & Clinic', 24, true);
