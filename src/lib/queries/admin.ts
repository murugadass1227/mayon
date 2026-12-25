import { createAdminSupabaseClient } from "@/lib/supabase/server";
import { getStory } from "@/lib/academy/queries";
import { assetUrl, defaults as DEFAULT_ACADEMY_STORY } from "@/lib/academy/story";
import type {
  AppointmentEnquiryRow,
  AppointmentStatusHistoryRow,
  ApprovedPageSlug,
  AuditLogRow,
  BlogPostRow,
  BrandKey,
  ClinicVideoRow,
  FaqRow,
  MediaAssetRow,
  MediaBucket,
  NavigationItemRow,
  PageRow,
  PageSectionItemRow,
  PageSectionRow,
  SeoSettingsRow,
  SiteSettingsRow,
  TestimonialRow,
  TreatmentCategoryRow,
  TreatmentRow,
  TreatmentSubcategoryRow,
} from "@/types/database";

export type DashboardAnalytics = {
  totalTreatments: number;
  publishedTreatments: number;
  totalEnquiries: number;
  newEnquiries: number;
  confirmedEnquiries: number;
  completedEnquiries: number;
  statusDistribution: { status: string; count: number }[];
  dailyTrends: { date: string; enquiries: number; confirmed: number }[];
  recentEnquiries: AppointmentEnquiryRow[];
  recentAuditLogs: AuditLogRow[];
};

