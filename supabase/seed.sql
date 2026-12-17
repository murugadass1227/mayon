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
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/mayon/hero-indian-clinic.jpg',
    'Luxury aesthetic portrait at Mayon Aesthetic Centre',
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
      'Face', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-indian.jpg', 'Skin rejuvenation at Mayon Aesthetic Centre',
      'Explore Face Treatments', '/services#skin',
      '["Hydrafacial & medi-facials", "Pigmentation correction", "Anti-ageing programs"]'::jsonb,
      '{"category": "Skin Rejuvenation"}'::jsonb,
      2, true
    ),
    (
      v_sec_id, 'laser', 'Laser Therapies', 'Comfortable, precision laser for skin & hair.',
      'Painless full-body laser hair reduction, Pico for pigmentation and Q-Switch toning — performed on premium platforms.',
      'Body', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-laser-indian.jpg', 'Laser therapies at Mayon Aesthetic Centre',
      'Explore Body Treatments', '/services#laser',
      '["Full-body LHR", "Pico pigmentation", "Q-Switch skin toning"]'::jsonb,
      '{"category": "Laser Therapies"}'::jsonb,
      3, true
    ),
    (
      v_sec_id, 'foot', 'Heel & Foot Care', 'Restorative care for cracked heels & tired feet.',
      'Medical foot therapies and luxury heel restoration designed to soften, smooth and renew — clinic-grade comfort.',
      'Heel', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-foot-indian.jpg', 'Heel and foot care at Mayon Aesthetic Centre',
      'Explore Heel Treatments', '/services#foot',
      '["Heel crack restoration", "Foot rejuvenation", "Medical pedicure"]'::jsonb,
      '{"category": "Heel & Foot Care"}'::jsonb,
      4, true
    ),
    (
      v_sec_id, 'pmu', 'Permanent Makeup', 'India''s 1st Hyper Realistic PMU — naturally refined.',
      'Home to India''s 1st hyper realistic PMU, with Guinness World Record artistry and dermatologist-led care. Microblading, lip blush, eyeliner and paramedical pigmentation performed by a Guinness World Record PMU specialist with premium pigments and luxury healed results.',
      'PMU', 'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-brows-indian.jpg', 'Permanent Makeup artistry at Mayon Aesthetic Centre',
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

  -- HOME: All Treatments Header + Accordion Extras
  INSERT INTO public.page_sections (
    page_id, section_key, eyebrow, title, description, display_order, is_published, is_enabled
  ) VALUES (
    v_home_id,
    'all_treatments_header',
    'All Treatments',
    'Every signature service, one tap away.',
    'Browse our full catalogue of dermatologist-led aesthetic, PMU, skin, scalp, and laser services.',
    9, true, true
  ) RETURNING id INTO v_sec_id;

  INSERT INTO public.page_section_items (section_id, item_key, title, bullets, display_order, is_published)
  VALUES
    (
      v_sec_id, 'skin', 'Skin Rejuvenation',
      '["Hydrafacial", "Medi Facials", "Advanced Skin Enhancement", "Event-Based Prep", "Condition-Based Correction", "Derma Polish Renewal", "Follicular Smoothening", "Back Acne Control Protocol", "Heel Regenesis Protocol", "Nail Matrix Restore", "Sole Renewal Protocol"]'::jsonb,
      1, true
    ),
    (
      v_sec_id, 'pmu', 'Permanent Makeup',
      '["Microblading", "Ombré Brows", "Powder Brows", "Combination Brows", "Lip Blush", "Dark Lip Neutralisation", "Eyeliner PMU", "SMP — Scalp Micropigmentation", "Hairline Refinement", "Camouflage of Thinning", "Vitiligo Camouflage Correction", "Scar Camouflage", "Stretch Mark Camouflage", "Areola Restoration", "Burn Mark Camouflage", "Custom Corrective Plans"]'::jsonb,
      2, true
    ),
    (
      v_sec_id, 'hair-scalp', 'Hair & Scalp',
      '["GFC + Derma Root", "GFC Elite", "Scalp Density Plans", "Trico Detox", "Folly Revive", "Derma Root Infusion", "Active Hair Fall", "Early-Stage Thinning", "Post-Pregnancy Hair Loss", "Hairline Recession", "Weak Follicles", "Scalp Imbalance"]'::jsonb,
      3, true
    ),
    (
      v_sec_id, 'laser', 'Laser Therapies',
      '["Q Switch Laser", "Pico Laser", "Tattoo Lightening", "Face & Upper Lip", "Underarms & Bikini", "Arms & Legs", "Full Body Plans"]'::jsonb,
      4, true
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
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-indian.jpg',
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
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-paramedical-indian.jpg',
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
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/skin-bridal-indian.jpg', 'Bridal skin preparation program at Mayon Aesthetic Centre', '', true, 4, true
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
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/trico-detox.jpg', 'Trico detox scalp purification at Mayon Aesthetic Centre', '', true, 1, true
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
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/heel-regenesis.jpg', 'Heel regenesis foot restoration at Mayon Aesthetic Centre', '', true, 1, true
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
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/feather-brows.jpg', 'Mayon Feather Brows permanent makeup at Mayon Aesthetic Centre',
      'Signature', true, true, 1, true
    ),
    (
      'ombre-brows', 'Ombré Brows', c_pmu_cos, s_cos_pmu,
      'Soft, powdered brow finish transitioning from light to deep for a perfectly dimensional, low-maintenance look.',
      'Ombré brows deliver a soft, powdered finish that transitions from light to deep for a perfectly dimensional look. Ideal for oily or combination skin types where hair strokes may not hold as well. Wake up every morning with brows that look freshly filled in — no pencil needed. A long-lasting, low-maintenance solution for bold yet beautiful brows.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/ombre-brows.jpg', 'Ombré brow permanent makeup at Mayon Aesthetic Centre',
      'Brows', false, false, 2, true
    ),
    (
      'combination-brows', 'Combination Brows', c_pmu_cos, s_cos_pmu,
      'Delicate hair strokes at the front blended with a soft powder finish throughout for structured, realistic brows.',
      'Combination brows blend the best of both worlds — delicate hair strokes at the front with a soft powder finish throughout. This technique creates incredible depth, definition, and a naturally full appearance. Perfect for anyone wanting structured yet realistic-looking brows that suit every occasion. The ultimate brow style for those who can''t choose between natural and glamorous.',
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/combination-brows.jpg', 'Combination brow permanent makeup at Mayon Aesthetic Centre',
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
      'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-eyeliner-indian.jpg', 'Permanent eyeliner PMU at Mayon Aesthetic Centre',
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
-- 9. Blog Posts (Homepage /#blog preview cards)
-- ---------------------------------------------------------------------------
INSERT INTO public.blog_posts (slug, title, category, summary, body_html, image_url, image_alt, display_order, is_published)
VALUES
  (
    'how-to-choose-right-pmu-brow-style',
    'How to choose the right PMU brow style',
    'PMU',
    'Microblading vs ombré vs powder — understand what suits your face, skin type, and lifestyle for natural healed results.',
    '<p>Choosing between Microblading, Ombré Brows, Powder Brows, and Combination Brows depends on your skin type, natural brow density, and desired finish. During your consultation at Mayon Aesthetic Centre, facial mapping and custom pigment selection ensure naturally refined healed results.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-brows-indian.jpg',
    'How to choose the right PMU brow style',
    1, true
  ),
  (
    'laser-hair-reduction-what-to-expect',
    'Laser hair reduction: what to expect',
    'Laser',
    'Comfort, safety, and timelines — a clear guide to sessions, aftercare, and why device quality matters.',
    '<p>Dermatologist-supervised laser hair reduction uses precision platforms calibrated for comfort and safety across sensitive and full-body areas. Structured session intervals target active hair growth phases for smooth, long-lasting reduction with minimal downtime.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-laser-indian.jpg',
    'Laser hair reduction: what to expect',
    2, true
  ),
  (
    'glow-protocols-facials-vs-medi-facials',
    'Glow protocols: facials vs medi-facials',
    'Skin',
    'Hydration, pigmentation, texture — learn which facial route works best based on your goal and skin behaviour.',
    '<p>While salon facials focus on surface relaxation, dermatologist-led medi-facials and Hydrafacial protocols target hydration, uneven tone, congestion, and cellular renewal using medical-grade serums and personalized clinical assessment.</p>',
    'https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-indian.jpg',
    'Glow protocols: facials vs medi-facials',
    3, true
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
-- 10. FAQs (Homepage /#faq section)
-- ---------------------------------------------------------------------------
DELETE FROM public.faqs;
INSERT INTO public.faqs (question, answer, category, display_order, is_published)
VALUES
  (
    'Why is Mayon known for hyper realistic PMU in India?',
    'Mayon Aesthetic Centre is recognised for India''s 1st hyper realistic PMU, with Guinness World Record artistry, dermatologist-led protocols, and naturally refined healed results.',
    'PMU', 1, true
  ),
  (
    'Is PMU permanent?',
    'PMU is semi-permanent and gradually fades over time depending on skin type, lifestyle, and aftercare.',
    'PMU', 2, true
  ),
  (
    'Are PMU procedures dermatologist-led?',
    'Yes, PMU procedures at Mayon Aesthetic Centre are performed under professional expertise with precision-based planning and customization.',
    'PMU', 3, true
  ),
  (
    'Is GFC suitable for hair fall?',
    'GFC treatments are designed for active hair fall and early thinning concerns to support healthier scalp and hair growth.',
    'Hair & Scalp', 4, true
  ),
  (
    'Do laser treatments require downtime?',
    'Most laser procedures involve minimal downtime depending on the treatment protocol and skin condition.',
    'Laser', 5, true
  );
