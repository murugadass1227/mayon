import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminFaqs } from "@/lib/queries/admin";
import { FaqsManagerClient } from "@/components/admin/FaqsManagerClient";

export default async function AdminFaqsPage() {
  const activeBrand = await getActiveAdminBrand();
  const faqs = await getAdminFaqs(activeBrand);
  return <FaqsManagerClient key={activeBrand} brandKey={activeBrand} faqs={faqs} />;
}
