"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { TreatmentDetailModal } from "@/components/website/TreatmentDetailModal";
import { AppIcon, SiInstagram, SiWhatsapp } from "@/components/icons/IconRegistry";
import { useCarouselRail } from "@/hooks/useCarouselRail";
import { sanitizeUrl } from "@/lib/security/sanitize";
import { buildWhatsAppQuickBookMessage } from "@/lib/utils/whatsapp";
import type { SectionWithItems } from "@/config/defaults";
import type {
  FaqRow,
  SiteSettingsRow,
  TestimonialRow,
  TreatmentCategoryRow,
  TreatmentRow,
  TreatmentSubcategoryRow,
} from "@/types/database";
import { cn } from "@/lib/utils/cn";

type Props = {
  settings: SiteSettingsRow;
  sections: Record<string, SectionWithItems>;
  categories: TreatmentCategoryRow[];
  subcategories: TreatmentSubcategoryRow[];
  treatments: TreatmentRow[];
  testimonials: TestimonialRow[];
  faqs: FaqRow[];
};

const ELARA_NAV = [
  { id: "elara-pmu", label: "Signature PMU" },
  { id: "elara-smp", label: "SMP" },
  { id: "elara-camouflage", label: "Camouflage" },
  { id: "elara-brow-beauty", label: "Brows & Lashes" },
  { id: "elara-nails", label: "Nail Studio" },
  { id: "elara-hand-foot", label: "Hand & Foot Care" },
  { id: "elara-booking", label: "Book" },
];

const ELARA_PMU_KEYWORDS = [
  { label: "Eyebrows Microblading", subSlug: "elara-eyebrow-enhancement", targetId: "elara-sub-elara-eyebrow-enhancement" },
  { label: "Dark Lip Correction / Dark Lip Neutralization", subSlug: "elara-lip-enhancement", targetId: "elara-sub-elara-lip-enhancement" },
  { label: "Lip Blush", subSlug: "elara-lip-enhancement", targetId: "elara-sub-elara-lip-enhancement" },
  { label: "Permanent Eyeliner", subSlug: "elara-permanent-eyeliner", targetId: "elara-sub-elara-permanent-eyeliner" },
  { label: "Scalp Micro Pigmentation", subSlug: "", targetId: "elara-smp" },
  { label: "Camouflage", subSlug: "", targetId: "elara-camouflage" },
];

