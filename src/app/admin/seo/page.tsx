import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminSeoSettings } from "@/lib/queries/admin";
import { SeoManagerClient } from "@/components/admin/SeoManagerClient";

export default async function AdminSeoPage() {
  const activeBrand = await getActiveAdminBrand();
  const records = await getAdminSeoSettings(activeBrand);
  return <SeoManagerClient key={activeBrand} records={records} />;
}
