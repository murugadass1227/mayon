import { z } from "zod";
import { sanitizeUrl } from "@/lib/security/sanitize";

const safeUrlSchema = z
  .string()
  .trim()
  .refine((val) => val === "" || Boolean(sanitizeUrl(val)), {
    message: "Please provide a valid http(s), mailto, tel, or internal / path.",
  });

const requiredSafeUrlSchema = z
  .string()
  .trim()
  .min(1, "URL is required.")
  .refine((val) => Boolean(sanitizeUrl(val)), {
    message: "Please provide a valid http(s) or internal / path.",
  });

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid administrator email."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter your administrator email."),
});

export const siteSettingsSchema = z.object({
  brand_key: z.enum(["mayon", "elara", "academy"]).default("mayon"),
  clinic_name: z.string().trim().min(2).max(120),
  brand_tagline: z.string().trim().max(220),
  footer_tagline: z.string().trim().max(400),
  footer_note: z.string().trim().max(200),
  copyright_text: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(24),
  phone_display: z.string().trim().min(7).max(32),
  ivr_phone: z.string().trim().max(24),
  ivr_phone_display: z.string().trim().max(32),
  whatsapp_number: z.string().trim().regex(/^\d{10,15}$/, "WhatsApp number must contain 10–15 digits."),
  whatsapp_url: requiredSafeUrlSchema,
  email: z.string().trim().email().max(120),
  address: z.string().trim().min(5).max(300),
  address_short: z.string().trim().min(2).max(100),
  clinic_hours: z.string().trim().min(2).max(120),
  maps_url: requiredSafeUrlSchema,
  maps_embed_url: requiredSafeUrlSchema,
  logo_url: requiredSafeUrlSchema,
  logo_alt: z.string().trim().min(2).max(160),
  about_logo_url: safeUrlSchema,
  chat_avatar_url: safeUrlSchema,
  header_cta_label: z.string().trim().min(1).max(40),
  header_cta_phone: z.string().trim().min(5).max(24),
  social_links: z.array(
    z.object({
      platform: z.enum(["instagram", "youtube", "facebook", "x", "google_maps"]),
      label: z.string().trim().min(1).max(40),
      url: safeUrlSchema,
    })
  ),
  booking_categories: z.array(z.string().trim().min(1).max(80)).min(1),
  chat_widget_enabled: z.boolean(),
  chat_intro_messages: z.array(z.string().trim().min(1).max(300)),
  enquiry_retention_days: z.coerce.number().int().min(30).max(3650),
  metadata: z.record(z.any()).optional(),
});

