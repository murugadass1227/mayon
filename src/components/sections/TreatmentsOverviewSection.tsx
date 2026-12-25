"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FadeIn } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import {
  BookTreatmentButton,
  CarouselDots,
  CarouselNav,
  SectionHeader,
} from "@/components/website/SectionPrimitives";
import { TreatmentDetailModal } from "@/components/website/TreatmentDetailModal";
import { useCarouselRail } from "@/hooks/useCarouselRail";
import type { SectionWithItems } from "@/config/defaults";
import type { SiteSettingsRow, TreatmentRow } from "@/types/database";

export function TreatmentsOverviewSection({
  section,
  settings,
}: {
  section: SectionWithItems;
  settings: SiteSettingsRow;
}) {
  const items = section.items ?? [];
  const [selectedTreatment, setSelectedTreatment] = useState<{
    treatment: TreatmentRow;
    category: string;
  } | null>(null);
  const { railRef, activeIndex, onPrev, onNext, scrollToIndex, pauseAutoplay, resumeAutoplay, railProps } =
    useCarouselRail(items.length, { autoplayMs: 5500 });

  if (items.length === 0) return null;

  return (
    <section id="treatments" className="relative overflow-hidden bg-[#E1E8DF]/35 section-space">
      <div className="container-luxury relative">
        <FadeIn className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={section.eyebrow || "Treatments"}
            title={section.title || "A complete spectrum of refined aesthetic care."}
            description={section.description}
          />
          <CarouselNav
            onPrev={onPrev}
            onNext={onNext}
            prevLabel="Previous treatment"
            nextLabel="Next treatment"
          />
        </FadeIn>

        <div
          ref={railRef}
          data-carousel-rail="treatments"
          {...railProps}
          onMouseEnter={pauseAutoplay}
          onMouseLeave={() => {
            railProps.onMouseLeave();
            resumeAutoplay();
          }}
          className="no-scrollbar mt-5 min-w-0 w-full cursor-grab overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth active:cursor-grabbing sm:mt-8"
        >
          <div className="flex items-stretch gap-2.5 sm:gap-4">
            {items.map((item) => {
              const meta = (item.metadata ?? {}) as Record<string, string | undefined>;
              const categoryName = meta.category || item.title;
              const openItemModal = () =>
                setSelectedTreatment({
                  category: item.badge_text || "Signature Service",
                  treatment: {
                    id: item.id,
                    brand_key: "mayon",
                    slug: item.item_key || item.id,
                    name: item.title,
                    category_id: "",
                    subcategory_id: null,
                    short_description: item.subtitle || "",
                    full_description: item.description || item.subtitle || "",
                    follow_up_description: "",
                    image_url: item.image_url,
                    image_alt: item.image_alt || item.title,
                    gallery_images: [],
                    benefits: item.bullets ?? [],
                    badge: item.badge_text || "",
                    is_featured: false,
                    is_trademarked: false,
                    whatsapp_message: "",
                    display_order: item.display_order,
                    is_published: true,
                    created_at: "",
                    updated_at: "",
                  },
                });

              return (
                <article
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={openItemModal}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openItemModal();
                    }
                  }}
                  className="focus-luxury min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[78%] text-left sm:basis-[72%] lg:basis-[54%] xl:basis-[48%]"
                >
                  <div className="card-luxury card-luxury-hover group flex h-full flex-col overflow-hidden lg:grid lg:grid-cols-12">
                    <div className="relative aspect-[16/9] max-h-[145px] w-full overflow-hidden sm:aspect-[16/10] sm:max-h-none lg:col-span-5 lg:aspect-auto lg:min-h-[300px]">
                      <Image
                        src={item.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-modern.jpg"}
                        alt={item.image_alt || item.title}
                        fill
                        sizes="(max-width: 1024px) 90vw, 320px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(24,56,45,0.28),transparent_55%)]"
                        aria-hidden
                      />
                      {item.badge_text ? (
                        <div className="absolute left-2.5 top-2.5 z-[1] sm:left-3.5 sm:top-3.5">
                          <ClinicBadge variant="ivory">{item.badge_text}</ClinicBadge>
                        </div>
                      ) : null}
                    </div>

                    <div className="flex flex-col justify-center p-3 sm:p-6 lg:col-span-7">
                      {item.badge_text ? (
                        <p className="label-luxury text-[#4F6358]">{item.badge_text}</p>
                      ) : null}
                      <h3 className="mt-1 font-heading text-[15.5px] font-semibold tracking-[-0.02em] text-[#262724] sm:mt-1.5 sm:text-[23px]">
                        {item.title}
                      </h3>
                      {item.subtitle ? (
                        <p className="mt-0.5 font-heading text-[11.5px] italic leading-snug text-[#234638] sm:mt-1.5 sm:text-[14px]">
                          {item.subtitle}
                        </p>
                      ) : null}
                      {item.description ? (
                        <p className="mt-1.5 line-clamp-3 font-body text-[11.5px] leading-[1.52] text-[#6B7069] sm:mt-2.5 sm:line-clamp-none sm:text-[13.5px] sm:leading-[1.68]">
                          {item.description}
                        </p>
                      ) : null}

                      {item.bullets?.length > 0 ? (
                        <ul className="mt-2 space-y-0.5 sm:mt-3.5 sm:space-y-1.5">
                          {item.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-center gap-1.5 font-body text-[10.5px] text-[#262724]/85 sm:gap-2 sm:text-[12.5px]"
                            >
                              <span className="gold-dot" aria-hidden />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <div
                        className="mt-3 flex flex-col gap-1.5 sm:mt-5 sm:flex-row sm:flex-wrap sm:gap-2.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <BookTreatmentButton
                          treatment={categoryName}
                          whatsappUrl={settings.whatsapp_url}
                          clinicName={settings.clinic_name}
                        />
                        {item.link_href ? (
                          <Link
                            href={item.link_href}
                            className="btn-luxury btn-luxury-outline focus-luxury px-4 text-[10.5px] sm:px-5 sm:text-[12px]"
                          >
                            <span>{item.link_label || "Explore Treatments"}</span>
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <CarouselDots
          count={items.length}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
          label="Treatments carousel pagination"
        />
      </div>

      <TreatmentDetailModal
        treatment={selectedTreatment?.treatment ?? null}
        open={Boolean(selectedTreatment)}
        onOpenChange={(open) => {
          if (!open) setSelectedTreatment(null);
        }}
        brandKey="mayon"
        settings={settings}
        categoryLabel={selectedTreatment?.category}
      />
    </section>
  );
}
