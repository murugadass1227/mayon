import type {
  BrandKey,
  PageSectionItemRow,
  PageSectionRow,
  SeoSettingsRow,
  SiteSettingsRow,
  TreatmentCategoryRow,
  TreatmentRow,
  TreatmentSubcategoryRow,
} from "@/types/database";
import type { SectionWithItems } from "./defaults";

const NOW = "2026-06-01T00:00:00.000Z";

export type BrandThemeMeta = {
  key: BrandKey;
  label: string;
  shortLabel: string;
  subtitle: string;
  routePath: "/" | "/mayon-elara" | "/map-academy";
  logoUrl: string;
  badgeColor: string;
  accentColor: string;
  surfaceBg: string;
  primaryText: string;
};

export const BRAND_WORKSPACES: Record<BrandKey, BrandThemeMeta> = {
  mayon: {
    key: "mayon",
    label: "Mayon Aesthetic Centre",
    shortLabel: "MAYON AESTHETIC CENTRE",
    subtitle: "Medical Aesthetics · Skin · Hair · Laser · PMU",
    routePath: "/",
    logoUrl: "/images/mayonlogo.PNG",
    badgeColor: "#234638",
    accentColor: "#C2A36B",
    surfaceBg: "#E1E8DF",
    primaryText: "#18382D",
  },
  elara: {
    key: "elara",
    label: "MayonElara",
    shortLabel: "MAYONELARA",
    subtitle: "Nails · Brows · Lashes · PMU Studio",
    routePath: "/mayon-elara",
    logoUrl: "/images/branding/mayon-elara-logo.jpg",
    badgeColor: "#3A0642",
    accentColor: "#C59B38",
    surfaceBg: "#F4EDF6",
    primaryText: "#240329",
  },
  academy: {
    key: "academy",
    label: "MAP Academy",
    shortLabel: "MAP ACADEMY",
    subtitle: "MasterStroke Advanced PMU Academy",
    routePath: "/map-academy",
    logoUrl: "/images/branding/map-academy-logo.jpg",
    badgeColor: "#0B3C7A",
    accentColor: "#2563A8",
    surfaceBg: "#EDF3FA",
    primaryText: "#062652",
  },
};

export function normalizeBrandKey(raw?: string | null): BrandKey {
  if (raw === "elara" || raw === "academy") return raw;
  return "mayon";
}

export function getBrandFromPathname(pathname: string): BrandKey {
  if (pathname.startsWith("/mayon-elara")) return "elara";
  if (pathname.startsWith("/map-academy")) return "academy";
  return "mayon";
}

function makeBrandSection(
  partial: Partial<PageSectionRow> & {
    id: string;
    page_id: string;
    section_key: string;
    display_order: number;
  },
  items: PageSectionItemRow[] = []
): SectionWithItems {
  return {
    eyebrow: "",
    title: "",
    subtitle: "",
    description: "",
    body_paragraphs: [],
    primary_cta_label: "",
    primary_cta_href: "",
    secondary_cta_label: "",
    secondary_cta_href: "",
    image_url: "",
    image_alt: "",
    badges: [],
    metadata: {},
    draft_data: null,
    is_published: true,
    is_enabled: true,
    created_at: NOW,
    updated_at: NOW,
    ...partial,
    items,
  };
}

function makeItem(
  partial: Partial<PageSectionItemRow> & {
    id: string;
    section_id: string;
    title: string;
    display_order: number;
  }
): PageSectionItemRow {
  return {
    item_key: partial.id,
    subtitle: "",
    description: "",
    badge_text: "",
    icon_name: "Sparkles",
    image_url: "",
    image_alt: "",
    link_label: "",
    link_href: "",
    bullets: [],
    metadata: {},
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
    ...partial,
  };
}

function makeCat(
  partial: Partial<TreatmentCategoryRow> & {
    id: string;
    brand_key: BrandKey;
    slug: string;
    anchor_id: string;
    name: string;
    nav_label: string;
    title: string;
    page_scope: TreatmentCategoryRow["page_scope"];
    display_order: number;
  }
): TreatmentCategoryRow {
  return {
    eyebrow: partial.name,
    description: "",
    icon_name: "Sparkles",
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
    ...partial,
  };
}

function makeSub(
  id: string,
  category_id: string,
  slug: string,
  name: string,
  description: string,
  display_order: number
): TreatmentSubcategoryRow {
  return {
    id,
    category_id,
    slug,
    name,
    description,
    display_order,
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
  };
}

function makeItemTreatment(
  partial: Partial<TreatmentRow> & {
    id: string;
    brand_key: BrandKey;
    slug: string;
    name: string;
    category_id: string;
    subcategory_id: string | null;
    full_description: string;
    display_order: number;
  }
): TreatmentRow {
  return {
    short_description: partial.full_description,
    follow_up_description: "",
    image_url: "",
    image_alt: partial.name,
    gallery_images: [],
    benefits: [],
    badge: "",
    is_featured: false,
    is_trademarked: partial.name.includes("™"),
    whatsapp_message: "",
    is_published: true,
    created_at: NOW,
    updated_at: NOW,
    ...partial,
  };
}

// ===========================================================================
// MAYONELARA DEFAULTS
// ===========================================================================

export const DEFAULT_ELARA_SITE_SETTINGS: SiteSettingsRow = {
  id: "default-elara-site-settings",
  brand_key: "elara",
  setting_key: "elara",
  clinic_name: "MayonElara",
  brand_tagline: "NAILS. BROWS. LASHES.",
  footer_tagline:
    "Nails. Brows. Lashes. You are beauty, beautifully detailed — enhancing natural beauty through precision, artistry and personalised care.",
  footer_note: "Your beauty, beautifully detailed.",
  copyright_text: "© {YEAR} MAYONELARA",
  phone: "+917200605707",
  phone_display: "+91-7200605707",
  ivr_phone: "+917200605707",
  ivr_phone_display: "+91-7200605707",
  whatsapp_number: "917200605707",
  whatsapp_url: "https://wa.me/917200605707",
  email: "mayonaestheticcentre@gmail.com",
  address: "100 feet road, Velachery, Chennai, Tamil Nadu",
  address_short: "100 Feet Road, Velachery, Chennai",
  clinic_hours: "10.30am to 7.30pm (Mondays off)",
  maps_url: "https://maps.google.com/?q=100+Feet+Road+Velachery+Chennai",
  maps_embed_url:
    "https://www.google.com/maps?q=100+Feet+Road+Velachery+Chennai&output=embed",
  logo_url: "/images/branding/mayon-elara-logo.jpg",
  logo_alt: "MayonElara — Nails, Brows, Lashes",
  about_logo_url: "/images/branding/mayon-elara-logo.jpg",
  chat_avatar_url: "/images/branding/mayon-elara-logo.jpg",
  header_cta_label: "Book Appointment",
  header_cta_phone: "+917200605707",
  social_links: [
    {
      platform: "instagram",
      label: "@mayonelara.chennai",
      url: "https://www.instagram.com/mayonelara.chennai",
    },
    {
      platform: "instagram",
      label: "@mayon.chennai",
      url: "https://www.instagram.com/mayon.chennai",
    },
    {
      platform: "instagram",
      label: "@mayon.aesthetic.centre",
      url: "https://www.instagram.com/mayon.aesthetic.centre?igsh=MW9xcDh3eHk5ZW9ybw==",
    },
  ],
  booking_categories: [
    "Eyebrows Microblading (PMU)",
    "Dark Lip Neutralisation / Smokers Lips Correction",
    "Lip Blush & Lip Vitiligo Camouflage",
    "Permanent Eyeliner",
    "Scalp Micropigmentation (SMP)",
    "Vitiligo, Scar & Stretch Mark Camouflage",
    "Brow Beauty & Enhancement",
    "Lash Services",
    "Nail Studio",
    "Specialised Hand & Foot Care",
  ],
  chat_widget_enabled: true,
  chat_intro_messages: [
    "Welcome to **MayonElara** — Nails. Brows. Lashes.",
    "Discover flagship Feather Brows, Dark Lip Neutralisation, Waterline Eyeliner, Nail Studio, and specialised Hand & Foot Care rituals.",
    "Please type your **Phone Number***",
  ],
  enquiry_retention_days: 365,
  metadata: {
    instagram_handles: ["mayonelara.chennai", "mayon.chennai", "mayon.aesthetic.centre"],
  },
  is_published: true,
  created_at: NOW,
  updated_at: NOW,
};

