import {
  buildPageMetadata,
  getAcademySections,
  getPublishedFaqs,
  getPublishedTestimonials,
  getPublishedTreatmentsCatalogue,
  getSiteSettings,
} from "@/lib/queries/public";
import { AcademyExperience } from "@/components/brands/AcademyExperience";

export async function generateMetadata() {
  return buildPageMetadata("/map-academy", "academy");
}

export default async function MapAcademyPage() {
  const [settings, sections, catalogue, testimonials, faqs] = await Promise.all([
    getSiteSettings("academy"),
    getAcademySections(),
    getPublishedTreatmentsCatalogue("academy"),
    getPublishedTestimonials("academy"),
    getPublishedFaqs("academy"),
  ]);

  return (
    <AcademyExperience
      settings={settings}
      sections={sections}
      categories={catalogue.categories}
      treatments={catalogue.treatments}
      testimonials={testimonials}
      faqs={faqs}
    />
  );
}
