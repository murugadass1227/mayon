import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminMediaAssets } from "@/lib/queries/admin";
import { MediaLibraryClient } from "@/components/admin/MediaLibraryClient";

export default async function AdminMediaPage() {
  const activeBrand = await getActiveAdminBrand();
  // Load across all 3 brands so admins can easily reuse assets across Mayon, MayonElara & MAP Academy
  const assets = await getAdminMediaAssets();
  return <MediaLibraryClient key={activeBrand} brandKey={activeBrand} assets={assets} />;
}
