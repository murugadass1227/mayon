import { unstable_cache } from "next/cache";
import type { Metadata } from "next";
import { createPublicSupabaseClient } from "@/lib/supabase/server";
import { getSiteBaseUrl } from "@/lib/supabase/env";
import {
  DEFAULT_ABOUT_SECTION,
  DEFAULT_BLOG_POSTS,
  DEFAULT_CLINIC_VIDEOS,
  DEFAULT_FAQS,
  DEFAULT_HOME_SECTIONS,
  DEFAULT_NAVIGATION_ITEMS,
  DEFAULT_PMU_SECTIONS,
  DEFAULT_PRIVACY_SECTION,
  DEFAULT_SEO_BY_ROUTE,
  DEFAULT_SERVICES_INTRO,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_TREATMENTS,
  DEFAULT_TREATMENT_CATEGORIES,
  DEFAULT_TREATMENT_SUBCATEGORIES,
  type SectionWithItems,
} from "@/config/defaults";
import {
  DEFAULT_ACADEMY_CATEGORIES,
  DEFAULT_ACADEMY_SECTIONS,
  DEFAULT_ACADEMY_SEO,
  DEFAULT_ACADEMY_SITE_SETTINGS,
  DEFAULT_ACADEMY_SUBCATEGORIES,
  DEFAULT_ACADEMY_TREATMENTS,
  DEFAULT_ELARA_CATEGORIES,
  DEFAULT_ELARA_SECTIONS,
  DEFAULT_ELARA_SEO,
  DEFAULT_ELARA_SITE_SETTINGS,
  DEFAULT_ELARA_SUBCATEGORIES,
  DEFAULT_ELARA_TREATMENTS,
} from "@/config/brands";
import type {
  ApprovedPageSlug,
  BlogPostRow,
  BrandKey,
  ClinicVideoRow,
  FaqRow,
  NavigationItemRow,
  PageSectionItemRow,
  PageSectionRow,
  SeoSettingsRow,
  SiteSettingsRow,
  TestimonialRow,
  TreatmentCategoryRow,
  TreatmentRow,
  TreatmentSubcategoryRow,
} from "@/types/database";

export const CACHE_TAGS = {
  site: "mayon:site",
  navigation: "mayon:navigation",
  home: "mayon:home",
  about: "mayon:about",
  services: "mayon:services",
  pmu: "mayon:pmu",
  elara: "mayon:elara",
  academy: "mayon:academy",
  contact: "mayon:contact",
  privacy: "mayon:privacy",
  treatments: "mayon:treatments",
  videos: "mayon:videos",
  testimonials: "mayon:testimonials",
  blogs: "mayon:blogs",
  faqs: "mayon:faqs",
  seo: "mayon:seo",
} as const;

const SITE_FALLBACKS: Record<BrandKey, SiteSettingsRow> = {
  mayon: DEFAULT_SITE_SETTINGS,
  elara: DEFAULT_ELARA_SITE_SETTINGS,
  academy: DEFAULT_ACADEMY_SITE_SETTINGS,
};

export const getSiteSettings = unstable_cache(
  async (brandKey: BrandKey = "mayon"): Promise<SiteSettingsRow> => {
    const fallback = SITE_FALLBACKS[brandKey] ?? DEFAULT_SITE_SETTINGS;
    const supabase = createPublicSupabaseClient();
    if (!supabase) return fallback;

    try {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("brand_key", brandKey)
        .eq("is_published", true)
        .maybeSingle();

      if (error || !data) return fallback;
      return data;
    } catch {
      return fallback;
    }
  },
  ["public-site-settings"],
  { tags: [CACHE_TAGS.site], revalidate: 300 }
);

export async function getAllBrandSiteSettings(): Promise<Record<BrandKey, SiteSettingsRow>> {
  const [mayon, elara, academy] = await Promise.all([
    getSiteSettings("mayon"),
    getSiteSettings("elara"),
    getSiteSettings("academy"),
  ]);
  return { mayon, elara, academy };
}

