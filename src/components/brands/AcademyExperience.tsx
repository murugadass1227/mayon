"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AcademyCinematicExperience } from "@/components/academy/cinematic/AcademyCinematicExperience";
import { BrochureRequestModal } from "@/components/brands/BrochureRequestModal";
import { TreatmentDetailModal } from "@/components/website/TreatmentDetailModal";
import { defaults, type Story } from "@/lib/academy/story";
import {
  FadeIn,
  RevealImage,
  RevealText,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { AppIcon, SiWhatsapp } from "@/components/icons/IconRegistry";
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
} from "@/types/database";
import { cn } from "@/lib/utils/cn";

type Props = {
  story?: Story;
  settings: SiteSettingsRow;
  sections: Record<string, SectionWithItems>;
  categories: TreatmentCategoryRow[];
  treatments: TreatmentRow[];
  testimonials: TestimonialRow[];
  faqs: FaqRow[];
};

const ACADEMY_NAV = [
  { id: "academy-about", label: "About" },
  { id: "academy-programmes", label: "Fellowships" },
  { id: "academy-masterclasses", label: "Masterclasses" },
  { id: "academy-workshops", label: "Workshops" },
  { id: "academy-international", label: "International" },
  { id: "academy-stories", label: "Student Stories" },
  { id: "academy-admissions", label: "Admissions" },
];

const ACADEMY_STATS = [
  { value: "25+", label: "Countries Network" },
  { value: "3", label: "Global Fellowships" },
  { value: "1:1", label: "Live Mentorship" },
];