export const navigationItemSchema = z.object({
  id: z.string().uuid().optional(),
  brand_key: z.enum(["mayon", "elara", "academy"]).default("mayon"),
  placement: z.enum(["header", "header_brand", "footer_treatment", "footer_clinic", "mobile_extra"]),
  label: z.string().trim().min(1, "Label is required.").max(60),
  href: requiredSafeUrlSchema,
  open_in_new_tab: z.boolean().default(false),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const pageSectionSchema = z.object({
  id: z.string().uuid(),
  eyebrow: z.string().trim().max(160),
  title: z.string().trim().max(300),
  subtitle: z.string().trim().max(300),
  description: z.string().trim().max(1600),
  body_paragraphs: z.array(z.string().trim().max(2000)),
  primary_cta_label: z.string().trim().max(80),
  primary_cta_href: safeUrlSchema,
  secondary_cta_label: z.string().trim().max(80),
  secondary_cta_href: safeUrlSchema,
  image_url: safeUrlSchema,
  image_alt: z.string().trim().max(200),
  badges: z.array(z.string().trim().max(80)),
  metadata: z.record(z.any()).optional(),
  is_published: z.boolean(),
  is_enabled: z.boolean(),
});

export const pageSectionItemSchema = z.object({
  id: z.string().uuid().optional(),
  section_id: z.string().uuid(),
  item_key: z.string().trim().max(80).default(""),
  title: z.string().trim().min(1, "Title is required.").max(200),
  subtitle: z.string().trim().max(240).default(""),
  description: z.string().trim().max(2000).default(""),
  badge_text: z.string().trim().max(80).default(""),
  icon_name: z.string().trim().max(60).default(""),
  image_url: safeUrlSchema.default(""),
  image_alt: z.string().trim().max(200).default(""),
  link_label: z.string().trim().max(80).default(""),
  link_href: safeUrlSchema.default(""),
  bullets: z.array(z.string().trim().max(240)).default([]),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const treatmentCategorySchema = z.object({
  id: z.string().uuid().optional(),
  brand_key: z.enum(["mayon", "elara", "academy"]).default("mayon"),
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  anchor_id: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2).max(120),
  nav_label: z.string().trim().min(1).max(60),
  eyebrow: z.string().trim().max(120),
  title: z.string().trim().max(200),
  description: z.string().trim().max(600),
  page_scope: z.enum(["services", "pmu", "elara", "academy"]),
  icon_name: z.string().trim().max(60).default("Sparkles"),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const treatmentSubcategorySchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid(),
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2).max(160),
  description: z.string().trim().max(600).default(""),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const treatmentSchema = z.object({
  id: z.string().uuid().optional(),
  brand_key: z.enum(["mayon", "elara", "academy"]).default("mayon"),
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2, "Treatment name is required.").max(160),
  category_id: z.string().uuid(),
  subcategory_id: z.string().uuid().nullable().optional(),
  short_description: z.string().trim().max(600),
  full_description: z.string().trim().min(10, "Approved description is required.").max(2500),
  follow_up_description: z.string().trim().max(1200).default(""),
  image_url: safeUrlSchema.default(""),
  image_alt: z.string().trim().max(200).default(""),
  gallery_images: z.array(requiredSafeUrlSchema).default([]),
  benefits: z.array(z.string().trim().min(1).max(200)).default([]),
  badge: z.string().trim().max(60).default(""),
  is_featured: z.boolean().default(false),
  is_trademarked: z.boolean().default(false),
  whatsapp_message: z.string().trim().max(600).default(""),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const clinicVideoSchema = z.object({
  id: z.string().uuid().optional(),
  brand_key: z.enum(["mayon", "elara", "academy"]).default("mayon"),
  title: z.string().trim().min(1, "Video title is required.").max(120),
  caption: z.string().trim().max(240).default(""),
  video_url: requiredSafeUrlSchema,
  poster_url: safeUrlSchema.default(""),
  storage_path: z.string().trim().max(300).default(""),
  poster_storage_path: z.string().trim().max(300).default(""),
  mime_type: z.string().trim().max(80).default("video/mp4"),
  file_size_bytes: z.number().int().nonnegative().nullable().optional(),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  id: z.string().uuid().optional(),
  brand_key: z.enum(["mayon", "elara", "academy"]).default("mayon"),
  reviewer_name: z.string().trim().min(2, "Reviewer name is required.").max(100),
  quote: z.string().trim().min(10, "Approved review text is required.").max(1500),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  treatment_tag: z.string().trim().max(80).default(""),
  photo_url: safeUrlSchema.default(""),
  photo_alt: z.string().trim().max(160).default(""),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const blogPostSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().min(2).max(140).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(3, "Title is required.").max(200),
  category: z.string().trim().min(2).max(60),
  summary: z.string().trim().min(10).max(500),
  body_html: z.string().trim().max(15000).default(""),
  image_url: safeUrlSchema.default(""),
  image_alt: z.string().trim().max(200).default(""),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const faqSchema = z.object({
  id: z.string().uuid().optional(),
  brand_key: z.enum(["mayon", "elara", "academy"]).default("mayon"),
  question: z.string().trim().min(5, "Question is required.").max(300),
  answer: z.string().trim().min(5, "Approved answer is required.").max(2000),
  category: z.string().trim().max(60).default("General"),
  display_order: z.coerce.number().int().min(0).default(0),
  is_published: z.boolean().default(true),
});

export const seoSettingsSchema = z.object({
  id: z.string().uuid(),
  meta_title: z.string().trim().min(3).max(120),
  meta_description: z.string().trim().min(10).max(320),
  keywords: z.string().trim().max(400),
  canonical_url: safeUrlSchema,
  og_title: z.string().trim().max(120),
  og_description: z.string().trim().max(320),
  og_image_url: safeUrlSchema,
  allow_indexing: z.boolean(),
});
