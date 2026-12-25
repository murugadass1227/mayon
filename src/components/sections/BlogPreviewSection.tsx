"use client";

import Image from "next/image";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { FadeIn } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import { AppIcon } from "@/components/icons/IconRegistry";
import { CarouselNav, SectionHeader } from "@/components/website/SectionPrimitives";
import { useCarouselRail } from "@/hooks/useCarouselRail";
import type { SectionWithItems } from "@/config/defaults";
import type { BlogPostRow } from "@/types/database";

export function BlogPreviewSection({
  section,
  posts,
}: {
  section: SectionWithItems;
  posts: BlogPostRow[];
}) {
  const [selectedPost, setSelectedPost] = useState<BlogPostRow | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    "All",
    ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean))),
  ];
  const visiblePosts =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  const { railRef, activeIndex, onPrev, onNext, scrollToIndex, railProps } =
    useCarouselRail(visiblePosts.length);

  if (posts.length === 0) return null;

  const currentSlide = Math.min(activeIndex + 1, visiblePosts.length);
  const progressPercent =
    visiblePosts.length <= 1 ? 100 : (currentSlide / visiblePosts.length) * 100;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (railRef.current) {
      railRef.current.scrollLeft = 0;
    }
    scrollToIndex(0);
  };

  return (
    <section id="blog" className="relative overflow-hidden bg-[#E1E8DF]/30 section-space">
      <div className="container-luxury relative">
        <FadeIn className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={section.eyebrow || "Blog"}
            title={section.title || "Guidance that feels calm and clinical."}
            description={section.description}
          />
          {visiblePosts.length > 1 ? (
            <CarouselNav
              onPrev={onPrev}
              onNext={onNext}
              prevLabel="Previous guide"
              nextLabel="Next guide"
            />
          ) : null}
        </FadeIn>

        {categories.length > 2 ? (
          <div
            className="no-scrollbar mt-4 flex touch-pan-x items-center gap-1.5 overflow-x-auto pb-1 sm:mt-6 sm:flex-wrap sm:gap-2"
            role="tablist"
            aria-label="Filter clinical guides by category"
          >
            {categories.map((cat) => {
              const selected = activeCategory === cat;
              const count =
                cat === "All"
                  ? posts.length
                  : posts.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(cat)}
                  className={
                    selected
                      ? "focus-luxury inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border border-[#234638] bg-[#234638] px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F8F5EF] shadow-xs transition-all sm:min-h-[38px] sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.12em]"
                      : "focus-luxury inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full border border-[#DDDCD5] bg-white px-3 py-1 font-body text-[10px] font-medium uppercase tracking-[0.1em] text-[#234638] transition-all hover:border-[#C2A36B] hover:bg-[#F8F5EF] sm:min-h-[38px] sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.12em]"
                  }
                >
                  <span>{cat}</span>
                  <span
                    className={
                      selected
                        ? "rounded-full bg-white/15 px-1.5 py-0.5 text-[9px] text-[#F8F5EF] sm:text-[10px]"
                        : "rounded-full bg-[#E1E8DF]/75 px-1.5 py-0.5 text-[9px] text-[#234638] sm:text-[10px]"
                    }
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Horizontal Snap-Scroll Rail — compact on mobile, tablet, and desktop */}
        <div
          ref={railRef}
          data-carousel-rail="blog"
          {...railProps}
          className="no-scrollbar mt-4 min-w-0 w-full cursor-grab overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth active:cursor-grabbing sm:mt-6"
        >
          <div className="flex items-stretch gap-3 sm:gap-4 lg:gap-5">
            {visiblePosts.map((post) => (
              <div
                key={post.id}
                className="min-w-0 shrink-0 grow-0 snap-start basis-[74%] sm:basis-[46%] lg:basis-[31.5%]"
              >
                <article className="card-luxury card-luxury-hover group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E1E8DF]">
                    <Image
                      src={
                        post.image_url ||
                        "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-modern.jpg"
                      }
                      alt={post.image_alt || post.title}
                      fill
                      sizes="(max-width: 640px) 74vw, (max-width: 1024px) 46vw, 31vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(24,56,45,0.28),transparent_55%)]"
                      aria-hidden
                    />
                    <div className="absolute left-2.5 top-2.5 z-[1] sm:left-3.5 sm:top-3.5">
                      <ClinicBadge
                        variant="ivory"
                        className="px-2 py-0.5 text-[8.5px] sm:px-3 sm:py-1 sm:text-[10.5px]"
                      >
                        {post.category}
                      </ClinicBadge>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                    <div>
                      <h3 className="line-clamp-2 font-heading text-[14.5px] font-semibold leading-snug tracking-[-0.015em] text-[#262724] sm:text-[18px] sm:tracking-[-0.02em]">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 font-body text-[11.5px] leading-[1.52] text-[#6B7069] sm:mt-2 sm:line-clamp-3 sm:text-[13.5px] sm:leading-[1.66]">
                        {post.summary}
                      </p>
                    </div>

                    {post.body_html ? (
                      <div className="mt-3 border-t border-[#DDDCD5] pt-2.5 sm:mt-4 sm:pt-3">
                        <button
                          type="button"
                          onClick={() => setSelectedPost(post)}
                          className="focus-luxury inline-flex min-h-[32px] items-center gap-1.5 font-body text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#234638] transition-colors hover:text-[#18382D] sm:min-h-[36px] sm:text-[11.5px] sm:tracking-[0.14em]"
                        >
                          <span>Read Guide</span>
                          <AppIcon name="ArrowRight" className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : null}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Sleek Progress Track + Counter (handles 3 or 18 guides cleanly with zero dot clutter) */}
        {visiblePosts.length > 1 ? (
          <div className="mt-3.5 flex items-center gap-3 sm:mt-5">
            <div
              className="relative h-1 flex-1 overflow-hidden rounded-full bg-[#234638]/12"
              aria-hidden
            >
              <div
                className="h-full rounded-full bg-[#234638] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex shrink-0 items-center gap-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#4F6358] sm:text-[11px]">
              <span className="tabular-nums text-[#234638]">
                {currentSlide} / {visiblePosts.length}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[#6B7069] sm:hidden">
                <span>Swipe</span>
                <AppIcon name="ArrowRight" className="h-3 w-3" />
              </span>
            </div>
          </div>
        ) : null}
      </div>

      {/* In-section Guidance Dialog (preserves no separate /blog public route rule) */}
      <Dialog.Root
        open={Boolean(selectedPost)}
        onOpenChange={(open) => {
          if (!open) setSelectedPost(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#18382D]/50 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[86vh] w-[min(94vw,640px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-[#F8F5EF] p-4 shadow-2xl focus:outline-none sm:p-8">
            {selectedPost ? (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <ClinicBadge variant="sage">{selectedPost.category}</ClinicBadge>
                    <Dialog.Title className="mt-2.5 font-heading text-[18px] font-semibold leading-tight text-[#262724] sm:mt-3 sm:text-[24px]">
                      {selectedPost.title}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close
                    aria-label="Close article preview"
                    className="focus-luxury inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DDDCD5] bg-white text-[#234638] hover:bg-[#E1E8DF] sm:h-10 sm:w-10"
                  >
                    <AppIcon name="X" className="h-4 w-4" />
                  </Dialog.Close>
                </div>

                {selectedPost.image_url ? (
                  <div className="relative mt-3.5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#DDDCD5] sm:mt-5">
                    <Image
                      src={selectedPost.image_url}
                      alt={selectedPost.image_alt || selectedPost.title}
                      fill
                      sizes="600px"
                      className="object-cover"
                    />
                  </div>
                ) : null}

                <Dialog.Description className="mt-3 font-body text-[12.5px] leading-relaxed text-[#6B7069] sm:mt-4 sm:text-[14.5px]">
                  {selectedPost.summary}
                </Dialog.Description>

                <div
                  className="prose-mayon mt-3 border-t border-[#DDDCD5] pt-3 font-body text-[12.5px] text-[#262724] sm:mt-4 sm:pt-4 sm:text-[14.5px]"
                  dangerouslySetInnerHTML={{ __html: selectedPost.body_html }}
                />

                <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-[#DDDCD5] pt-3 sm:mt-6 sm:gap-3 sm:pt-4">
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="btn-luxury btn-luxury-outline focus-luxury px-4 text-[11px] sm:px-5 sm:text-[12px]"
                    >
                      Close
                    </button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <a
                      href="#booking"
                      className="btn-luxury btn-luxury-primary focus-luxury px-4 text-[11px] sm:px-5 sm:text-[12px]"
                    >
                      Book Consultation
                    </a>
                  </Dialog.Close>
                </div>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
