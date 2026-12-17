import { redirect } from "next/navigation";
import { getActiveAdminBrand } from "@/lib/auth/admin-brand";

export default async function AdminContentIndexPage() {
  const brand = await getActiveAdminBrand();
  if (brand === "elara") redirect("/admin/content/mayon-elara");
  if (brand === "academy") redirect("/admin/content/map-academy");
  redirect("/admin/content/home");
}
