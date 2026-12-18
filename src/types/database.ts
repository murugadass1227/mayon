export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type BrandKey = "mayon" | "elara" | "academy";
export type EnquiryType = "appointment" | "admission" | "brochure" | "workshop" | "masterclass";
export type AdminRole = "super_admin" | "admin";
export type AppointmentStatus = "new" | "contacted" | "confirmed" | "completed" | "cancelled";
export type NavigationPlacement =
  | "header"
  | "header_brand"
  | "footer_treatment"
  | "footer_clinic"
  | "mobile_extra";
export type ApprovedPageSlug =
  | "home"
  | "about"
  | "services"
  | "pmu"
  | "contact"
  | "privacy-policy"
  | "mayon-elara"
  | "map-academy";
export type MediaBucket =
  | "branding"
  | "hero-images"
  | "treatment-images"
  | "clinic-videos"
  | "blog-images"
  | "general-media"
  | "private-drafts";

export type SocialLinkItem = {
  platform: "instagram" | "youtube" | "facebook" | "x" | "google_maps";
  label: string;
  url: string;
};

export type ProfileRow = {
  id: string;
  email: string;
  full_name: string;
  role: AdminRole;
  is_active: boolean;
  avatar_url: string | null;
  last_sign_in_at: string | null;
  created_at: string;
  updated_at: string;
};

