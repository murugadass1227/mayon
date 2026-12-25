"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import { AppIcon } from "@/components/icons/IconRegistry";
import {
  BookTreatmentButton,
  SectionEyebrow,
  SectionHeader,
} from "@/components/website/SectionPrimitives";
import { TreatmentDetailModal } from "@/components/website/TreatmentDetailModal";
import type { SectionWithItems } from "@/config/defaults";
import type {
  SiteSettingsRow,
  TreatmentCategoryRow,
  TreatmentRow,
  TreatmentSubcategoryRow,
} from "@/types/database";
import { cn } from "@/lib/utils/cn";

function isVideoAsset(src: string) {
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(src);
}

const SAFE_IMAGE_ALIASES: Record<string, string> = {
  "/images/GFC + Derma Root Protocol.jpg": "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/gfc-derma-root.jpg",
  "/images/Face & Upper Lip.jpg": "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/face-upper-lip.jpg",
  "/images/Underarms & Bikini.jpg": "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/services/underarm-laser.jpg",
};

function TreatmentCard({
  treatment,
  settings,
  onSelect,
}: {
  treatment: TreatmentRow;
  settings: SiteSettingsRow;
  onSelect: (t: TreatmentRow) => void;
}) {
  const mediaSrc = SAFE_IMAGE_ALIASES[treatment.image_url] ?? treatment.image_url;
  const mediaAlt = treatment.image_alt || `${treatment.name} at ${settings.clinic_name}`;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(treatment)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(treatment);
        }
      }}
      className="card-luxury card-luxury-hover focus-luxury group flex h-full cursor-pointer flex-row overflow-hidden text-left"
    >
      {mediaSrc ? (
        <div className="relative min-h-[112px] w-[98px] shrink-0 overflow-hidden bg-[#E1E8DF] sm:w-[40%] sm:min-h-[230px]">
          {isVideoAsset(mediaSrc) ? (
            <video
              src={mediaSrc}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              aria-label={mediaAlt}
            />
          ) : (
            <Image
              src={mediaSrc}
              alt={mediaAlt}
              fill
              sizes="(max-width: 640px) 104px, (max-width: 1024px) 40vw, 320px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(24,56,45,0.2),transparent_55%)]"
            aria-hidden
          />
          {treatment.badge ? (
            <div className="absolute left-1.5 top-1.5 z-[1] hidden sm:left-3 sm:top-3 sm:block">
              <ClinicBadge variant="ivory">{treatment.badge}</ClinicBadge>
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <h4 className="font-heading text-[14px] font-semibold leading-snug tracking-[-0.015em] text-[#262724] sm:text-[20px] sm:tracking-[-0.02em]">
              {treatment.name}
            </h4>
            {treatment.badge ? (
              <ClinicBadge variant="sage" className={mediaSrc ? "sm:hidden" : undefined}>
                {treatment.badge}
              </ClinicBadge>
            ) : null}
          </div>
          <div className="divider-gold mt-1.5 max-w-[36px] sm:mt-3 sm:max-w-[44px]" aria-hidden />
          <p className="mt-1.5 line-clamp-3 font-body text-[11px] leading-[1.52] text-[#6B7069] sm:mt-3.5 sm:line-clamp-none sm:text-[14px] sm:leading-[1.76]">
            {treatment.full_description}
          </p>

          {treatment.benefits?.length > 0 ? (
            <ul className="mt-2 hidden space-y-1 border-t border-[#DDDCD5] pt-2 sm:mt-4 sm:block sm:space-y-1.5 sm:pt-3">
              {treatment.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 font-body text-[12px] text-[#262724]/85 sm:text-[13px]"
                >
                  <span className="gold-dot mt-1.5" aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div
          className="mt-2.5 flex flex-wrap items-center gap-3 sm:mt-5"
          onClick={(e) => e.stopPropagation()}
        >
          <BookTreatmentButton
            treatment={treatment.name}
            whatsappUrl={settings.whatsapp_url}
            clinicName={settings.clinic_name}
            customMessage={treatment.whatsapp_message}
          />
          <button
            type="button"
            onClick={() => onSelect(treatment)}
            className="focus-luxury inline-flex min-h-[30px] items-center gap-1 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4F6358] hover:text-[#234638] sm:text-[11px]"
          >
            <span>View Details</span>
            <AppIcon name="ArrowRight" className="h-3 w-3" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesCatalogueSection({
  intro,
  categories,
  subcategories,
  treatments,
  settings,
}: {
  intro: SectionWithItems;
  categories: TreatmentCategoryRow[];
  subcategories: TreatmentSubcategoryRow[];
  treatments: TreatmentRow[];
  settings: SiteSettingsRow;
}) {
  const [activeAnchor, setActiveAnchor] = useState(categories[0]?.anchor_id ?? "skin");
  const [selected, setSelected] = useState<{ treatment: TreatmentRow; category: string } | null>(null);

  useEffect(() => {
    const syncHash = () => {
      const raw = window.location.hash.replace("#", "");
      const normalized = raw === "hair" ? "hair-scalp" : raw;
      if (normalized && categories.some((c) => c.anchor_id === normalized)) {
        setActiveAnchor(normalized);
        const el = document.getElementById(normalized);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [categories]);

  useEffect(() => {
    const elements = categories
      .map((c) => document.getElementById(c.anchor_id))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveAnchor(visible[0].target.id);
        }
      },
      { rootMargin: "-145px 0px -45% 0px", threshold: [0, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  const onTabClick = (anchorId: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveAnchor(anchorId);
    window.history.replaceState(null, "", `/services#${anchorId}`);
    const el = document.getElementById(anchorId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Sticky Category Navigation */}
      <div className="sticky top-[60px] z-40 border-b border-[#DDDCD5] bg-[#F8F5EF]/95 backdrop-blur-md sm:top-[78px]">
        <div className="container-luxury">
          <nav
            aria-label="Service categories"
            className="no-scrollbar flex touch-pan-x items-center gap-1.5 overflow-x-auto overscroll-x-contain py-2 sm:gap-2 sm:py-3"
          >
            {categories.map((cat) => {
              const isActive = activeAnchor === cat.anchor_id;
              return (
                <a
                  key={cat.id}
                  href={`#${cat.anchor_id}`}
                  onClick={onTabClick(cat.anchor_id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "focus-luxury inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-body text-[10.5px] font-medium uppercase tracking-[0.1em] transition-colors sm:min-h-[44px] sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[12px] sm:tracking-[0.12em]",
                    isActive
                      ? "border-[#234638] bg-[#234638] text-[#F8F5EF]"
                      : "border-[#DDDCD5] bg-white text-[#6B7069] hover:border-[#234638]/40 hover:text-[#234638]"
                  )}
                >
                  <AppIcon name={cat.icon_name || "Sparkles"} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span>{cat.nav_label}</span>
                </a>
              );
            })}
            <Link
              href="/pmu"
              className="focus-luxury inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-full border border-[#C2A36B]/55 bg-[#C2A36B]/12 px-3 py-1 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#18382D] transition-colors hover:bg-[#C2A36B]/22 sm:min-h-[44px] sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[12px] sm:tracking-[0.12em]"
            >
              <AppIcon name="Award" className="h-3 w-3 text-[#967843] sm:h-3.5 sm:w-3.5" />
              <span>PMU</span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Main Catalogue */}
      <div className="bg-[#F8F5EF] section-space">
        <div className="container-luxury">
          <FadeIn immediate className="max-w-3xl">
            <SectionEyebrow tone="sage">{intro.eyebrow || "Our Services"}</SectionEyebrow>
            <h1 className="mt-2.5 font-heading text-[clamp(1.38rem,3vw+0.45rem,3.05rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#262724] sm:mt-3.5">
              {intro.title || "Dermatologist-led treatments, curated for you."}
            </h1>
            {intro.description ? (
              <p className="mt-2 font-body text-[12.5px] leading-[1.6] text-[#6B7069] sm:mt-4 sm:text-[15.5px] sm:leading-[1.8]">
                {intro.description}
              </p>
            ) : null}
          </FadeIn>

          <div className="mt-7 space-y-10 sm:mt-14 sm:space-y-20">
            {categories.map((cat) => {
              const catSubs = subcategories.filter((s) => s.category_id === cat.id);
              const catTreatments = treatments.filter((t) => t.category_id === cat.id);

              return (
                <section
                  key={cat.id}
                  id={cat.anchor_id}
                  className="scroll-mt-[126px] border-t border-[#DDDCD5] pt-7 first:border-t-0 first:pt-0 sm:scroll-mt-[150px] sm:pt-10"
                >
                  <FadeIn>
                    <SectionHeader
                      eyebrow={cat.eyebrow || cat.name}
                      title={cat.title || cat.name}
                      description={cat.description}
                      titleClassName="!text-[clamp(1.22rem,2vw+0.6rem,2.2rem)]"
                    />
                  </FadeIn>

                  <div className="mt-4 space-y-6 sm:mt-8 sm:space-y-10">
                    {catSubs.length > 0 ? (
                      catSubs.map((sub) => {
                        const subTreatments = catTreatments.filter(
                          (t) => t.subcategory_id === sub.id
                        );
                        if (subTreatments.length === 0) return null;

                        return (
                          <div key={sub.id}>
                            <h3 className="font-heading text-[16px] font-semibold tracking-[-0.015em] text-[#234638] sm:text-[22px]">
                              {sub.name}
                            </h3>
                            <StaggerContainer className="mt-3 grid grid-cols-1 gap-2.5 sm:mt-5 sm:gap-5 lg:grid-cols-2 lg:gap-6">
                              {subTreatments.map((treatment) => (
                                <StaggerItem key={treatment.id}>
                                  <TreatmentCard
                                    treatment={treatment}
                                    settings={settings}
                                    onSelect={(t) =>
                                      setSelected({ treatment: t, category: `${cat.name} · ${sub.name}` })
                                    }
                                  />
                                </StaggerItem>
                              ))}
                            </StaggerContainer>
                          </div>
                        );
                      })
                    ) : (
                      <StaggerContainer className="grid grid-cols-1 gap-2.5 sm:gap-5 lg:grid-cols-2 lg:gap-6">
                        {catTreatments.map((treatment) => (
                          <StaggerItem key={treatment.id}>
                            <TreatmentCard
                              treatment={treatment}
                              settings={settings}
                              onSelect={(t) => setSelected({ treatment: t, category: cat.name })}
                            />
                          </StaggerItem>
                        ))}
                      </StaggerContainer>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>

      <TreatmentDetailModal
        treatment={selected?.treatment ?? null}
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        brandKey="mayon"
        settings={settings}
        categoryLabel={selected?.category}
        imageAliasMap={SAFE_IMAGE_ALIASES}
      />
    </>
  );
}
