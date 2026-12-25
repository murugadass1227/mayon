"use client";

import Image from "next/image";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import { AppIcon } from "@/components/icons/IconRegistry";
import { SectionHeader } from "@/components/website/SectionPrimitives";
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

  if (posts.length === 0) return null;

  const categories = [
    "All",
    ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean))),
  ];
  const visiblePosts =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  return (
    <section id="blog" className="relative overflow-hidden bg-[#E1E8DF]/30 section-space">
      <div className="container-luxury relative">
        <FadeIn>
          <SectionHeader
            eyebrow={section.eyebrow || "Blog"}
            title={section.title || "Guidance that feels calm and clinical."}
            description={section.description}
          />
        </FadeIn>

        {categories.length > 2 ? (
          <div
            className="no-scrollbar mt-5 flex touch-pan-x items-center gap-2 overflow-x-auto pb-1 sm:mt-7 sm:flex-wrap"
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
                  onClick={() => setActiveCategory(cat)}
                  className={
                    selected
                      ? "focus-luxury inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-[#234638] bg-[#234638] px-4 py-1.5 font-body text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#F8F5EF] shadow-xs transition-all"
                      : "focus-luxury inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-[#DDDCD5] bg-white px-4 py-1.5 font-body text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#234638] transition-all hover:border-[#C2A36B] hover:bg-[#F8F5EF]"
                  }
                >
                  <span>{cat}</span>
                  <span
                    className={
                      selected
                        ? "rounded-full bg-white/15 px-1.5 py-0.5 text-[10px] text-[#F8F5EF]"
                        : "rounded-full bg-[#E1E8DF]/75 px-1.5 py-0.5 text-[10px] text-[#234638]"
                    }
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}

        <StaggerContainer
          key={activeCategory}
          className="mt-5 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {visiblePosts.map((post) => (
            <StaggerItem key={post.id}>
              <article className="card-luxury card-luxury-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E1E8DF] sm:aspect-[16/10]">
                  <Image
                    src={post.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/treatments-skin-indian.jpg"}
                    alt={post.image_alt || post.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 31vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(24,56,45,0.28),transparent_55%)]"
                    aria-hidden
                  />
                  <div className="absolute left-3 top-3 z-[1] sm:left-3.5 sm:top-3.5">
                    <ClinicBadge variant="ivory">{post.category}</ClinicBadge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div>
                    <h3 className="font-heading text-[16.5px] font-semibold leading-snug tracking-[-0.02em] text-[#262724] sm:text-[19px]">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 font-body text-[13px] leading-[1.62] text-[#6B7069] sm:mt-2.5 sm:text-[14px] sm:leading-[1.7]">
                      {post.summary}
                    </p>
                  </div>

                  {post.body_html ? (
                    <div className="mt-4 border-t border-[#DDDCD5] pt-3.5">
                      <button
                        type="button"
                        onClick={() => setSelectedPost(post)}
                        className="focus-luxury inline-flex min-h-[36px] items-center gap-1.5 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#234638] transition-colors hover:text-[#18382D]"
                      >
                        <span>Read Guide</span>
                        <AppIcon name="ArrowRight" className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : null}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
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
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[71] max-h-[85vh] w-[min(92vw,640px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#DDDCD5] bg-[#F8F5EF] p-6 shadow-2xl focus:outline-none sm:p-8">
            {selectedPost ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <ClinicBadge variant="sage">{selectedPost.category}</ClinicBadge>
                    <Dialog.Title className="mt-3 font-heading text-[24px] font-semibold leading-tight text-[#262724]">
                      {selectedPost.title}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close
                    aria-label="Close article preview"
                    className="focus-luxury inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DDDCD5] bg-white text-[#234638] hover:bg-[#E1E8DF]"
                  >
                    <AppIcon name="X" className="h-4 w-4" />
                  </Dialog.Close>
                </div>

                {selectedPost.image_url ? (
                  <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#DDDCD5]">
                    <Image
                      src={selectedPost.image_url}
                      alt={selectedPost.image_alt || selectedPost.title}
                      fill
                      sizes="600px"
                      className="object-cover"
                    />
                  </div>
                ) : null}

                <Dialog.Description className="mt-4 font-body text-[14.5px] leading-relaxed text-[#6B7069]">
                  {selectedPost.summary}
                </Dialog.Description>

                <div
                  className="prose-mayon mt-4 border-t border-[#DDDCD5] pt-4 font-body text-[14.5px] text-[#262724]"
                  dangerouslySetInnerHTML={{ __html: selectedPost.body_html }}
                />

                <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#DDDCD5] pt-4">
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="btn-luxury btn-luxury-outline focus-luxury px-5 text-[12px]"
                    >
                      Close
                    </button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <a
                      href="#booking"
                      className="btn-luxury btn-luxury-primary focus-luxury px-5 text-[12px]"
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