export type SiteSettingsRow = {
  id: string;
  brand_key: BrandKey;
  setting_key: string;
  clinic_name: string;
  brand_tagline: string;
  footer_tagline: string;
  footer_note: string;
  copyright_text: string;
  phone: string;
  phone_display: string;
  ivr_phone: string;
  ivr_phone_display: string;
  whatsapp_number: string;
  whatsapp_url: string;
  email: string;
  address: string;
  address_short: string;
  clinic_hours: string;
  maps_url: string;
  maps_embed_url: string;
  logo_url: string;
  logo_alt: string;
  about_logo_url: string;
  chat_avatar_url: string;
  header_cta_label: string;
  header_cta_phone: string;
  social_links: SocialLinkItem[];
  booking_categories: string[];
  chat_widget_enabled: boolean;
  chat_intro_messages: string[];
  enquiry_retention_days: number;
  metadata: Record<string, Json>;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type NavigationItemRow = {
  id: string;
  brand_key: BrandKey;
  placement: NavigationPlacement;
  label: string;
  href: string;
  open_in_new_tab: boolean;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type PageRow = {
  id: string;
  brand_key: BrandKey;
  slug: ApprovedPageSlug;
  route_path:
    | "/"
    | "/about"
    | "/services"
    | "/pmu"
    | "/contact"
    | "/privacy-policy"
    | "/mayon-elara"
    | "/map-academy";
  title: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type PageSectionRow = {
  id: string;
  page_id: string;
  section_key: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  body_paragraphs: string[];
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  image_url: string;
  image_alt: string;
  badges: string[];
  metadata: Record<string, Json>;
  draft_data: Record<string, Json> | null;
  display_order: number;
  is_published: boolean;
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
};

export type PageSectionItemRow = {
  id: string;
  section_id: string;
  item_key: string;
  title: string;
  subtitle: string;
  description: string;
  badge_text: string;
  icon_name: string;
  image_url: string;
  image_alt: string;
  link_label: string;
  link_href: string;
  bullets: string[];
  metadata: Record<string, Json>;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type TreatmentCategoryRow = {
  id: string;
  brand_key: BrandKey;
  slug: string;
  anchor_id: string;
  name: string;
  nav_label: string;
  eyebrow: string;
  title: string;
  description: string;
  page_scope: "services" | "pmu" | "elara" | "academy";
  icon_name: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type TreatmentSubcategoryRow = {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  description: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type TreatmentRow = {
  id: string;
  brand_key: BrandKey;
  slug: string;
  name: string;
  category_id: string;
  subcategory_id: string | null;
  short_description: string;
  full_description: string;
  follow_up_description: string;
  image_url: string;
  image_alt: string;
  gallery_images: string[];
  benefits: string[];
  badge: string;
  is_featured: boolean;
  is_trademarked: boolean;
  whatsapp_message: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type ClinicVideoRow = {
  id: string;
  brand_key: BrandKey;
  title: string;
  caption: string;
  video_url: string;
  poster_url: string;
  storage_path: string;
  poster_storage_path: string;
  mime_type: string;
  file_size_bytes: number | null;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type TestimonialRow = {
  id: string;
  brand_key: BrandKey;
  reviewer_name: string;
  quote: string;
  rating: number;
  treatment_tag: string;
  photo_url: string;
  photo_alt: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type BlogPostRow = {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  body_html: string;
  image_url: string;
  image_alt: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type FaqRow = {
  id: string;
  brand_key: BrandKey;
  question: string;
  answer: string;
  category: string;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type AppointmentEnquiryRow = {
  id: string;
  brand_key: BrandKey;
  enquiry_type: EnquiryType;
  reference_code: string;
  full_name: string;
  phone: string;
  email: string;
  preferred_date: string;
  preferred_time: string;
  treatment_category: string;
  treatment_id: string | null;
  notes: string;
  source_page: string;
  consent_accepted: boolean;
  whatsapp_opened: boolean;
  status: AppointmentStatus;
  admin_notes: string;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
};

export type AppointmentStatusHistoryRow = {
  id: string;
  enquiry_id: string;
  previous_status: AppointmentStatus | null;
  new_status: AppointmentStatus;
  note: string;
  changed_by: string | null;
  created_at: string;
};

export type MediaAssetRow = {
  id: string;
  brand_key: BrandKey;
  bucket: MediaBucket;
  storage_path: string;
  public_url: string;
  file_name: string;
  alt_text: string;
  mime_type: string;
  file_size_bytes: number;
  media_type: "image" | "video" | "document";
  width: number | null;
  height: number | null;
  is_public: boolean;
  uploaded_by: string | null;
  created_at: string;
  updated_at: string;
};

export type SeoSettingsRow = {
  id: string;
  brand_key: BrandKey;
  page_id: string;
  route_path: string;
  meta_title: string;
  meta_description: string;
  keywords: string;
  canonical_url: string;
  og_title: string;
  og_description: string;
  og_image_url: string;
  allow_indexing: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type AuditLogRow = {
  id: string;
  brand_key: BrandKey;
  actor_id: string | null;
  actor_email: string;
  action: string;
  entity_type: string;
  entity_id: string;
  summary: string;
  metadata: Record<string, Json>;
  created_at: string;
};

type TableDef<Row, Insert = Partial<Row>, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "12";
  };
  public: {
    Tables: {
      academy_3d_assets: TableDef<{
        id:string; asset_type:string; storage_path:string; filename:string;
        mime_type:string; file_size:number; alt_text:string; version:number;
        created_at:string; updated_at:string;
      }>;
      academy_animation_settings: TableDef<{
        id:string; state:string; experience_enabled:boolean; skip_story_enabled:boolean;
        desktop_quality_preset:string; mobile_quality_preset:string;
        desktop_scroll_duration:number; mobile_scroll_duration:number;
        fallback_mode:string; ctas:Record<string,Json>; created_at:string; updated_at:string;
      }>;
      academy_story_scenes: TableDef<{
        id:string; settings_id:string; scene_order:number; slug:string; title:string; description:string;
        progress_start:number; progress_end:number; model_asset_id:string|null; poster_asset_id:string|null;
        fallback_video_asset_id:string|null; configuration:Json; is_published:boolean;
        created_at:string; updated_at:string;
      }>;
      profiles: TableDef<ProfileRow>;
      site_settings: TableDef<SiteSettingsRow>;
      navigation_items: TableDef<NavigationItemRow>;
      pages: TableDef<PageRow>;
      page_sections: TableDef<PageSectionRow>;
      page_section_items: TableDef<PageSectionItemRow>;
      treatment_categories: TableDef<TreatmentCategoryRow>;
      treatment_subcategories: TableDef<TreatmentSubcategoryRow>;
      treatments: TableDef<TreatmentRow>;
      clinic_videos: TableDef<ClinicVideoRow>;
      testimonials: TableDef<TestimonialRow>;
      blog_posts: TableDef<BlogPostRow>;
      faqs: TableDef<FaqRow>;
      appointment_enquiries: TableDef<AppointmentEnquiryRow>;
      appointment_status_history: TableDef<AppointmentStatusHistoryRow>;
      media_assets: TableDef<MediaAssetRow>;
      seo_settings: TableDef<SeoSettingsRow>;
      audit_logs: TableDef<AuditLogRow>;
    };
    Views: { [_ in never]: never };
    Functions: {
      create_appointment_enquiry: {
        Args: {
          p_full_name: string;
          p_phone: string;
          p_email: string;
          p_preferred_date: string;
          p_preferred_time: string;
          p_treatment_category: string;
          p_treatment_id: string | null;
          p_notes: string;
          p_source_page: string;
          p_consent_accepted: boolean;
          p_brand_key?: BrandKey;
          p_enquiry_type?: EnquiryType;
        };
        Returns: { id: string; reference_code: string; created_at: string }[];
      };
      update_appointment_status: {
        Args: {
          p_enquiry_id: string;
          p_new_status: AppointmentStatus;
          p_admin_notes?: string | null;
          p_history_note?: string;
          p_actor_id?: string | null;
        };
        Returns: AppointmentEnquiryRow;
      };
      save_academy_story: {
        Args: { actor:string; payload:Json; publish:boolean };
        Returns: string;
      };
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      is_super_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