function ElaraServiceRail({
  itemCount,
  railName,
  tone = "light",
  children,
}: {
  itemCount: number;
  railName: string;
  tone?: "light" | "dark";
  children: React.ReactNode;
}) {
  const { railRef, activeIndex, onPrev, onNext, railProps } = useCarouselRail(itemCount);
  const currentSlide = Math.min(activeIndex + 1, Math.max(1, itemCount));
  const progressPercent = itemCount <= 1 ? 100 : (currentSlide / itemCount) * 100;
  const isDark = tone === "dark";

  return (
    <div className="relative">
      <div
        ref={railRef}
        data-carousel-rail={railName}
        {...railProps}
        className="no-scrollbar min-w-0 w-full cursor-grab overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth active:cursor-grabbing"
      >
        <div className="flex items-stretch gap-3 sm:gap-4">{children}</div>
      </div>

      {itemCount > 1 ? (
        <div className="mt-3 flex items-center gap-3 sm:mt-4">
          <div
            className={cn(
              "relative h-1 flex-1 overflow-hidden rounded-full",
              isDark ? "bg-white/15" : "bg-[#3A0642]/12"
            )}
            aria-hidden
          >
            <div
              className={cn(
                "h-full rounded-full transition-all duration-300",
                isDark ? "bg-[#C59B38]" : "bg-[#3A0642]"
              )}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div
            className={cn(
              "flex shrink-0 items-center gap-2 font-body text-[10px] font-semibold uppercase tracking-[0.1em] sm:text-[11px]",
              isDark ? "text-[#F9E3A1]" : "text-[#3A0642]"
            )}
          >
            <span className="tabular-nums">
              {currentSlide} / {itemCount}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-0.5 sm:hidden",
                isDark ? "text-white/70" : "text-[#6D5F70]"
              )}
            >
              <span>Swipe</span>
              <AppIcon name="ArrowRight" className="h-3 w-3" />
            </span>
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={onPrev}
                aria-label={`Previous ${railName} card`}
                className={cn(
                  "focus-luxury inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors",
                  isDark
                    ? "border-white/25 bg-white/10 text-white hover:border-[#C59B38]"
                    : "border-[#E6DCE8] bg-white text-[#3A0642] hover:border-[#C59B38] hover:bg-[#F4EDF6]"
                )}
              >
                <AppIcon name="ChevronLeft" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label={`Next ${railName} card`}
                className={cn(
                  "focus-luxury inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors",
                  isDark
                    ? "border-white/25 bg-white/10 text-white hover:border-[#C59B38]"
                    : "border-[#E6DCE8] bg-white text-[#3A0642] hover:border-[#C59B38] hover:bg-[#F4EDF6]"
                )}
              >
                <AppIcon name="ChevronRight" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ElaraExperience({
  settings,
  sections,
  categories,
  subcategories,
  treatments,
  testimonials,
  faqs,
}: Props) {
  const hero = sections.elara_hero;
  const about = sections.elara_about;
  const sigPmu = sections.elara_signature_pmu;
  const whyChoose = sections.elara_why_choose;
  const bookingSec = sections.elara_booking;
  const heroRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<{ treatment: TreatmentRow; category: string } | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const pmuCat = categories.find((c) => c.slug === "elara-pmu");
  const smpCat = categories.find((c) => c.slug === "elara-smp");
  const camouCat = categories.find((c) => c.slug === "elara-camouflage");
  const browCat = categories.find((c) => c.slug === "elara-brow-beauty");
  const lashCat = categories.find((c) => c.slug === "elara-lashes");
  const nailCat = categories.find((c) => c.slug === "elara-nails");
  const handFootCat = categories.find((c) => c.slug === "elara-hand-foot");

  const byCat = (catId?: string) => treatments.filter((t) => t.category_id === catId);
  const subsByCat = (catId?: string) => subcategories.filter((s) => s.category_id === catId);
  const bySub = (subId: string) => treatments.filter((t) => t.subcategory_id === subId);

  const pmuSubs = subsByCat(pmuCat?.id);
  const [activePmuSub, setActivePmuSub] = useState<string>(pmuSubs[0]?.slug ?? "elara-eyebrow-enhancement");

  const waHref = (name: string) =>
    `${settings.whatsapp_url || `https://wa.me/${settings.whatsapp_number}`}?text=${buildWhatsAppQuickBookMessage(name, settings.clinic_name)}`;

  const pmuCtaMap: Record<string, string> = {
    "elara-eyebrow-enhancement": "Explore Our Brow Transformations",
    "elara-lip-enhancement": "Discover Our Lip Treatments",
    "elara-permanent-eyeliner": "Explore Permanent Eyeliner Treatments",
  };

  const validSocials = (settings.social_links ?? []).filter((s) =>
    Boolean(sanitizeUrl(s.url).startsWith("http"))
  );

  // Move About The Brand paragraphs into the hero so there's no redundant girl-image section below
  const heroParagraphs =
    hero?.body_paragraphs && hero.body_paragraphs.length > 0
      ? hero.body_paragraphs
      : about?.body_paragraphs && about.body_paragraphs.length > 0
        ? about.body_paragraphs
        : [];

  return (
    <div data-brand="elara" className="bg-[#FCFBF8] text-[#221A24]">
      {/* ===================================================================== */}
      {/* HERO — still luxury studio background + scrolling editorial copy       */}
      {/* ===================================================================== */}
      <section
        ref={heroRef}
        id="elara-about"
        className="relative flex min-h-[auto] w-full items-center overflow-hidden border-b border-[#E6DCE8] bg-[#FCFBF8] pt-[60px] sm:min-h-[82svh] sm:pt-[78px] lg:min-h-[86svh]"
      >
        {/* Still full-bleed background image */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <Image
            src={
              hero?.image_url ||
              "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/elara/elara-hero-modern.jpg"
            }
            alt={hero?.image_alt || "Modern luxury MayonElara editorial studio portrait"}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_20%] opacity-[0.4] sm:opacity-[0.58] lg:opacity-[0.72]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(252,251,248,0.97)_0%,rgba(252,251,248,0.92)_42%,rgba(244,237,246,0.52)_72%,rgba(58,6,66,0.12)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(252,251,248,0.28)_0%,transparent_24%,rgba(252,251,248,0.88)_100%)]" />
        </div>

        <motion.div
          style={{ y: heroTextY, opacity: heroTextOpacity }}
          className="container-luxury relative z-10 py-7 sm:py-16 lg:py-20"
        >
          <div className="max-w-2xl">
            <FadeIn>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B38]/45 bg-white/90 px-3 py-0.5 shadow-xs backdrop-blur-xs sm:gap-2 sm:px-4 sm:py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C59B38] sm:h-2 sm:w-2" aria-hidden />
                <span className="font-body text-[9px] font-semibold uppercase tracking-[0.14em] text-[#3A0642] sm:text-[11px] sm:tracking-[0.2em]">
                  {hero?.eyebrow || "NAILS. BROWS. LASHES."}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.06}>
              <h1 className="mt-3 font-logo text-[clamp(1.62rem,4.6vw+0.3rem,4.1rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#3A0642] sm:mt-5">
                {hero?.title || "You are beauty, beautifully detailed."}
              </h1>
            </FadeIn>

            <FadeIn delay={0.12}>
              <p className="mt-2 font-heading text-[14.5px] italic text-[#9A7422] sm:mt-3.5 sm:text-[22px]">
                {hero?.subtitle || "Beauty Is in the Details. We Perfect Them."}
              </p>
              <div className="mt-2.5 space-y-2 font-body text-[12.5px] leading-[1.6] text-[#3E3242] sm:mt-4 sm:space-y-3 sm:text-[15.5px] sm:leading-[1.8]">
                {hero?.description ? <p className="font-medium text-[#2A1F2E]">{hero.description}</p> : null}
                {heroParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <a
                  href={hero?.primary_cta_href || "#elara-booking"}
                  className="focus-luxury inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#3A0642] px-3 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.09em] text-[#FCFBF8] shadow-[0_10px_24px_rgba(58,6,66,0.24)] transition-all hover:bg-[#240329] sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
                >
                  <span className="truncate">{hero?.primary_cta_label || "Book Your Appointment"}</span>
                  <AppIcon name="ArrowRight" className="h-3.5 w-3.5 shrink-0 text-[#C59B38] sm:h-4 sm:w-4" />
                </a>
                <a
                  href={hero?.secondary_cta_href || "#elara-services"}
                  className="focus-luxury inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#3A0642]/35 bg-white/90 px-3 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.09em] text-[#3A0642] backdrop-blur-xs transition-all hover:border-[#3A0642] hover:bg-[#F4EDF6] sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
                >
                  <span className="truncate">{hero?.secondary_cta_label || "Explore Our Services"}</span>
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.26}>
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E6DCE8] pt-3.5 font-body text-[11px] text-[#453949] sm:mt-7 sm:gap-4 sm:pt-5 sm:text-[12.5px]">
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="MapPin" className="h-3.5 w-3.5 text-[#C59B38] sm:h-4 sm:w-4" />
                  <span>{settings.address_short}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="Clock" className="h-3.5 w-3.5 text-[#C59B38] sm:h-4 sm:w-4" />
                  <span>{settings.clinic_hours}</span>
                </span>
              </div>
            </FadeIn>
          </div>
        </motion.div>
      </section>

      {/* ===================================================================== */}
      {/* STICKY SECTION SUB-NAV                                                */}
      {/* ===================================================================== */}
      <nav
        aria-label="MayonElara sections"
        className="sticky top-[60px] z-30 border-b border-[#E6DCE8] bg-[#FCFBF8]/95 backdrop-blur-md sm:top-[78px]"
      >
        <div className="container-luxury no-scrollbar flex touch-pan-x items-center gap-1.5 overflow-x-auto overscroll-x-contain py-2 sm:gap-2 sm:py-3">
          {ELARA_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="focus-luxury inline-flex min-h-[34px] shrink-0 items-center rounded-full border border-[#E6DCE8] bg-white px-3 py-1 font-body text-[10px] font-medium uppercase tracking-[0.1em] text-[#3A0642] transition-all hover:border-[#C59B38] hover:bg-[#3A0642] hover:text-white whitespace-nowrap sm:min-h-[42px] sm:px-4 sm:py-1.5 sm:text-[11.5px] sm:tracking-[0.12em]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ===================================================================== */}
      {/* SIGNATURE SERVICES — PERMANENT MAKEUP & PARAMEDICAL MICROPIGMENTATION */}
      {/* ===================================================================== */}
      <section
        id="elara-services"
        className="border-b border-[#E6DCE8] bg-[#F4EDF6]/50 py-7 sm:py-16 lg:py-20"
      >
        <div id="elara-pmu" className="container-luxury scroll-mt-[126px] sm:scroll-mt-[152px]">
          <FadeIn className="max-w-3xl">
            <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.22em]">
              {sigPmu?.eyebrow || "Our Signature Services"}
            </p>
            <h2 className="mt-1 font-heading text-[clamp(1.22rem,3vw,2.7rem)] font-bold leading-[1.15] text-[#3A0642] sm:mt-2">
              Permanent Makeup and Paramedical Micro Pigmentation
            </h2>
            <p className="mt-1 font-heading text-[13px] italic text-[#9A7422] sm:mt-2 sm:text-[18px]">
              {sigPmu?.subtitle || "Advanced Artistry. Beautifully Defined. Lasting Confidence."}
            </p>
            <p className="mt-2 font-body text-[12px] leading-[1.58] text-[#453949] sm:mt-3 sm:text-[15px] sm:leading-[1.8]">
              {sigPmu?.description}
            </p>
          </FadeIn>

          {/* Keyword Quick-Jump Strip */}
          <div
            className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2"
            aria-label="Key Permanent Makeup and Paramedical treatments"
          >
            {ELARA_PMU_KEYWORDS.map((kw) => (
              <a
                key={kw.label}
                href={`#${kw.targetId}`}
                onClick={() => {
                  if (kw.subSlug) setActivePmuSub(kw.subSlug);
                }}
                className="focus-luxury inline-flex min-h-[30px] items-center gap-1 rounded-full border border-[#C59B38]/55 bg-white px-2.5 py-1 font-body text-[9.5px] font-semibold text-[#3A0642] shadow-xs transition-all hover:bg-[#3A0642] hover:text-[#F9E3A1] sm:min-h-[38px] sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-[11.5px]"
              >
                <span className="h-1 w-1 rounded-full bg-[#C59B38] sm:h-1.5 sm:w-1.5" aria-hidden />
                <span>{kw.label}</span>
              </a>
            ))}
          </div>

          {/* Interactive Subcategory Tabs */}
          <div className="no-scrollbar mt-3.5 flex touch-pan-x items-center gap-1.5 overflow-x-auto pb-1 sm:mt-5 sm:flex-wrap sm:gap-2.5" role="tablist" aria-label="PMU disciplines">
            {pmuSubs.map((sub) => {
              const selected = activePmuSub === sub.slug;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActivePmuSub(sub.slug)}
                  className={cn(
                    "focus-luxury min-h-[34px] shrink-0 rounded-full border px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.09em] transition-all sm:min-h-[44px] sm:px-5 sm:py-2 sm:text-[12px] sm:tracking-[0.12em]",
                    selected
                      ? "border-[#3A0642] bg-[#3A0642] text-white shadow-sm"
                      : "border-[#E6DCE8] bg-white text-[#3A0642] hover:border-[#C59B38]"
                  )}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>

          <div className="mt-5 space-y-6 sm:mt-8 sm:space-y-12">
            {pmuSubs.map((sub) => {
              const items = bySub(sub.id);
              const isHighlighted = activePmuSub === sub.slug;
              const ctaText = pmuCtaMap[sub.slug] ?? `Explore ${sub.name}`;

              return (
                <div
                  key={sub.id}
                  id={`elara-sub-${sub.slug}`}
                  className={cn(
                    "scroll-mt-[126px] rounded-xl border bg-white p-3 shadow-xs transition-all sm:scroll-mt-[152px] sm:rounded-3xl sm:p-8",
                    isHighlighted ? "border-[#C59B38] shadow-[0_14px_32px_rgba(58,6,66,0.08)]" : "border-[#E6DCE8]"
                  )}
                >
                  <div className="flex flex-col gap-2.5 border-b border-[#E6DCE8] pb-3 sm:gap-3 sm:pb-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <h3 className="font-heading text-[16px] font-bold text-[#3A0642] sm:text-[24px]">
                        {sub.name}
                      </h3>
                      <p className="mt-1 max-w-2xl font-body text-[11.5px] leading-snug text-[#5B4F5E] sm:mt-1.5 sm:text-[14.5px] sm:leading-relaxed">
                        {sub.description}
                      </p>
                    </div>
                    <a
                      href="#elara-booking"
                      className="focus-luxury inline-flex min-h-[34px] w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#3A0642]/30 bg-[#F4EDF6]/65 px-3 py-1 font-body text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] hover:bg-[#3A0642] hover:text-white sm:min-h-[44px] sm:gap-2 sm:px-5 sm:py-2 sm:text-[11.5px] sm:tracking-[0.12em]"
                    >
                      <span>{ctaText}</span>
                      <AppIcon name="ArrowRight" className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </a>
                  </div>

                  <div className="mt-3 sm:mt-6">
                    <ElaraServiceRail itemCount={items.length} railName={`elara-${sub.slug}`}>
                      {items.map((item) => (
                        <article
                          key={item.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelected({ treatment: item, category: sub.name })}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelected({ treatment: item, category: sub.name });
                            }
                          }}
                          className="focus-luxury group flex min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[74%] flex-col overflow-hidden rounded-xl border border-[#E6DCE8] bg-[#FCFBF8] text-left transition-all hover:border-[#C59B38] sm:basis-[46%] sm:rounded-2xl lg:basis-[31.5%]"
                        >
                          {item.image_url ? (
                            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EDF6]">
                              <Image
                                src={item.image_url}
                                alt={item.image_alt || item.name}
                                fill
                                sizes="(max-width: 640px) 74vw, (max-width: 1024px) 46vw, 31vw"
                                className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                              {item.badge ? (
                                <span className="absolute left-2 top-2 rounded-full bg-[#3A0642] px-2 py-0.5 font-body text-[8px] font-semibold uppercase tracking-[0.09em] text-[#F9E3A1] sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.12em]">
                                  {item.badge}
                                </span>
                              ) : null}
                            </div>
                          ) : null}
                          <div className="flex flex-1 flex-col p-3 sm:p-5">
                            <h4 className="font-heading text-[14.5px] font-semibold leading-snug text-[#3A0642] sm:text-[19px]">
                              {item.name}
                            </h4>
                            <p className="mt-1 line-clamp-3 flex-1 font-body text-[11.5px] leading-snug text-[#5B4F5E] sm:mt-2 sm:line-clamp-none sm:text-[13.5px] sm:leading-relaxed">
                              {item.full_description}
                            </p>
                            <a
                              href={waHref(item.name)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="focus-luxury mt-2.5 inline-flex min-h-[30px] items-center gap-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] hover:text-[#9A7422] sm:mt-4 sm:min-h-[36px] sm:text-[11.5px] sm:tracking-[0.13em]"
                            >
                              <SiWhatsapp className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden />
                              <span>Enquire on WhatsApp</span>
                            </a>
                          </div>
                        </article>
                      ))}
                    </ElaraServiceRail>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. SCALP MICROPIGMENTATION (SMP)                                      */}
      {/* ===================================================================== */}
      {smpCat ? (
        <section id="elara-smp" className="scroll-mt-[126px] bg-[#240329] py-10 text-[#FCFBF8] sm:scroll-mt-[152px] sm:py-20">
          <div className="container-luxury">
            <FadeIn className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#D6B463] sm:text-[11px] sm:tracking-[0.22em]">
                  3. {smpCat.eyebrow}
                </p>
                <h2 className="mt-1 font-heading text-[clamp(1.25rem,3vw,2.7rem)] font-bold text-white sm:mt-2">
                  {smpCat.title}
                </h2>
                <p className="mt-2 font-body text-[12px] leading-[1.6] text-white/80 sm:mt-3 sm:text-[15px] sm:leading-[1.8]">
                  {smpCat.description} We offer customised scalp micropigmentation solutions for both men and women. Every treatment is planned according to individual scalp characteristics, hair patterns and desired outcomes.
                </p>
              </div>
              <a
                href={waHref("Scalp Micropigmentation (SMP) Consultation")}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-luxury inline-flex min-h-[40px] w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#C59B38] px-4 py-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#240329] transition-colors hover:bg-[#D6B463] sm:min-h-[48px] sm:gap-2 sm:px-6 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
              >
                <span>Book an SMP Consultation</span>
                <AppIcon name="ArrowRight" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            </FadeIn>

            <div className="mt-5 sm:mt-10">
              <ElaraServiceRail itemCount={byCat(smpCat.id).length} railName="elara-smp" tone="dark">
                {byCat(smpCat.id).map((smpItem) => (
                  <article
                    key={smpItem.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setSelected({ treatment: smpItem, category: "Scalp Micropigmentation (SMP)" })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected({
                          treatment: smpItem,
                          category: "Scalp Micropigmentation (SMP)",
                        });
                      }
                    }}
                    className="focus-luxury flex min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[84%] flex-col overflow-hidden rounded-2xl border border-[#C59B38]/30 bg-[#3A0642]/65 text-left transition-all hover:border-[#C59B38] sm:basis-[48%] sm:rounded-3xl lg:basis-[48.5%]"
                  >
                    {smpItem.image_url ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18021C]">
                        <Image
                          src={smpItem.image_url}
                          alt={smpItem.image_alt || smpItem.name}
                          fill
                          sizes="(max-width: 640px) 84vw, 48vw"
                          className="object-contain object-center"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-3.5 sm:p-8">
                      <h3 className="font-heading text-[16px] font-bold text-[#F9E3A1] sm:text-[22px]">
                        {smpItem.name}
                      </h3>
                      <p className="mt-1.5 font-body text-[12px] leading-relaxed text-white/80 sm:mt-2 sm:text-[14px]">
                        {smpItem.full_description}
                      </p>
                      <ul className="mt-3 flex-1 space-y-1.5 sm:mt-5 sm:space-y-2.5">
                        {(smpItem.benefits ?? []).map((b) => (
                          <li key={b} className="flex items-start gap-2 font-body text-[12px] text-white/90 sm:gap-2.5 sm:text-[14px]">
                            <AppIcon name="CheckCircle2" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B38] sm:h-4 sm:w-4" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={waHref(smpItem.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="focus-luxury mt-4 inline-flex min-h-[36px] w-fit items-center gap-1.5 rounded-full border border-[#C59B38]/60 bg-[#C59B38] px-4 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#240329] transition-colors hover:bg-[#D6B463] sm:mt-6 sm:min-h-[42px] sm:gap-2 sm:px-5 sm:py-2 sm:text-[11.5px] sm:tracking-[0.12em]"
                      >
                        <SiWhatsapp className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                ))}
              </ElaraServiceRail>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* VITILIGO & SKIN CAMOUFLAGE — with distinct images & WhatsApp CTAs     */}
      {/* ===================================================================== */}
      {camouCat ? (
        <section id="elara-camouflage" className="scroll-mt-[126px] py-10 sm:scroll-mt-[152px] sm:py-20">
          <div className="container-luxury">
            <FadeIn className="max-w-3xl">
              <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.22em]">
                Vitiligo & Skin Camouflage
              </p>
              <h2 className="mt-1 font-heading text-[clamp(1.25rem,3vw,2.6rem)] font-bold text-[#3A0642] sm:mt-2">
                {camouCat.title}
              </h2>
              <p className="mt-1.5 font-body text-[12px] leading-relaxed text-[#453949] sm:mt-2.5 sm:text-[15px]">
                Our specialised camouflage procedures are designed to improve the appearance of selected areas affected by pigment irregularities, subject to professional assessment and suitability.
              </p>
            </FadeIn>

            <div className="mt-4 sm:mt-8">
              <ElaraServiceRail itemCount={byCat(camouCat.id).length} railName="elara-camouflage">
                {byCat(camouCat.id).map((cam) => (
                  <article
                    key={cam.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setSelected({ treatment: cam, category: "Vitiligo & Skin Camouflage" })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected({ treatment: cam, category: "Vitiligo & Skin Camouflage" });
                      }
                    }}
                    className="focus-luxury group flex min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[74%] flex-col overflow-hidden rounded-xl border border-[#E6DCE8] bg-white text-left shadow-xs transition-all hover:border-[#C59B38] sm:basis-[46%] sm:rounded-2xl lg:basis-[31.8%]"
                  >
                    {cam.image_url ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EDF6]">
                        <Image
                          src={cam.image_url}
                          alt={cam.image_alt || cam.name}
                          fill
                          sizes="(max-width: 640px) 74vw, (max-width: 1024px) 46vw, 31vw"
                          className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : null}
                    <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-5">
                      <h3 className="font-heading text-[15px] font-bold leading-snug text-[#3A0642] sm:text-[19px]">{cam.name}</h3>
                      <p className="mt-1 line-clamp-3 flex-1 font-body text-[11.5px] leading-snug text-[#5B4F5E] sm:mt-1.5 sm:line-clamp-none sm:text-[13.5px] sm:leading-relaxed">
                        {cam.full_description}
                      </p>
                      {cam.benefits?.length ? (
                        <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-3">
                          {cam.benefits.map((area) => (
                            <span
                              key={area}
                              className="rounded-full border border-[#E6DCE8] bg-[#F4EDF6]/65 px-2 py-0.5 font-body text-[9.5px] text-[#3A0642] sm:px-2.5 sm:text-[11px]"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <a
                        href={waHref(cam.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="focus-luxury mt-2.5 inline-flex min-h-[30px] items-center gap-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] hover:text-[#9A7422] sm:mt-4 sm:min-h-[38px] sm:text-[11.5px] sm:tracking-[0.13em]"
                      >
                        <SiWhatsapp className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                ))}
              </ElaraServiceRail>
            </div>

            <div className="mt-4 rounded-xl border border-[#C59B38]/40 bg-[#F4EDF6]/70 px-3.5 py-2.5 font-body text-[11px] leading-relaxed text-[#3A0642] sm:mt-6 sm:px-4 sm:py-3 sm:text-[12.5px]">
              {camouCat.description}
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* BROW BEAUTY & LASH SERVICES — images + WhatsApp links on every card   */}
      {/* ===================================================================== */}
      <section
        id="elara-brow-beauty"
        className="scroll-mt-[126px] border-y border-[#E6DCE8] bg-[#F4EDF6]/45 py-10 sm:scroll-mt-[152px] sm:py-20"
      >
        <div className="container-luxury space-y-8 sm:space-y-12">
          {/* Brow Beauty */}
          <div>
            <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.2em]">
              {browCat?.name || "Brow Beauty & Enhancement"}
            </p>
            <h2 className="mt-1 font-heading text-[clamp(1.22rem,2.8vw,2.35rem)] font-bold text-[#3A0642] sm:mt-1.5">
              {browCat?.title}
            </h2>
            <p className="mt-1 max-w-2xl font-body text-[12px] leading-relaxed text-[#5B4F5E] sm:mt-1.5 sm:text-[14.5px]">
              {browCat?.description}
            </p>
            <div className="mt-4 sm:mt-6">
              <ElaraServiceRail itemCount={byCat(browCat?.id).length} railName="elara-brow-beauty">
                {byCat(browCat?.id).map((item) => (
                  <article
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setSelected({
                        treatment: item,
                        category: browCat?.name || "Brow Beauty & Enhancement",
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected({
                          treatment: item,
                          category: browCat?.name || "Brow Beauty & Enhancement",
                        });
                      }
                    }}
                    className="focus-luxury group flex min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[78%] flex-col overflow-hidden rounded-xl border border-[#E6DCE8] bg-white text-left shadow-xs transition-all hover:border-[#C59B38] sm:basis-[48.5%] sm:flex-row sm:rounded-2xl"
                  >
                    {item.image_url ? (
                      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F4EDF6] sm:aspect-auto sm:w-44 md:w-48">
                        <Image
                          src={item.image_url}
                          alt={item.image_alt || item.name}
                          fill
                          sizes="(max-width: 640px) 78vw, 192px"
                          className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col justify-between p-3 sm:p-5">
                      <div>
                        <h3 className="font-heading text-[14.5px] font-bold leading-snug text-[#3A0642] sm:text-[19px]">{item.name}</h3>
                        <p className="mt-1 line-clamp-3 font-body text-[11.5px] leading-snug text-[#5B4F5E] sm:mt-1.5 sm:line-clamp-none sm:text-[13.5px] sm:leading-relaxed">
                          {item.full_description}
                        </p>
                      </div>
                      <a
                        href={waHref(item.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="focus-luxury mt-2.5 inline-flex w-fit items-center gap-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] hover:text-[#9A7422] sm:mt-4 sm:text-[11.5px] sm:tracking-[0.13em]"
                      >
                        <SiWhatsapp className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                ))}
              </ElaraServiceRail>
            </div>
          </div>

          {/* Lash Services */}
          <div id="elara-lashes" className="scroll-mt-[126px] sm:scroll-mt-[152px]">
            <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.2em]">
              {lashCat?.name || "Lash Services"}
            </p>
            <h2 className="mt-1 font-heading text-[clamp(1.22rem,2.8vw,2.35rem)] font-bold text-[#3A0642] sm:mt-1.5">
              {lashCat?.title}
            </h2>
            <p className="mt-1 max-w-2xl font-body text-[12px] leading-relaxed text-[#5B4F5E] sm:mt-1.5 sm:text-[14.5px]">
              {lashCat?.description}
            </p>

            <div className="mt-4 sm:mt-6">
              <ElaraServiceRail itemCount={byCat(lashCat?.id).length} railName="elara-lashes">
                {byCat(lashCat?.id).map((lash) => (
                  <article
                    key={lash.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setSelected({ treatment: lash, category: lashCat?.name || "Lash Services" })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected({ treatment: lash, category: lashCat?.name || "Lash Services" });
                      }
                    }}
                    className="focus-luxury group flex min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[72%] flex-col overflow-hidden rounded-xl border border-[#E6DCE8] bg-white text-left shadow-xs transition-all hover:border-[#C59B38] sm:basis-[45%] sm:rounded-2xl lg:basis-[31.5%]"
                  >
                    {lash.image_url ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EDF6]">
                        <Image
                          src={lash.image_url}
                          alt={lash.image_alt || lash.name}
                          fill
                          sizes="(max-width: 640px) 72vw, (max-width: 1024px) 45vw, 31vw"
                          className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-3 sm:p-4">
                      <h3 className="font-heading text-[14.5px] font-semibold leading-snug text-[#3A0642] sm:text-[17.5px]">
                        {lash.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 flex-1 font-body text-[11.5px] leading-snug text-[#5B4F5E] sm:line-clamp-none sm:text-[13px] sm:leading-relaxed">
                        {lash.full_description}
                      </p>
                      <a
                        href={waHref(lash.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="focus-luxury mt-2.5 inline-flex w-fit items-center gap-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] hover:text-[#9A7422] sm:mt-3 sm:text-[11px] sm:tracking-[0.13em]"
                      >
                        <SiWhatsapp className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                ))}
              </ElaraServiceRail>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* NAIL STUDIO — images + WhatsApp links on every card                   */}
      {/* ===================================================================== */}
      {nailCat ? (
        <section id="elara-nails" className="scroll-mt-[126px] py-10 sm:scroll-mt-[152px] sm:py-20">
          <div className="container-luxury">
            <FadeIn className="max-w-3xl">
              <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.22em]">
                {nailCat.name}
              </p>
              <h2 className="mt-1 font-heading text-[clamp(1.25rem,3vw,2.6rem)] font-bold text-[#3A0642] sm:mt-2">
                {nailCat.title}
              </h2>
              <p className="mt-1.5 font-body text-[12px] leading-relaxed text-[#453949] sm:mt-2.5 sm:text-[15px]">
                {nailCat.description}
              </p>
            </FadeIn>

            <div className="mt-4 sm:mt-8">
              <ElaraServiceRail itemCount={byCat(nailCat.id).length} railName="elara-nails">
                {byCat(nailCat.id).map((nail) => (
                  <article
                    key={nail.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelected({ treatment: nail, category: nailCat.name })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected({ treatment: nail, category: nailCat.name });
                      }
                    }}
                    className="focus-luxury group flex min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[70%] flex-col overflow-hidden rounded-xl border border-[#E6DCE8] bg-white text-left shadow-xs transition-all hover:border-[#C59B38] sm:basis-[44%] sm:rounded-2xl lg:basis-[31%] xl:basis-[24%]"
                  >
                    {nail.image_url ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EDF6]">
                        <Image
                          src={nail.image_url}
                          alt={nail.image_alt || nail.name}
                          fill
                          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 44vw, 24vw"
                          className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col p-3 sm:p-4">
                      <h3 className="font-heading text-[14.5px] font-bold leading-snug text-[#3A0642] sm:text-[17px]">{nail.name}</h3>
                      <p className="mt-1 line-clamp-2 flex-1 font-body text-[11.5px] leading-snug text-[#5B4F5E] sm:line-clamp-none sm:text-[12.5px] sm:leading-relaxed">
                        {nail.full_description}
                      </p>
                      <a
                        href={waHref(nail.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="focus-luxury mt-2.5 inline-flex w-fit items-center gap-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] hover:text-[#9A7422] sm:mt-3 sm:text-[11px] sm:tracking-[0.13em]"
                      >
                        <SiWhatsapp className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                ))}
              </ElaraServiceRail>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* SPECIALISED HAND & FOOT CARE — brochure images on Foot Care           */}
      {/* ===================================================================== */}
      {handFootCat ? (
        <section
          id="elara-hand-foot"
          className="scroll-mt-[126px] border-y border-[#E6DCE8] bg-[#F4EDF6]/55 py-10 sm:scroll-mt-[152px] sm:py-20"
        >
          <div className="container-luxury">
            <div className="grid grid-cols-1 items-center gap-4 sm:gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.22em]">
                  {handFootCat.name}
                </p>
                <h2 className="mt-1 font-heading text-[clamp(1.25rem,3vw,2.6rem)] font-bold text-[#3A0642] sm:mt-2">
                  {handFootCat.title}
                </h2>
                <p className="mt-2 font-body text-[12px] leading-[1.6] text-[#453949] sm:mt-3 sm:text-[15px] sm:leading-[1.8]">
                  At MayonElara, we go beyond conventional manicure and pedicure services with specialised hand and foot-care protocols focused on nail bed health, cuticle care, heel restoration and overall maintenance.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C59B38]/35 bg-[#F4EDF6] shadow-md sm:rounded-3xl">
                  <Image
                    src={
                      (typeof settings.metadata?.hand_foot_banner_url === "string" &&
                        settings.metadata.hand_foot_banner_url.trim()) ||
                      "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/elara-hand-foot.jpg"
                    }
                    alt="Heel Regeneresis Protocol and specialised hand & foot restoration ritual suite"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>
            </div>

            {subsByCat(handFootCat.id).map((sub) => {
              const subItems = bySub(sub.id);
              const railCards = subItems.filter((item) => !item.benefits?.length);
              const wideCards = subItems.filter((item) => Boolean(item.benefits?.length));

              return (
                <div key={sub.id} className="mt-6 sm:mt-10">
                  <h3 className="font-heading text-[16.5px] font-bold text-[#3A0642] sm:text-[22px]">{sub.name}</h3>

                  {railCards.length > 0 ? (
                    <div className="mt-3 sm:mt-4">
                      <ElaraServiceRail itemCount={railCards.length} railName={`elara-${sub.slug}`}>
                        {railCards.map((item) => (
                          <article
                            key={item.id}
                            role="button"
                            tabIndex={0}
                            onClick={() => setSelected({ treatment: item, category: sub.name })}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelected({ treatment: item, category: sub.name });
                              }
                            }}
                            className="focus-luxury group flex min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[74%] flex-col overflow-hidden rounded-xl border border-[#E6DCE8] bg-white text-left shadow-xs transition-all hover:border-[#C59B38] sm:basis-[46%] sm:rounded-2xl lg:basis-[31.8%]"
                          >
                            {item.image_url ? (
                              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EDF6]">
                                <Image
                                  src={item.image_url}
                                  alt={item.image_alt || item.name}
                                  fill
                                  sizes="(max-width: 640px) 74vw, (max-width: 1024px) 46vw, 31vw"
                                  className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              </div>
                            ) : null}
                            <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-6">
                              {item.badge ? (
                                <span className="inline-block w-fit rounded-full bg-[#3A0642]/10 px-2.5 py-0.5 font-body text-[8.5px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
                                  {item.badge}
                                </span>
                              ) : null}
                              <h4 className="mt-1.5 font-heading text-[15px] font-bold leading-snug text-[#3A0642] sm:mt-3 sm:text-[20px]">
                                {item.name}
                              </h4>
                              <p className="mt-1 line-clamp-3 flex-1 font-body text-[11.5px] leading-snug text-[#5B4F5E] sm:mt-2 sm:line-clamp-none sm:text-[14px] sm:leading-relaxed">
                                {item.full_description}
                              </p>
                              <a
                                href={waHref(item.name)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="focus-luxury mt-2.5 inline-flex min-h-[30px] items-center gap-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] hover:text-[#9A7422] sm:mt-4 sm:min-h-[38px] sm:text-[11.5px] sm:tracking-[0.13em]"
                              >
                                <SiWhatsapp className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden />
                                <span>Enquire on WhatsApp</span>
                              </a>
                            </div>
                          </article>
                        ))}
                      </ElaraServiceRail>
                    </div>
                  ) : null}

                  {wideCards.length > 0 ? (
                    <div className="mt-3 space-y-3 sm:mt-4 sm:space-y-4">
                      {wideCards.map((item) => (
                        <article
                          key={item.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelected({ treatment: item, category: sub.name })}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelected({ treatment: item, category: sub.name });
                            }
                          }}
                          className="focus-luxury flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E6DCE8] bg-white p-3.5 text-left shadow-xs transition-all hover:border-[#C59B38] sm:rounded-2xl sm:p-6"
                        >
                          {item.badge ? (
                            <span className="inline-block w-fit rounded-full bg-[#3A0642]/10 px-2.5 py-0.5 font-body text-[8.5px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
                              {item.badge}
                            </span>
                          ) : null}
                          <h4 className="mt-1.5 font-heading text-[15px] font-bold leading-snug text-[#3A0642] sm:mt-3 sm:text-[20px]">
                            {item.name}
                          </h4>
                          <p className="mt-1 font-body text-[11.5px] leading-snug text-[#5B4F5E] sm:mt-2 sm:text-[14px] sm:leading-relaxed">
                            {item.full_description}
                          </p>
                          <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:mt-4 sm:grid-cols-2 sm:gap-2 lg:grid-cols-3">
                            {(item.benefits ?? []).map((b) => (
                              <li
                                key={b}
                                className="flex items-center gap-1.5 font-body text-[11.5px] font-medium text-[#3A0642] sm:gap-2 sm:text-[13.5px]"
                              >
                                <AppIcon name="CheckCircle2" className="h-3.5 w-3.5 shrink-0 text-[#C59B38] sm:h-4 sm:w-4" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                          <a
                            href={waHref(item.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="focus-luxury mt-3 inline-flex min-h-[30px] w-fit items-center gap-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#3A0642] hover:text-[#9A7422] sm:mt-4 sm:min-h-[38px] sm:text-[11.5px] sm:tracking-[0.13em]"
                          >
                            <SiWhatsapp className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden />
                            <span>Enquire on WhatsApp</span>
                          </a>
                        </article>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 9. WHY CHOOSE MAYONELARA                                             */}
      {/* ===================================================================== */}
      {whyChoose ? (
        <section className="py-8 sm:py-16 lg:py-20">
          <div className="container-luxury">
            <FadeIn className="max-w-3xl">
              <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.22em]">
                9. {whyChoose.eyebrow}
              </p>
              <h2 className="mt-1 font-heading text-[clamp(1.22rem,3vw,2.6rem)] font-bold text-[#3A0642] sm:mt-2">
                {whyChoose.title}
              </h2>
              <p className="mt-1 font-body text-[12px] text-[#5B4F5E] sm:mt-2 sm:text-[15px]">{whyChoose.description}</p>
            </FadeIn>

            <StaggerContainer className="mt-4 grid grid-cols-1 gap-2 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {whyChoose.items.map((item) => (
                <StaggerItem
                  key={item.id}
                  className="flex flex-row items-center gap-3 rounded-xl border border-[#E6DCE8] bg-white px-3.5 py-2.5 shadow-xs sm:items-start sm:gap-3.5 sm:rounded-2xl sm:p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4EDF6] text-[#3A0642] sm:h-10 sm:w-10 sm:rounded-xl">
                    <AppIcon name={item.icon_name || "Sparkles"} className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
                  </span>
                  <p className="font-heading text-[12.5px] font-semibold leading-snug text-[#3A0642] sm:pt-1 sm:text-[17px]">
                    {item.title}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      ) : null}

      {/* Optional CMS Testimonials & FAQs scoped to MayonElara */}
      {testimonials.length > 0 ? (
        <section className="border-t border-[#E6DCE8] bg-[#F4EDF6]/40 py-14">
          <div className="container-luxury">
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7422]">
              Client Experiences
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <div key={t.id} className="rounded-2xl border border-[#E6DCE8] bg-white p-6">
                  <p className="font-body text-[14px] leading-relaxed text-[#453949]">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-4 font-heading text-[16px] font-bold text-[#3A0642]">{t.reviewer_name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {faqs.length > 0 ? (
        <section className="border-t border-[#E6DCE8] py-14">
          <div className="container-luxury space-y-3">
            <h2 className="font-heading text-[26px] font-bold text-[#3A0642]">Studio FAQs</h2>
            {faqs.map((faq) => (
              <details key={faq.id} className="rounded-2xl border border-[#E6DCE8] bg-white p-5">
                <summary className="cursor-pointer font-heading text-[17px] font-semibold text-[#3A0642]">
                  {faq.question}
                </summary>
                <p className="mt-2 font-body text-[14px] text-[#5B4F5E]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 10 & 11. APPOINTMENT BOOKING STEPS + CONTACT + CLOSING STATEMENT      */}
      {/* ===================================================================== */}
      <section
        id="elara-booking"
        className="scroll-mt-[126px] border-t border-[#E6DCE8] bg-gradient-to-b from-[#F4EDF6]/65 to-[#FCFBF8] py-10 sm:scroll-mt-[152px] sm:py-20"
      >
        <div className="container-luxury grid grid-cols-1 gap-5 sm:gap-10 lg:grid-cols-12">
          <div className="space-y-4 sm:space-y-6 lg:col-span-5">
            <div>
              <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.22em]">
                10. {bookingSec?.eyebrow || "How To Book"}
              </p>
              <h2 className="mt-1 font-heading text-[clamp(1.25rem,3vw,2.5rem)] font-bold text-[#3A0642] sm:mt-2">
                {bookingSec?.title || "Your Beauty Appointment Starts Here"}
              </h2>
              <p className="mt-2 font-body text-[12px] leading-relaxed text-[#453949] sm:mt-3 sm:text-[14.5px]">
                {bookingSec?.description}
              </p>
            </div>

            <ol className="space-y-2 rounded-xl border border-[#E6DCE8] bg-white p-3.5 sm:space-y-2.5 sm:rounded-2xl sm:p-5">
              {(bookingSec?.items ?? []).map((step, i) => (
                <li key={step.id} className="flex items-start gap-2.5 font-body text-[12px] text-[#3A0642] sm:gap-3 sm:text-[13.5px]">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3A0642] text-[10px] font-bold text-[#F9E3A1] sm:h-6 sm:w-6 sm:text-[11px]">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step.title}</span>
                </li>
              ))}
            </ol>

            {bookingSec?.subtitle ? (
              <p className="rounded-xl border border-[#C59B38]/40 bg-white px-3.5 py-2.5 font-body text-[11px] text-[#5B4F5E] sm:px-4 sm:py-3 sm:text-[12.5px]">
                {bookingSec.subtitle}
              </p>
            ) : null}

            {/* Contact Card */}
            <div className="rounded-xl border border-[#3A0642]/20 bg-[#240329] p-4 text-[#FCFBF8] sm:rounded-2xl sm:p-6">
              <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#D6B463] sm:text-[11px] sm:tracking-[0.2em]">
                MayonElara Studio Contact
              </p>
              <p className="mt-1 font-heading text-[18px] font-bold sm:text-[22px]">MAYONELARA</p>
              <p className="font-body text-[10.5px] uppercase tracking-[0.14em] text-[#D6B463] sm:text-[12px] sm:tracking-[0.16em]">
                Nails. Brows. Lashes.
              </p>
              <ul className="mt-3 space-y-2 font-body text-[12px] text-white/90 sm:mt-4 sm:space-y-2.5 sm:text-[13.5px]">
                <li className="flex items-start gap-2 sm:gap-2.5">
                  <AppIcon name="MapPin" className="mt-0.5 h-3.5 w-3.5 text-[#D6B463] sm:h-4 sm:w-4" />
                  <span>{settings.address}</span>
                </li>
                <li>
                  <a href={`tel:${settings.phone}`} className="inline-flex items-center gap-2 hover:text-[#D6B463] sm:gap-2.5">
                    <AppIcon name="Phone" className="h-3.5 w-3.5 text-[#D6B463] sm:h-4 sm:w-4" />
                    <span>{settings.phone_display}</span>
                  </a>
                </li>
                <li className="flex items-center gap-2 sm:gap-2.5">
                  <AppIcon name="Clock" className="h-3.5 w-3.5 text-[#D6B463] sm:h-4 sm:w-4" />
                  <span>{settings.clinic_hours}</span>
                </li>
              </ul>

              {validSocials.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2 pt-1.5 sm:mt-4 sm:pt-2">
                  {validSocials.map((s, idx) => (
                    <a
                      key={idx}
                      href={sanitizeUrl(s.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B38]/40 bg-[#3A0642] px-3 py-1 font-body text-[10px] text-white hover:bg-[#C59B38] hover:text-[#240329] sm:py-1.5 sm:text-[11px]"
                    >
                      <SiInstagram className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5">
                <a
                  href={settings.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-white hover:bg-white/10 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.12em]"
                >
                  <span>Find Our Location</span>
                  <AppIcon name="ExternalLink" className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </a>
                <Link
                  href="#elara-services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B38]/50 px-3.5 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F9E3A1] hover:bg-white/10 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.12em]"
                >
                  <span>Explore Our Treatments</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AppointmentForm
              settings={settings}
              categories={settings.booking_categories}
              sourcePage="/mayon-elara"
              brandKey="elara"
              defaultEnquiryType="appointment"
              accentVariant="elara"
              formTitle="Book Your MayonElara Appointment Today"
              submitLabel="Book Appointment via WhatsApp"
              consentLabel="I consent to MayonElara / Mayon Aesthetic Centre storing my contact and enquiry details solely to schedule my beauty consultation."
            />
          </div>
        </div>

        {/* Brand Closing Statement */}
        <div className="container-luxury mt-8 sm:mt-14">
          <div className="rounded-2xl border border-[#C59B38]/40 bg-[#3A0642] px-5 py-7 text-center text-[#FCFBF8] shadow-[0_16px_40px_rgba(58,6,66,0.2)] sm:rounded-3xl sm:px-6 sm:py-10">
            <p className="font-logo text-[18px] font-bold tracking-[0.1em] sm:text-[28px]">
              MAYONELARA
            </p>
            <p className="mt-1.5 font-heading text-[15px] italic text-[#F9E3A1] sm:mt-2 sm:text-[24px]">
              You are beauty, beautifully detailed.
            </p>
          </div>
        </div>
      </section>

      <TreatmentDetailModal
        treatment={selected?.treatment ?? null}
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        brandKey="elara"
        settings={settings}
        categoryLabel={selected?.category}
        customWhatsAppHref={selected ? waHref(selected.treatment.name) : undefined}
      />
    </div>
  );
}
