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
import { AppIcon, SiInstagram, SiWhatsapp } from "@/components/icons/IconRegistry";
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
        className="relative flex min-h-[82svh] w-full items-center overflow-hidden border-b border-[#E6DCE8] bg-[#FCFBF8] pt-[70px] sm:min-h-[86svh] sm:pt-[84px]"
      >
        {/* Still full-bleed background image */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <Image
            src={
              hero?.image_url ||
              "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/elara/elara-hero-modern.jpg"
            }
            alt={hero?.image_alt || "Modern luxury Mayon Elara editorial studio portrait"}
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
          className="container-luxury relative z-10 py-10 sm:py-16 lg:py-20"
        >
          <div className="max-w-2xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B38]/45 bg-white/90 px-3.5 py-1 shadow-xs backdrop-blur-xs sm:px-4 sm:py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C59B38]" aria-hidden />
                <span className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3A0642] sm:text-[11px] sm:tracking-[0.2em]">
                  {hero?.eyebrow || "NAILS. BROWS. LASHES."}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.06}>
              <h1 className="mt-4 font-logo text-[clamp(2rem,4.9vw+0.4rem,4.2rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#3A0642] sm:mt-5">
                {hero?.title || "You are beauty, beautifully detailed."}
              </h1>
            </FadeIn>

            <FadeIn delay={0.12}>
              <p className="mt-2.5 font-heading text-[18px] italic text-[#9A7422] sm:mt-3.5 sm:text-[23px]">
                {hero?.subtitle || "Beauty Is in the Details. We Perfect Them."}
              </p>
              <div className="mt-3.5 space-y-2.5 font-body text-[14px] leading-[1.7] text-[#3E3242] sm:mt-4 sm:space-y-3 sm:text-[15.5px] sm:leading-[1.8]">
                {hero?.description ? <p className="font-medium text-[#2A1F2E]">{hero.description}</p> : null}
                {heroParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={hero?.primary_cta_href || "#elara-booking"}
                  className="focus-luxury inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#3A0642] px-7 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FCFBF8] shadow-[0_12px_28px_rgba(58,6,66,0.28)] transition-all hover:bg-[#240329]"
                >
                  <span>{hero?.primary_cta_label || "Book Your Appointment"}</span>
                  <AppIcon name="ArrowRight" className="h-4 w-4 text-[#C59B38]" />
                </a>
                <a
                  href={hero?.secondary_cta_href || "#elara-services"}
                  className="focus-luxury inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#3A0642]/35 bg-white/90 px-7 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#3A0642] backdrop-blur-xs transition-all hover:border-[#3A0642] hover:bg-[#F4EDF6]"
                >
                  <span>{hero?.secondary_cta_label || "Explore Our Services"}</span>
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.26}>
              <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#E6DCE8] pt-5 font-body text-[12.5px] text-[#453949]">
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="MapPin" className="h-4 w-4 text-[#C59B38]" />
                  <span>{settings.address_short}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="Clock" className="h-4 w-4 text-[#C59B38]" />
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
        aria-label="Mayon Elara sections"
        className="sticky top-[70px] z-30 border-b border-[#E6DCE8] bg-[#FCFBF8]/95 backdrop-blur-md sm:top-[84px]"
      >
        <div className="container-luxury no-scrollbar flex touch-pan-x items-center gap-2 overflow-x-auto overscroll-x-contain py-2.5 sm:py-3">
          {ELARA_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="focus-luxury inline-flex min-h-[42px] shrink-0 items-center rounded-full border border-[#E6DCE8] bg-white px-4 py-1.5 font-body text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#3A0642] transition-all hover:border-[#C59B38] hover:bg-[#3A0642] hover:text-white whitespace-nowrap"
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
        className="border-b border-[#E6DCE8] bg-[#F4EDF6]/50 py-10 sm:py-16 lg:py-20"
      >
        <div id="elara-pmu" className="container-luxury scroll-mt-[146px] sm:scroll-mt-[158px]">
          <FadeIn className="max-w-3xl">
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.22em]">
              {sigPmu?.eyebrow || "Our Signature Services"}
            </p>
            <h2 className="mt-1.5 font-heading text-[clamp(1.45rem,3.2vw,2.75rem)] font-bold text-[#3A0642] sm:mt-2">
              Permanent Makeup and Paramedical Micro Pigmentation
            </h2>
            <p className="mt-1.5 font-heading text-[15px] italic text-[#9A7422] sm:mt-2 sm:text-[18px]">
              {sigPmu?.subtitle || "Advanced Artistry. Beautifully Defined. Lasting Confidence."}
            </p>
            <p className="mt-2.5 font-body text-[13.5px] leading-[1.68] text-[#453949] sm:mt-3 sm:text-[15px] sm:leading-[1.8]">
              {sigPmu?.description}
            </p>
          </FadeIn>

          {/* Keyword Quick-Jump Strip */}
          <div
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Key Permanent Makeup and Paramedical treatments"
          >
            {ELARA_PMU_KEYWORDS.map((kw) => (
              <a
                key={kw.label}
                href={`#${kw.targetId}`}
                onClick={() => {
                  if (kw.subSlug) setActivePmuSub(kw.subSlug);
                }}
                className="focus-luxury inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#C59B38]/55 bg-white px-4 py-1.5 font-body text-[11.5px] font-semibold text-[#3A0642] shadow-xs transition-all hover:bg-[#3A0642] hover:text-[#F9E3A1]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#C59B38]" aria-hidden />
                <span>{kw.label}</span>
              </a>
            ))}
          </div>

          {/* Interactive Subcategory Tabs */}
          <div className="mt-5 flex flex-wrap gap-2.5" role="tablist" aria-label="PMU disciplines">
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
                    "focus-luxury min-h-[44px] rounded-full border px-5 py-2 font-body text-[12px] font-semibold uppercase tracking-[0.12em] transition-all",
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

          <div className="mt-8 space-y-12">
            {pmuSubs.map((sub) => {
              const items = bySub(sub.id);
              const isHighlighted = activePmuSub === sub.slug;
              const ctaText = pmuCtaMap[sub.slug] ?? `Explore ${sub.name}`;

              return (
                <div
                  key={sub.id}
                  id={`elara-sub-${sub.slug}`}
                  className={cn(
                    "scroll-mt-[146px] rounded-2xl border bg-white p-4 shadow-xs transition-all sm:scroll-mt-[158px] sm:rounded-3xl sm:p-8",
                    isHighlighted ? "border-[#C59B38] shadow-[0_14px_32px_rgba(58,6,66,0.08)]" : "border-[#E6DCE8]"
                  )}
                >
                  <div className="flex flex-col gap-3 border-b border-[#E6DCE8] pb-4 sm:pb-5 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <h3 className="font-heading text-[19px] font-bold text-[#3A0642] sm:text-[24px]">
                        {sub.name}
                      </h3>
                      <p className="mt-1 max-w-2xl font-body text-[13px] leading-relaxed text-[#5B4F5E] sm:mt-1.5 sm:text-[14.5px]">
                        {sub.description}
                      </p>
                    </div>
                    <a
                      href="#elara-booking"
                      className="focus-luxury inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#3A0642]/30 bg-[#F4EDF6]/65 px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3A0642] hover:bg-[#3A0642] hover:text-white sm:px-5 sm:text-[11.5px]"
                    >
                      <span>{ctaText}</span>
                      <AppIcon name="ArrowRight" className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <StaggerContainer className="mt-4 grid grid-cols-1 gap-3.5 sm:mt-6 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                      <StaggerItem
                        key={item.id}
                        className="group flex flex-col overflow-hidden rounded-xl border border-[#E6DCE8] bg-[#FCFBF8] transition-all hover:border-[#C59B38] sm:rounded-2xl"
                      >
                        {item.image_url ? (
                          <div className="relative aspect-[16/9] max-h-[168px] w-full overflow-hidden bg-[#F4EDF6] sm:aspect-[16/10] sm:max-h-none">
                            <Image
                              src={item.image_url}
                              alt={item.image_alt || item.name}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {item.badge ? (
                              <span className="absolute left-3 top-3 rounded-full bg-[#3A0642] px-2.5 py-0.5 font-body text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#F9E3A1] sm:px-3 sm:py-1 sm:text-[10px]">
                                {item.badge}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                        <div className="flex flex-1 flex-col p-4 sm:p-5">
                          <h4 className="font-heading text-[16.5px] font-semibold text-[#3A0642] sm:text-[19px]">
                            {item.name}
                          </h4>
                          <p className="mt-1.5 flex-1 font-body text-[12.5px] leading-relaxed text-[#5B4F5E] sm:mt-2 sm:text-[13.5px]">
                            {item.full_description}
                          </p>
                          <a
                            href={waHref(item.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-luxury mt-3 inline-flex min-h-[36px] items-center gap-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.13em] text-[#3A0642] hover:text-[#9A7422] sm:mt-4 sm:text-[11.5px]"
                          >
                            <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                            <span>Enquire on WhatsApp</span>
                          </a>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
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
        <section id="elara-smp" className="bg-[#240329] py-16 text-[#FCFBF8] sm:py-20">
          <div className="container-luxury">
            <FadeIn className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6B463]">
                  3. {smpCat.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold text-white">
                  {smpCat.title}
                </h2>
                <p className="mt-3 font-body text-[15px] leading-[1.8] text-white/80">
                  {smpCat.description} We offer customised scalp micropigmentation solutions for both men and women. Every treatment is planned according to individual scalp characteristics, hair patterns and desired outcomes.
                </p>
              </div>
              <a
                href={waHref("Scalp Micropigmentation (SMP) Consultation")}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-luxury inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-[#C59B38] px-6 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#240329] transition-colors hover:bg-[#D6B463]"
              >
                <span>Book an SMP Consultation</span>
                <AppIcon name="ArrowRight" className="h-4 w-4" />
              </a>
            </FadeIn>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {byCat(smpCat.id).map((smpItem) => (
                <FadeIn
                  key={smpItem.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#C59B38]/30 bg-[#3A0642]/65"
                >
                  {smpItem.image_url ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#18021C]">
                      <Image
                        src={smpItem.image_url}
                        alt={smpItem.image_alt || smpItem.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-heading text-[22px] font-bold text-[#F9E3A1]">
                      {smpItem.name}
                    </h3>
                    <p className="mt-2 font-body text-[14px] leading-relaxed text-white/80">
                      {smpItem.full_description}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2.5">
                      {(smpItem.benefits ?? []).map((b) => (
                        <li key={b} className="flex items-start gap-2.5 font-body text-[14px] text-white/90">
                          <AppIcon name="CheckCircle2" className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B38]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waHref(smpItem.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-luxury mt-6 inline-flex min-h-[42px] w-fit items-center gap-2 rounded-full border border-[#C59B38]/60 bg-[#C59B38] px-5 py-2 font-body text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#240329] transition-colors hover:bg-[#D6B463]"
                    >
                      <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* VITILIGO & SKIN CAMOUFLAGE — with distinct images & WhatsApp CTAs     */}
      {/* ===================================================================== */}
      {camouCat ? (
        <section id="elara-camouflage" className="scroll-mt-[146px] py-16 sm:scroll-mt-[158px] sm:py-20">
          <div className="container-luxury">
            <FadeIn className="max-w-3xl">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7422]">
                Vitiligo & Skin Camouflage
              </p>
              <h2 className="mt-2 font-heading text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold text-[#3A0642]">
                {camouCat.title}
              </h2>
              <p className="mt-2.5 font-body text-[15px] leading-relaxed text-[#453949]">
                Our specialised camouflage procedures are designed to improve the appearance of selected areas affected by pigment irregularities, subject to professional assessment and suitability.
              </p>
            </FadeIn>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {byCat(camouCat.id).map((cam) => (
                <div
                  key={cam.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DCE8] bg-white shadow-xs transition-all hover:border-[#C59B38]"
                >
                  {cam.image_url ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4EDF6]">
                      <Image
                        src={cam.image_url}
                        alt={cam.image_alt || cam.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-[19px] font-bold text-[#3A0642]">{cam.name}</h3>
                    <p className="mt-1.5 flex-1 font-body text-[13.5px] leading-relaxed text-[#5B4F5E]">
                      {cam.full_description}
                    </p>
                    {cam.benefits?.length ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {cam.benefits.map((area) => (
                          <span
                            key={area}
                            className="rounded-full border border-[#E6DCE8] bg-[#F4EDF6]/65 px-2.5 py-0.5 font-body text-[11px] text-[#3A0642]"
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
                      className="focus-luxury mt-4 inline-flex min-h-[38px] items-center gap-1.5 font-body text-[11.5px] font-semibold uppercase tracking-[0.13em] text-[#3A0642] hover:text-[#9A7422]"
                    >
                      <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#C59B38]/40 bg-[#F4EDF6]/70 px-4 py-3 font-body text-[12.5px] leading-relaxed text-[#3A0642]">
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
        className="scroll-mt-[146px] border-y border-[#E6DCE8] bg-[#F4EDF6]/45 py-16 sm:scroll-mt-[158px] sm:py-20"
      >
        <div className="container-luxury space-y-12">
          {/* Brow Beauty */}
          <div>
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7422]">
              {browCat?.name || "Brow Beauty & Enhancement"}
            </p>
            <h2 className="mt-1.5 font-heading text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold text-[#3A0642]">
              {browCat?.title}
            </h2>
            <p className="mt-1.5 max-w-2xl font-body text-[14.5px] leading-relaxed text-[#5B4F5E]">
              {browCat?.description}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {byCat(browCat?.id).map((item) => (
                <a
                  key={item.id}
                  href={waHref(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-luxury group flex flex-col overflow-hidden rounded-2xl border border-[#E6DCE8] bg-white shadow-xs transition-all hover:border-[#C59B38] sm:flex-row"
                >
                  {item.image_url ? (
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#F4EDF6] sm:aspect-auto sm:w-48">
                      <Image
                        src={item.image_url}
                        alt={item.image_alt || item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, 192px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-heading text-[19px] font-bold text-[#3A0642]">{item.name}</h3>
                      <p className="mt-1.5 font-body text-[13.5px] leading-relaxed text-[#5B4F5E]">
                        {item.full_description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-body text-[11.5px] font-semibold uppercase tracking-[0.13em] text-[#3A0642] group-hover:text-[#9A7422]">
                      <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                      <span>Enquire on WhatsApp</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Lash Services */}
          <div id="elara-lashes" className="scroll-mt-[146px] sm:scroll-mt-[158px]">
            <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7422]">
              {lashCat?.name || "Lash Services"}
            </p>
            <h2 className="mt-1.5 font-heading text-[clamp(1.6rem,2.8vw,2.35rem)] font-bold text-[#3A0642]">
              {lashCat?.title}
            </h2>
            <p className="mt-1.5 max-w-2xl font-body text-[14.5px] leading-relaxed text-[#5B4F5E]">
              {lashCat?.description}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {byCat(lashCat?.id).map((lash) => (
                <a
                  key={lash.id}
                  href={waHref(lash.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-luxury group flex flex-col overflow-hidden rounded-2xl border border-[#E6DCE8] bg-white shadow-xs transition-all hover:border-[#C59B38]"
                >
                  {lash.image_url ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4EDF6]">
                      <Image
                        src={lash.image_url}
                        alt={lash.image_alt || lash.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-heading text-[17.5px] font-semibold text-[#3A0642]">
                      {lash.name}
                    </h3>
                    <p className="mt-1 flex-1 font-body text-[13px] leading-relaxed text-[#5B4F5E]">
                      {lash.full_description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.13em] text-[#3A0642] group-hover:text-[#9A7422]">
                      <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                      <span>Enquire on WhatsApp</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* NAIL STUDIO — images + WhatsApp links on every card                   */}
      {/* ===================================================================== */}
      {nailCat ? (
        <section id="elara-nails" className="scroll-mt-[146px] py-16 sm:scroll-mt-[158px] sm:py-20">
          <div className="container-luxury">
            <FadeIn className="max-w-3xl">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7422]">
                {nailCat.name}
              </p>
              <h2 className="mt-2 font-heading text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold text-[#3A0642]">
                {nailCat.title}
              </h2>
              <p className="mt-2.5 font-body text-[15px] leading-relaxed text-[#453949]">
                {nailCat.description}
              </p>
            </FadeIn>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {byCat(nailCat.id).map((nail) => (
                <a
                  key={nail.id}
                  href={waHref(nail.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-luxury group flex flex-col overflow-hidden rounded-2xl border border-[#E6DCE8] bg-white shadow-xs transition-all hover:border-[#C59B38]"
                >
                  {nail.image_url ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EDF6]">
                      <Image
                        src={nail.image_url}
                        alt={nail.image_alt || nail.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-heading text-[17px] font-bold text-[#3A0642]">{nail.name}</h3>
                    <p className="mt-1 flex-1 font-body text-[12.5px] leading-relaxed text-[#5B4F5E]">
                      {nail.full_description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.13em] text-[#3A0642] group-hover:text-[#9A7422]">
                      <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                      <span>Enquire on WhatsApp</span>
                    </span>
                  </div>
                </a>
              ))}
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
          className="scroll-mt-[146px] border-y border-[#E6DCE8] bg-[#F4EDF6]/55 py-16 sm:scroll-mt-[158px] sm:py-20"
        >
          <div className="container-luxury">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7422]">
                  {handFootCat.name}
                </p>
                <h2 className="mt-2 font-heading text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold text-[#3A0642]">
                  {handFootCat.title}
                </h2>
                <p className="mt-3 font-body text-[15px] leading-[1.8] text-[#453949]">
                  At Mayon Elara, we go beyond conventional manicure and pedicure services with specialised hand and foot-care protocols focused on nail bed health, cuticle care, heel restoration and overall maintenance.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#C59B38]/35 shadow-md">
                  <Image
                    src="https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/elara/elara-hand-foot.jpg"
                    alt="Heel Regeneresis Protocol and specialised hand & foot restoration ritual suite"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {subsByCat(handFootCat.id).map((sub) => (
              <div key={sub.id} className="mt-10">
                <h3 className="font-heading text-[22px] font-bold text-[#3A0642]">{sub.name}</h3>
                <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {bySub(sub.id).map((item) => (
                    <div
                      key={item.id}
                      className={cn(
                        "group flex flex-col overflow-hidden rounded-2xl border border-[#E6DCE8] bg-white shadow-xs transition-all hover:border-[#C59B38]",
                        item.benefits?.length ? "sm:col-span-2 lg:col-span-3" : ""
                      )}
                    >
                      {item.image_url && !item.benefits?.length ? (
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EDF6]">
                          <Image
                            src={item.image_url}
                            alt={item.image_alt || item.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : null}
                      <div className="flex flex-1 flex-col p-6">
                        {item.badge ? (
                          <span className="inline-block w-fit rounded-full bg-[#3A0642]/10 px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3A0642]">
                            {item.badge}
                          </span>
                        ) : null}
                        <h4 className="mt-3 font-heading text-[20px] font-bold text-[#3A0642]">
                          {item.name}
                        </h4>
                        <p className="mt-2 flex-1 font-body text-[14px] leading-relaxed text-[#5B4F5E]">
                          {item.full_description}
                        </p>
                        {item.benefits?.length ? (
                          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                            {item.benefits.map((b) => (
                              <li
                                key={b}
                                className="flex items-center gap-2 font-body text-[13.5px] font-medium text-[#3A0642]"
                              >
                                <AppIcon name="CheckCircle2" className="h-4 w-4 text-[#C59B38]" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                        <a
                          href={waHref(item.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="focus-luxury mt-4 inline-flex min-h-[38px] items-center gap-1.5 font-body text-[11.5px] font-semibold uppercase tracking-[0.13em] text-[#3A0642] hover:text-[#9A7422]"
                        >
                          <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                          <span>Enquire on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 9. WHY CHOOSE MAYON ELARA                                             */}
      {/* ===================================================================== */}
      {whyChoose ? (
        <section className="py-10 sm:py-16 lg:py-20">
          <div className="container-luxury">
            <FadeIn className="max-w-3xl">
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A7422] sm:text-[11px] sm:tracking-[0.22em]">
                9. {whyChoose.eyebrow}
              </p>
              <h2 className="mt-1.5 font-heading text-[clamp(1.375rem,3vw,2.6rem)] font-bold text-[#3A0642] sm:mt-2">
                {whyChoose.title}
              </h2>
              <p className="mt-1.5 font-body text-[13.5px] text-[#5B4F5E] sm:mt-2 sm:text-[15px]">{whyChoose.description}</p>
            </FadeIn>

            <StaggerContainer className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {whyChoose.items.map((item) => (
                <StaggerItem
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl border border-[#E6DCE8] bg-white p-3.5 shadow-xs sm:items-start sm:gap-3.5 sm:rounded-2xl sm:p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4EDF6] text-[#3A0642] sm:h-10 sm:w-10">
                    <AppIcon name={item.icon_name || "Sparkles"} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <p className="font-heading text-[14.5px] font-semibold leading-snug text-[#3A0642] sm:pt-1 sm:text-[17px]">
                    {item.title}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      ) : null}

      {/* Optional CMS Testimonials & FAQs scoped to Mayon Elara */}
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
        className="border-t border-[#E6DCE8] bg-gradient-to-b from-[#F4EDF6]/65 to-[#FCFBF8] py-16 sm:py-20"
      >
        <div className="container-luxury grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7422]">
                10. {bookingSec?.eyebrow || "How To Book"}
              </p>
              <h2 className="mt-2 font-heading text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-[#3A0642]">
                {bookingSec?.title || "Your Beauty Appointment Starts Here"}
              </h2>
              <p className="mt-3 font-body text-[14.5px] leading-relaxed text-[#453949]">
                {bookingSec?.description}
              </p>
            </div>

            <ol className="space-y-2.5 rounded-2xl border border-[#E6DCE8] bg-white p-5">
              {(bookingSec?.items ?? []).map((step, i) => (
                <li key={step.id} className="flex items-start gap-3 font-body text-[13.5px] text-[#3A0642]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3A0642] text-[11px] font-bold text-[#F9E3A1]">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step.title}</span>
                </li>
              ))}
            </ol>

            {bookingSec?.subtitle ? (
              <p className="rounded-xl border border-[#C59B38]/40 bg-white px-4 py-3 font-body text-[12.5px] text-[#5B4F5E]">
                {bookingSec.subtitle}
              </p>
            ) : null}

            {/* Contact Card */}
            <div className="rounded-2xl border border-[#3A0642]/20 bg-[#240329] p-6 text-[#FCFBF8]">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B463]">
                Mayon Elara Studio Contact
              </p>
              <p className="mt-1 font-heading text-[22px] font-bold">MAYON ELARA</p>
              <p className="font-body text-[12px] uppercase tracking-[0.16em] text-[#D6B463]">
                Nails. Brows. Lashes.
              </p>
              <ul className="mt-4 space-y-2.5 font-body text-[13.5px] text-white/90">
                <li className="flex items-start gap-2.5">
                  <AppIcon name="MapPin" className="mt-0.5 h-4 w-4 text-[#D6B463]" />
                  <span>{settings.address}</span>
                </li>
                <li>
                  <a href={`tel:${settings.phone}`} className="inline-flex items-center gap-2.5 hover:text-[#D6B463]">
                    <AppIcon name="Phone" className="h-4 w-4 text-[#D6B463]" />
                    <span>{settings.phone_display}</span>
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <AppIcon name="Clock" className="h-4 w-4 text-[#D6B463]" />
                  <span>{settings.clinic_hours}</span>
                </li>
              </ul>

              {validSocials.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2 pt-2">
                  {validSocials.map((s, idx) => (
                    <a
                      key={idx}
                      href={sanitizeUrl(s.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B38]/40 bg-[#3A0642] px-3 py-1.5 font-body text-[11px] text-white hover:bg-[#C59B38] hover:text-[#240329]"
                    >
                      <SiInstagram className="h-3.5 w-3.5" aria-hidden />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={settings.maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-white/10"
                >
                  <span>Find Our Location</span>
                  <AppIcon name="ExternalLink" className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="#elara-services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B38]/50 px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F9E3A1] hover:bg-white/10"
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
              formTitle="Book Your Mayon Elara Appointment Today"
              submitLabel="Book Appointment via WhatsApp"
              consentLabel="I consent to Mayon Elara / Mayon Aesthetic Centre storing my contact and enquiry details solely to schedule my beauty consultation."
            />
          </div>
        </div>

        {/* Brand Closing Statement */}
        <div className="container-luxury mt-14">
          <div className="rounded-3xl border border-[#C59B38]/40 bg-[#3A0642] px-6 py-10 text-center text-[#FCFBF8] shadow-[0_20px_50px_rgba(58,6,66,0.2)]">
            <p className="font-logo text-[24px] font-bold tracking-[0.1em] sm:text-[28px]">
              MAYON ELARA
            </p>
            <p className="mt-2 font-heading text-[20px] italic text-[#F9E3A1] sm:text-[24px]">
              You are beauty, beautifully detailed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