export async function getAdminDashboardAnalytics(
  brandKey?: BrandKey
): Promise<DashboardAnalytics> {
  const admin = createAdminSupabaseClient();
  if (!admin) {
    return {
      totalTreatments: 0,
      publishedTreatments: 0,
      totalEnquiries: 0,
      newEnquiries: 0,
      confirmedEnquiries: 0,
      completedEnquiries: 0,
      statusDistribution: [],
      dailyTrends: [],
      recentEnquiries: [],
      recentAuditLogs: [],
    };
  }

  let tQuery = admin.from("treatments").select("id, is_published");
  let eQuery = admin
    .from("appointment_enquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  let lQuery = admin.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(8);

  if (brandKey) {
    tQuery = tQuery.eq("brand_key", brandKey);
    eQuery = eQuery.eq("brand_key", brandKey);
    lQuery = lQuery.eq("brand_key", brandKey);
  }

  const [treatmentsRes, enquiriesRes, logsRes] = await Promise.all([tQuery, eQuery, lQuery]);

  const treatments = treatmentsRes.data ?? [];
  const enquiries = enquiriesRes.data ?? [];

  const statusCounts = new Map<string, number>([
    ["new", 0],
    ["contacted", 0],
    ["confirmed", 0],
    ["completed", 0],
    ["cancelled", 0],
  ]);

  const trendMap = new Map<string, { enquiries: number; confirmed: number }>();

  for (const row of enquiries) {
    statusCounts.set(row.status, (statusCounts.get(row.status) ?? 0) + 1);
    const day = row.created_at.slice(0, 10);
    const existing = trendMap.get(day) ?? { enquiries: 0, confirmed: 0 };
    existing.enquiries += 1;
    if (row.status === "confirmed" || row.status === "completed") {
      existing.confirmed += 1;
    }
    trendMap.set(day, existing);
  }

  const dailyTrends = Array.from(trendMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([date, counts]) => ({ date, ...counts }));

  return {
    totalTreatments: treatments.length,
    publishedTreatments: treatments.filter((t) => t.is_published).length,
    totalEnquiries: enquiries.length,
    newEnquiries: statusCounts.get("new") ?? 0,
    confirmedEnquiries: statusCounts.get("confirmed") ?? 0,
    completedEnquiries: statusCounts.get("completed") ?? 0,
    statusDistribution: Array.from(statusCounts.entries()).map(([status, count]) => ({
      status,
      count,
    })),
    dailyTrends,
    recentEnquiries: enquiries.slice(0, 6),
    recentAuditLogs: logsRes.data ?? [],
  };
}

export async function getAdminSiteSettings(
  brandKey: BrandKey = "mayon"
): Promise<SiteSettingsRow | null> {
  const admin = createAdminSupabaseClient();
  if (!admin) return null;
  const { data } = await admin
    .from("site_settings")
    .select("*")
    .eq("brand_key", brandKey)
    .maybeSingle();
  return data;
}

export async function getAdminAllBrandSiteSettings(): Promise<Record<BrandKey, SiteSettingsRow | null>> {
  const admin = createAdminSupabaseClient();
  if (!admin) return { mayon: null, elara: null, academy: null };
  const { data } = await admin.from("site_settings").select("*");
  const map: Record<BrandKey, SiteSettingsRow | null> = { mayon: null, elara: null, academy: null };
  for (const row of data ?? []) {
    if (row.brand_key === "mayon" || row.brand_key === "elara" || row.brand_key === "academy") {
      map[row.brand_key] = row;
    }
  }
  return map;
}

export async function getAdminNavigationItems(brandKey?: BrandKey): Promise<NavigationItemRow[]> {
  const admin = createAdminSupabaseClient();
  if (!admin) return [];
  let q = admin
    .from("navigation_items")
    .select("*")
    .order("placement", { ascending: true })
    .order("display_order", { ascending: true });
  if (brandKey) {
    q = q.eq("brand_key", brandKey);
  }
  const { data } = await q;
  return data ?? [];
}

export async function getAdminPageWithSections(slug: ApprovedPageSlug): Promise<{
  page: PageRow | null;
  sections: Array<PageSectionRow & { items: PageSectionItemRow[] }>;
}> {
  const admin = createAdminSupabaseClient();
  if (!admin) return { page: null, sections: [] };

  const { data: page } = await admin.from("pages").select("*").eq("slug", slug).maybeSingle();
  if (!page) return { page: null, sections: [] };

  const { data: sections } = await admin
    .from("page_sections")
    .select("*")
    .eq("page_id", page.id)
    .order("display_order", { ascending: true });

  const sectionIds = (sections ?? []).map((s) => s.id);
  const { data: items } = sectionIds.length
    ? await admin
        .from("page_section_items")
        .select("*")
        .in("section_id", sectionIds)
        .order("display_order", { ascending: true })
    : { data: [] };

  const itemMap = new Map<string, PageSectionItemRow[]>();
  for (const item of items ?? []) {
    const arr = itemMap.get(item.section_id) ?? [];
    arr.push(item);
    itemMap.set(item.section_id, arr);
  }

  return {
    page,
    sections: (sections ?? []).map((s) => ({
      ...s,
      items: itemMap.get(s.id) ?? [],
    })),
  };
}

export async function getAdminTreatmentsCatalogue(brandKey?: BrandKey): Promise<{
  categories: TreatmentCategoryRow[];
  subcategories: TreatmentSubcategoryRow[];
  treatments: TreatmentRow[];
}> {
  const admin = createAdminSupabaseClient();
  if (!admin) return { categories: [], subcategories: [], treatments: [] };

  let catQ = admin.from("treatment_categories").select("*").order("display_order", { ascending: true });
  const subQ = admin.from("treatment_subcategories").select("*").order("display_order", { ascending: true });
  let trQ = admin.from("treatments").select("*").order("display_order", { ascending: true });

  if (brandKey) {
    catQ = catQ.eq("brand_key", brandKey);
    trQ = trQ.eq("brand_key", brandKey);
  }

  const [cats, subs, treats] = await Promise.all([catQ, subQ, trQ]);
  const catIds = new Set((cats.data ?? []).map((c) => c.id));

  return {
    categories: cats.data ?? [],
    subcategories: brandKey ? (subs.data ?? []).filter((s) => catIds.has(s.category_id)) : (subs.data ?? []),
    treatments: treats.data ?? [],
  };
}

export async function getAdminVideos(brandKey?: BrandKey): Promise<ClinicVideoRow[]> {
  const admin = createAdminSupabaseClient();
  if (!admin) return [];
  let q = admin.from("clinic_videos").select("*").order("display_order", { ascending: true });
  if (brandKey) q = q.eq("brand_key", brandKey);
  const { data } = await q;
  return data ?? [];
}

export async function getAdminTestimonials(brandKey?: BrandKey): Promise<TestimonialRow[]> {
  const admin = createAdminSupabaseClient();
  if (!admin) return [];
  let q = admin.from("testimonials").select("*").order("display_order", { ascending: true });
  if (brandKey) q = q.eq("brand_key", brandKey);
  const { data } = await q;
  return data ?? [];
}

export async function getAdminBlogPosts(): Promise<BlogPostRow[]> {
  const admin = createAdminSupabaseClient();
  if (!admin) return [];
  const { data } = await admin
    .from("blog_posts")
    .select("*")
    .order("display_order", { ascending: true });
  return data ?? [];
}

export async function getAdminFaqs(brandKey?: BrandKey): Promise<FaqRow[]> {
  const admin = createAdminSupabaseClient();
  if (!admin) return [];
  let q = admin.from("faqs").select("*").order("display_order", { ascending: true });
  if (brandKey) q = q.eq("brand_key", brandKey);
  const { data } = await q;
  return data ?? [];
}

export async function getAdminAppointments(brandKey?: BrandKey): Promise<{
  enquiries: AppointmentEnquiryRow[];
  historyByEnquiry: Record<string, AppointmentStatusHistoryRow[]>;
}> {
  const admin = createAdminSupabaseClient();
  if (!admin) return { enquiries: [], historyByEnquiry: {} };

  let q = admin
    .from("appointment_enquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (brandKey) q = q.eq("brand_key", brandKey);

  const { data: enquiries } = await q;

  const ids = (enquiries ?? []).map((e) => e.id);
  const { data: history } = ids.length
    ? await admin
        .from("appointment_status_history")
        .select("*")
        .in("enquiry_id", ids)
        .order("created_at", { ascending: false })
    : { data: [] };

  const historyByEnquiry: Record<string, AppointmentStatusHistoryRow[]> = {};
  for (const h of history ?? []) {
    if (!historyByEnquiry[h.enquiry_id]) historyByEnquiry[h.enquiry_id] = [];
    historyByEnquiry[h.enquiry_id]!.push(h);
  }

  return { enquiries: enquiries ?? [], historyByEnquiry };
}

export async function getAdminMediaAssets(brandKey?: BrandKey): Promise<MediaAssetRow[]> {
  const admin = createAdminSupabaseClient();
  if (!admin) return [];
  let q = admin.from("media_assets").select("*").order("created_at", { ascending: false });
  if (brandKey) q = q.eq("brand_key", brandKey);
  const { data } = await q;
  return data ?? [];
}

export async function getAdminSeoSettings(brandKey?: BrandKey): Promise<SeoSettingsRow[]> {
  const admin = createAdminSupabaseClient();
  if (!admin) return [];
  let q = admin.from("seo_settings").select("*").order("route_path", { ascending: true });
  if (brandKey) q = q.eq("brand_key", brandKey);
  const { data } = await q;
  return data ?? [];
}

export type ImageSlotGroup =
  | "branding"
  | "sections"
  | "treatments"
  | "blogs"
  | "videos"
  | "testimonials"
  | "seo"
  | "academy_story";

export type ImageSlotItem = {
  id: string;
  slotKind:
    | "site_settings_logo"
    | "site_settings_about_logo"
    | "site_settings_chat_avatar"
    | "site_settings_meta"
    | "page_section"
    | "page_section_item"
    | "treatment"
    | "blog_post"
    | "seo_settings"
    | "testimonial"
    | "clinic_video_poster"
    | "academy_story_frame";
  entityId: string;
  brandKey: BrandKey;
  group: ImageSlotGroup;
  label: string;
  context: string;
  imageUrl: string;
  altText: string;
  bucket: MediaBucket;
  supportsAlt: boolean;
  allowClear: boolean;
  metaKey?: string;
  pageSlug?: string;
  helperNote?: string;
};

const VISUAL_SECTION_KEYS = new Set([
  "hero",
  "final_cta",
  "about_main",
  "pmu_hero",
  "elara_hero",
  "elara_about",
  "academy_hero",
  "academy_about",
  "academy_international",
  "academy_stories",
]);

export async function getAdminAllImageSlots(): Promise<ImageSlotItem[]> {
  const admin = createAdminSupabaseClient();
  if (!admin) return [];

  const [
    siteRes,
    pagesRes,
    sectionsRes,
    itemsRes,
    catsRes,
    subsRes,
    treatsRes,
    blogsRes,
    seoRes,
    testsRes,
    videosRes,
    academyStoryRes,
  ] = await Promise.all([
    admin.from("site_settings").select("*").order("brand_key", { ascending: true }),
    admin.from("pages").select("id, slug, title, brand_key, route_path"),
    admin.from("page_sections").select("*").order("display_order", { ascending: true }),
    admin.from("page_section_items").select("*").order("display_order", { ascending: true }),
    admin.from("treatment_categories").select("id, name, brand_key"),
    admin.from("treatment_subcategories").select("id, name"),
    admin.from("treatments").select("*").order("brand_key", { ascending: true }).order("display_order", { ascending: true }),
    admin.from("blog_posts").select("*").order("display_order", { ascending: true }),
    admin.from("seo_settings").select("*").order("route_path", { ascending: true }),
    admin.from("testimonials").select("*").order("brand_key", { ascending: true }).order("display_order", { ascending: true }),
    admin.from("clinic_videos").select("*").order("display_order", { ascending: true }),
    getStory("published").catch(() => null),
  ]);

  const slots: ImageSlotItem[] = [];

  // 1. Site Branding & Global Assets
  for (const s of siteRes.data ?? []) {
    const bk: BrandKey = s.brand_key === "elara" || s.brand_key === "academy" ? s.brand_key : "mayon";
    const brandName = bk === "elara" ? "MayonElara" : bk === "academy" ? "MAP Academy" : "Mayon Aesthetic Centre";
    const meta = (s.metadata ?? {}) as Record<string, unknown>;

    slots.push({
      id: `site-logo-${bk}`,
      slotKind: "site_settings_logo",
      entityId: s.id,
      brandKey: bk,
      group: "branding",
      label: `${brandName} Header Logo`,
      context: "Branding · Header & Navigation",
      imageUrl: s.logo_url,
      altText: s.logo_alt,
      bucket: "branding",
      supportsAlt: true,
      allowClear: false,
      helperNote: "Upload a transparent horizontal PNG/WebP for best results in the sticky header.",
    });

    slots.push({
      id: `site-logo-ivory-${bk}`,
      slotKind: "site_settings_meta",
      metaKey: "logo_ivory_url",
      entityId: s.id,
      brandKey: bk,
      group: "branding",
      label: `${brandName} Footer Logo (Light/Ivory)`,
      context: "Branding · Footer Dark Background",
      imageUrl: typeof meta.logo_ivory_url === "string" ? meta.logo_ivory_url : "",
      altText: s.logo_alt,
      bucket: "branding",
      supportsAlt: false,
      allowClear: true,
      helperNote: "Optional light/white logo shown on dark footer backgrounds. Leave blank to use the built-in ivory logo.",
    });

    slots.push({
      id: `site-about-logo-${bk}`,
      slotKind: "site_settings_about_logo",
      entityId: s.id,
      brandKey: bk,
      group: "branding",
      label: bk === "academy" ? "MAP Academy Hero Crest Emblem" : `${brandName} About Emblem`,
      context: "Branding · Emblem / Card Logo",
      imageUrl: s.about_logo_url,
      altText: s.clinic_name,
      bucket: "branding",
      supportsAlt: false,
      allowClear: true,
    });

    slots.push({
      id: `site-chat-avatar-${bk}`,
      slotKind: "site_settings_chat_avatar",
      entityId: s.id,
      brandKey: bk,
      group: "branding",
      label: `${brandName} Chat Widget Avatar`,
      context: "Branding · Floating WhatsApp Concierge",
      imageUrl: s.chat_avatar_url,
      altText: s.clinic_name,
      bucket: "branding",
      supportsAlt: false,
      allowClear: true,
    });

    if (bk === "elara") {
      slots.push({
        id: "elara-hand-foot-banner",
        slotKind: "site_settings_meta",
        metaKey: "hand_foot_banner_url",
        entityId: s.id,
        brandKey: "elara",
        group: "sections",
        label: "Hand & Foot Care Suite Banner",
        context: "MayonElara · Specialised Hand & Foot Care",
        imageUrl:
          typeof meta.hand_foot_banner_url === "string" && meta.hand_foot_banner_url
            ? meta.hand_foot_banner_url
            : "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/elara-hand-foot.jpg",
        altText: "Heel Regeneresis Protocol and specialised hand & foot restoration ritual suite",
        bucket: "treatment-images",
        supportsAlt: false,
        allowClear: true,
        helperNote: "Displayed beside the Specialised Hand & Foot Care heading on /mayon-elara.",
      });
    }
  }

  // 2. Page Sections (Heroes, About, Banners)
  const pageById = new Map((pagesRes.data ?? []).map((p) => [p.id, p]));
  const sectionById = new Map((sectionsRes.data ?? []).map((s) => [s.id, s]));

  for (const sec of sectionsRes.data ?? []) {
    if (!sec.image_url && !VISUAL_SECTION_KEYS.has(sec.section_key)) continue;
    const page = pageById.get(sec.page_id);
    const bk: BrandKey =
      page?.brand_key === "elara" || page?.brand_key === "academy" ? page.brand_key : "mayon";
    const sectionLabel = sec.section_key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

    slots.push({
      id: `section-${sec.id}`,
      slotKind: "page_section",
      entityId: sec.id,
      brandKey: bk,
      group: "sections",
      label: sec.title || sectionLabel,
      context: `${page?.title ?? "Page"} · ${sectionLabel}`,
      imageUrl: sec.image_url,
      altText: sec.image_alt,
      bucket: sec.section_key.includes("hero") ? "hero-images" : "general-media",
      supportsAlt: true,
      allowClear: true,
      pageSlug: page?.slug,
    });
  }

  // 3. Visual Page Section Items (e.g., Signature Services carousel on Home)
  for (const item of itemsRes.data ?? []) {
    const sec = sectionById.get(item.section_id);
    if (!sec) continue;
    if (!item.image_url && sec.section_key !== "treatments_overview") continue;
    const page = pageById.get(sec.page_id);
    const bk: BrandKey =
      page?.brand_key === "elara" || page?.brand_key === "academy" ? page.brand_key : "mayon";

    slots.push({
      id: `item-${item.id}`,
      slotKind: "page_section_item",
      entityId: item.id,
      brandKey: bk,
      group: "sections",
      label: item.title,
      context: `${page?.title ?? "Page"} · ${sec.section_key.replace(/_/g, " ")}`,
      imageUrl: item.image_url,
      altText: item.image_alt,
      bucket: "treatment-images",
      supportsAlt: true,
      allowClear: true,
      pageSlug: page?.slug,
    });
  }

  // 4. Treatments across Mayon, MayonElara, MAP Academy
  const catMap = new Map((catsRes.data ?? []).map((c) => [c.id, c]));
  const subMap = new Map((subsRes.data ?? []).map((s) => [s.id, s]));

  for (const t of treatsRes.data ?? []) {
    const bk: BrandKey = t.brand_key === "elara" || t.brand_key === "academy" ? t.brand_key : "mayon";
    const catName = catMap.get(t.category_id)?.name ?? "Service";
    const subName = t.subcategory_id ? subMap.get(t.subcategory_id)?.name : "";

    slots.push({
      id: `treatment-${t.id}`,
      slotKind: "treatment",
      entityId: t.id,
      brandKey: bk,
      group: "treatments",
      label: t.name,
      context: subName ? `${catName} · ${subName}` : catName,
      imageUrl: t.image_url,
      altText: t.image_alt,
      bucket: "treatment-images",
      supportsAlt: true,
      allowClear: true,
    });
  }

  // 5. Blog Preview Covers
  for (const b of blogsRes.data ?? []) {
    slots.push({
      id: `blog-${b.id}`,
      slotKind: "blog_post",
      entityId: b.id,
      brandKey: "mayon",
      group: "blogs",
      label: b.title,
      context: `Blog · ${b.category}`,
      imageUrl: b.image_url,
      altText: b.image_alt,
      bucket: "blog-images",
      supportsAlt: true,
      allowClear: true,
    });
  }

  // 6. Video Posters
  for (const v of videosRes.data ?? []) {
    const bk: BrandKey = v.brand_key === "elara" || v.brand_key === "academy" ? v.brand_key : "mayon";
    slots.push({
      id: `video-poster-${v.id}`,
      slotKind: "clinic_video_poster",
      entityId: v.id,
      brandKey: bk,
      group: "videos",
      label: `${v.title} (Poster)`,
      context: "Inside Mayon · Video Thumbnail",
      imageUrl: v.poster_url,
      altText: v.title,
      bucket: "clinic-videos",
      supportsAlt: false,
      allowClear: true,
    });
  }

  // 7. Testimonials Photos
  for (const tm of testsRes.data ?? []) {
    const bk: BrandKey = tm.brand_key === "elara" || tm.brand_key === "academy" ? tm.brand_key : "mayon";
    slots.push({
      id: `testimonial-${tm.id}`,
      slotKind: "testimonial",
      entityId: tm.id,
      brandKey: bk,
      group: "testimonials",
      label: tm.reviewer_name,
      context: `Testimonial · ${tm.treatment_tag || "Client Review"}`,
      imageUrl: tm.photo_url,
      altText: tm.photo_alt,
      bucket: "general-media",
      supportsAlt: true,
      allowClear: true,
    });
  }

  // 8. SEO / Open Graph Social Previews
  for (const seo of seoRes.data ?? []) {
    const bk: BrandKey = seo.brand_key === "elara" || seo.brand_key === "academy" ? seo.brand_key : "mayon";
    slots.push({
      id: `seo-${seo.id}`,
      slotKind: "seo_settings",
      entityId: seo.id,
      brandKey: bk,
      group: "seo",
      label: `${seo.route_path} Share Image`,
      context: `SEO / Open Graph · ${seo.route_path}`,
      imageUrl: seo.og_image_url,
      altText: seo.meta_title,
      bucket: "branding",
      supportsAlt: false,
      allowClear: true,
      helperNote: "Recommended size: 1200×630 px for WhatsApp, Facebook, and LinkedIn previews.",
    });
  }

  // 9. MAP Academy Story 5 Chapter Frames (managed via Story Editor)
  const storyToShow = academyStoryRes ?? DEFAULT_ACADEMY_STORY;
  storyToShow.scenes.forEach((scene, idx) => {
    slots.push({
      id: `academy-story-${scene.slug}`,
      slotKind: "academy_story_frame",
      entityId: scene.slug,
      brandKey: "academy",
      group: "academy_story",
      label: `Chapter ${idx + 1}: ${scene.title}`,
      context: "MAP Academy · Interactive Story Frame",
      imageUrl: assetUrl(scene, "poster") || "",
      altText: scene.title,
      bucket: "hero-images",
      supportsAlt: false,
      allowClear: false,
    });
  });

  return slots;
}
