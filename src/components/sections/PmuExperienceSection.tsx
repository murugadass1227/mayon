"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FadeIn, RevealImage, StaggerContainer, StaggerItem } from "@/components/animations";
import { ClinicBadge } from "@/components/badges/ClinicBadge";
import { AppIcon } from "@/components/icons/IconRegistry";
import {
  BookTreatmentButton,
  SectionDivider,
  SectionHeader,
} from "@/components/website/SectionPrimitives";
import type { SectionWithItems } from "@/config/defaults";
import type { SiteSettingsRow, TreatmentRow } from "@/types/database";
import { cn } from "@/lib/utils/cn";

const PMU_TABS = [
  { id: "pmu-treatments", label: "Treatments" },
  { id: "pmu-aftercare", label: "Aftercare" },
  { id: "pmu-paramedical", label: "Paramedical" },
];

function RotatingGalleryMedia({
  images,
  fallbackSrc,
  alt,
  className,
}: {
  images: string[];
  fallbackSrc: string;
  alt: string;
  className?: string;
}) {
  const list = images.length > 0 ? images : fallbackSrc ? [fallbackSrc] : [];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (list.length <= 1) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % list.length);
    }, 15000);
    return () => window.clearInterval(timer);
  }, [list.length]);

  const currentSrc = list[idx] ?? fallbackSrc;
  if (!currentSrc) return null;

  return (
    <div className={cn("relative overflow-hidden bg-[#E1E8DF]", className)}>
      <Image
        src={currentSrc}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 480px"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(24,56,45,0.24),transparent_55%)]"
        aria-hidden
      />
    </div>
  );
}

