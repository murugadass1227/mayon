import type { Metadata } from "next";
import { BookingSection } from "@/components/sections/BookingSection";
import { PmuExperienceSection } from "@/components/sections/PmuExperienceSection";
import {
  buildPageMetadata,
  getHomeSections,
  getPmuSections,
  getPublishedTreatmentsCatalogue,
  getSiteSettings,
} from "@/lib/queries/public";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/pmu");
}

export default async function PmuPage() {
  const [pmuSections, homeSections, catalogue, settings] = await Promise.all([
    getPmuSections(),
    getHomeSections(),
    getPublishedTreatmentsCatalogue("pmu"),
    getSiteSettings(),
  ]);

  const cosmeticCategoryIds = new Set(
    catalogue.categories.filter((c) => c.slug === "pmu-cosmetic").map((c) => c.id)
  );
  const paramedicalCategoryIds = new Set(
    catalogue.categories.filter((c) => c.slug === "pmu-paramedical").map((c) => c.id)
  );

  const cosmeticTreatments = catalogue.treatments.filter((t) =>
    cosmeticCategoryIds.has(t.category_id)
  );
  const paramedicalTreatments = catalogue.treatments.filter((t) =>
    paramedicalCategoryIds.has(t.category_id)
  );

  return (
    <div className="pt-[60px] sm:pt-[78px]">
      <PmuExperienceSection
        sections={pmuSections}
        cosmeticTreatments={cosmeticTreatments}
        paramedicalTreatments={paramedicalTreatments}
        settings={settings}
      />
      {homeSections.booking_section ? (
        <BookingSection
          section={homeSections.booking_section}
          settings={settings}
          sourcePage="/pmu"
        />
      ) : null}
    </div>
  );
}
