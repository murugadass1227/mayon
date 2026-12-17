import { requireAdminPage } from "@/lib/auth/admin";
import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminSiteSettings } from "@/lib/queries/admin";
import { DEFAULT_SITE_SETTINGS } from "@/config/defaults";
import { DEFAULT_ACADEMY_SITE_SETTINGS, DEFAULT_ELARA_SITE_SETTINGS } from "@/config/brands";
import { SiteSettingsClient } from "@/components/admin/SiteSettingsClient";

export default async function AdminSettingsPage() {
  const [admin, activeBrand] = await Promise.all([requireAdminPage(), getActiveAdminBrand()]);
  const settings = await getAdminSiteSettings(activeBrand);

  const fallbackSettings =
    activeBrand === "elara"
      ? DEFAULT_ELARA_SITE_SETTINGS
      : activeBrand === "academy"
        ? DEFAULT_ACADEMY_SITE_SETTINGS
        : DEFAULT_SITE_SETTINGS;

  return (
    <SiteSettingsClient
      key={activeBrand}
      settings={settings ?? fallbackSettings}
      adminEmail={admin.email}
      adminRole={admin.profile.role}
    />
  );
}
