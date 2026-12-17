import { notFound } from "next/navigation";
import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import {
  getAdminNavigationItems,
  getAdminPageWithSections,
  getAdminSiteSettings,
} from "@/lib/queries/admin";
import { DEFAULT_SITE_SETTINGS } from "@/config/defaults";
import { DEFAULT_ACADEMY_SITE_SETTINGS, DEFAULT_ELARA_SITE_SETTINGS } from "@/config/brands";
import { NavigationEditorClient } from "@/components/admin/NavigationEditorClient";
import { SectionEditorClient } from "@/components/admin/SectionEditorClient";
import type { ApprovedPageSlug } from "@/types/database";

const PAGE_SLUGS = new Set<ApprovedPageSlug>([
  "home",
  "about",
  "contact",
  "privacy-policy",
  "mayon-elara",
  "map-academy",
]);

export default async function AdminContentSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const [{ slug }, activeBrand] = await Promise.all([params, getActiveAdminBrand()]);

  if (slug === "header" || slug === "footer") {
    const [settings, navItems] = await Promise.all([
      getAdminSiteSettings(activeBrand),
      getAdminNavigationItems(),
    ]);

    const fallbackSettings =
      activeBrand === "elara"
        ? DEFAULT_ELARA_SITE_SETTINGS
        : activeBrand === "academy"
          ? DEFAULT_ACADEMY_SITE_SETTINGS
          : DEFAULT_SITE_SETTINGS;

    const scopedItems = navItems.filter(
      (i) => i.brand_key === activeBrand || (activeBrand === "mayon" && i.placement === "header_brand")
    );

    return (
      <NavigationEditorClient
        key={`${activeBrand}-${slug}`}
        mode={slug}
        brandKey={activeBrand}
        settings={settings ?? fallbackSettings}
        items={scopedItems}
      />
    );
  }

  if (!PAGE_SLUGS.has(slug as ApprovedPageSlug)) {
    notFound();
  }

  const pageSlug = slug as ApprovedPageSlug;
  const { page, sections } = await getAdminPageWithSections(pageSlug);

  const routeMap: Record<ApprovedPageSlug, string> = {
    home: "/",
    about: "/about",
    services: "/services",
    pmu: "/pmu",
    contact: "/contact",
    "privacy-policy": "/privacy-policy",
    "mayon-elara": "/mayon-elara",
    "map-academy": "/map-academy",
  };

  return (
    <SectionEditorClient
      pageSlug={pageSlug}
      pageTitle={page?.title ?? slug}
      routePath={page?.route_path ?? routeMap[pageSlug]}
      sections={sections}
    />
  );
}