export const DEFAULT_ELARA_SECTIONS: Record<string, SectionWithItems> = {
  elara_hero: makeBrandSection({
    id: "sec-elara-hero",
    page_id: "mayon-elara",
    section_key: "elara_hero",
    eyebrow: "NAILS. BROWS. LASHES.",
    title: "You are beauty, beautifully detailed.",
    subtitle: "Beauty Is in the Details. We Perfect Them.",
    description:
      "MayonElara is a premium beauty and aesthetic destination dedicated to enhancing natural beauty through precision, artistry and personalised care.",
    body_paragraphs: [
      "Combining advanced Permanent Makeup expertise with specialised nail, brow, lash and restorative hand and foot-care treatments, we offer a comprehensive range of beauty services designed around individual needs.",
      "Our approach brings together professional expertise, advanced techniques, quality products and meticulous attention to detail — from perfectly defined brows and beautifully enhanced lips to refined nail artistry and intensive heel restoration.",
      "At MayonElara, we believe beauty is not about changing who you are. It is about enhancing what makes you uniquely beautiful.",
    ],
    primary_cta_label: "Book Your Appointment",
    primary_cta_href: "#elara-booking",
    secondary_cta_label: "Explore Our Services",
    secondary_cta_href: "#elara-services",
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/elara/elara-hero-modern.jpg",
    image_alt: "Modern luxury MayonElara studio editorial portrait featuring sculpted brows, lip blush, and manicured nails",
    badges: ["MAYONELARA", "Flagship PMU & Beauty Studio", "100 Feet Road, Velachery"],
    display_order: 1,
  }),
  elara_about: makeBrandSection({
    id: "sec-elara-about",
    page_id: "mayon-elara",
    section_key: "elara_about",
    eyebrow: "About The Brand",
    title: "Beauty Is in the Details. We Perfect Them.",
    body_paragraphs: [
      "MayonElara is a premium beauty and aesthetic destination dedicated to enhancing natural beauty through precision, artistry and personalised care.",
      "Combining advanced Permanent Makeup expertise with specialised nail, brow, lash and restorative hand and foot-care treatments, we offer a comprehensive range of beauty services designed around individual needs.",
      "Our approach brings together professional expertise, advanced techniques, quality products and meticulous attention to detail.",
      "From perfectly defined brows and beautifully enhanced lips to refined nail artistry and intensive heel restoration, every treatment is thoughtfully designed to deliver results that complement your individuality.",
      "At MayonElara, we believe beauty is not about changing who you are. It is about enhancing what makes you uniquely beautiful.",
    ],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/elara/elara-hero-modern.jpg",
    image_alt: "Natural brow artistry and luminous Indian skin finishing at MayonElara",
    display_order: 2,
    is_enabled: false,
  }),
  elara_signature_pmu: makeBrandSection({
    id: "sec-elara-sig-pmu",
    page_id: "mayon-elara",
    section_key: "elara_signature_pmu",
    eyebrow: "Our Signature Services",
    title: "Permanent Makeup and Paramedical Micro Pigmentation",
    subtitle: "Advanced Artistry. Beautifully Defined. Lasting Confidence.",
    description:
      "Discover advanced Permanent Makeup and paramedical micropigmentation procedures designed to enhance facial features, restore definition and create beautifully balanced results. Our services combine artistic precision, pigment expertise and personalised treatment planning.",
    display_order: 3,
  }),
  elara_why_choose: makeBrandSection(
    {
      id: "sec-elara-why",
      page_id: "mayon-elara",
      section_key: "elara_why_choose",
      eyebrow: "Why Choose MayonElara?",
      title: "Expertise That Goes Beyond Beauty.",
      description:
        "We believe every individual deserves a treatment experience that is professional, personalised and thoughtfully delivered.",
      display_order: 4,
    },
    [
      makeItem({ id: "elara-why-1", section_id: "sec-elara-why", title: "Advanced Permanent Makeup and Micropigmentation Expertise.", icon_name: "Award", display_order: 1 }),
      makeItem({ id: "elara-why-2", section_id: "sec-elara-why", title: "Signature and Flagship Beauty Procedures.", icon_name: "Sparkles", display_order: 2 }),
      makeItem({ id: "elara-why-3", section_id: "sec-elara-why", title: "Personalised Treatment Planning.", icon_name: "ClipboardCheck", display_order: 3 }),
      makeItem({ id: "elara-why-4", section_id: "sec-elara-why", title: "Specialised Skin and Pigment Assessment.", icon_name: "HeartPulse", display_order: 4 }),
      makeItem({ id: "elara-why-5", section_id: "sec-elara-why", title: "Professional-Grade Products and Materials.", icon_name: "ShieldCheck", display_order: 5 }),
      makeItem({ id: "elara-why-6", section_id: "sec-elara-why", title: "Hygiene-Focused Treatment Protocols.", icon_name: "CheckCircle2", display_order: 6 }),
      makeItem({ id: "elara-why-7", section_id: "sec-elara-why", title: "Advanced Hand and Foot-Care Treatments.", icon_name: "Gem", display_order: 7 }),
      makeItem({ id: "elara-why-8", section_id: "sec-elara-why", title: "Skilled Beauty Professionals.", icon_name: "UserCheck", display_order: 8 }),
      makeItem({ id: "elara-why-9", section_id: "sec-elara-why", title: "Precision, Quality and Attention to Detail.", icon_name: "Star", display_order: 9 }),
    ]
  ),
  elara_booking: makeBrandSection(
    {
      id: "sec-elara-booking",
      page_id: "mayon-elara",
      section_key: "elara_booking",
      eyebrow: "How To Book",
      title: "Your Beauty Appointment Starts Here",
      description:
        "Whether you are looking for beautifully defined brows, enhanced lips, perfectly styled lashes, specialised micropigmentation or restorative nail and foot care, our team is here to guide you.",
      subtitle:
        "For advanced Permanent Makeup, micropigmentation and camouflage procedures, a prior consultation and suitability assessment are recommended.",
      primary_cta_label: "Book Your Appointment",
      primary_cta_href: "#booking",
      secondary_cta_label: "Chat With Us on WhatsApp",
      secondary_cta_href: "https://wa.me/917200605707",
      display_order: 5,
    },
    [
      makeItem({ id: "elara-step-1", section_id: "sec-elara-booking", title: "Explore our range of beauty and aesthetic services.", display_order: 1 }),
      makeItem({ id: "elara-step-2", section_id: "sec-elara-booking", title: "Select your preferred treatment.", display_order: 2 }),
      makeItem({ id: "elara-step-3", section_id: "sec-elara-booking", title: "Contact our team through WhatsApp or phone.", display_order: 3 }),
      makeItem({ id: "elara-step-4", section_id: "sec-elara-booking", title: "Schedule your consultation or appointment.", display_order: 4 }),
      makeItem({ id: "elara-step-5", section_id: "sec-elara-booking", title: "Receive personalised treatment guidance and booking confirmation.", display_order: 5 }),
    ]
  ),
};

