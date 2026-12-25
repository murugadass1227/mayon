import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminAllImageSlots } from "@/lib/queries/admin";
import { ImageManagerClient } from "@/components/admin/ImageManagerClient";

export const dynamic = "force-dynamic";

export default async function AdminImagesPage() {
  const [activeBrand, slots] = await Promise.all([
    getActiveAdminBrand(),
    getAdminAllImageSlots(),
  ]);

  return <ImageManagerClient key={activeBrand} initialBrand={activeBrand} slots={slots} />;
}
