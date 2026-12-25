import { BrandMain } from "@/components/website/BrandMain";
import { ChatWidget } from "@/components/website/ChatWidget";
import { EnquiryPopupModal } from "@/components/website/EnquiryPopupModal";
import { Footer } from "@/components/website/Footer";
import { Navbar } from "@/components/website/Navbar";
import {
  getAllBrandSiteSettings,
  getNavigationItems,
  getPublishedFaqs,
  getPublishedTreatmentsCatalogue,
} from "@/lib/queries/public";
import type { ConciergeContextPayload } from "@/lib/utils/chat-concierge";
import type { BrandKey } from "@/types/database";

export default async function WebsiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [
    settingsByBrand,
    navItems,
    mayonFaqs,
    elaraFaqs,
    academyFaqs,
    catalogue,
  ] = await Promise.all([
    getAllBrandSiteSettings(),
    getNavigationItems(),
    getPublishedFaqs("mayon"),
    getPublishedFaqs("elara"),
    getPublishedFaqs("academy"),
    getPublishedTreatmentsCatalogue(),
  ]);

  const toPayload = (
    brandKey: BrandKey,
    faqs: typeof mayonFaqs
  ): ConciergeContextPayload => ({
    faqs: faqs.slice(0, 8).map((f) => ({ question: f.question, answer: f.answer })),
    treatments: catalogue.treatments
      .filter((t) => t.brand_key === brandKey)
      .slice(0, 32)
      .map((t) => ({
        name: t.name,
        short_description: t.short_description,
        badge: t.badge,
        whatsapp_message: t.whatsapp_message,
      })),
  });

  const conciergeByBrand: Record<BrandKey, ConciergeContextPayload> = {
    mayon: toPayload("mayon", mayonFaqs),
    elara: toPayload("elara", elaraFaqs),
    academy: toPayload("academy", academyFaqs),
  };

  const headerNav = navItems.filter(
    (item) => item.brand_key === "mayon" && item.placement === "header"
  );
  const brandButtons = navItems.filter((item) => item.placement === "header_brand");
  const footerTreatmentNav = navItems.filter(
    (item) => item.brand_key === "mayon" && item.placement === "footer_treatment"
  );
  const footerClinicNav = navItems.filter(
    (item) => item.brand_key === "mayon" && item.placement === "footer_clinic"
  );

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#234638] focus:px-5 focus:py-2.5 focus:font-body focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:text-[#F8F5EF]"
      >
        Skip to content
      </a>

      <Navbar
        settings={settingsByBrand.mayon}
        settingsByBrand={settingsByBrand}
        navItems={headerNav}
        brandItems={brandButtons}
      />

      <BrandMain>{children}</BrandMain>

      <Footer
        settings={settingsByBrand.mayon}
        settingsByBrand={settingsByBrand}
        treatmentLinks={footerTreatmentNav}
        clinicLinks={footerClinicNav}
        allNavItems={navItems}
      />

      <ChatWidget
        settings={settingsByBrand.mayon}
        settingsByBrand={settingsByBrand}
        conciergeByBrand={conciergeByBrand}
      />

      <EnquiryPopupModal
        fallbackSettings={settingsByBrand.mayon}
        settingsByBrand={settingsByBrand}
      />
    </>
  );
}
