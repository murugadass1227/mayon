"use client";

import Image from "next/image";
import { FadeIn } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import {
  CarouselDots,
  CarouselNav,
  SectionHeader,
} from "@/components/website/SectionPrimitives";
import { useCarouselRail } from "@/hooks/useCarouselRail";
import type { SectionWithItems } from "@/config/defaults";
import type { TestimonialRow } from "@/types/database";

function RatingStars({ rating }: { rating: number }) {
  const safeRating = Math.min(5, Math.max(1, Math.round(rating)));
  return (
    <div
      className="flex items-center gap-1 text-[#C2A36B]"
      aria-label={`${safeRating} out of 5 star rating`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill={idx < safeRating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
        >
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection({
  section,
  testimonials,
}: {
  section: SectionWithItems;
  testimonials: TestimonialRow[];
}) {
  const { railRef, activeIndex, onPrev, onNext, scrollToIndex, pauseAutoplay, resumeAutoplay, railProps } =
    useCarouselRail(testimonials.length, { autoplayMs: 4800 });

  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#234638] section-space text-[#F8F5EF]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_18%_20%,rgba(194,163,107,0.18),transparent_52%),radial-gradient(circle_at_85%_82%,rgba(225,232,223,0.08),transparent_55%)]"
        aria-hidden
      />

      <div className="container-luxury relative">
        <FadeIn className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={section.eyebrow || "Voices of Trust"}
            title={section.title || "Loved by clients who value refined results."}
            tone="light"
            titleClassName="text-[#F8F5EF]"
          />
          <CarouselNav
            onPrev={onPrev}
            onNext={onNext}
            variant="dark"
            prevLabel="Previous testimonial"
            nextLabel="Next testimonial"
          />
        </FadeIn>

        <div
          ref={railRef}
          data-carousel-rail="testimonials"
          {...railProps}
          onMouseEnter={pauseAutoplay}
          onMouseLeave={() => {
            railProps.onMouseLeave();
            resumeAutoplay();
          }}
          className="no-scrollbar mt-5 min-w-0 w-full cursor-grab overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth active:cursor-grabbing sm:mt-8"
        >
          <div className="flex items-stretch gap-2.5 sm:gap-4">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="min-w-0 shrink-0 grow-0 snap-start basis-[80%] sm:basis-[66%] md:basis-[48%] lg:basis-[32.2%]"
              >
                <article className="flex h-full flex-col justify-between rounded-xl border border-[#F8F5EF]/18 bg-[#18382D]/65 p-3.5 shadow-[0_10px_24px_rgba(0,0,0,0.16)] backdrop-blur-sm transition-colors hover:border-[#C2A36B]/55 sm:rounded-2xl sm:p-6 sm:shadow-[0_12px_30px_rgba(0,0,0,0.16)]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <RatingStars rating={t.rating} />
                      {t.treatment_tag ? (
                        <ClinicBadge variant="outline" className="text-[9px] sm:text-[10px]">
                          {t.treatment_tag}
                        </ClinicBadge>
                      ) : null}
                    </div>
                    <blockquote className="mt-2.5 font-body text-[12px] leading-[1.58] text-[#F8F5EF]/90 sm:mt-4 sm:text-[14px] sm:leading-[1.72]">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-3 border-t border-[#C2A36B]/30 pt-2.5 sm:mt-5 sm:pt-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      {t.photo_url ? (
                        <div className="relative h-7 w-7 overflow-hidden rounded-full border border-[#C2A36B]/50 sm:h-9 sm:w-9">
                          <Image
                            src={t.photo_url}
                            alt={t.photo_alt || t.reviewer_name}
                            fill
                            sizes="36px"
                            className="object-cover"
                          />
                        </div>
                      ) : null}
                      <p className="font-heading text-[13px] font-semibold tracking-[0.02em] text-[#F8F5EF] sm:text-[15px]">
                        — {t.reviewer_name}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <CarouselDots
          count={testimonials.length}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
          variant="dark"
          label="Testimonials pagination"
        />
      </div>
    </section>
  );
}