export const getNavigationItems = unstable_cache(
  async (): Promise<NavigationItemRow[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_NAVIGATION_ITEMS;

    try {
      const { data, error } = await supabase
        .from("navigation_items")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error || !data || data.length === 0) return DEFAULT_NAVIGATION_ITEMS;
      return data;
    } catch {
      return DEFAULT_NAVIGATION_ITEMS;
    }
  },
  ["public-navigation-items"],
  { tags: [CACHE_TAGS.navigation, CACHE_TAGS.site], revalidate: 300 }
);

async function fetchPageSections(
  slug: ApprovedPageSlug,
  defaults: Record<string, SectionWithItems>
): Promise<Record<string, SectionWithItems>> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return defaults;

  try {
    const { data: page, error: pageErr } = await supabase
      .from("pages")
      .select("id")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (pageErr || !page) return defaults;

    const { data: sections, error: secErr } = await supabase
      .from("page_sections")
      .select("*")
      .eq("page_id", page.id)
      .eq("is_published", true)
      .eq("is_enabled", true)
      .order("display_order", { ascending: true });

    if (secErr || !sections || sections.length === 0) return defaults;

    const sectionIds = sections.map((s) => s.id);
    const { data: items } = await supabase
      .from("page_section_items")
      .select("*")
      .in("section_id", sectionIds)
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    const itemsBySection = new Map<string, PageSectionItemRow[]>();
    for (const item of items ?? []) {
      const list = itemsBySection.get(item.section_id) ?? [];
      list.push(item);
      itemsBySection.set(item.section_id, list);
    }

    const merged: Record<string, SectionWithItems> = { ...defaults };
    // Mark disabled sections cleanly: if a section exists in DB, replace default; if disabled/unpublished in DB, omit
    const { data: allDbKeys } = await supabase
      .from("page_sections")
      .select("section_key, is_enabled, is_published")
      .eq("page_id", page.id);

    const disabledKeys = new Set(
      (allDbKeys ?? [])
        .filter((s) => !s.is_enabled || !s.is_published)
        .map((s) => s.section_key)
    );

    for (const key of disabledKeys) {
      delete merged[key];
    }

    for (const sec of sections as PageSectionRow[]) {
      const dbItems = itemsBySection.get(sec.id) ?? [];
      merged[sec.section_key] = {
        ...sec,
        items: dbItems.length > 0 ? dbItems : (defaults[sec.section_key]?.items ?? []),
      };
    }

    return merged;
  } catch {
    return defaults;
  }
}

export const getHomeSections = unstable_cache(
  async () => fetchPageSections("home", DEFAULT_HOME_SECTIONS),
  ["public-home-sections"],
  { tags: [CACHE_TAGS.home], revalidate: 300 }
);

export const getAboutSection = unstable_cache(
  async (): Promise<SectionWithItems> => {
    const sections = await fetchPageSections("about", { about_main: DEFAULT_ABOUT_SECTION });
    return sections.about_main ?? DEFAULT_ABOUT_SECTION;
  },
  ["public-about-section"],
  { tags: [CACHE_TAGS.about], revalidate: 300 }
);

export const getServicesIntro = unstable_cache(
  async (): Promise<SectionWithItems> => {
    const sections = await fetchPageSections("services", { services_intro: DEFAULT_SERVICES_INTRO });
    return sections.services_intro ?? DEFAULT_SERVICES_INTRO;
  },
  ["public-services-intro"],
  { tags: [CACHE_TAGS.services], revalidate: 300 }
);

export const getPmuSections = unstable_cache(
  async () => fetchPageSections("pmu", DEFAULT_PMU_SECTIONS),
  ["public-pmu-sections"],
  { tags: [CACHE_TAGS.pmu], revalidate: 300 }
);

export const getElaraSections = unstable_cache(
  async () => fetchPageSections("mayon-elara", DEFAULT_ELARA_SECTIONS),
  ["public-elara-sections"],
  { tags: [CACHE_TAGS.elara], revalidate: 300 }
);

export const getAcademySections = unstable_cache(
  async () => fetchPageSections("map-academy", DEFAULT_ACADEMY_SECTIONS),
  ["public-academy-sections"],
  { tags: [CACHE_TAGS.academy], revalidate: 300 }
);

