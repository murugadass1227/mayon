"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory } from "@/lib/gallery-content";
import { LuxuryBadge, SectionHeader } from "./shared";

type GalleryImage = {
  src: string;
  category: string;
  categoryLabel: string;
};

async function fetchFolderImages(folder: string): Promise<string[]> {
  try {
    const res = await fetch(`/api/images?folder=${encodeURIComponent(folder)}`, { cache: "force-cache" });
    if (!res.ok) return [];
    const data = (await res.json()) as { images?: unknown };
    return Array.isArray(data.images) ? data.images.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

const tabClass =
  "focus-luxury shrink-0 rounded-full border px-4 py-2 font-body text-[11px] font-[500] uppercase tracking-[0.12em] transition-colors duration-300 sm:px-5 sm:text-[12px]";

function activeTabClass(active: boolean) {
  return active
    ? `${tabClass} border-[color:var(--color-forest)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)]`
    : `${tabClass} border-[#E8E2D6] bg-white/60 text-[color:var(--color-charcoal)]/75 hover:border-[color:var(--color-gold)]/50 hover:text-[color:var(--color-charcoal)]`;
}

function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2D2D2D]/80 p-4 backdrop-blur-sm sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
    >
      <button
        type="button"
        className="focus-luxury absolute right-4 top-4 z-[2] flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white transition-colors hover:bg-black/60 sm:right-8 sm:top-8"
        aria-label="Close preview"
        onClick={onClose}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
      <motion.div
        className="relative max-h-[90vh] max-w-[min(1100px,96vw)] overflow-hidden rounded-[6px] shadow-[0_32px_80px_rgba(0,0,0,0.35)]"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="max-h-[90vh] w-auto max-w-full object-contain" />
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeId, setActiveId] = useState("all");
  const [imagesByCategory, setImagesByCategory] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    let ignore = false;

    (async () => {
      setLoading(true);
      const entries = await Promise.all(
        GALLERY_CATEGORIES.map(async (cat) => {
          const images = await fetchFolderImages(cat.imageFolder);
          const list = images.length > 0 ? images : [cat.fallbackSrc];
          return [cat.id, list] as const;
        })
      );

      if (!ignore) {
        setImagesByCategory(Object.fromEntries(entries));
        setLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, []);

  const visibleImages = useMemo((): GalleryImage[] => {
    const categories: GalleryCategory[] =
      activeId === "all" ? GALLERY_CATEGORIES : GALLERY_CATEGORIES.filter((c) => c.id === activeId);

    return categories.flatMap((cat) =>
      (imagesByCategory[cat.id] ?? [cat.fallbackSrc]).map((src) => ({
        src,
        category: cat.id,
        categoryLabel: cat.label,
      }))
    );
  }, [activeId, imagesByCategory]);

  return (
    <section className="relative section-space overflow-hidden bg-[#F7F6F0]">
      <div className="section-ambient-gold opacity-40" aria-hidden />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader label="Gallery" title={GALLERY.title} description={GALLERY.description} />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10 -mx-1 overflow-x-auto px-1 pb-1">
            <div className="flex w-max min-w-full gap-2 sm:gap-2.5">
              <button
                type="button"
                className={activeTabClass(activeId === "all")}
                onClick={() => setActiveId("all")}
              >
                All
              </button>
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={activeTabClass(activeId === cat.id)}
                  onClick={() => setActiveId(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10">
            {loading ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[4/5] animate-pulse rounded-[6px] bg-[#E8E2D6]/60"
                    aria-hidden
                  />
                ))}
              </div>
            ) : visibleImages.length === 0 ? (
              <p className="font-body text-[15px] text-[color:var(--color-charcoal)]/70">
                No images available for this category yet.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
                {visibleImages.map((img) => (
                  <button
                    key={`${img.category}-${img.src}`}
                    type="button"
                    className="image-frame-luxury group relative aspect-[4/5] overflow-hidden rounded-[6px] bg-[#E8E2D6]/40 text-left"
                    onClick={() => setLightbox(img)}
                    aria-label={`View ${img.categoryLabel} image`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={`${img.categoryLabel} at Mayon Aesthetic Centre`}
                      className="h-full w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(45,74,62,0.35),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    {activeId === "all" ? (
                      <div className="absolute bottom-3 left-3 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <LuxuryBadge className="!bg-[#F7F6F0]/92 !text-[color:var(--color-charcoal)]">
                          {img.categoryLabel}
                        </LuxuryBadge>
                      </div>
                    ) : null}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox ? (
          <Lightbox
            src={lightbox.src}
            alt={`${lightbox.categoryLabel} at Mayon Aesthetic Centre`}
            onClose={closeLightbox}
          />
        ) : null}
      </AnimatePresence>
    </section>
  );
}
