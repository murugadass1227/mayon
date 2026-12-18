import { notFound } from "next/navigation";
import { z } from "zod";
import {
  buildPageMetadata,
  getAcademySections,
  getPublishedFaqs,
  getPublishedTestimonials,
  getPublishedTreatmentsCatalogue,
  getSiteSettings,
} from "@/lib/queries/public";
import { AcademyExperience } from "@/components/brands/AcademyExperience";
import { getStory } from "@/lib/academy/queries";
import { requireAdminPage } from "@/lib/auth/admin";

export async function generateMetadata() {
  return buildPageMetadata("/map-academy", "academy");
}

export default async function MapAcademyPage({
  searchParams,
}: {
  searchParams: Promise<{ storyPreview?: string }>;
}) {
  const preview = (await searchParams).storyPreview;
  if (preview !== undefined) {
    await requireAdminPage();
    if (!z.string().uuid().safeParse(preview).success) {
      notFound();
    }
  }

  const [settings, sections, catalogue, testimonials, faqs, story] = await Promise.all([
    getSiteSettings("academy"),
    getAcademySections(),
    getPublishedTreatmentsCatalogue("academy"),
    getPublishedTestimonials("academy"),
    getPublishedFaqs("academy"),
    getStory(preview ? "draft" : "published", preview),
  ]);

  if (preview && !story) notFound();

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
