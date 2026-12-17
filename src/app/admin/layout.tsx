import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth/admin";
import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getSiteSettings } from "@/lib/queries/public";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard | Mayon Aesthetic Centre",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [admin, activeBrand] = await Promise.all([requireAdminPage(), getActiveAdminBrand()]);
  const settings = await getSiteSettings(activeBrand);

  return (
    <AdminShell
      profile={admin.profile}
      clinicName={settings.clinic_name}
      logoUrl={settings.logo_url}
      activeBrand={activeBrand}
    >
      {children}
    </AdminShell>
  );
}
