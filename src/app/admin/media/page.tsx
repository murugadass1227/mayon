import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminMediaAssets } from "@/lib/queries/admin";
import { MediaLibraryClient } from "@/components/admin/MediaLibraryClient";

export default async function AdminMediaPage() {
  const activeBrand = await getActiveAdminBrand();
  const assets = await getAdminMediaAssets(activeBrand);
  return <MediaLibraryClient key={activeBrand} brandKey={activeBrand} assets={assets} />;
}