function AcademyFellowshipRail({
  itemCount,
  children,
}: {
  itemCount: number;
  children: React.ReactNode;
}) {
  const { railRef, activeIndex, onPrev, onNext, railProps } = useCarouselRail(itemCount);
  const currentSlide = Math.min(activeIndex + 1, Math.max(1, itemCount));
  const progressPercent = itemCount <= 1 ? 100 : (currentSlide / itemCount) * 100;

  return (
    <div className="relative">
      <div
        ref={railRef}
        data-carousel-rail="academy-fellowships"
        {...railProps}
        className="no-scrollbar min-w-0 w-full cursor-grab overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-smooth active:cursor-grabbing"
      >
        <div className="flex items-stretch gap-3 sm:gap-5">{children}</div>
      </div>

      {itemCount > 1 ? (
        <div className="mt-3.5 flex items-center gap-3 sm:mt-5 lg:hidden">
          <div
            className="relative h-1 flex-1 overflow-hidden rounded-full bg-[#0B3C7A]/15"
            aria-hidden
          >
            <div
              className="h-full rounded-full bg-[#0B3C7A] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex shrink-0 items-center gap-2 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0B3C7A]">
            <span className="tabular-nums">
              {currentSlide} / {itemCount}
            </span>
            <span className="inline-flex items-center gap-0.5 text-[#3B4C66] sm:hidden">
              <span>Swipe</span>
              <AppIcon name="ArrowRight" className="h-3 w-3" />
            </span>
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous fellowship programme"
                className="focus-luxury inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D2DFEE] bg-white text-[#0B3C7A] hover:border-[#0B3C7A] hover:bg-[#EEF4FB]"
              >
                <AppIcon name="ChevronLeft" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next fellowship programme"
                className="focus-luxury inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D2DFEE] bg-white text-[#0B3C7A] hover:border-[#0B3C7A] hover:bg-[#EEF4FB]"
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

export function AcademyExperience({
  story = defaults,
  settings,
  sections,
  categories,
  treatments,
  testimonials,
  faqs,
}: Props) {
  const hero = sections.academy_hero;
  const about = sections.academy_about;
  const international = sections.academy_international;
  const stories = sections.academy_stories;
  const whyChoose = sections.academy_why_choose;
  const admissions = sections.academy_admissions;

  const fellowshipCat = categories.find((c) => c.slug === "academy-fellowships");
  const masterclassCat = categories.find((c) => c.slug === "academy-masterclasses");
  const workshopCat = categories.find((c) => c.slug === "academy-workshops");

  const fellowshipPrograms = treatments.filter((t) => t.category_id === fellowshipCat?.id);
  const masterclasses = treatments.filter((t) => t.category_id === masterclassCat?.id);
  const workshops = treatments.filter((t) => t.category_id === workshopCat?.id);

  const secondaryEmails = Array.isArray(settings.metadata?.secondary_emails)
    ? (settings.metadata.secondary_emails as string[])
    : ["iaasnacademy@gmail.com", "admissions.iaasn@gmail.com"];

  const brochureUrl = sanitizeUrl(String(settings.metadata?.brochure_url ?? ""));
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [selectedProg, setSelectedProg] = useState<TreatmentRow | null>(null);
  const [activeNav, setActiveNav] = useState("academy-about");

  useEffect(() => {
    const els = ACADEMY_NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el instanceof HTMLElement
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-140px 0px -45% 0px", threshold: [0, 0.2, 0.5] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const waHref = (programme: string) =>
    `${settings.whatsapp_url || `https://wa.me/${settings.whatsapp_number}`}?text=${buildWhatsAppQuickBookMessage(
      programme,
      settings.clinic_name,
      `Hello ${settings.clinic_name} Admissions Team, I'd like details on {treatment} (curriculum, batch dates, eligibility, and fee structure).`
    )}`;

  return (
    <div data-brand="academy" className="academy-page bg-[#FFFFFF] pt-[60px] text-[#101E33] sm:pt-[78px]">
      {story.enabled && <AcademyCinematicExperience story={story} />}
      {/* ===================================================================== */}
      {/* HERO                                                                  */}
      {/* ===================================================================== */}
      <section
        id="academy-intro"
        tabIndex={-1}
        className="relative scroll-mt-[60px] overflow-hidden border-b border-[#D2DFEE] bg-[linear-gradient(145deg,#FFFFFF_0%,#EEF4FB_55%,#F7FAFE_100%)] py-7 sm:scroll-mt-[78px] sm:py-16 lg:py-20"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(11,60,122,0.12),transparent_68%)] sm:h-96 sm:w-96"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(197,164,94,0.14),transparent_70%)]"
          aria-hidden
        />
        <div className="container-luxury relative grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <FadeIn>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A45E]/45 bg-white px-3 py-1 shadow-xs sm:gap-2.5 sm:px-4 sm:py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5A45E] sm:h-2 sm:w-2" aria-hidden />
                <span className="font-body text-[9px] font-semibold uppercase tracking-[0.14em] text-[#0B3C7A] sm:text-[11px] sm:tracking-[0.18em]">
                  {hero?.eyebrow || "Masterstroke Advanced PMU Academy"}
                </span>
              </div>
            </FadeIn>

            <RevealText>
              <h1 className="mt-3 font-heading text-[clamp(1.55rem,4.2vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#062652] sm:mt-5">
                {hero?.title || "Learn. Master. Transform."}
              </h1>
            </RevealText>

            <FadeIn delay={0.12}>
              <p className="mt-2 font-heading text-[14px] font-medium leading-snug text-[#2563A8] sm:mt-3 sm:text-[21px]">
                {hero?.subtitle ||
                  "Where beauty meets science, precision meets artistry, and education creates professionals."}
              </p>
              <p className="mt-2.5 max-w-xl font-body text-[12.5px] leading-[1.64] text-[#3B4C66] sm:mt-4 sm:text-[15px] sm:leading-[1.82]">
                {hero?.description}
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-3.5">
                <a
                  href={hero?.primary_cta_href || "#academy-programmes"}
                  className="focus-luxury inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#0B3C7A] px-4 py-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap shadow-[0_10px_24px_rgba(11,60,122,0.24)] transition-all hover:bg-[#062652] sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
                >
                  <span>{hero?.primary_cta_label || "Explore Programmes"}</span>
                  <AppIcon name="ArrowRight" className="h-3.5 w-3.5 shrink-0 text-[#F1CF8D] sm:h-4 sm:w-4" />
                </a>
                <a
                  href={hero?.secondary_cta_href || "#academy-admissions"}
                  className="focus-luxury inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#0B3C7A]/35 bg-white px-4 py-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0B3C7A] whitespace-nowrap transition-all hover:border-[#0B3C7A] hover:bg-[#EEF4FB] sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
                >
                  <span>{hero?.secondary_cta_label || "Register Now"}</span>
                </a>
              </div>
            </FadeIn>

            {/* Academy Key Metrics Strip */}
            <FadeIn delay={0.26}>
              <div className="mt-5 grid max-w-[500px] grid-cols-3 gap-2 border-t border-[#D2DFEE] pt-4 sm:mt-8 sm:gap-3.5 sm:pt-5">
                {ACADEMY_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#D2DFEE] bg-white/90 px-2.5 py-2.5 text-center shadow-xs sm:rounded-2xl sm:px-4 sm:py-3.5"
                  >
                    <p className="font-heading text-[16px] font-bold leading-none text-[#0B3C7A] sm:text-[24px]">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-body text-[8.5px] font-semibold uppercase leading-tight tracking-[0.07em] text-[#3B4C66] sm:text-[10px] sm:tracking-[0.12em]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-6">
            <RevealImage className="relative mx-auto max-w-[560px] overflow-hidden rounded-2xl border border-[#C5A45E]/40 bg-white p-2 shadow-[0_18px_46px_rgba(6,38,82,0.14)] sm:rounded-3xl sm:p-2.5 sm:shadow-[0_28px_68px_rgba(6,38,82,0.16)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:aspect-[4/3] sm:rounded-2xl">
                <Image
                  src={hero?.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/academy/academy-hero.jpg"}
                  alt={hero?.image_alt || "MAP Academy practical brow calibration training"}
                  fill
                  priority={!story.enabled}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,38,82,0.34),transparent_48%)]"
                  aria-hidden
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#F1CF8D]/60 bg-[#062652]/85 px-2.5 py-1 font-body text-[9px] font-semibold uppercase tracking-[0.12em] text-[#F1CF8D] backdrop-blur-xs sm:px-3 sm:text-[10px]">
                  <AppIcon name="Award" className="h-3 w-3" />
                  <span>Certified Training</span>
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1.5 pb-0.5 sm:mt-3 sm:gap-3 sm:px-2 sm:pb-1">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-[#EEF4FB] sm:h-11 sm:w-11">
                    <Image
                      src={
                        (typeof settings.metadata?.crest_logo_url === "string" &&
                          settings.metadata.crest_logo_url.trim()) ||
                        (settings.about_logo_url &&
                        !settings.about_logo_url.endsWith("/map-academy-logo.jpg")
                          ? settings.about_logo_url
                          : "/images/branding/map-academy-crest-4k.png")
                      }
                      alt={`${settings.clinic_name} logo`}
                      fill
                      sizes="44px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-logo text-[12px] font-bold tracking-[0.06em] text-[#062652] sm:text-[13.5px]">
                      MAP ACADEMY
                    </p>
                    <p className="font-body text-[9.5px] text-[#3B4C66] sm:text-[11px]">
                      Masterstroke Advanced PMU Academy
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF4FB] px-2.5 py-1 font-body text-[8.5px] font-semibold uppercase tracking-[0.1em] text-[#0B3C7A] sm:px-3 sm:text-[10px] sm:tracking-[0.12em]">
                  <AppIcon name="MapPin" className="h-3 w-3" />
                  <span>Chennai</span>
                </span>
              </div>
            </RevealImage>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* STICKY ACADEMIC NAV — highlights active section on scroll             */}
      {/* ===================================================================== */}
      <nav
        aria-label="MAP Academy sections"
        className="sticky top-[60px] z-30 border-b border-[#D2DFEE] bg-white/95 shadow-[0_4px_16px_rgba(6,38,82,0.05)] backdrop-blur-md sm:top-[78px]"
      >
        <div className="container-luxury no-scrollbar flex touch-pan-x items-center gap-1.5 overflow-x-auto overscroll-x-contain py-2 sm:gap-2 sm:py-3">
          {ACADEMY_NAV.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "focus-luxury inline-flex min-h-[34px] shrink-0 items-center rounded-full border px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.1em] transition-all whitespace-nowrap sm:min-h-[42px] sm:px-4 sm:py-1.5 sm:text-[11.5px] sm:tracking-[0.12em]",
                  isActive
                    ? "border-[#0B3C7A] bg-[#0B3C7A] text-white shadow-xs"
                    : "border-[#D2DFEE] bg-[#F7FAFD] text-[#0B3C7A] hover:border-[#0B3C7A] hover:bg-[#EEF4FB]"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>

      {/* ===================================================================== */}
      {/* 1. ABOUT MAP ACADEMY                                                  */}
      {/* ===================================================================== */}
      <section id="academy-about" className="scroll-mt-[126px] py-9 sm:scroll-mt-[152px] sm:py-16 lg:py-20">
        <div className="container-luxury grid grid-cols-1 items-center gap-5 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealImage className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#D2DFEE] shadow-[0_14px_36px_rgba(6,38,82,0.12)] sm:aspect-[4/4.1] sm:rounded-3xl">
              <Image
                src={about?.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-fellowship.jpg"}
                alt={about?.image_alt || "PMU hands-on clinical workstation lab at MAP Academy"}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,38,82,0.42),transparent_48%)]"
                aria-hidden
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 font-body text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#062652] backdrop-blur-xs sm:text-[10.5px]">
                <AppIcon name="Sparkles" className="h-3 w-3 text-[#C5A45E]" />
                <span>Chennai Flagship Campus</span>
              </span>
            </RevealImage>
          </div>
          <div className="lg:col-span-7">
            <FadeIn>
              <div className="flex items-center gap-2">
                <span className="block h-[2px] w-7 bg-[#C5A45E]" aria-hidden />
                <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#2563A8] sm:text-[11px] sm:tracking-[0.22em]">
                  1. {about?.eyebrow || "About MAP Academy"}
                </p>
              </div>
              <h2 className="mt-1.5 font-heading text-[clamp(1.28rem,3vw,2.7rem)] font-bold leading-tight text-[#062652] sm:mt-2.5">
                {about?.title || "Building the Next Generation of Beauty and Aesthetic Professionals."}
              </h2>
              <div className="mt-3 space-y-2.5 font-body text-[12.5px] leading-[1.64] text-[#3B4C66] sm:mt-5 sm:space-y-4 sm:text-[15px] sm:leading-[1.82]">
                {(about?.body_paragraphs ?? []).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
                {["Science-Backed Curriculum", "Live Clinical Practice", "Global Certification"].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D2DFEE] bg-[#F7FAFD] px-3 py-1 font-body text-[10px] font-semibold text-[#0B3C7A] sm:px-3.5 sm:py-1.5 sm:text-[11.5px]"
                  >
                    <AppIcon name="CheckCircle2" className="h-3.5 w-3.5 text-[#C5A45E]" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. FELLOWSHIP PROGRAMMES — Horizontal Rail on mobile/tablet           */}
      {/* ===================================================================== */}
      {fellowshipCat ? (
        <section
          id="academy-programmes"
          className="scroll-mt-[126px] border-y border-[#D2DFEE] bg-[#EEF4FB]/60 py-9 sm:scroll-mt-[152px] sm:py-16 lg:py-20"
        >
          <div className="container-luxury">
            <FadeIn className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2">
                  <span className="block h-[2px] w-7 bg-[#C5A45E]" aria-hidden />
                  <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#2563A8] sm:text-[11px] sm:tracking-[0.22em]">
                    2. {fellowshipCat.name}
                  </p>
                </div>
                <h2 className="mt-1.5 font-heading text-[clamp(1.28rem,3vw,2.7rem)] font-bold text-[#062652] sm:mt-2">
                  {fellowshipCat.title}
                </h2>
                <p className="mt-1.5 font-body text-[12px] leading-relaxed text-[#3B4C66] sm:mt-2.5 sm:text-[15px]">
                  Our fellowship programmes are designed for individuals seeking comprehensive knowledge and structured professional training in Permanent Makeup and advanced aesthetic techniques.
                </p>
              </div>
              <a
                href="#academy-admissions"
                className="focus-luxury inline-flex min-h-[40px] w-fit shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0B3C7A] px-4 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap shadow-xs hover:bg-[#062652] sm:min-h-[46px] sm:gap-2 sm:px-6 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
              >
                <span>Enquire About Admissions</span>
                <AppIcon name="ArrowRight" className="h-3.5 w-3.5 text-[#F1CF8D] sm:h-4 sm:w-4" />
              </a>
            </FadeIn>

            <div className="mt-5 sm:mt-9">
              <AcademyFellowshipRail itemCount={fellowshipPrograms.length}>
                {fellowshipPrograms.map((prog) => (
                  <article
                    key={prog.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedProg(prog)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProg(prog);
                      }
                    }}
                    className="focus-luxury group flex min-w-0 shrink-0 grow-0 cursor-pointer snap-start basis-[80%] flex-col overflow-hidden rounded-2xl border border-[#D2DFEE] bg-white text-left shadow-xs transition-all hover:border-[#0B3C7A] hover:shadow-[0_14px_32px_rgba(6,38,82,0.1)] sm:basis-[48%] sm:rounded-3xl lg:shrink lg:grow lg:basis-0"
                  >
                    {prog.image_url ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF4FB]">
                        <Image
                          src={prog.image_url}
                          alt={prog.image_alt || prog.name}
                          fill
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 48vw, 33vw"
                          className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        {prog.badge ? (
                          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#0B3C7A] px-2.5 py-0.5 font-body text-[8.5px] font-semibold uppercase tracking-[0.1em] text-[#F1CF8D] sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.12em]">
                            {prog.badge}
                          </span>
                        ) : null}
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col p-3.5 sm:p-6">
                      <h3 className="font-heading text-[15.5px] font-bold leading-snug text-[#062652] sm:text-[21px]">
                        {prog.name}
                      </h3>
                      <p className="mt-1.5 font-body text-[12px] leading-relaxed text-[#3B4C66] sm:mt-2 sm:text-[14px]">
                        {prog.full_description}
                      </p>

                      {prog.benefits?.length ? (
                        <div className="mt-3 flex-1 border-t border-[#EEF4FB] pt-3 sm:mt-5 sm:pt-4">
                          <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#2563A8] sm:text-[11px] sm:tracking-[0.16em]">
                            Key Learning Areas
                          </p>
                          <ul className="mt-2 space-y-1.5 sm:mt-3 sm:space-y-2">
                            {prog.benefits.map((area) => (
                              <li
                                key={area}
                                className="flex items-start gap-2 font-body text-[11.5px] text-[#101E33] sm:text-[13.5px]"
                              >
                                <AppIcon
                                  name="CheckCircle2"
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3C7A] sm:h-4 sm:w-4"
                                />
                                <span>{area}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <p className="mt-3 flex-1 rounded-xl border border-[#D2DFEE] bg-[#F7FAFD] p-3 font-body text-[11.5px] leading-relaxed text-[#3B4C66] sm:mt-4 sm:p-3.5 sm:text-[13px]">
                          {prog.follow_up_description || fellowshipCat.description}
                        </p>
                      )}

                      <a
                        href={waHref(prog.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="focus-luxury mt-4 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full border border-[#0B3C7A]/35 bg-[#EEF4FB] px-4 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0B3C7A] transition-colors hover:bg-[#0B3C7A] hover:text-white sm:mt-6 sm:min-h-[42px] sm:gap-2 sm:py-2 sm:text-[11.5px] sm:tracking-[0.12em]"
                      >
                        <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                        <span>Request Syllabus & Batches</span>
                      </a>
                    </div>
                  </article>
                ))}
              </AcademyFellowshipRail>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#C5A45E]/40 bg-white px-4 py-3 text-center font-body text-[11.5px] font-medium text-[#062652] shadow-xs sm:mt-6 sm:rounded-2xl sm:px-5 sm:py-3.5 sm:text-[13.5px]">
              <AppIcon name="Award" className="h-4 w-4 shrink-0 text-[#C5A45E]" />
              <span>{fellowshipCat.description}</span>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 3. MASTERCLASSES & 4. INDIVIDUAL WORKSHOPS                            */}
      {/* ===================================================================== */}
      <section id="academy-masterclasses" className="scroll-mt-[126px] py-9 sm:scroll-mt-[152px] sm:py-20">
        <div className="container-luxury grid grid-cols-1 gap-4 sm:gap-8 lg:grid-cols-12">
          {masterclassCat ? (
            <div className="flex flex-col overflow-hidden rounded-2xl border border-[#D2DFEE] bg-[#F7FAFD] shadow-xs sm:rounded-3xl lg:col-span-7">
              {masterclasses[0]?.image_url ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF4FB] sm:aspect-[16/10]">
                  <Image
                    src={masterclasses[0].image_url}
                    alt={masterclasses[0].image_alt || masterclassCat.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-contain object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,38,82,0.38),transparent_55%)]"
                    aria-hidden
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1 font-body text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#0B3C7A] backdrop-blur-xs sm:text-[10.5px]">
                    3. {masterclassCat.name}
                  </span>
                </div>
              ) : null}
              <div className="p-4 sm:p-8">
                <h2 className="font-heading text-[18px] font-bold text-[#062652] sm:text-[26px]">
                  {masterclassCat.title}
                </h2>
                <p className="mt-1.5 font-body text-[12px] leading-relaxed text-[#3B4C66] sm:mt-2 sm:text-[14.5px]">
                  {masterclassCat.description}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:mt-6 sm:gap-2.5">
                  {(masterclasses[0]?.benefits ?? []).map((topic) => (
                    <div
                      key={topic}
                      className="flex items-start gap-2 rounded-xl border border-[#D2DFEE] bg-white p-2.5 font-body text-[11.5px] font-medium text-[#101E33] shadow-xs sm:gap-2.5 sm:p-3.5 sm:text-[13.5px]"
                    >
                      <AppIcon name="Award" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3C7A] sm:h-4 sm:w-4" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 sm:mt-6">
                  <a
                    href="#academy-admissions"
                    className="focus-luxury inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0B3C7A] px-5 py-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white shadow-xs hover:bg-[#062652] sm:min-h-[44px] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-[12px] sm:tracking-[0.12em]"
                  >
                    <span>View Upcoming Masterclasses</span>
                    <AppIcon name="ArrowRight" className="h-3.5 w-3.5 text-[#F1CF8D] sm:h-4 sm:w-4" />
                  </a>
                </div>
              </div>
            </div>
          ) : null}

          {workshopCat ? (
            <div
              id="academy-workshops"
              className="flex scroll-mt-[126px] flex-col justify-between overflow-hidden rounded-2xl border border-[#C5A45E]/35 bg-[#062652] text-white shadow-[0_18px_42px_rgba(6,38,82,0.2)] sm:scroll-mt-[152px] sm:rounded-3xl lg:col-span-5"
            >
              <div>
                {workshops[0]?.image_url ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#082F63] sm:aspect-[16/10]">
                    <Image
                      src={workshops[0].image_url}
                      alt={workshops[0].image_alt || workshopCat.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-contain object-center"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,38,82,0.75),transparent_60%)]"
                      aria-hidden
                    />
                    <span className="absolute bottom-3 left-3 rounded-full border border-[#F1CF8D]/50 bg-[#062652]/85 px-3 py-1 font-body text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#F1CF8D] backdrop-blur-xs sm:text-[10.5px]">
                      4. {workshopCat.name}
                    </span>
                  </div>
                ) : null}
                <div className="p-4 sm:p-8">
                  <h2 className="font-heading text-[18px] font-bold text-white sm:text-[26px]">
                    {workshopCat.title}
                  </h2>
                  <p className="mt-1.5 font-body text-[12px] leading-relaxed text-white/80 sm:mt-2 sm:text-[14.5px]">
                    For professionals who prefer specialised training in a particular technique, we offer individual workshops with focused mentorship. These workshops are suitable for:
                  </p>

                  <ul className="mt-3.5 space-y-2 sm:mt-5 sm:space-y-3">
                    {(workshops[0]?.benefits ?? []).map((audience) => (
                      <li
                        key={audience}
                        className="flex items-start gap-2 rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 font-body text-[12px] text-white/95 sm:gap-2.5 sm:px-4 sm:py-3 sm:text-[14px]"
                      >
                        <AppIcon name="UserCheck" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F1CF8D] sm:h-4 sm:w-4" />
                        <span>{audience}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-8 sm:pb-8">
                <p className="mb-3 font-body text-[11.5px] text-white/75 sm:mb-4 sm:text-[13px]">
                  {workshopCat.description}
                </p>
                <a
                  href="#academy-admissions"
                  className="focus-luxury inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#062652] hover:bg-[#EEF4FB] sm:min-h-[44px] sm:gap-2 sm:px-6 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
                >
                  <span>Book an Individual Workshop</span>
                  <AppIcon name="ArrowRight" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. INTERNATIONAL TRAINING OPPORTUNITIES                               */}
      {/* ===================================================================== */}
      {international ? (
        <section
          id="academy-international"
          className="relative scroll-mt-[126px] overflow-hidden bg-[#0B3C7A] py-10 text-white sm:scroll-mt-[152px] sm:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(197,164,94,0.18),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(147,197,253,0.14),transparent_52%)]"
            aria-hidden
          />
          <div className="container-luxury relative grid grid-cols-1 items-center gap-5 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <FadeIn>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F1CF8D]/40 bg-white/10 px-3 py-1 font-body text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#F1CF8D] sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.18em]">
                  <AppIcon name="Globe" className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span>5. International Training · 25+ Countries</span>
                </div>
                <h2 className="mt-2 font-heading text-[clamp(1.3rem,3.2vw,2.8rem)] font-bold text-white sm:mt-3">
                  {international.title}
                </h2>
                <p className="mt-2 font-body text-[12px] leading-[1.64] text-white/85 sm:mt-3 sm:text-[15px] sm:leading-[1.82]">
                  {international.description}
                </p>
              </FadeIn>

              <ul className="mt-4 grid grid-cols-1 gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-3">
                {international.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-2.5 rounded-xl border border-white/18 bg-white/10 px-3.5 py-2.5 font-body text-[12px] text-white backdrop-blur-xs sm:px-4 sm:py-3 sm:text-[13.5px]"
                  >
                    <AppIcon name={item.icon_name || "Globe"} className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F1CF8D] sm:h-4 sm:w-4" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 sm:mt-7">
                <a
                  href="#academy-admissions"
                  className="focus-luxury inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-5 py-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0B3C7A] shadow-md hover:bg-[#EEF4FB] sm:min-h-[46px] sm:gap-2 sm:px-7 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
                >
                  <span>{international.primary_cta_label || "Explore International Opportunities"}</span>
                  <AppIcon name="ArrowRight" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <RevealImage className="relative aspect-[16/9.5] overflow-hidden rounded-2xl border border-[#F1CF8D]/35 shadow-2xl sm:aspect-[4/3.6] sm:rounded-3xl">
                <Image
                  src={international.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/academy/story-reception.jpg"}
                  alt={international.image_alt || "Modern blue and marble reception lobby at MAP Academy"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#062652]/85 px-3 py-1 font-body text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#F1CF8D] backdrop-blur-xs">
                  <AppIcon name="Globe" className="h-3 w-3" />
                  <span>25+ Countries</span>
                </span>
              </RevealImage>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 6. STUDENT ACHIEVEMENTS & SUCCESS STORIES                             */}
      {/* ===================================================================== */}
      {stories ? (
        <section id="academy-stories" className="scroll-mt-[126px] py-9 sm:scroll-mt-[152px] sm:py-20">
          <div className="container-luxury grid grid-cols-1 items-center gap-5 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <RevealImage className="relative aspect-[16/9.5] overflow-hidden rounded-2xl border border-[#D2DFEE] shadow-[0_14px_38px_rgba(6,38,82,0.12)] sm:aspect-[4/3.5] sm:rounded-3xl">
                <Image
                  src={stories.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-stories.jpg"}
                  alt={stories.image_alt || "Indian graduates celebrating certification at MAP Academy"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </RevealImage>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center gap-2">
                <span className="block h-[2px] w-7 bg-[#C5A45E]" aria-hidden />
                <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#2563A8] sm:text-[11px] sm:tracking-[0.22em]">
                  6. {stories.eyebrow}
                </p>
              </div>
              <h2 className="mt-1.5 font-heading text-[clamp(1.28rem,3vw,2.6rem)] font-bold text-[#062652] sm:mt-2">
                {stories.title}
              </h2>
              <p className="mt-2 font-body text-[12px] leading-[1.64] text-[#3B4C66] sm:mt-3 sm:text-[15px] sm:leading-[1.8]">
                {stories.description}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
                {stories.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 rounded-xl border border-[#D2DFEE] bg-[#F7FAFD] p-2.5 sm:gap-3 sm:p-3.5"
                  >
                    <AppIcon name={item.icon_name || "Award"} className="h-3.5 w-3.5 shrink-0 text-[#0B3C7A] sm:h-4 sm:w-4" />
                    <span className="font-body text-[11px] font-medium leading-snug text-[#062652] sm:text-[13.5px]">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>

              {testimonials.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-4">
                  {testimonials.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-xl border border-[#D2DFEE] bg-white p-3.5 shadow-xs sm:rounded-2xl sm:p-5"
                    >
                      <span className="font-heading text-[22px] leading-none text-[#C5A45E]" aria-hidden>
                        &ldquo;
                      </span>
                      <p className="font-body text-[12px] leading-relaxed text-[#3B4C66] sm:text-[13.5px]">
                        {t.quote}
                      </p>
                      <p className="mt-2 font-heading text-[13.5px] font-bold text-[#062652] sm:text-[15px]">
                        — {t.reviewer_name}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="mt-4 sm:mt-6">
                <a
                  href="#academy-admissions"
                  className="focus-luxury inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#0B3C7A]/35 bg-white px-5 py-2 font-body text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0B3C7A] hover:bg-[#0B3C7A] hover:text-white sm:min-h-[44px] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-[12px] sm:tracking-[0.14em]"
                >
                  <span>{stories.primary_cta_label || "Explore Our Student Stories"}</span>
                  <AppIcon name="ArrowRight" className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 7. WHY CHOOSE MAP ACADEMY — 1-by-1 horizontal rows on mobile          */}
      {/* ===================================================================== */}
      {whyChoose ? (
        <section className="border-y border-[#D2DFEE] bg-[#EEF4FB]/60 py-9 sm:py-20">
          <div className="container-luxury">
            <FadeIn className="max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="block h-[2px] w-7 bg-[#C5A45E]" aria-hidden />
                <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#2563A8] sm:text-[11px] sm:tracking-[0.22em]">
                  7. {whyChoose.eyebrow}
                </p>
              </div>
              <h2 className="mt-1.5 font-heading text-[clamp(1.28rem,3vw,2.6rem)] font-bold text-[#062652] sm:mt-2">
                {whyChoose.title}
              </h2>
            </FadeIn>

            <StaggerContainer className="mt-4 grid grid-cols-1 gap-2 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {whyChoose.items.map((item) => (
                <StaggerItem
                  key={item.id}
                  className="flex flex-row items-center gap-3 rounded-xl border border-[#D2DFEE] bg-white px-3.5 py-2.5 shadow-xs transition-colors hover:border-[#0B3C7A]/45 sm:flex-col sm:items-start sm:gap-3 sm:rounded-2xl sm:p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FB] text-[#0B3C7A] sm:h-10 sm:w-10 sm:rounded-xl">
                    <AppIcon name={item.icon_name || "GraduationCap"} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <p className="font-heading text-[12.5px] font-bold leading-snug text-[#062652] sm:text-[17px]">
                    {item.title}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      ) : null}

      {faqs.length > 0 ? (
        <section className="border-b border-[#D2DFEE] py-8 sm:py-14">
          <div className="container-luxury max-w-4xl space-y-2.5 sm:space-y-3">
            <h2 className="font-heading text-[18px] font-bold text-[#062652] sm:text-[26px]">
              Admissions FAQs
            </h2>
            {faqs.map((faq) => (
              <details
                key={faq.id}
                className="group rounded-xl border border-[#D2DFEE] bg-[#F7FAFD] p-3.5 transition-colors open:border-[#0B3C7A]/45 open:bg-white sm:rounded-2xl sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-[13.5px] font-semibold text-[#062652] [&::-webkit-details-marker]:hidden sm:text-[17px]">
                  <span>{faq.question}</span>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D2DFEE] bg-white text-[#0B3C7A] transition-transform duration-300 group-open:rotate-180">
                    <AppIcon name="ChevronDown" className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <p className="mt-2.5 border-t border-[#D2DFEE]/70 pt-2.5 font-body text-[12px] leading-relaxed text-[#3B4C66] sm:text-[14px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 8 & 9. ADMISSIONS, BROCHURE & CONTACT MAP ACADEMY                     */}
      {/* ===================================================================== */}
      <section id="academy-admissions" className="scroll-mt-[126px] py-10 sm:scroll-mt-[152px] sm:py-20">
        <div className="container-luxury grid grid-cols-1 gap-5 sm:gap-10 lg:grid-cols-12">
          <div className="space-y-4 sm:space-y-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="block h-[2px] w-7 bg-[#C5A45E]" aria-hidden />
                <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#2563A8] sm:text-[11px] sm:tracking-[0.22em]">
                  8. {admissions?.eyebrow || "Admissions & Enquiries"}
                </p>
              </div>
              <h2 className="mt-1.5 font-heading text-[clamp(1.28rem,3vw,2.5rem)] font-bold text-[#062652] sm:mt-2">
                {admissions?.title || "Your Professional Journey Starts Here."}
              </h2>
              <p className="mt-2 font-body text-[12px] leading-relaxed text-[#3B4C66] sm:mt-3 sm:text-[14.5px]">
                {admissions?.description}
              </p>
            </div>

            <div className="rounded-xl border border-[#D2DFEE] bg-[#F7FAFD] p-4 sm:rounded-2xl sm:p-5">
              <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#0B3C7A] sm:text-[11px] sm:tracking-[0.16em]">
                Admission Process
              </p>
              <ol className="relative mt-3 space-y-2.5 before:absolute before:bottom-3 before:left-[9.5px] before:top-3 before:w-px before:bg-[#D2DFEE] sm:before:left-[11.5px]">
                {(admissions?.items ?? []).map((step, i) => (
                  <li key={step.id} className="relative flex items-start gap-2.5 font-body text-[12px] text-[#062652] sm:gap-3 sm:text-[13.5px]">
                    <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0B3C7A] text-[10px] font-bold text-[#F1CF8D] sm:h-6 sm:w-6 sm:text-[11px]">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step.title}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              <a
                href="#booking"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0B3C7A] px-4 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap shadow-xs hover:bg-[#062652] sm:min-h-[44px] sm:px-5 sm:py-2 sm:text-[11.5px] sm:tracking-[0.12em]"
              >
                <span>Apply for Admission</span>
              </a>
              <button
                type="button"
                onClick={() => setBrochureOpen(true)}
                className="focus-luxury inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#0B3C7A] bg-white px-4 py-1.5 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0B3C7A] whitespace-nowrap transition-colors hover:bg-[#EEF4FB] sm:min-h-[44px] sm:px-5 sm:py-2 sm:text-[11.5px] sm:tracking-[0.12em]"
              >
                <AppIcon name="Download" className="h-3.5 w-3.5" />
                <span>Download Course Brochure</span>
              </button>
            </div>

            {/* Contact MAP Academy */}
            <div className="rounded-xl border border-[#C5A45E]/30 bg-[#062652] p-4 text-white shadow-[0_14px_34px_rgba(6,38,82,0.18)] sm:rounded-2xl sm:p-6">
              <p className="font-body text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#F1CF8D] sm:text-[11px] sm:tracking-[0.2em]">
                9. Contact MAP Academy
              </p>
              <p className="mt-1 font-heading text-[18px] font-bold sm:text-[21px]">MAP ACADEMY</p>
              <p className="font-body text-[10.5px] text-[#93C5FD] sm:text-[12px]">
                Masterstroke Advanced PMU Academy
              </p>
              <ul className="mt-3 space-y-2 border-t border-white/15 pt-3 font-body text-[12px] text-white/90 sm:mt-4 sm:space-y-2.5 sm:pt-4 sm:text-[13.5px]">
                <li className="flex items-start gap-2 sm:gap-2.5">
                  <AppIcon name="MapPin" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F1CF8D] sm:h-4 sm:w-4" />
                  <span>{settings.address}</span>
                </li>
                <li>
                  <a href={`tel:${settings.phone}`} className="inline-flex items-center gap-2 hover:text-[#F1CF8D] sm:gap-2.5">
                    <AppIcon name="Phone" className="h-3.5 w-3.5 text-[#F1CF8D] sm:h-4 sm:w-4" />
                    <span>{settings.phone_display}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${settings.email}`} className="inline-flex items-center gap-2 break-all hover:text-[#F1CF8D] sm:gap-2.5">
                    <AppIcon name="Mail" className="h-3.5 w-3.5 shrink-0 text-[#F1CF8D] sm:h-4 sm:w-4" />
                    <span>{settings.email}</span>
                  </a>
                </li>
                {secondaryEmails.map((em) => (
                  <li key={em}>
                    <a href={`mailto:${em}`} className="inline-flex items-center gap-2 break-all hover:text-[#F1CF8D] sm:gap-2.5">
                      <AppIcon name="Mail" className="h-3.5 w-3.5 shrink-0 text-[#F1CF8D] sm:h-4 sm:w-4" />
                      <span>{em}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5">
                <a
                  href={settings.whatsapp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#062652] hover:bg-[#EEF4FB] sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.12em]"
                >
                  <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                  <span>Chat With Admissions Team</span>
                </a>
                <Link
                  href="#academy-programmes"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F1CF8D]/40 px-3.5 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F1CF8D] hover:bg-white/10 sm:px-4 sm:text-[11px] sm:tracking-[0.12em]"
                >
                  <span>View Upcoming Batches</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AppointmentForm
              settings={settings}
              categories={settings.booking_categories}
              sourcePage="/map-academy"
              brandKey="academy"
              defaultEnquiryType="admission"
              accentVariant="academy"
              categoryLabel="Programme / Track *"
              formTitle="Admissions & Course Enquiry"
              submitLabel="Submit Enquiry & Chat on WhatsApp"
              helperText="Your admission enquiry is recorded for our academic counsellor and opens WhatsApp (+91 93808 36369) with your selected programme details."
              consentLabel="I consent to MAP Academy storing my contact details solely to share curriculum, eligibility, fee structure, and batch schedules."
            />
          </div>
        </div>

        {/* Closing Statement */}
        <div className="container-luxury mt-8 sm:mt-14">
          <div className="rounded-2xl border border-[#C5A45E]/45 bg-[linear-gradient(135deg,#062652_0%,#0B3C7A_100%)] px-5 py-7 text-center text-white shadow-[0_18px_46px_rgba(6,38,82,0.24)] sm:rounded-3xl sm:px-6 sm:py-10">
            <p className="font-logo text-[18px] font-bold tracking-[0.1em] text-[#F1CF8D] sm:text-[26px]">
              MAP ACADEMY
            </p>
            <p className="mt-1.5 font-heading text-[14.5px] text-white/95 sm:mt-2 sm:text-[22px]">
              MAP Academy – Empowering Artists Through Education, Expertise and Global Opportunities.
            </p>
          </div>
        </div>
      </section>

      <BrochureRequestModal
        open={brochureOpen}
        onOpenChange={setBrochureOpen}
        settings={settings}
        brochureUrl={brochureUrl}
      />

      <TreatmentDetailModal
        treatment={selectedProg}
        open={Boolean(selectedProg)}
        onOpenChange={(open) => {
          if (!open) setSelectedProg(null);
        }}
        brandKey="academy"
        settings={settings}
        categoryLabel={fellowshipCat?.name || "Fellowship Programme"}
        customWhatsAppHref={selectedProg ? waHref(selectedProg.name) : undefined}
      />
    </div>
  );
}