export const getContactBookingSection = unstable_cache(
  async (): Promise<SectionWithItems> => {
    const homeSections = await getHomeSections();
    const contactSections = await fetchPageSections("contact", {});
    return contactSections.contact_booking ?? homeSections.booking_section ?? DEFAULT_HOME_SECTIONS.booking_section!;
  },
  ["public-contact-section"],
  { tags: [CACHE_TAGS.contact, CACHE_TAGS.home], revalidate: 300 }
);

export const getPrivacySection = unstable_cache(
  async (): Promise<SectionWithItems> => {
    const sections = await fetchPageSections("privacy-policy", { privacy_main: DEFAULT_PRIVACY_SECTION });
    return sections.privacy_main ?? DEFAULT_PRIVACY_SECTION;
  },
  ["public-privacy-section"],
  { tags: [CACHE_TAGS.privacy], revalidate: 300 }
);

export type ServiceCatalogueData = {
  categories: TreatmentCategoryRow[];
  subcategories: TreatmentSubcategoryRow[];
  treatments: TreatmentRow[];
};

export const getPublishedTreatmentsCatalogue = unstable_cache(
  async (scope?: "services" | "pmu" | "elara" | "academy"): Promise<ServiceCatalogueData> => {
    const allCats = [
      ...DEFAULT_TREATMENT_CATEGORIES,
      ...DEFAULT_ELARA_CATEGORIES,
      ...DEFAULT_ACADEMY_CATEGORIES,
    ];
    const allSubs = [
      ...DEFAULT_TREATMENT_SUBCATEGORIES,
      ...DEFAULT_ELARA_SUBCATEGORIES,
      ...DEFAULT_ACADEMY_SUBCATEGORIES,
    ];
    const allTreats = [
      ...DEFAULT_TREATMENTS,
      ...DEFAULT_ELARA_TREATMENTS,
      ...DEFAULT_ACADEMY_TREATMENTS,
    ];
    const fallbackCats = scope ? allCats.filter((c) => c.page_scope === scope) : allCats;
    const fallbackCatIds = new Set(fallbackCats.map((c) => c.id));
    const fallbackSubs = allSubs.filter((s) => fallbackCatIds.has(s.category_id));
    const fallbackTreatments = allTreats.filter((t) => fallbackCatIds.has(t.category_id));

    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      return { categories: fallbackCats, subcategories: fallbackSubs, treatments: fallbackTreatments };
    }

    try {
      let catQuery = supabase
        .from("treatment_categories")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (scope) {
        catQuery = catQuery.eq("page_scope", scope);
      }

      const { data: categories, error: catErr } = await catQuery;
      if (catErr || !categories || categories.length === 0) {
        return { categories: fallbackCats, subcategories: fallbackSubs, treatments: fallbackTreatments };
      }

      const catIds = categories.map((c) => c.id);
      const [{ data: subcategories }, { data: treatments }] = await Promise.all([
        supabase
          .from("treatment_subcategories")
          .select("*")
          .in("category_id", catIds)
          .eq("is_published", true)
          .order("display_order", { ascending: true }),
        supabase
          .from("treatments")
          .select("*")
          .in("category_id", catIds)
          .eq("is_published", true)
          .order("display_order", { ascending: true }),
      ]);

      return {
        categories,
        subcategories: subcategories ?? [],
        treatments: treatments ?? [],
      };
    } catch {
      return { categories: fallbackCats, subcategories: fallbackSubs, treatments: fallbackTreatments };
    }
  },
  ["public-treatments-catalogue-v2"],
  {
    tags: [CACHE_TAGS.treatments, CACHE_TAGS.services, CACHE_TAGS.pmu, CACHE_TAGS.elara, CACHE_TAGS.academy],
    revalidate: 300,
  }
);

export const getPublishedClinicVideos = unstable_cache(
  async (): Promise<ClinicVideoRow[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_CLINIC_VIDEOS;

    try {
      const { data, error } = await supabase
        .from("clinic_videos")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error || !data || data.length === 0) return DEFAULT_CLINIC_VIDEOS;
      return data;
    } catch {
      return DEFAULT_CLINIC_VIDEOS;
    }
  },
  ["public-clinic-videos"],
  { tags: [CACHE_TAGS.videos, CACHE_TAGS.home], revalidate: 300 }
);

