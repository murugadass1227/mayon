import { createAdminSupabaseClient } from "@/lib/supabase/server";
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
