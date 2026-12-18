import {
  getAcademySections,
  getPublishedFaqs,
  getPublishedTestimonials,
  getPublishedTreatmentsCatalogue,
  getSiteSettings,
} from "@/lib/queries/public";
import { AcademyExperience } from "@/components/brands/AcademyExperience";
import { getStory } from "@/lib/academy/queries";

export async function MapAcademyRouteView({
  storyOverride,
}: {
  storyOverride?: Awaited<ReturnType<typeof getStory>>;
} = {}) {
  const [settings, sections, catalogue, testimonials, faqs, story] = await Promise.all([
    getSiteSettings("academy"),
    getAcademySections(),
    getPublishedTreatmentsCatalogue("academy"),
    getPublishedTestimonials("academy"),
    getPublishedFaqs("academy"),
    storyOverride !== undefined ? Promise.resolve(storyOverride) : getStory("published"),
  ]);

  return (
    <AcademyExperience
      story={story ?? undefined}
      settings={settings}
      sections={sections}
      categories={catalogue.categories}
      treatments={catalogue.treatments}
      testimonials={testimonials}
      faqs={faqs}
    />
  );
}