export const DEFAULT_ELARA_CATEGORIES: TreatmentCategoryRow[] = [
  makeCat({ id: "cat-elara-pmu", brand_key: "elara", slug: "elara-pmu", anchor_id: "elara-pmu", name: "Permanent Makeup and Paramedical Micro Pigmentation", nav_label: "PMU", eyebrow: "Permanent Makeup and Paramedical Micro Pigmentation", title: "Advanced Artistry. Beautifully Defined. Lasting Confidence.", description: "Our services combine artistic precision, pigment expertise and personalised treatment planning.", page_scope: "elara", icon_name: "Award", display_order: 10 }),
  makeCat({ id: "cat-elara-smp", brand_key: "elara", slug: "elara-smp", anchor_id: "elara-smp", name: "Scalp Micropigmentation (SMP)", nav_label: "SMP", eyebrow: "Scalp Micropigmentation", title: "Restoring the Appearance of Hair Density. Rebuilding Confidence.", description: "Scalp Micropigmentation is an advanced cosmetic pigmentation procedure designed to create the appearance of fuller hair density and improve the visual coverage of thinning areas.", page_scope: "elara", icon_name: "HeartPulse", display_order: 11 }),
  makeCat({ id: "cat-elara-camouflage", brand_key: "elara", slug: "elara-camouflage", anchor_id: "elara-camouflage", name: "Vitiligo & Skin Camouflage", nav_label: "Camouflage", eyebrow: "Vitiligo & Skin Camouflage", title: "Restoring Visual Uniformity Through Precision Pigmentation.", description: "All camouflage procedures are subject to skin assessment, condition stability, medical suitability and professional consultation. Results vary between individuals.", page_scope: "elara", icon_name: "ShieldCheck", display_order: 12 }),
  makeCat({ id: "cat-elara-brows", brand_key: "elara", slug: "elara-brow-beauty", anchor_id: "elara-brow-beauty", name: "Brow Beauty & Enhancement", nav_label: "Brow Beauty", eyebrow: "Non-Permanent Brows", title: "Beautifully Defined Brows, Without the Commitment of Permanent Makeup.", description: "For clients who prefer non-permanent brow enhancement, we offer specialised brow treatments designed to improve definition, appearance and overall brow presentation.", page_scope: "elara", icon_name: "Sparkles", display_order: 13 }),
  makeCat({ id: "cat-elara-lashes", brand_key: "elara", slug: "elara-lashes", anchor_id: "elara-lashes", name: "Lash Services", nav_label: "Lashes", eyebrow: "Lash Services", title: "Beautifully Enhanced Eyes. Effortlessly Defined.", description: "Every lash service is customised according to individual eye shape, natural lash condition and desired appearance.", page_scope: "elara", icon_name: "Eye", display_order: 14 }),
  makeCat({ id: "cat-elara-nails", brand_key: "elara", slug: "elara-nails", anchor_id: "elara-nails", name: "Nail Studio", nav_label: "Nail Studio", eyebrow: "Nail Studio", title: "Beautiful Nails. Impeccable Finishing.", description: "Discover professional nail services designed to complement your personal style and enhance your overall beauty experience.", page_scope: "elara", icon_name: "Gem", display_order: 15 }),
  makeCat({ id: "cat-elara-handfoot", brand_key: "elara", slug: "elara-hand-foot", anchor_id: "elara-hand-foot", name: "Specialised Hand & Foot Care", nav_label: "Hand & Foot Care", eyebrow: "Specialised Hand & Foot Care", title: "Intensive Restoration. Professional Maintenance. Beautifully Cared-For Hands and Feet.", description: "Beyond conventional manicure and pedicure services with specialised protocols focused on nail bed health, cuticle care, heel restoration and overall maintenance.", page_scope: "elara", icon_name: "Star", display_order: 16 }),
];

export const DEFAULT_ELARA_SUBCATEGORIES: TreatmentSubcategoryRow[] = [
  makeSub("sub-elara-brows", "cat-elara-pmu", "elara-eyebrow-enhancement", "Eyebrow Enhancement", "Beautiful brows begin with the right technique. Our eyebrow procedures are customised according to facial structure, skin characteristics, natural brow patterns and individual preferences.", 1),
  makeSub("sub-elara-lips", "cat-elara-pmu", "elara-lip-enhancement", "Lip Enhancement & Neutralisation", "Beautifully Balanced Lips. Naturally Enhanced Colour. Our specialised lip procedures focus on enhancing natural lip colour, correcting uneven pigmentation and creating a more balanced appearance.", 2),
  makeSub("sub-elara-eyeliner", "cat-elara-pmu", "elara-permanent-eyeliner", "Permanent Eyeliner", "Define Your Eyes. Elevate Your Expression. Enhance your eyes with specialised Permanent Eyeliner procedures designed to complement your eye shape and preferred style.", 3),
  makeSub("sub-elara-smp-male", "cat-elara-smp", "elara-male-smp", "Male Scalp Micropigmentation", "Every treatment is planned according to individual scalp characteristics, hair patterns and desired outcomes.", 1),
  makeSub("sub-elara-smp-female", "cat-elara-smp", "elara-female-smp", "Female Scalp Micropigmentation", "Every treatment is planned according to individual scalp characteristics, hair patterns and desired outcomes.", 2),
  makeSub("sub-elara-camou-vitiligo", "cat-elara-camouflage", "elara-vitiligo-camouflage", "Vitiligo Camouflage", "Individualised camouflage options for suitable, stable and professionally assessed areas.", 1),
  makeSub("sub-elara-camou-scars", "cat-elara-camouflage", "elara-scar-stretch-camouflage", "Scar & Stretch Mark Camouflage", "Individualised pigment selection and blending subject to skin assessment and consultation.", 2),
  makeSub("sub-elara-foot-care", "cat-elara-handfoot", "elara-specialised-foot-care", "A. Specialised Foot Care", "Focused on heel restoration, nail matrix health, and sole renewal.", 1),
  makeSub("sub-elara-hand-care", "cat-elara-handfoot", "elara-specialised-hand-care", "B. Specialised Hand Care", "Professional hand, nail bed and cuticle care combining maintenance with targeted hydration.", 2),
];

