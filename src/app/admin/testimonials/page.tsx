import { getActiveAdminBrand } from "@/lib/auth/admin-brand";
import { getAdminTestimonials } from "@/lib/queries/admin";
import { TestimonialsManagerClient } from "@/components/admin/TestimonialsManagerClient";

export default async function AdminTestimonialsPage() {
  const activeBrand = await getActiveAdminBrand();
  const testimonials = await getAdminTestimonials(activeBrand);
  return <TestimonialsManagerClient key={activeBrand} brandKey={activeBrand} testimonials={testimonials} />;
}
