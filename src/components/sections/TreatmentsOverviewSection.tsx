"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import {
  BookTreatmentButton,
  CarouselDots,
  CarouselNav,
  SectionHeader,
} from "@/components/website/SectionPrimitives";
import { useCarouselRail } from "@/hooks/useCarouselRail";
import type { SectionWithItems } from "@/config/defaults";
import type { SiteSettingsRow } from "@/types/database";

export function TreatmentsOverviewSection({
  section,
  settings,
}: {
  section: SectionWithItems;
  settings: SiteSettingsRow;
}) {
  const items = section.items ?? [];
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
          <div className="flex items-stretch gap-3 sm:gap-4">
            {items.map((item) => {
              const meta = (item.metadata ?? {}) as Record<string, string | undefined>;
              const categoryName = meta.category || item.title;

              return (
                <article
                  key={item.id}
                  className="min-w-0 shrink-0 grow-0 snap-start basis-[86%] sm:basis-[78%] lg:basis-[56%] xl:basis-[48%]"
                >
                  <div className="card-luxury card-luxury-hover group flex h-full flex-col overflow-hidden lg:grid lg:grid-cols-12">
                    <div className="relative aspect-[16/9] max-h-[175px] w-full overflow-hidden sm:aspect-[16/10] sm:max-h-none lg:col-span-5 lg:aspect-auto lg:min-h-[300px]">
                      <Image
                        src={item.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-indian.jpg"}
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
                        <div className="absolute left-3 top-3 z-[1] sm:left-3.5 sm:top-3.5">
                          <ClinicBadge variant="ivory">{item.badge_text}</ClinicBadge>
                        </div>
                      ) : null}
                    </div>

                    <div className="flex flex-col justify-center p-4 sm:p-6 lg:col-span-7">
                      {item.badge_text ? (
                        <p className="label-luxury text-[#4F6358]">{item.badge_text}</p>
                      ) : null}
                      <h3 className="mt-1 font-heading text-[18px] font-semibold tracking-[-0.02em] text-[#262724] sm:mt-1.5 sm:text-[24px]">
                        {item.title}
                      </h3>
                      {item.subtitle ? (
                        <p className="mt-1 font-heading text-[13px] italic leading-snug text-[#234638] sm:mt-1.5 sm:text-[14.5px]">
                          {item.subtitle}
                        </p>
                      ) : null}
                      {item.description ? (
                        <p className="mt-2 font-body text-[12.5px] leading-[1.6] text-[#6B7069] sm:mt-2.5 sm:text-[13.5px] sm:leading-[1.68]">
                          {item.description}
                        </p>
                      ) : null}

                      {item.bullets?.length > 0 ? (
                        <ul className="mt-2.5 space-y-1 sm:mt-3.5 sm:space-y-1.5">
                          {item.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-center gap-2 font-body text-[11.5px] text-[#262724]/85 sm:text-[12.5px]"
                            >
                              <span className="gold-dot" aria-hidden />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:flex-wrap sm:gap-2.5">
                        <BookTreatmentButton
                          treatment={categoryName}
                          whatsappUrl={settings.whatsapp_url}
                          clinicName={settings.clinic_name}
                        />
                        {item.link_href ? (
                          <Link
                            href={item.link_href}
                            className="btn-luxury btn-luxury-outline focus-luxury px-5 text-[12px]"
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
    </section>
  );
}