export const DEFAULT_ELARA_TREATMENTS: TreatmentRow[] = [
  // Eyebrow Enhancement
  makeItemTreatment({ id: "tr-elara-feather-brows", brand_key: "elara", slug: "elara-feather-brows", name: "Feather Brows", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-brows", badge: "Our Flagship Procedure", full_description: "Experience beautifully detailed, natural-looking eyebrows created through precision hair-stroke artistry. Designed to replicate the appearance of natural brow hair while enhancing shape, definition and symmetry.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-feather-brows-v2.jpg", is_featured: true, display_order: 1 }),
  makeItemTreatment({ id: "tr-elara-ombre-shading", brand_key: "elara", slug: "elara-ombre-shading", name: "Ombré Shading", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-brows", full_description: "A soft, gradient brow enhancement technique that creates a beautifully shaded and defined eyebrow appearance.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/ombre-brows-modern.jpg", display_order: 2 }),
  makeItemTreatment({ id: "tr-elara-combo-brows", brand_key: "elara", slug: "elara-combination-brows", name: "Combination Brows", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-brows", full_description: "A combination of delicate hair strokes and soft shading to achieve dimension, definition and a naturally enhanced finish.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/combination-brows-modern.jpg", display_order: 3 }),
  makeItemTreatment({ id: "tr-elara-microblading", brand_key: "elara", slug: "elara-microblading", name: "Microblading", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-brows", full_description: "A precision-based manual hair-stroke technique designed to enhance sparse eyebrows and create the appearance of fuller brows.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-microblading-v2.jpg", display_order: 4 }),
  makeItemTreatment({ id: "tr-elara-nanoblading", brand_key: "elara", slug: "elara-nanoblading", name: "Nanoblading", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-brows", full_description: "Ultra-fine digital machine hair-stroke artistry delivering crisp, feathery brow realism with gentle skin trauma and soft healed retention.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/feather-brows-modern.jpg", display_order: 5 }),

  // Lip Enhancement & Neutralisation
  makeItemTreatment({ id: "tr-elara-lip-neutralisation", brand_key: "elara", slug: "elara-dark-lip-neutralisation", name: "Dark Lip Neutralisation", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-lips", badge: "Our Flagship Lip Procedure", full_description: "A specialised pigmentation correction approach designed to address darker and uneven lip tones through carefully selected neutralisation techniques.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-dark-lip.jpg", is_featured: true, display_order: 5 }),
  makeItemTreatment({ id: "tr-elara-smokers-lips", brand_key: "elara", slug: "elara-smokers-lips-correction", name: "Smokers Lips Correction", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-lips", full_description: "Targeted corrective neutralisation designed to lighten dark borders and uneven lip discolouration for a naturally even, healthy-looking lip tone.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-lips-indian.jpg", display_order: 6 }),
  makeItemTreatment({ id: "tr-elara-lip-blush", brand_key: "elara", slug: "elara-lip-blush", name: "Lip Blush", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-lips", full_description: "A semi-permanent lip enhancement procedure designed to add soft colour, improve definition and create a naturally refreshed lip appearance.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lip-blush.jpg", display_order: 7 }),
  makeItemTreatment({ id: "tr-elara-lip-vitiligo", brand_key: "elara", slug: "elara-lip-vitiligo-camouflage", name: "Lip Vitiligo Camouflage", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-lips", full_description: "Precision restorative pigmentation designed to blend stable depigmented lip patches seamlessly with the surrounding natural lip tone.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lip-correction.jpg", display_order: 8 }),

  // Permanent Eyeliner
  makeItemTreatment({ id: "tr-elara-waterline-liner", brand_key: "elara", slug: "elara-waterline-eyeliner", name: "Waterline Eyeliner", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-eyeliner", badge: "Flagship & Best-Selling", full_description: "A refined eyeliner enhancement designed to define the waterline and create a beautifully enhanced eye appearance.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-waterline.jpg", is_featured: true, display_order: 8 }),
  makeItemTreatment({ id: "tr-elara-classic-liner", brand_key: "elara", slug: "elara-classic-eyeliner", name: "Classic Eyeliner", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-eyeliner", full_description: "A timeless eyeliner enhancement for a naturally defined look.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-eyeliner-modern.jpg", display_order: 9 }),
  makeItemTreatment({ id: "tr-elara-short-wing-liner", brand_key: "elara", slug: "elara-short-wing-eyeliner", name: "Short Wing Eyeliner", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-eyeliner", full_description: "A subtle wing extension for a softly lifted and defined appearance.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-short-wing.jpg", display_order: 10 }),
  makeItemTreatment({ id: "tr-elara-long-wing-liner", brand_key: "elara", slug: "elara-long-wing-eyeliner", name: "Long Wing Eyeliner", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-eyeliner", full_description: "A more pronounced wing for clients who prefer a bolder, elongated eyeliner style.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-long-wing.jpg", display_order: 11 }),
  makeItemTreatment({ id: "tr-elara-powder-liner", brand_key: "elara", slug: "elara-powder-eyeliner", name: "Powder Eyeliner", category_id: "cat-elara-pmu", subcategory_id: "sub-elara-eyeliner", full_description: "A soft, diffused eyeliner effect that creates a beautifully shaded and blended finish.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-powder-liner.jpg", display_order: 12 }),

  // SMP Male & Female
  makeItemTreatment({
    id: "tr-elara-smp-male",
    brand_key: "elara",
    slug: "elara-male-smp",
    name: "Male Scalp Micropigmentation",
    category_id: "cat-elara-smp",
    subcategory_id: "sub-elara-smp-male",
    full_description: "Customised hairline, crown and buzz-cut density pigmentation tailored for male scalp characteristics.",
    benefits: ["Hairline Enhancement.", "Receding Hairline Camouflage.", "Crown Density Enhancement.", "Hair Loss Camouflage.", "Buzz-Cut Effect."],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-smp-male.jpg",
    display_order: 13,
  }),
  makeItemTreatment({
    id: "tr-elara-smp-female",
    brand_key: "elara",
    slug: "elara-female-smp",
    name: "Female Scalp Micropigmentation",
    category_id: "cat-elara-smp",
    subcategory_id: "sub-elara-smp-female",
    full_description: "Refined density camouflage focused on parting lines, crown areas, and reduced scalp visibility.",
    benefits: ["Diffuse Hair Thinning Camouflage.", "Parting Line Density Enhancement.", "Crown Thinning Camouflage.", "Scalp Visibility Reduction.", "Hair Density Appearance Enhancement."],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-smp-female.jpg",
    display_order: 14,
  }),

  // Vitiligo & Skin Camouflage
  makeItemTreatment({
    id: "tr-elara-vitiligo-camou",
    brand_key: "elara",
    slug: "elara-vitiligo-camouflage",
    name: "Vitiligo Camouflage",
    category_id: "cat-elara-camouflage",
    subcategory_id: "sub-elara-camou-vitiligo",
    full_description: "Individualised camouflage options for suitable, stable and professionally assessed areas.",
    benefits: ["Localised Vitiligo Camouflage.", "Peripheral Area Camouflage.", "Facial Vitiligo Camouflage.", "Lip Area Camouflage.", "Selected Body Area Camouflage."],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-vitiligo.jpg",
    display_order: 15,
  }),
  makeItemTreatment({
    id: "tr-elara-scar-camou",
    brand_key: "elara",
    slug: "elara-scar-camouflage",
    name: "Scar Camouflage",
    category_id: "cat-elara-camouflage",
    subcategory_id: "sub-elara-camou-scars",
    full_description: "A specialised cosmetic pigmentation approach designed to improve the visual appearance of suitable scars by blending their colour with the surrounding skin.",
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-paramedical-modern.jpg",
    display_order: 16,
  }),
  makeItemTreatment({
    id: "tr-elara-stretch-camou",
    brand_key: "elara",
    slug: "elara-stretch-mark-camouflage",
    name: "Stretch Mark Camouflage",
    category_id: "cat-elara-camouflage",
    subcategory_id: "sub-elara-camou-scars",
    full_description: "A specialised camouflage procedure designed to improve the visual appearance of suitable stretch marks through individualised pigment selection and application.",
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-stretch.jpg",
    display_order: 17,
  }),

  // Brow Beauty & Enhancement
  makeItemTreatment({ id: "tr-elara-brow-tinting", brand_key: "elara", slug: "elara-eyebrow-tinting", name: "Eyebrow Tinting", category_id: "cat-elara-brows", subcategory_id: null, full_description: "A colour-enhancement treatment designed to improve brow definition and create a more prominent appearance.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-brow-tint.jpg", display_order: 18 }),
  makeItemTreatment({ id: "tr-elara-brow-lamination", brand_key: "elara", slug: "elara-brow-lamination", name: "Brow Lamination", category_id: "cat-elara-brows", subcategory_id: null, full_description: "A brow styling treatment designed to create a fuller, more structured and lifted appearance.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-brow-lamination.jpg", display_order: 19 }),

  // Lash Services
  makeItemTreatment({ id: "tr-elara-lash-classic", brand_key: "elara", slug: "elara-classic-eyelash-extensions", name: "Classic Eyelash Extensions", category_id: "cat-elara-lashes", subcategory_id: null, full_description: "Customised individual lash extensions tailored to natural eye shape for soft, clean lengthening.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-classic.jpg", display_order: 20 }),
  makeItemTreatment({ id: "tr-elara-lash-hybrid", brand_key: "elara", slug: "elara-hybrid-lash-extensions", name: "Hybrid Lash Extensions", category_id: "cat-elara-lashes", subcategory_id: null, full_description: "A textured blend of classic and volume fans crafted for balanced wispy fullness.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-hybrid.jpg", display_order: 21 }),
  makeItemTreatment({ id: "tr-elara-lash-volume", brand_key: "elara", slug: "elara-volume-lash-extensions", name: "Volume Lash Extensions", category_id: "cat-elara-lashes", subcategory_id: null, full_description: "Customised dimensional lash fans designed for plush eye framing and lift.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-volume.jpg", display_order: 22 }),
  makeItemTreatment({ id: "tr-elara-lash-lift", brand_key: "elara", slug: "elara-lash-lift", name: "Lash Lift", category_id: "cat-elara-lashes", subcategory_id: null, full_description: "Natural lash curl and elevation tailored to your eyelid architecture.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-lift.jpg", display_order: 23 }),
  makeItemTreatment({ id: "tr-elara-lash-tinting", brand_key: "elara", slug: "elara-lash-tinting", name: "Lash Tinting", category_id: "cat-elara-lashes", subcategory_id: null, full_description: "Deep pigment tinting for naturally darker, more visible upper and lower lashes.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-tint.jpg", display_order: 24 }),
  makeItemTreatment({ id: "tr-elara-lash-removal", brand_key: "elara", slug: "elara-lash-removal-maintenance", name: "Lash Removal and Maintenance", category_id: "cat-elara-lashes", subcategory_id: null, full_description: "Gentle removal, infills, and conditioning care supporting healthy natural lash retention.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-lash-removal.jpg", display_order: 25 }),

  // Nail Studio
  makeItemTreatment({ id: "tr-elara-nail-manicure", brand_key: "elara", slug: "elara-classic-manicure", name: "Classic Manicure", category_id: "cat-elara-nails", subcategory_id: null, full_description: "Detailed cuticle refinement, nail shaping, buffing and nourishing finish.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-manicure-modern.jpg", display_order: 26 }),
  makeItemTreatment({ id: "tr-elara-nail-gel", brand_key: "elara", slug: "elara-gel-polish", name: "Gel Polish Application", category_id: "cat-elara-nails", subcategory_id: null, full_description: "Gloss-rich UV cured colour application for chip-resistant elegance.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-gel-polish.jpg", display_order: 27 }),
  makeItemTreatment({ id: "tr-elara-nail-extensions", brand_key: "elara", slug: "elara-nail-extensions", name: "Nail Extensions", category_id: "cat-elara-nails", subcategory_id: null, full_description: "Precision sculpted extensions balanced cleanly to nail anatomy.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-nail-extensions.jpg", display_order: 28 }),
  makeItemTreatment({ id: "tr-elara-nail-refills", brand_key: "elara", slug: "elara-nail-refills", name: "Nail Refills and Maintenance", category_id: "cat-elara-nails", subcategory_id: null, full_description: "Structured infills and structural maintenance to extend extension wear safely.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-nail-refill.jpg", display_order: 29 }),
  makeItemTreatment({ id: "tr-elara-nail-french", brand_key: "elara", slug: "elara-french-nails", name: "French Nails", category_id: "cat-elara-nails", subcategory_id: null, full_description: "Crisp bespoke micro-French and classic French smile-line detailing.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-french-nails-modern.jpg", display_order: 30 }),
  makeItemTreatment({ id: "tr-elara-nail-art", brand_key: "elara", slug: "elara-nail-art", name: "Nail Art and Custom Designs", category_id: "cat-elara-nails", subcategory_id: null, full_description: "Bespoke hand-painted accents, metallic detailing and editorial bridal artistry.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-nail-art-modern.jpg", display_order: 31 }),
  makeItemTreatment({ id: "tr-elara-nail-removal", brand_key: "elara", slug: "elara-nail-removal-care", name: "Nail Removal and Nail Care", category_id: "cat-elara-nails", subcategory_id: null, full_description: "Careful soak-off removal paired with nail plate nourishment.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-nail-removal.jpg", display_order: 32 }),

  // Specialised Foot Care (clinic brochure imagery)
  makeItemTreatment({ id: "tr-elara-heel-regenesis", brand_key: "elara", slug: "elara-heel-regenesis-protocol", name: "Heel Regeneresis Protocol™", category_id: "cat-elara-handfoot", subcategory_id: "sub-elara-foot-care", badge: "Specialised Foot Care", full_description: "An intensive heel-repair treatment designed to address rough, dry, thickened and compromised heel skin. This specialised protocol focuses on exfoliation, skin conditioning, intensive hydration and restoration of smoother-looking heels.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/Heel-Regenesis-Protocol.jpg", is_trademarked: true, display_order: 33 }),
  makeItemTreatment({ id: "tr-elara-nail-matrix", brand_key: "elara", slug: "elara-nail-matrix-restore", name: "Nail Matrix Restore Therapy™", category_id: "cat-elara-handfoot", subcategory_id: "sub-elara-foot-care", badge: "Specialised Foot Care", full_description: "A specialised nail bed and cuticle care treatment designed to support the appearance and maintenance of healthy-looking nails and surrounding tissues. The protocol focuses on nail bed conditioning, cuticle care, surface maintenance and intensive nourishment.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/Nail-Matrix-Restore-Therapy.jpg", is_trademarked: true, display_order: 34 }),
  makeItemTreatment({ id: "tr-elara-soul-renewal", brand_key: "elara", slug: "elara-soul-renewal-protocol", name: "Soul Renewal Protocol™", category_id: "cat-elara-handfoot", subcategory_id: "sub-elara-foot-care", badge: "Specialised Foot Care", full_description: "A complete foot maintenance regimen designed to provide comprehensive foot care. This protocol incorporates professional foot cleansing, exfoliation, nail bed care, cuticle maintenance, heel conditioning and hydration for an overall refreshed and well-maintained appearance.", image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/clinic/Sole-Renewal-Protocol.jpg", is_trademarked: true, display_order: 35 }),

  // Specialised Hand Care
  makeItemTreatment({
    id: "tr-elara-hand-care-suite",
    brand_key: "elara",
    slug: "elara-specialised-hand-care",
    name: "Specialised Hand Care Protocols",
    category_id: "cat-elara-handfoot",
    subcategory_id: "sub-elara-hand-care",
    badge: "Hand & Cuticle Care",
    full_description: "Our hand-care approach combines professional nail maintenance with targeted conditioning and hydration for beautifully maintained hands.",
    benefits: ["Nail Bed Conditioning.", "Cuticle Restoration and Care.", "Nail Surface Maintenance.", "Intensive Hand Hydration.", "Professional Hand Exfoliation.", "Nail Nourishment and Conditioning."],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/services/elara-hand-care.jpg",
    display_order: 36,
  }),
];

// ===========================================================================
// MAP ACADEMY DEFAULTS
// ===========================================================================

export const DEFAULT_ACADEMY_SITE_SETTINGS: SiteSettingsRow = {
  id: "default-academy-site-settings",
  brand_key: "academy",
  setting_key: "academy",
  clinic_name: "MAP Academy",
  brand_tagline: "Masterstroke Advanced PMU Academy · Learn. Master. Transform.",
  footer_tagline:
    "Masterstroke Advanced PMU Academy — Where beauty meets science, precision meets artistry, and education creates professionals.",
  footer_note: "Empowering Artists Through Education, Expertise and Global Opportunities.",
  copyright_text: "© {YEAR} MAP Academy (Masterstroke Advanced PMU Academy)",
  phone: "+919380836369",
  phone_display: "+91 93808 36369",
  ivr_phone: "+919380836369",
  ivr_phone_display: "+91 93808 36369",
  whatsapp_number: "919380836369",
  whatsapp_url: "https://wa.me/919380836369",
  email: "enquiry@iaasnacademy.com",
  address: "Chennai, Tamil Nadu, India",
  address_short: "Chennai, Tamil Nadu, India",
  clinic_hours: "Mon–Sat · 10:00 AM – 6:30 PM",
  maps_url: "https://maps.google.com/?q=Chennai+Tamil+Nadu+India",
  maps_embed_url:
    "https://www.google.com/maps?q=Velachery+Chennai+Tamil+Nadu+India&output=embed",
  logo_url: "/images/branding/map-academy-logo.jpg",
  logo_alt: "MAP Academy — MasterStroke Advanced PMU Academy",
  about_logo_url: "/images/branding/map-academy-logo.jpg",
  chat_avatar_url: "/images/branding/map-academy-logo.jpg",
  header_cta_label: "Admissions",
  header_cta_phone: "+919380836369",
  social_links: [
    {
      platform: "instagram",
      label: "Academy Instagram",
      url: "https://www.instagram.com/mayon.aesthetic.centre?igsh=MW9xcDh3eHk5ZW9ybw==",
    },
  ],
  booking_categories: [
    "Fellowship in Cosmetic Science & Permanent Makeup (FCS & SPMU)",
    "Fellowship in Advanced Permanent Makeup (FAPMU)",
    "Fellowship in Permanent Makeup and Micropigmentation (FPMM)",
    "Professional Masterclasses",
    "Individual Workshops",
    "International Training & Brochure Enquiry",
  ],
  chat_widget_enabled: true,
  chat_intro_messages: [
    "Welcome to **MAP Academy** — Masterstroke Advanced PMU Academy!",
    "Ask about Fellowship Programmes, Masterclasses, Individual Workshops, or Course Brochures.",
    "Please type your **Phone Number***",
  ],
  enquiry_retention_days: 365,
  metadata: {
    secondary_emails: ["iaasnacademy@gmail.com", "admissions.iaasn@gmail.com"],
    brochure_url: "",
    upcoming_batches_note: "New fellowship and workshop batches open — contact admissions for curriculum, eligibility and fees.",
  },
  is_published: true,
  created_at: NOW,
  updated_at: NOW,
};

export const DEFAULT_ACADEMY_SECTIONS: Record<string, SectionWithItems> = {
  academy_hero: makeBrandSection({
    id: "sec-academy-hero",
    page_id: "map-academy",
    section_key: "academy_hero",
    eyebrow: "Masterstroke Advanced PMU Academy",
    title: "Learn. Master. Transform.",
    subtitle:
      "Where beauty meets science, precision meets artistry, and education creates professionals.",
    description:
      "MAP Academy is a specialised professional training institution focused on Permanent Makeup, advanced aesthetic techniques and professional skill development. We are committed to developing technically skilled, confident and industry-ready professionals through structured education, practical exposure and expert mentorship.",
    primary_cta_label: "Explore Our Programmes",
    primary_cta_href: "#academy-programmes",
    secondary_cta_label: "Register Now",
    secondary_cta_href: "#academy-admissions",
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/academy/academy-hero.jpg",
    image_alt: "Indian master educator demonstrating eyebrow calibration to PMU academy trainees",
    badges: ["Fellowships", "Masterclasses", "25+ Countries Network"],
    display_order: 1,
  }),
  academy_about: makeBrandSection({
    id: "sec-academy-about",
    page_id: "map-academy",
    section_key: "academy_about",
    eyebrow: "About MAP Academy",
    title: "Building the Next Generation of Beauty and Aesthetic Professionals.",
    body_paragraphs: [
      "MAP Academy (Masterstroke Advanced PMU Academy) is dedicated to delivering high-quality education in Permanent Makeup and advanced beauty techniques.",
      "Our training philosophy goes beyond teaching procedures. We focus on understanding skin, colour theory, facial aesthetics, pigment science, technique selection, client assessment, safety protocols and practical execution.",
      "Through structured learning pathways, hands-on training and individual mentorship, we help aspiring artists and practising professionals develop the knowledge and confidence required to establish themselves in the global beauty industry.",
      "Whether you are beginning your journey or looking to advance your existing skills, MAP Academy provides an educational environment designed to support your professional growth.",
    ],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-about-modern.webp",
    image_alt: "PMU practical skills lab at MAP Academy India",
    display_order: 2,
  }),
  academy_international: makeBrandSection(
    {
      id: "sec-academy-intl",
      page_id: "map-academy",
      section_key: "academy_international",
      eyebrow: "International Training Opportunities",
      title: "Taking Indian Talent to the Global Beauty Industry.",
      description:
        "At MAP Academy, we believe professional education should create opportunities beyond geographical boundaries. Through international training initiatives, professional collaborations, industry networking and exposure to global techniques, we aim to connect our students with the evolving international Permanent Makeup industry. Our professional network and industry connections extend across 25+ countries, creating opportunities for knowledge exchange, international exposure and professional development.",
      primary_cta_label: "Explore International Opportunities",
      primary_cta_href: "#academy-admissions",
      image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/academy/story-reception.jpg",
      image_alt: "Modern blue and marble reception lobby at MAP Academy India",
      badges: ["25+ Countries Network"],
      display_order: 3,
    },
    [
      makeItem({ id: "acad-intl-1", section_id: "sec-academy-intl", title: "International Masterclasses.", icon_name: "Globe", display_order: 1 }),
      makeItem({ id: "acad-intl-2", section_id: "sec-academy-intl", title: "Global PMU Training Opportunities.", icon_name: "Award", display_order: 2 }),
      makeItem({ id: "acad-intl-3", section_id: "sec-academy-intl", title: "Professional Networking and Industry Collaborations.", icon_name: "Users", display_order: 3 }),
      makeItem({ id: "acad-intl-4", section_id: "sec-academy-intl", title: "Exposure to International Techniques and Standards.", icon_name: "Sparkles", display_order: 4 }),
      makeItem({ id: "acad-intl-5", section_id: "sec-academy-intl", title: "Opportunities to Connect with Global PMU Professionals.", icon_name: "CheckCircle2", display_order: 5 }),
    ]
  ),
  academy_stories: makeBrandSection(
    {
      id: "sec-academy-stories",
      page_id: "map-academy",
      section_key: "academy_stories",
      eyebrow: "Student Achievements & Success Stories",
      title: "Every Successful Artist Begins with the Right Education.",
      description:
        "We take pride in the growth, achievements and professional journeys of our students. From their first practical session to becoming independent PMU artists, every milestone represents dedication, technical development and continuous learning.",
      primary_cta_label: "Explore Our Student Stories",
      primary_cta_href: "#academy-admissions",
      image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-stories.jpg",
      image_alt: "Indian PMU fellowship graduates celebrating certification at MAP Academy",
      display_order: 4,
    },
    [
      makeItem({ id: "acad-st-1", section_id: "sec-academy-stories", title: "Student Testimonials.", icon_name: "MessageCircle", display_order: 1 }),
      makeItem({ id: "acad-st-2", section_id: "sec-academy-stories", title: "Before-and-After Practical Work.", icon_name: "Image", display_order: 2 }),
      makeItem({ id: "acad-st-3", section_id: "sec-academy-stories", title: "Student Certifications and Achievements.", icon_name: "Award", display_order: 3 }),
      makeItem({ id: "acad-st-4", section_id: "sec-academy-stories", title: "Professional Success Stories.", icon_name: "Star", display_order: 4 }),
      makeItem({ id: "acad-st-5", section_id: "sec-academy-stories", title: "International Exposure and Participation.", icon_name: "Globe", display_order: 5 }),
      makeItem({ id: "acad-st-6", section_id: "sec-academy-stories", title: "Academy Events and Recognitions.", icon_name: "Sparkles", display_order: 6 }),
    ]
  ),
  academy_why_choose: makeBrandSection(
    {
      id: "sec-academy-why",
      page_id: "map-academy",
      section_key: "academy_why_choose",
      eyebrow: "Why Choose MAP Academy?",
      title: "Structured Science Meets Precision PMU Mentorship.",
      display_order: 5,
    },
    [
      makeItem({ id: "acad-why-1", section_id: "sec-academy-why", title: "Specialised Permanent Makeup Education.", icon_name: "Award", display_order: 1 }),
      makeItem({ id: "acad-why-2", section_id: "sec-academy-why", title: "Science-Oriented and Technique-Focused Curriculum.", icon_name: "HeartPulse", display_order: 2 }),
      makeItem({ id: "acad-why-3", section_id: "sec-academy-why", title: "Comprehensive Theoretical and Practical Learning.", icon_name: "BookOpen", display_order: 3 }),
      makeItem({ id: "acad-why-4", section_id: "sec-academy-why", title: "Expert Mentorship and Personalised Guidance.", icon_name: "UserCheck", display_order: 4 }),
      makeItem({ id: "acad-why-5", section_id: "sec-academy-why", title: "Advanced Training in Modern PMU Techniques.", icon_name: "Sparkles", display_order: 5 }),
      makeItem({ id: "acad-why-6", section_id: "sec-academy-why", title: "Professional Development and Industry Exposure.", icon_name: "TrendingUp", display_order: 6 }),
      makeItem({ id: "acad-why-7", section_id: "sec-academy-why", title: "International Networking Opportunities.", icon_name: "Globe", display_order: 7 }),
      makeItem({ id: "acad-why-8", section_id: "sec-academy-why", title: "Learning Pathways for Beginners and Experienced Artists.", icon_name: "GraduationCap", display_order: 8 }),
    ]
  ),
  academy_admissions: makeBrandSection(
    {
      id: "sec-academy-admissions",
      page_id: "map-academy",
      section_key: "academy_admissions",
      eyebrow: "Admissions & Enquiries",
      title: "Your Professional Journey Starts Here.",
      description:
        "Whether you are an aspiring PMU artist, a practising beauty professional or someone looking to build a career in the global Permanent Makeup industry, MAP Academy can help you take the next step. Our admissions team will guide you in selecting the right programme based on your background, experience and career goals.",
      primary_cta_label: "Apply for Admission",
      primary_cta_href: "#booking",
      secondary_cta_label: "Chat With Admissions Team",
      secondary_cta_href: "https://wa.me/919380836369",
      display_order: 6,
    },
    [
      makeItem({ id: "acad-adm-1", section_id: "sec-academy-admissions", title: "Choose your preferred programme.", display_order: 1 }),
      makeItem({ id: "acad-adm-2", section_id: "sec-academy-admissions", title: "Submit your enquiry.", display_order: 2 }),
      makeItem({ id: "acad-adm-3", section_id: "sec-academy-admissions", title: "Connect with our academic counsellor.", display_order: 3 }),
      makeItem({ id: "acad-adm-4", section_id: "sec-academy-admissions", title: "Understand the curriculum, eligibility and fees.", display_order: 4 }),
      makeItem({ id: "acad-adm-5", section_id: "sec-academy-admissions", title: "Confirm your admission and batch schedule.", display_order: 5 }),
    ]
  ),
};

export const DEFAULT_ACADEMY_CATEGORIES: TreatmentCategoryRow[] = [
  makeCat({
    id: "cat-acad-fellowship",
    brand_key: "academy",
    slug: "academy-fellowships",
    anchor_id: "academy-fellowships",
    name: "Fellowship Programmes",
    nav_label: "Fellowships",
    eyebrow: "Fellowship Programmes",
    title: "Professional Education. Advanced Expertise. Structured Learning.",
    description:
      "Programme eligibility, duration, curriculum and certification details will be communicated during admissions.",
    page_scope: "academy",
    icon_name: "GraduationCap",
    display_order: 20,
  }),
  makeCat({
    id: "cat-acad-masterclasses",
    brand_key: "academy",
    slug: "academy-masterclasses",
    anchor_id: "academy-masterclasses",
    name: "Professional Masterclasses",
    nav_label: "Masterclasses",
    eyebrow: "Professional Masterclasses",
    title: "Specialised Learning for Professionals Who Want to Move Ahead.",
    description:
      "Our masterclasses offer focused, intensive learning experiences combining theoretical understanding, technical demonstrations and practical learning.",
    page_scope: "academy",
    icon_name: "Award",
    display_order: 21,
  }),
  makeCat({
    id: "cat-acad-workshops",
    brand_key: "academy",
    slug: "academy-workshops",
    anchor_id: "academy-workshops",
    name: "Individual Workshops",
    nav_label: "Workshops",
    eyebrow: "Individual Workshops",
    title: "Focused Training. Personal Attention. Skill-Specific Learning.",
    description:
      "Each workshop is structured around the selected subject, learning objectives and practical requirements.",
    page_scope: "academy",
    icon_name: "Sparkles",
    display_order: 22,
  }),
];

export const DEFAULT_ACADEMY_SUBCATEGORIES: TreatmentSubcategoryRow[] = [
  makeSub("sub-acad-fellowship", "cat-acad-fellowship", "academy-fellowship-tracks", "Fellowship Tracks", "Structured comprehensive programmes in cosmetic science and advanced PMU.", 1),
  makeSub("sub-acad-masterclass", "cat-acad-masterclasses", "academy-masterclass-topics", "Masterclass Categories", "Intensive clinical masterclasses for working aesthetic professionals.", 1),
  makeSub("sub-acad-workshops", "cat-acad-workshops", "academy-workshop-audience", "Who Workshops Serve", "Tailored 1-on-1 or small-group technical mentorship tracks.", 1),
];

export const DEFAULT_ACADEMY_TREATMENTS: TreatmentRow[] = [
  makeItemTreatment({
    id: "tr-acad-fcs-spmu",
    brand_key: "academy",
    slug: "academy-fcs-spmu",
    name: "Fellowship in Cosmetic Science & Permanent Makeup (FCS & SPMU)",
    category_id: "cat-acad-fellowship",
    subcategory_id: "sub-acad-fellowship",
    badge: "Fellowship A",
    full_description: "A comprehensive programme integrating cosmetic science fundamentals with Permanent Makeup education.",
    benefits: [
      "Fundamentals of Cosmetic Science.",
      "Skin Anatomy and Physiology.",
      "Pigment Chemistry and Colour Theory.",
      "Facial Aesthetics and Design Principles.",
      "Permanent Makeup Techniques.",
      "Client Assessment and Consultation.",
      "Hygiene, Safety and Professional Practice.",
    ],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-paramedical-modern.jpg",
    is_featured: true,
    display_order: 1,
  }),
  makeItemTreatment({
    id: "tr-acad-fapmu",
    brand_key: "academy",
    slug: "academy-fapmu",
    name: "Fellowship in Advanced Permanent Makeup (FAPMU)",
    category_id: "cat-acad-fellowship",
    subcategory_id: "sub-acad-fellowship",
    badge: "Fellowship B",
    full_description: "An advanced learning programme for professionals seeking to refine their technical skills and expand their procedural expertise.",
    benefits: [
      "Advanced Eyebrow Techniques.",
      "Microblading and Nano-blading.",
      "Ombre and Powder Brows.",
      "Lip Blush and Lip Neutralisation.",
      "Advanced Pigment Selection.",
      "Colour Correction and Touch-up Strategies.",
      "Advanced Client Management.",
    ],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-masterclass.jpg",
    is_featured: true,
    display_order: 2,
  }),
  makeItemTreatment({
    id: "tr-acad-fpmm",
    brand_key: "academy",
    slug: "academy-fpmm",
    name: "Fellowship in Permanent Makeup and Micropigmentation (FPMM)",
    category_id: "cat-acad-fellowship",
    subcategory_id: "sub-acad-fellowship",
    badge: "Fellowship C",
    full_description:
      "A professional development pathway focused on advanced Permanent Makeup and micropigmentation knowledge, technical application and practical competency.",
    follow_up_description:
      "Programme eligibility, duration, curriculum and certification details will be communicated during admissions.",
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/vitiligo.jpg",
    display_order: 3,
  }),
  makeItemTreatment({
    id: "tr-acad-masterclasses",
    brand_key: "academy",
    slug: "academy-professional-masterclasses",
    name: "Intensive PMU Masterclasses",
    category_id: "cat-acad-masterclasses",
    subcategory_id: "sub-acad-masterclass",
    full_description:
      "Our masterclasses offer focused, intensive learning experiences designed to upgrade technical expertise and introduce advanced approaches to Permanent Makeup.",
    benefits: [
      "Advanced Eyebrow Techniques.",
      "Hyper-realistic Nano Brows.",
      "Microblading and Advanced Hairstrokes.",
      "Ombre Powder Brows.",
      "Lip Blush Techniques.",
      "Dark Lip Neutralisation.",
      "Advanced Pigmentology and Colour Correction.",
      "Scar Camouflage and Micropigmentation.",
    ],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/scar-camouflage.jpg",
    display_order: 4,
  }),
  makeItemTreatment({
    id: "tr-acad-workshops",
    brand_key: "academy",
    slug: "academy-individual-workshops",
    name: "Individual Skill Workshops",
    category_id: "cat-acad-workshops",
    subcategory_id: "sub-acad-workshops",
    full_description:
      "For professionals who prefer specialised training in a particular technique, we offer individual workshops with focused mentorship.",
    benefits: [
      "Beginners entering the PMU industry.",
      "Existing artists upgrading their skills.",
      "Professionals interested in learning new techniques.",
      "Artists seeking personalised technical guidance.",
    ],
    image_url: "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/stretch-mark.jpg",
    display_order: 5,
  }),
];

export const DEFAULT_ELARA_SEO: SeoSettingsRow = {
  id: "seo-mayon-elara",
  brand_key: "elara",
  page_id: "mayon-elara",
  route_path: "/mayon-elara",
  meta_title: "MayonElara | Nails. Brows. Lashes. & Signature PMU Studio Chennai",
  meta_description:
    "MayonElara — You are beauty, beautifully detailed. Feather Brows, Dark Lip Neutralisation, Waterline Eyeliner, Nail Studio, Lash Services & Specialised Hand & Foot Care at 100 Feet Road, Velachery, Chennai.",
  keywords: "MayonElara, Nails Brows Lashes Chennai, Feather Brows Velachery, Dark Lip Neutralisation, Nail Studio Velachery",
  canonical_url: "/mayon-elara",
  og_title: "MayonElara | Nails. Brows. Lashes.",
  og_description: "You are beauty, beautifully detailed. Permanent Makeup, Nails, Brows, Lashes & Restorative Care in Velachery, Chennai.",
  og_image_url: "/images/branding/mayon-elara-logo.jpg",
  allow_indexing: true,
  is_published: true,
  created_at: NOW,
  updated_at: NOW,
};

export const DEFAULT_ACADEMY_SEO: SeoSettingsRow = {
  id: "seo-map-academy",
  brand_key: "academy",
  page_id: "map-academy",
  route_path: "/map-academy",
  meta_title: "MAP Academy | Masterstroke Advanced PMU Academy Chennai",
  meta_description:
    "MAP Academy (Masterstroke Advanced PMU Academy) — Learn. Master. Transform. Fellowship Programmes (FCS & SPMU, FAPMU, FPMM), Professional Masterclasses & International PMU Training in Chennai.",
  keywords: "MAP Academy Chennai, Masterstroke Advanced PMU Academy, PMU Fellowship India, Permanent Makeup Course Chennai",
  canonical_url: "/map-academy",
  og_title: "MAP Academy | Masterstroke Advanced PMU Academy",
  og_description: "Learn. Master. Transform. Structured Permanent Makeup Fellowships, Masterclasses & Workshops in Chennai, India.",
  og_image_url: "/images/branding/map-academy-logo.jpg",
  allow_indexing: true,
  is_published: true,
  created_at: NOW,
  updated_at: NOW,
};
