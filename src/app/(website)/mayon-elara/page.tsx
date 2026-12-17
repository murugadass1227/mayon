import {
  buildPageMetadata,
  getElaraSections,
  getPublishedFaqs,
  getPublishedTestimonials,
  getPublishedTreatmentsCatalogue,
  getSiteSettings,
} from "@/lib/queries/public";
import { ElaraExperience } from "@/components/brands/ElaraExperience";

export async function generateMetadata() {
  return buildPageMetadata("/mayon-elara", "elara");
}

export default async function MayonElaraPage() {
  const [settings, sections, catalogue, testimonials, faqs] = await Promise.all([
    getSiteSettings("elara"),
    getElaraSections(),
    getPublishedTreatmentsCatalogue("elara"),
    getPublishedTestimonials("elara"),
    getPublishedFaqs("elara"),
  ]);

  return (
    <ElaraExperience
      settings={settings}
      sections={sections}
      categories={catalogue.categories}
      subcategories={catalogue.subcategories}
      treatments={catalogue.treatments}
      testimonials={testimonials}
      faqs={faqs}
    />
  );
}
