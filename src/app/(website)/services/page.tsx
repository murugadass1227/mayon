import type { Metadata } from "next";
import { ServicesCatalogueSection } from "@/components/sections/ServicesCatalogueSection";
import {
  buildPageMetadata,
  getPublishedTreatmentsCatalogue,
  getServicesIntro,
  getSiteSettings,
} from "@/lib/queries/public";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/services");
}

export default async function ServicesPage() {
  const [intro, catalogue, settings] = await Promise.all([
    getServicesIntro(),
    getPublishedTreatmentsCatalogue("services"),
    getSiteSettings(),
  ]);

  return (
    <div className="pt-[72px] sm:pt-[78px]">
      <ServicesCatalogueSection
        intro={intro}
        categories={catalogue.categories}
        subcategories={catalogue.subcategories}
        treatments={catalogue.treatments}
        settings={settings}
      />
    </div>
  );
}