export const getPublishedTestimonials = unstable_cache(
  async (brandKey: BrandKey = "mayon"): Promise<TestimonialRow[]> => {
    const fallback = brandKey === "mayon" ? DEFAULT_TESTIMONIALS : [];
    const supabase = createPublicSupabaseClient();
    if (!supabase) return fallback;

    try {
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .eq("brand_key", brandKey)
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error) return fallback;
      if (!data || data.length === 0) return fallback;
      return data;
    } catch {
      return fallback;
    }
  },
  ["public-testimonials"],
  { tags: [CACHE_TAGS.testimonials, CACHE_TAGS.home, CACHE_TAGS.elara, CACHE_TAGS.academy], revalidate: 300 }
);

export const getPublishedBlogPosts = unstable_cache(
  async (): Promise<BlogPostRow[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return DEFAULT_BLOG_POSTS;

    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error || !data || data.length === 0) return DEFAULT_BLOG_POSTS;
      return data;
    } catch {
      return DEFAULT_BLOG_POSTS;
    }
  },
  ["public-blog-posts"],
  { tags: [CACHE_TAGS.blogs, CACHE_TAGS.home], revalidate: 300 }
);

export const getPublishedFaqs = unstable_cache(
  async (brandKey: BrandKey = "mayon"): Promise<FaqRow[]> => {
    const fallback = brandKey === "mayon" ? DEFAULT_FAQS : [];
    const supabase = createPublicSupabaseClient();
    if (!supabase) return fallback;

    try {
      const { data, error } = await supabase
        .from("faqs")
        .select("*")
        .eq("brand_key", brandKey)
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error) return fallback;
      if (!data || data.length === 0) return fallback;
      return data;
    } catch {
      return fallback;
    }
  },
  ["public-faqs"],
  { tags: [CACHE_TAGS.faqs, CACHE_TAGS.home, CACHE_TAGS.elara, CACHE_TAGS.academy], revalidate: 300 }
);

const ALL_DEFAULT_SEO: Record<string, SeoSettingsRow> = {
  ...DEFAULT_SEO_BY_ROUTE,
  "/mayon-elara": DEFAULT_ELARA_SEO,
  "/map-academy": DEFAULT_ACADEMY_SEO,
};

export const getSeoSettingsForRoute = unstable_cache(
  async (routePath: string): Promise<SeoSettingsRow> => {
    const fallback = ALL_DEFAULT_SEO[routePath] ?? DEFAULT_SEO_BY_ROUTE["/"]!;
    const supabase = createPublicSupabaseClient();
    if (!supabase) return fallback;

    try {
      const { data, error } = await supabase
        .from("seo_settings")
        .select("*")
        .eq("route_path", routePath)
        .eq("is_published", true)
        .maybeSingle();

      if (error || !data) return fallback;
      return data;
    } catch {
      return fallback;
    }
  },
  ["public-seo-settings"],
  { tags: [CACHE_TAGS.seo], revalidate: 300 }
);

export async function buildPageMetadata(routePath: string, brandKey: BrandKey = "mayon"): Promise<Metadata> {
  const [seo, settings] = await Promise.all([
    getSeoSettingsForRoute(routePath),
    getSiteSettings(brandKey),
  ]);
  const baseUrl = getSiteBaseUrl();
  const canonical = seo.canonical_url
    ? seo.canonical_url.startsWith("http")
      ? seo.canonical_url
      : `${baseUrl}${seo.canonical_url === "/" ? "" : seo.canonical_url}`
    : `${baseUrl}${routePath === "/" ? "" : routePath}`;

  const ogImage = seo.og_image_url
    ? seo.og_image_url.startsWith("http")
      ? seo.og_image_url
      : `${baseUrl}${seo.og_image_url}`
    : `${baseUrl}/images/logo.jpeg`;

  return {
    title: seo.meta_title,
    description: seo.meta_description,
    keywords: seo.keywords
      ? seo.keywords.split(",").map((k) => k.trim()).filter(Boolean)
      : undefined,
    alternates: {
      canonical,
    },
    robots: seo.allow_indexing
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title: seo.og_title || seo.meta_title,
      description: seo.og_description || seo.meta_description,
      url: canonical,
      siteName: settings.clinic_name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${settings.clinic_name} logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.og_title || seo.meta_title,
      description: seo.og_description || seo.meta_description,
      images: [ogImage],
    },
  };
}