export function PmuExperienceSection({
  sections,
  cosmeticTreatments,
  paramedicalTreatments,
  settings,
}: {
  sections: Record<string, SectionWithItems>;
  cosmeticTreatments: TreatmentRow[];
  paramedicalTreatments: TreatmentRow[];
  settings: SiteSettingsRow;
}) {
  const [activeTab, setActiveTab] = useState("pmu-treatments");

  const hero = sections.pmu_hero;
  const cosmeticIntro = sections.pmu_cosmetic_intro;
  const aftercare = sections.pmu_aftercare;
  const paramedicalIntro = sections.pmu_paramedical_intro;
  const finalCta = sections.pmu_final_cta;

  const featuredCosmetic =
    cosmeticTreatments.find((t) => t.is_featured) ?? cosmeticTreatments[0] ?? null;
  const otherCosmetic = cosmeticTreatments.filter((t) => t.id !== featuredCosmetic?.id);

  const featuredParamedical =
    paramedicalTreatments.find((t) => t.is_featured) ?? paramedicalTreatments[0] ?? null;
  const otherParamedical = paramedicalTreatments.filter(
    (t) => t.id !== featuredParamedical?.id
  );

  useEffect(() => {
    const ids = PMU_TABS.map((t) => t.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveTab(visible[0].target.id);
        }
      },
      { rootMargin: "-145px 0px -45% 0px", threshold: [0, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const onTabClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveTab(id);
    window.history.replaceState(null, "", `/pmu#${id}`);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* PMU Hero */}
      {hero ? (
        <section className="relative overflow-hidden bg-[#F8F5EF] py-6 sm:py-14">
          <div className="container-luxury">
            <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
              <FadeIn immediate className="lg:col-span-6">
                <div className="flex flex-wrap gap-2">
                  {(hero.badges?.length ? hero.badges : ["India's 1st Hyper Realistic PMU"]).map(
                    (badge) => (
                      <ClinicBadge key={badge} variant="gold" icon="Award">
                        {badge}
                      </ClinicBadge>
                    )
                  )}
                </div>
                <h1 className="mt-3 font-heading text-[clamp(1.55rem,3.4vw+0.65rem,3.25rem)] font-semibold leading-[1.09] tracking-[-0.025em] text-[#262724] sm:mt-5">
                  {hero.title}
                </h1>
                <p className="mt-3 font-body text-[13.5px] leading-[1.68] text-[#262724]/82 sm:mt-4 sm:text-[15.5px] sm:leading-[1.82]">
                  {hero.description}
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
                  <a
                    href={hero.primary_cta_href || "#booking"}
                    className="btn-luxury btn-luxury-primary focus-luxury px-6 sm:px-7"
                  >
                    <span>{hero.primary_cta_label || "Book Consultation"}</span>
                    <AppIcon name="ArrowRight" className="h-4 w-4" />
                  </a>
                  <Link
                    href={hero.secondary_cta_href || "/services"}
                    className="btn-luxury btn-luxury-outline focus-luxury px-6 sm:px-7"
                  >
                    <span>{hero.secondary_cta_label || "All Services"}</span>
                  </Link>
                </div>
              </FadeIn>

              <RevealImage immediate className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DDDCD5] bg-[#E1E8DF] shadow-[0_18px_45px_rgba(24,56,45,0.12)] sm:aspect-[4/3] sm:rounded-2xl">
                  <Image
                    src={hero.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-paramedical-indian.jpg"}
                    alt={hero.image_alt || "Permanent makeup artistry at Mayon Aesthetic Centre"}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </RevealImage>
            </div>
          </div>
        </section>
      ) : null}

      {/* Sticky PMU Subnav */}
      <div className="sticky top-[64px] z-40 border-y border-[#DDDCD5] bg-[#F8F5EF]/95 backdrop-blur-md sm:top-[78px]">
        <div className="container-luxury">
          <nav aria-label="PMU sections" className="no-scrollbar flex touch-pan-x gap-2 overflow-x-auto overscroll-x-contain py-2.5 sm:py-3">
            {PMU_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={`#${tab.id}`}
                  onClick={onTabClick(tab.id)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "focus-luxury inline-flex min-h-[44px] shrink-0 items-center rounded-full border px-4 py-1.5 font-body text-[11.5px] font-medium uppercase tracking-[0.12em] transition-colors sm:px-5 sm:text-[12px]",
                    active
                      ? "border-[#234638] bg-[#234638] text-[#F8F5EF]"
                      : "border-[#DDDCD5] bg-white text-[#6B7069] hover:border-[#234638]/40 hover:text-[#234638]"
                  )}
                >
                  {tab.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="bg-[#F8F5EF] section-space">
        <div className="container-luxury space-y-16 sm:space-y-20">
          {/* Cosmetic PMU */}
          <section id="pmu-treatments" className="scroll-mt-[148px]">
            {cosmeticIntro ? (
              <FadeIn>
                <SectionHeader
                  eyebrow={cosmeticIntro.eyebrow || "Cosmetic PMU"}
                  title={cosmeticIntro.title}
                  description={cosmeticIntro.description}
                />
              </FadeIn>
            ) : null}

            {featuredCosmetic ? (
              <article className="card-luxury card-luxury-hover group mt-6 overflow-hidden border-[#C2A36B]/45 sm:mt-8">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative min-h-[210px] overflow-hidden bg-[#E1E8DF] sm:min-h-[280px] lg:col-span-5 lg:min-h-[400px]">
                    <Image
                      src={featuredCosmetic.image_url || "https://eimujilvzwwimicrfmuv.supabase.co/storage/v1/object/public/treatment-images/mayon/pmu-brows-indian.jpg"}
                      alt={featuredCosmetic.image_alt || featuredCosmetic.name}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute left-3 top-3 z-[1] flex flex-wrap gap-2 sm:left-4 sm:top-4">
                      {featuredCosmetic.badge ? (
                        <ClinicBadge variant="ivory">{featuredCosmetic.badge}</ClinicBadge>
                      ) : null}
                      {featuredCosmetic.is_trademarked ? (
                        <ClinicBadge variant="gold" icon="Award">
                          Trademarked Technique
                        </ClinicBadge>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-4 sm:p-8 lg:col-span-7 lg:p-10">
                    <p className="label-luxury text-[#967843]">Signature Offering</p>
                    <h3 className="mt-1.5 font-heading text-[21px] font-semibold tracking-[-0.02em] text-[#262724] sm:mt-2 sm:text-[32px]">
                      {featuredCosmetic.name}
                    </h3>
                    <div className="divider-gold mt-3 max-w-[72px] sm:mt-4" aria-hidden />
                    <p className="mt-3 font-body text-[13.5px] leading-[1.68] text-[#262724]/82 sm:mt-5 sm:text-[15px] sm:leading-[1.84]">
                      {featuredCosmetic.full_description}
                    </p>
                    <BookTreatmentButton
                      treatment={featuredCosmetic.name}
                      whatsappUrl={settings.whatsapp_url}
                      clinicName={settings.clinic_name}
                      customMessage={featuredCosmetic.whatsapp_message}
                      className="mt-5 sm:mt-7"
                    />
                  </div>
                </div>
              </article>
            ) : null}

            <StaggerContainer className="mt-5 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 lg:grid-cols-2 lg:gap-6">
              {otherCosmetic.map((t) => (
                <StaggerItem key={t.id}>
                  <article className="card-luxury card-luxury-hover group flex h-full flex-col overflow-hidden sm:flex-row">
                    {t.image_url ? (
                      <div className="relative aspect-[16/9] max-h-[175px] w-full shrink-0 overflow-hidden bg-[#E1E8DF] sm:aspect-auto sm:max-h-none sm:w-[40%] sm:min-h-[220px]">
                        <Image
                          src={t.image_url}
                          alt={t.image_alt || t.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 320px"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                    ) : null}
                    <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-6">
                      <div>
                        {t.badge ? <ClinicBadge variant="sage">{t.badge}</ClinicBadge> : null}
                        <h3 className="mt-2 font-heading text-[17.5px] font-semibold tracking-[-0.02em] text-[#262724] sm:mt-3 sm:text-[20px]">
                          {t.name}
                        </h3>
                        <div className="divider-gold mt-2 max-w-[40px] sm:mt-2.5" aria-hidden />
                        <p className="mt-2.5 font-body text-[13px] leading-[1.64] text-[#6B7069] sm:mt-3 sm:text-[14px] sm:leading-[1.75]">
                          {t.full_description}
                        </p>
                      </div>
                      <BookTreatmentButton
                        treatment={t.name}
                        whatsappUrl={settings.whatsapp_url}
                        clinicName={settings.clinic_name}
                        customMessage={t.whatsapp_message}
                        className="mt-5"
                      />
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </section>

          <SectionDivider />

          {/* Aftercare & Healing */}
          {aftercare ? (
            <section id="pmu-aftercare" className="scroll-mt-[148px]">
              <FadeIn>
                <SectionHeader
                  eyebrow={aftercare.eyebrow || "Healing & Longevity"}
                  title={aftercare.title}
                  description={aftercare.description}
                />
              </FadeIn>

              <StaggerContainer className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {(aftercare.items ?? []).map((item, idx) => (
                  <StaggerItem key={item.id}>
                    <article className="card-luxury card-luxury-hover flex h-full flex-col p-6">
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-[40px] font-semibold leading-none text-[#234638]/15">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E1E8DF] text-[#234638]">
                          <AppIcon name={item.icon_name || "ShieldCheck"} className="h-4.5 w-4.5" />
                        </div>
                      </div>
                      <h3 className="mt-4 font-heading text-[20px] font-semibold tracking-[-0.02em] text-[#262724]">
                        {item.title}
                      </h3>
                      <div className="divider-gold mt-3 max-w-[48px]" aria-hidden />
                      <p className="mt-4 font-body text-[14px] leading-[1.78] text-[#6B7069]">
                        {item.description}
                      </p>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </section>
          ) : null}

          <SectionDivider />

          {/* Paramedical PMU */}
          <section id="pmu-paramedical" className="scroll-mt-[148px]">
            {paramedicalIntro ? (
              <FadeIn>
                <SectionHeader
                  eyebrow={paramedicalIntro.eyebrow || "Paramedical PMU"}
                  title={paramedicalIntro.title}
                  description={paramedicalIntro.description}
                />
              </FadeIn>
            ) : null}

            {featuredParamedical ? (
              <article className="card-luxury card-luxury-hover group mt-8 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative lg:col-span-5">
                    <RotatingGalleryMedia
                      images={featuredParamedical.gallery_images ?? []}
                      fallbackSrc={featuredParamedical.image_url}
                      alt={featuredParamedical.image_alt || featuredParamedical.name}
                      className="min-h-[260px] lg:h-full lg:min-h-[380px]"
                    />
                    {featuredParamedical.badge ? (
                      <div className="absolute left-4 top-4 z-[1]">
                        <ClinicBadge variant="ivory">{featuredParamedical.badge}</ClinicBadge>
                      </div>
                    ) : null}
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
                    <h3 className="font-heading text-[24px] font-semibold tracking-[-0.02em] text-[#262724] sm:text-[28px]">
                      {featuredParamedical.name}
                    </h3>
                    <p className="mt-3 font-body text-[14.5px] leading-[1.8] text-[#6B7069]">
                      {featuredParamedical.full_description}
                    </p>
                    {featuredParamedical.follow_up_description ? (
                      <p className="mt-3 font-body text-[14.5px] leading-[1.8] text-[#6B7069]">
                        {featuredParamedical.follow_up_description}
                      </p>
                    ) : null}
                    {featuredParamedical.benefits?.length > 0 ? (
                      <ul className="mt-5 space-y-2 border-t border-[#DDDCD5] pt-4">
                        {featuredParamedical.benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 font-body text-[13.5px] text-[#262724]/85"
                          >
                            <span className="gold-dot mt-1.5" aria-hidden />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <BookTreatmentButton
                      treatment={featuredParamedical.name}
                      whatsappUrl={settings.whatsapp_url}
                      clinicName={settings.clinic_name}
                      customMessage={featuredParamedical.whatsapp_message}
                      className="mt-6"
                    />
                  </div>
                </div>
              </article>
            ) : null}

            <div className="mt-6 space-y-5">
              {otherParamedical.map((t) => (
                <article
                  key={t.id}
                  className="card-luxury card-luxury-hover group flex flex-col overflow-hidden sm:flex-row"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:w-[36%] sm:min-h-[220px]">
                    <RotatingGalleryMedia
                      images={t.gallery_images ?? []}
                      fallbackSrc={t.image_url}
                      alt={t.image_alt || t.name}
                      className="h-full w-full"
                    />
                    {t.badge ? (
                      <div className="absolute left-3.5 top-3.5 z-[1]">
                        <ClinicBadge variant="ivory">{t.badge}</ClinicBadge>
                      </div>
                    ) : null}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-heading text-[20px] font-semibold tracking-[-0.02em] text-[#262724]">
                        {t.name}
                      </h3>
                      <p className="mt-2.5 font-body text-[14px] leading-[1.75] text-[#6B7069]">
                        {t.full_description}
                      </p>
                      {t.benefits?.length > 0 ? (
                        <ul className="mt-4 space-y-1.5 border-t border-[#DDDCD5] pt-3">
                          {t.benefits.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 font-body text-[13px] text-[#262724]/85"
                            >
                              <span className="gold-dot mt-1.5" aria-hidden />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                    <BookTreatmentButton
                      treatment={t.name}
                      whatsappUrl={settings.whatsapp_url}
                      clinicName={settings.clinic_name}
                      customMessage={t.whatsapp_message}
                      className="mt-5"
                    />
                  </div>
                </article>
              ))}
            </div>

            {/* Why Choose Paramedical PMU */}
            {paramedicalIntro && paramedicalIntro.items?.length > 0 ? (
              <div className="mt-10 rounded-2xl border border-[#DDDCD5] bg-white p-6 sm:p-8">
                <h3 className="font-heading text-[20px] font-semibold text-[#262724] sm:text-[22px]">
                  {paramedicalIntro.subtitle || "Why Choose Our Paramedical PMU Procedures"}
                </h3>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {paramedicalIntro.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-2.5 font-body text-[14px] text-[#262724]"
                    >
                      <AppIcon
                        name={item.icon_name || "CheckCircle2"}
                        className="h-4 w-4 shrink-0 text-[#234638]"
                      />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          {/* PMU Consultation CTA Banner */}
          {finalCta ? (
            <section className="relative overflow-hidden rounded-2xl bg-[#18382D] p-7 text-[#F8F5EF] sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(194,163,107,0.2),transparent_55%)]"
                aria-hidden
              />
              <div className="relative max-w-2xl">
                <p className="label-luxury text-[#C2A36B]">
                  {finalCta.eyebrow || "Ready to Begin?"}
                </p>
                <h2 className="mt-3 font-heading text-[26px] font-semibold leading-tight text-[#F8F5EF] sm:text-[32px]">
                  {finalCta.title}
                </h2>
                <p className="mt-3.5 font-body text-[14.5px] leading-[1.75] text-[#E1E8DF]/88">
                  {finalCta.description}
                </p>
                <a
                  href={finalCta.primary_cta_href || "#booking"}
                  className="btn-luxury btn-luxury-gold focus-luxury mt-6 px-7"
                >
                  <span>{finalCta.primary_cta_label || "Book Consultation"}</span>
                  <AppIcon name="ArrowRight" className="h-4 w-4" />
                </a>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </>
  );
}
