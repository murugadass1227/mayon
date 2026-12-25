"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AcademyCinematicExperience } from "@/components/academy/cinematic/AcademyCinematicExperience";
import { BrochureRequestModal } from "@/components/brands/BrochureRequestModal";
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

  const waHref = (programme: string) =>
    `${settings.whatsapp_url || `https://wa.me/${settings.whatsapp_number}`}?text=${buildWhatsAppQuickBookMessage(
      programme,
      settings.clinic_name,
      `Hello ${settings.clinic_name} Admissions Team, I'd like details on {treatment} (curriculum, batch dates, eligibility, and fee structure).`
    )}`;

  return (
    <div data-brand="academy" className="academy-page bg-[#FFFFFF] pt-[70px] text-[#101E33] sm:pt-[84px]">
      {story.enabled && <AcademyCinematicExperience story={story} />}
      {/* ===================================================================== */}
      {/* HERO                                                                  */}
      {/* ===================================================================== */}
      <section id="academy-intro" tabIndex={-1} className="relative scroll-mt-[70px] overflow-hidden border-b border-[#D2DFEE] bg-gradient-to-br from-[#FFFFFF] via-[#EEF4FB]/80 to-[#FFFFFF] py-7 sm:scroll-mt-[84px] sm:py-16 lg:py-20">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(11,60,122,0.12),transparent_68%)]"
          aria-hidden
        />
        <div className="container-luxury relative grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <FadeIn>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0B3C7A]/25 bg-white px-3.5 py-1 shadow-xs sm:gap-2.5 sm:px-4 sm:py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#0B3C7A]" aria-hidden />
                <span className="font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B3C7A] sm:text-[11px] sm:tracking-[0.18em]">
                  {hero?.eyebrow || "Masterstroke Advanced PMU Academy"}
                </span>
              </div>
            </FadeIn>

            <RevealText>
              <h1 className="mt-3.5 font-heading text-[clamp(1.6rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#062652] sm:mt-5">
                {hero?.title || "Learn. Master. Transform."}
              </h1>
            </RevealText>

            <FadeIn delay={0.12}>
              <p className="mt-2 font-heading text-[15.5px] font-medium text-[#2563A8] sm:mt-3 sm:text-[21px]">
                {hero?.subtitle ||
                  "Where beauty meets science, precision meets artistry, and education creates professionals."}
              </p>
              <p className="mt-2.5 max-w-xl font-body text-[13.5px] leading-[1.65] text-[#3B4C66] sm:mt-4 sm:text-[15px] sm:leading-[1.8]">
                {hero?.description}
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={hero?.primary_cta_href || "#academy-programmes"}
                  className="focus-luxury inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0B3C7A] px-7 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_rgba(11,60,122,0.25)] transition-all hover:bg-[#062652]"
                >
                  <span>{hero?.primary_cta_label || "Explore Our Programmes"}</span>
                  <AppIcon name="ArrowRight" className="h-4 w-4" />
                </a>
                <a
                  href={hero?.secondary_cta_href || "#academy-admissions"}
                  className="focus-luxury inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#0B3C7A]/35 bg-white px-7 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0B3C7A] transition-all hover:border-[#0B3C7A] hover:bg-[#EEF4FB]"
                >
                  <span>{hero?.secondary_cta_label || "Register Now"}</span>
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.26}>
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#D2DFEE] pt-5 font-body text-[12.5px] text-[#3B4C66]">
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="Globe" className="h-4 w-4 text-[#0B3C7A]" />
                  <span>25+ Countries Professional Network</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="MapPin" className="h-4 w-4 text-[#0B3C7A]" />
                  <span>{settings.address_short}</span>
                </span>
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-6">
            <RevealImage className="relative mx-auto max-w-[560px] overflow-hidden rounded-3xl border border-[#D2DFEE] bg-white p-2.5 shadow-[0_28px_68px_rgba(6,38,82,0.16)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={hero?.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/academy/academy-hero.jpg"}
                  alt={hero?.image_alt || "MAP Academy practical brow calibration training"}
                  fill
                  priority={!story.enabled}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 px-2 pb-1">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#0B3C7A]/25 bg-[#0B3C7A]">
                    <Image
                      src="/images/branding/map-academy-logo.jpg"
                      alt="MAP Academy logo"
                      fill
                      sizes="40px"
                      className="scale-[1.6] object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-logo text-[13px] font-bold tracking-[0.06em] text-[#062652]">
                      MAP ACADEMY
                    </p>
                    <p className="font-body text-[11px] text-[#3B4C66]">
                      Masterstroke Advanced PMU Academy
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#EEF4FB] px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B3C7A]">
                  Chennai, India
                </span>
              </div>
            </RevealImage>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* STICKY ACADEMIC NAV                                                   */}
      {/* ===================================================================== */}
      <nav
        aria-label="MAP Academy sections"
        className="sticky top-[70px] z-30 border-b border-[#D2DFEE] bg-white/95 backdrop-blur-md sm:top-[84px]"
      >
        <div className="container-luxury no-scrollbar flex touch-pan-x items-center gap-2 overflow-x-auto overscroll-x-contain py-2.5 sm:py-3">
          {ACADEMY_NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="focus-luxury inline-flex min-h-[44px] shrink-0 items-center rounded-full border border-[#D2DFEE] bg-[#F7FAFD] px-4 py-1.5 font-body text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#0B3C7A] transition-all hover:border-[#0B3C7A] hover:bg-[#0B3C7A] hover:text-white whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ===================================================================== */}
      {/* 1. ABOUT MAP ACADEMY                                                  */}
      {/* ===================================================================== */}
      <section id="academy-about" className="scroll-mt-[146px] py-10 sm:scroll-mt-[158px] sm:py-16 lg:py-20">
        <div className="container-luxury grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealImage className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#D2DFEE] shadow-[0_16px_40px_rgba(6,38,82,0.12)] sm:aspect-[4/4.2] sm:rounded-3xl">
              <Image
                src={about?.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/academy/academy-fellowship.jpg"}
                alt={about?.image_alt || "PMU hands-on clinical workstation lab at MAP Academy"}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </RevealImage>
          </div>
          <div className="lg:col-span-7">
            <FadeIn>
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563A8] sm:text-[11px] sm:tracking-[0.22em]">
                1. {about?.eyebrow || "About MAP Academy"}
              </p>
              <h2 className="mt-1.5 font-heading text-[clamp(1.375rem,3vw,2.7rem)] font-bold leading-tight text-[#062652] sm:mt-2">
                {about?.title || "Building the Next Generation of Beauty and Aesthetic Professionals."}
              </h2>
              <div className="mt-3 space-y-2.5 font-body text-[13.5px] leading-[1.68] text-[#3B4C66] sm:mt-5 sm:space-y-4 sm:text-[15px] sm:leading-[1.82]">
                {(about?.body_paragraphs ?? []).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. FELLOWSHIP PROGRAMMES                                              */}
      {/* ===================================================================== */}
      {fellowshipCat ? (
        <section
          id="academy-programmes"
          className="scroll-mt-[146px] border-y border-[#D2DFEE] bg-[#EEF4FB]/60 py-10 sm:scroll-mt-[158px] sm:py-16 lg:py-20"
        >
          <div className="container-luxury">
            <FadeIn className="flex flex-col gap-3.5 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563A8] sm:text-[11px] sm:tracking-[0.22em]">
                  2. {fellowshipCat.name}
                </p>
                <h2 className="mt-1.5 font-heading text-[clamp(1.375rem,3vw,2.7rem)] font-bold text-[#062652] sm:mt-2">
                  {fellowshipCat.title}
                </h2>
                <p className="mt-2 font-body text-[13.5px] leading-relaxed text-[#3B4C66] sm:mt-2.5 sm:text-[15px]">
                  Our fellowship programmes are designed for individuals seeking comprehensive knowledge and structured professional training in Permanent Makeup and advanced aesthetic techniques.
                </p>
              </div>
              <a
                href="#academy-admissions"
                className="focus-luxury inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#0B3C7A] px-5 py-2.5 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#062652] sm:min-h-[46px] sm:px-6 sm:py-3 sm:text-[12px] sm:tracking-[0.14em]"
              >
                <span>Enquire About Fellowship Admissions</span>
                <AppIcon name="ArrowRight" className="h-4 w-4" />
              </a>
            </FadeIn>

            <StaggerContainer className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-3">
              {fellowshipPrograms.map((prog) => (
                <StaggerItem
                  key={prog.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#D2DFEE] bg-white shadow-xs transition-all hover:border-[#0B3C7A] sm:rounded-3xl"
                >
                  {prog.image_url ? (
                    <div className="relative aspect-[16/9] max-h-[175px] w-full overflow-hidden bg-[#EEF4FB] sm:aspect-[16/9.5] sm:max-h-none">
                      <Image
                        src={prog.image_url}
                        alt={prog.image_alt || prog.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                      {prog.badge ? (
                        <span className="absolute left-3 top-3 rounded-full bg-[#0B3C7A] px-2.5 py-0.5 font-body text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[10px]">
                          {prog.badge}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <h3 className="font-heading text-[17.5px] font-bold leading-snug text-[#062652] sm:text-[21px]">
                      {prog.name}
                    </h3>
                    <p className="mt-1.5 font-body text-[13px] leading-relaxed text-[#3B4C66] sm:mt-2 sm:text-[14px]">
                      {prog.full_description}
                    </p>

                    {prog.benefits?.length ? (
                      <div className="mt-5 flex-1">
                        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563A8]">
                          Key Learning Areas
                        </p>
                        <ul className="mt-3 space-y-2">
                          {prog.benefits.map((area) => (
                            <li
                              key={area}
                              className="flex items-start gap-2 font-body text-[13.5px] text-[#101E33]"
                            >
                              <AppIcon
                                name="CheckCircle2"
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3C7A]"
                              />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <p className="mt-4 flex-1 rounded-xl border border-[#D2DFEE] bg-[#F7FAFD] p-3.5 font-body text-[13px] leading-relaxed text-[#3B4C66]">
                        {prog.follow_up_description || fellowshipCat.description}
                      </p>
                    )}

                    <a
                      href={waHref(prog.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-luxury mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#0B3C7A]/35 bg-[#EEF4FB] px-4 py-2 font-body text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0B3C7A] hover:bg-[#0B3C7A] hover:text-white"
                    >
                      <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                      <span>Request Syllabus & Batches</span>
                    </a>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <p className="mt-6 rounded-2xl border border-[#D2DFEE] bg-white px-5 py-3.5 text-center font-body text-[13.5px] font-medium text-[#062652]">
              {fellowshipCat.description}
            </p>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 3. MASTERCLASSES & 4. INDIVIDUAL WORKSHOPS                            */}
      {/* ===================================================================== */}
      <section id="academy-masterclasses" className="scroll-mt-[146px] py-16 sm:scroll-mt-[158px] sm:py-20">
        <div className="container-luxury grid grid-cols-1 gap-8 lg:grid-cols-12">
          {masterclassCat ? (
            <div className="flex flex-col overflow-hidden rounded-3xl border border-[#D2DFEE] bg-[#F7FAFD] lg:col-span-7">
              {masterclasses[0]?.image_url ? (
                <div className="relative aspect-[16/7.5] w-full overflow-hidden bg-[#EEF4FB]">
                  <Image
                    src={masterclasses[0].image_url}
                    alt={masterclasses[0].image_alt || masterclassCat.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="p-6 sm:p-8">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2563A8]">
                3. {masterclassCat.name}
              </p>
              <h2 className="mt-2 font-heading text-[26px] font-bold text-[#062652]">
                {masterclassCat.title}
              </h2>
              <p className="mt-2 font-body text-[14.5px] leading-relaxed text-[#3B4C66]">
                {masterclassCat.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(masterclasses[0]?.benefits ?? []).map((topic) => (
                  <div
                    key={topic}
                    className="flex items-start gap-2.5 rounded-xl border border-[#D2DFEE] bg-white p-3.5 font-body text-[13.5px] font-medium text-[#101E33]"
                  >
                    <AppIcon name="Award" className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3C7A]" />
                    <span>{topic}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href="#academy-admissions"
                  className="focus-luxury inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B3C7A] px-6 py-2.5 font-body text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#062652]"
                >
                  <span>View Upcoming Masterclasses</span>
                  <AppIcon name="ArrowRight" className="h-4 w-4" />
                </a>
              </div>
              </div>
            </div>
          ) : null}

          {workshopCat ? (
            <div
              id="academy-workshops"
              className="flex scroll-mt-[146px] flex-col justify-between overflow-hidden rounded-3xl border border-[#0B3C7A]/20 bg-[#062652] text-white sm:scroll-mt-[158px] lg:col-span-5"
            >
              <div>
                {workshops[0]?.image_url ? (
                  <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-[#0B3C7A]">
                    <Image
                      src={workshops[0].image_url}
                      alt={workshops[0].image_alt || workshopCat.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="p-6 sm:p-8">
                <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                  4. {workshopCat.name}
                </p>
                <h2 className="mt-2 font-heading text-[26px] font-bold text-white">
                  {workshopCat.title}
                </h2>
                <p className="mt-2 font-body text-[14.5px] leading-relaxed text-white/80">
                  For professionals who prefer specialised training in a particular technique, we offer individual workshops with focused mentorship. These workshops are suitable for:
                </p>

                <ul className="mt-5 space-y-3">
                  {(workshops[0]?.benefits ?? []).map((audience) => (
                    <li
                      key={audience}
                      className="flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-body text-[14px] text-white/95"
                    >
                      <AppIcon name="UserCheck" className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <p className="mb-4 font-body text-[13px] text-white/75">
                  {workshopCat.description}
                </p>
                <a
                  href="#academy-admissions"
                  className="focus-luxury inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#062652] hover:bg-[#EEF4FB]"
                >
                  <span>Book an Individual Workshop</span>
                  <AppIcon name="ArrowRight" className="h-4 w-4" />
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
        <section id="academy-international" className="scroll-mt-[146px] bg-[#0B3C7A] py-16 text-white sm:scroll-mt-[158px] sm:py-20">
          <div className="container-luxury grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <FadeIn>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#BAE6FD]">
                  <AppIcon name="Globe" className="h-3.5 w-3.5" />
                  <span>5. International Training · 25+ Countries</span>
                </div>
                <h2 className="mt-3 font-heading text-[clamp(1.9rem,3.4vw,2.8rem)] font-bold text-white">
                  {international.title}
                </h2>
                <p className="mt-3 font-body text-[15px] leading-[1.82] text-white/85">
                  {international.description}
                </p>
              </FadeIn>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {international.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-3 font-body text-[13.5px] text-white"
                  >
                    <AppIcon name={item.icon_name || "Globe"} className="mt-0.5 h-4 w-4 shrink-0 text-[#BAE6FD]" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href="#academy-admissions"
                  className="focus-luxury inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-7 py-3 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0B3C7A] hover:bg-[#EEF4FB]"
                >
                  <span>{international.primary_cta_label || "Explore International Opportunities"}</span>
                  <AppIcon name="ArrowRight" className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <RevealImage className="relative aspect-[4/3.6] overflow-hidden rounded-3xl border border-white/25 shadow-2xl">
                <Image
                  src={international.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/hero-images/academy/story-reception.jpg"}
                  alt={international.image_alt || "Modern blue and marble reception lobby at MAP Academy"}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </RevealImage>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 6. STUDENT ACHIEVEMENTS & SUCCESS STORIES                             */}
      {/* ===================================================================== */}
      {stories ? (
        <section id="academy-stories" className="scroll-mt-[146px] py-16 sm:scroll-mt-[158px] sm:py-20">
          <div className="container-luxury grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <RevealImage className="relative aspect-[4/3.5] overflow-hidden rounded-3xl border border-[#D2DFEE] shadow-[0_20px_50px_rgba(6,38,82,0.12)]">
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
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2563A8]">
                6. {stories.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold text-[#062652]">
                {stories.title}
              </h2>
              <p className="mt-3 font-body text-[15px] leading-[1.8] text-[#3B4C66]">
                {stories.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {stories.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-xl border border-[#D2DFEE] bg-[#F7FAFD] p-3.5"
                  >
                    <AppIcon name={item.icon_name || "Award"} className="h-4 w-4 shrink-0 text-[#0B3C7A]" />
                    <span className="font-body text-[13.5px] font-medium text-[#062652]">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>

              {testimonials.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {testimonials.map((t) => (
                    <div key={t.id} className="rounded-2xl border border-[#D2DFEE] bg-white p-4">
                      <p className="font-body text-[13.5px] leading-relaxed text-[#3B4C66]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <p className="mt-2 font-heading text-[15px] font-bold text-[#062652]">
                        {t.reviewer_name}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="mt-6">
                <a
                  href="#academy-admissions"
                  className="focus-luxury inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0B3C7A]/35 bg-white px-6 py-2.5 font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0B3C7A] hover:bg-[#0B3C7A] hover:text-white"
                >
                  <span>{stories.primary_cta_label || "Explore Our Student Stories"}</span>
                  <AppIcon name="ArrowRight" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 7. WHY CHOOSE MAP ACADEMY                                             */}
      {/* ===================================================================== */}
      {whyChoose ? (
        <section className="border-y border-[#D2DFEE] bg-[#EEF4FB]/60 py-16 sm:py-20">
          <div className="container-luxury">
            <FadeIn className="max-w-3xl">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2563A8]">
                7. {whyChoose.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold text-[#062652]">
                {whyChoose.title}
              </h2>
            </FadeIn>

            <StaggerContainer className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {whyChoose.items.map((item) => (
                <StaggerItem
                  key={item.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[#D2DFEE] bg-white p-5 shadow-xs"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#0B3C7A]">
                    <AppIcon name={item.icon_name || "GraduationCap"} className="h-5 w-5" />
                  </span>
                  <p className="font-heading text-[17px] font-bold leading-snug text-[#062652]">
                    {item.title}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      ) : null}

      {faqs.length > 0 ? (
        <section className="border-b border-[#D2DFEE] py-14">
          <div className="container-luxury space-y-3">
            <h2 className="font-heading text-[26px] font-bold text-[#062652]">Admissions FAQs</h2>
            {faqs.map((faq) => (
              <details key={faq.id} className="rounded-2xl border border-[#D2DFEE] bg-[#F7FAFD] p-5">
                <summary className="cursor-pointer font-heading text-[17px] font-semibold text-[#062652]">
                  {faq.question}
                </summary>
                <p className="mt-2 font-body text-[14px] text-[#3B4C66]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {/* ===================================================================== */}
      {/* 8 & 9. ADMISSIONS, BROCHURE & CONTACT MAP ACADEMY                     */}
      {/* ===================================================================== */}
      <section id="academy-admissions" className="scroll-mt-[146px] py-16 sm:scroll-mt-[158px] sm:py-20">
        <div className="container-luxury grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2563A8]">
                8. {admissions?.eyebrow || "Admissions & Enquiries"}
              </p>
              <h2 className="mt-2 font-heading text-[clamp(1.85rem,3vw,2.5rem)] font-bold text-[#062652]">
                {admissions?.title || "Your Professional Journey Starts Here."}
              </h2>
              <p className="mt-3 font-body text-[14.5px] leading-relaxed text-[#3B4C66]">
                {admissions?.description}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D2DFEE] bg-[#F7FAFD] p-5">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B3C7A]">
                Admission Process
              </p>
              <ol className="mt-3 space-y-2.5">
                {(admissions?.items ?? []).map((step, i) => (
                  <li key={step.id} className="flex items-start gap-3 font-body text-[13.5px] text-[#062652]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B3C7A] text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step.title}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="#booking"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#0B3C7A] px-5 py-2 font-body text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#062652]"
              >
                <span>Apply for Admission</span>
              </a>
              <button
                type="button"
                onClick={() => setBrochureOpen(true)}
                className="focus-luxury inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#0B3C7A] bg-white px-5 py-2 font-body text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0B3C7A] transition-colors hover:bg-[#EEF4FB]"
              >
                <AppIcon name="Download" className="h-3.5 w-3.5" />
                <span>Download Course Brochure</span>
              </button>
            </div>

            {/* Contact MAP Academy */}
            <div className="rounded-2xl border border-[#0B3C7A]/20 bg-[#062652] p-6 text-white">
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#93C5FD]">
                9. Contact MAP Academy
              </p>
              <p className="mt-1 font-heading text-[21px] font-bold">MAP ACADEMY</p>
              <p className="font-body text-[12px] text-[#93C5FD]">
                Masterstroke Advanced PMU Academy
              </p>
              <ul className="mt-4 space-y-2.5 font-body text-[13.5px] text-white/90">
                <li className="flex items-start gap-2.5">
                  <AppIcon name="MapPin" className="mt-0.5 h-4 w-4 text-[#93C5FD]" />
                  <span>{settings.address}</span>
                </li>
                <li>
                  <a href={`tel:${settings.phone}`} className="inline-flex items-center gap-2.5 hover:text-[#93C5FD]">
                    <AppIcon name="Phone" className="h-4 w-4 text-[#93C5FD]" />
                    <span>{settings.phone_display}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${settings.email}`} className="inline-flex items-center gap-2.5 break-all hover:text-[#93C5FD]">
                    <AppIcon name="Mail" className="h-4 w-4 text-[#93C5FD]" />
                    <span>{settings.email}</span>
                  </a>
                </li>
                {secondaryEmails.map((em) => (
                  <li key={em}>
                    <a href={`mailto:${em}`} className="inline-flex items-center gap-2.5 break-all hover:text-[#93C5FD]">
                      <AppIcon name="Mail" className="h-4 w-4 text-[#93C5FD]" />
                      <span>{em}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={settings.whatsapp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-[#062652] hover:bg-[#EEF4FB]"
                >
                  <SiWhatsapp className="h-3.5 w-3.5" aria-hidden />
                  <span>Chat With Admissions Team</span>
                </a>
                <Link
                  href="#academy-programmes"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-white/10"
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
        <div className="container-luxury mt-14">
          <div className="rounded-3xl border border-[#0B3C7A]/25 bg-[#062652] px-6 py-10 text-center text-white shadow-[0_20px_50px_rgba(6,38,82,0.2)]">
            <p className="font-logo text-[22px] font-bold tracking-[0.08em] sm:text-[26px]">
              MAP ACADEMY
            </p>
            <p className="mt-2 font-heading text-[18px] text-[#BAE6FD] sm:text-[22px]">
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
    </div>
  );
}
