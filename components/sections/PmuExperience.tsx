"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { scrollToTarget } from "@/lib/lenis";
import {
  PARAMEDICAL_INTRO,
  PARAMEDICAL_TREATMENTS,
  PMU_MARKETING,
} from "@/lib/site-content";
import {
  PMU_AFTERCARE,
  PMU_COSMETIC_TREATMENTS,
  PMU_PAGE_HERO,
  PMU_PAGE_NAV,
  type PmuTreatment,
} from "@/lib/pmu-content";
import ParamedicalCard from "@/components/ui/ParamedicalCard";
import { LuxuryBadge, SectionDivider, SectionHeader } from "./shared";

const NAV_OFFSET = 76;
const STICKY_NAV_HEIGHT = 52;

const tabClass =
  "focus-luxury shrink-0 rounded-full border px-4 py-2 font-body text-[11px] font-[500] uppercase tracking-[0.12em] transition-colors duration-300 sm:px-5 sm:text-[12px]";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.requestAnimationFrame(() =>
    scrollToTarget(el, { offset: -(NAV_OFFSET + STICKY_NAV_HEIGHT + 12) })
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TreatmentImage({
  src,
  alt,
  className,
  sizes,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover:scale-[1.05]"
        sizes={sizes}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(45,74,62,0.2),transparent_55%)] sm:bg-[linear-gradient(to_right,rgba(45,74,62,0.14),transparent_55%)]" />
    </div>
  );
}

function FeaturedTreatment({ treatment }: { treatment: PmuTreatment }) {
  return (
    <motion.article
      variants={fadeInUp}
      className="group card-luxury overflow-hidden border border-[color:var(--color-gold)]/25 shadow-[0_24px_60px_rgba(45,74,62,0.1)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          {treatment.image ? (
            <TreatmentImage
              src={treatment.image}
              alt={treatment.imageAlt ?? treatment.title}
              className="relative min-h-[280px] lg:min-h-[440px]"
              sizes="(max-width: 1024px) 100vw, 520px"
              priority
            />
          ) : null}
          <div className="absolute left-4 top-4 z-[1] flex flex-wrap gap-2">
            <LuxuryBadge>{treatment.tag}</LuxuryBadge>
            <LuxuryBadge className="!border-[color:var(--color-gold)]/40 !bg-[color:var(--color-gold)]/12 !text-[color:var(--color-charcoal)]">
              Trademarked
            </LuxuryBadge>
          </div>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10 xl:p-12">
          <p className="label-luxury text-[color:var(--color-gold)]">Our Exclusive Technique</p>
          <h3 className="mt-3 font-heading text-[26px] font-[600] tracking-[-0.025em] text-[color:var(--color-charcoal)] sm:text-[32px]">
            {treatment.title}
          </h3>
          <div className="divider-gold mt-5 max-w-[80px]" aria-hidden />
          <p className="mt-6 font-body text-[15px] leading-[1.92] text-[color:var(--color-charcoal)]/78 sm:text-[16px]">
            {treatment.description}
          </p>
          <a
            href="#booking"
            className="btn-luxury btn-luxury-primary focus-luxury mt-8 inline-flex h-11 w-fit items-center gap-2 px-7"
          >
            <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Book Consultation</span>
            <ArrowIcon />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function TreatmentCard({ treatment }: { treatment: PmuTreatment }) {
  return (
    <motion.article
      variants={fadeInUp}
      className="card-luxury group flex h-full flex-col overflow-hidden sm:flex-row"
    >
      {treatment.image ? (
        <TreatmentImage
          src={treatment.image}
          alt={treatment.imageAlt ?? treatment.title}
          className="aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:h-auto sm:w-[40%] sm:min-h-[220px] md:min-h-[240px]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
        />
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col justify-center p-5 sm:p-6 lg:p-7">
        {treatment.tag ? (
          <LuxuryBadge className="!px-3 !py-1 !text-[9px]">{treatment.tag}</LuxuryBadge>
        ) : null}
        <h3 className="mt-4 font-heading text-[18px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:mt-3 sm:text-[20px]">
          {treatment.title}
        </h3>
        <div className="divider-gold mt-3 max-w-[40px]" aria-hidden />
        <p className="mt-4 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/76 sm:text-[15px] sm:leading-[1.9]">
          {treatment.description}
        </p>
      </div>
    </motion.article>
  );
}

function AftercareCard({ title, description, index }: { title: string; description: string; index: number }) {
  return (
    <motion.article
      variants={fadeInUp}
      className="card-luxury relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
    >
      <span className="font-heading text-[48px] font-[600] leading-none tracking-[-0.04em] text-[color:var(--color-forest)]/10">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-3 font-heading text-[18px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[20px]">
        {title}
      </h3>
      <div className="divider-gold mt-4 max-w-[48px]" aria-hidden />
      <p className="mt-5 font-body text-[14px] leading-[1.88] text-[color:var(--color-charcoal)]/76 sm:text-[15px]">
        {description}
      </p>
    </motion.article>
  );
}

export default function PmuExperience() {
  const [activeId, setActiveId] = useState<string>(PMU_PAGE_NAV[0].id);
  const featured = PMU_COSMETIC_TREATMENTS.find((t) => t.featured);
  const treatments = PMU_COSMETIC_TREATMENTS.filter((t) => !t.featured);

  const onTabClick = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveId(id);
    window.history.replaceState(null, "", `/pmu#${id}`);
    scrollToSection(id);
  };

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash || !PMU_PAGE_NAV.some((item) => item.id === hash)) return;
    window.setTimeout(() => scrollToSection(hash), 120);
    setActiveId(hash);
  }, []);

  useEffect(() => {
    const ids = PMU_PAGE_NAV.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];
        if (top?.target.id) setActiveId(top.target.id);
      },
      {
        rootMargin: `-${NAV_OFFSET + STICKY_NAV_HEIGHT + 24}px 0px -45% 0px`,
        threshold: [0, 0.15, 0.35, 0.55],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="relative overflow-hidden bg-[#F7F6F0] pb-10 pt-8 sm:pb-14 sm:pt-10">
        <div className="section-ambient-gold opacity-50" aria-hidden />

        <div className="container-luxury relative">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              className="lg:col-span-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap gap-2">
                <LuxuryBadge>{PMU_MARKETING.badge}</LuxuryBadge>
                <LuxuryBadge>{PMU_MARKETING.seoLine}</LuxuryBadge>
              </div>

              <h1 className="mt-6 font-heading text-[34px] font-[600] leading-[1.06] tracking-[-0.025em] text-[color:var(--color-charcoal)] sm:text-[42px] lg:text-[48px]">
                {PMU_PAGE_HERO.title}
              </h1>

              <p className="mt-5 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/78 sm:text-[16px]">
                {PMU_PAGE_HERO.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#booking"
                  className="btn-luxury btn-luxury-primary focus-luxury inline-flex h-12 items-center justify-center gap-2 px-8"
                >
                  <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Book Consultation</span>
                  <ArrowIcon />
                </a>
                <Link
                  href="/services"
                  className="btn-luxury btn-luxury-outline focus-luxury inline-flex h-12 items-center justify-center px-8"
                >
                  <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">All Services</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="relative lg:col-span-6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="image-frame-luxury group/frame overflow-hidden rounded-[1.25rem]">
                <div className="relative aspect-[4/3] min-h-[280px] sm:min-h-[340px]">
                  <Image
                    src="/images/pmu-editorial.jpg"
                    alt="Permanent makeup artistry at Mayon Aesthetic Centre"
                    fill
                    className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover/frame:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 560px"
                    priority
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(45,74,62,0.22),transparent_45%)]" />
                </div>
                <div className="image-frame-luxury-overlay" aria-hidden />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div
        className="sticky z-40 border-b border-[#E8E2D6] bg-[#F7F6F0]/95 backdrop-blur-md"
        style={{ top: NAV_OFFSET }}
      >
        <div className="container-luxury">
          <nav
            className="flex gap-2 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="PMU sections"
          >
            {PMU_PAGE_NAV.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={onTabClick(item.id)}
                  className={`${tabClass} ${
                    active
                      ? "border-[color:var(--color-forest)] bg-[color:var(--color-forest)] text-[color:var(--color-cream)]"
                      : "border-[#E8E2D6] bg-white/60 text-[#5C5C5C] hover:border-[color:var(--color-forest)]/35 hover:text-[color:var(--color-charcoal)]"
                  }`}
                  aria-current={active ? "true" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="relative section-space overflow-hidden bg-[#F7F6F0] pb-16 sm:pb-20">
        <div className="section-ambient-gold opacity-35" aria-hidden />

        <div className="container-luxury relative space-y-20 sm:space-y-24">
          <section id="pmu-treatments" className="scroll-mt-[calc(76px+52px+1rem)]">
            <motion.div
              variants={staggerContainer(0.05, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
            >
              <motion.div variants={fadeInUp}>
                <SectionHeader
                  label="Cosmetic PMU"
                  title="Precision artistry for brows, lips, eyes & scalp."
                  description="From our signature Mayon Feather Brows™ to lip blush, eyeliner and scalp micropigmentation — every treatment is tailored for natural, refined, long-lasting results."
                />
              </motion.div>

              {featured ? (
                <div className="mt-12 sm:mt-14">
                  <FeaturedTreatment treatment={featured} />
                </div>
              ) : null}

              <motion.div
                variants={staggerContainer(0.04, 0.08)}
                className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6"
              >
                {treatments.map((treatment) => (
                  <TreatmentCard key={treatment.title} treatment={treatment} />
                ))}
              </motion.div>
            </motion.div>
          </section>

          <SectionDivider />

          <section id="pmu-aftercare" className="scroll-mt-[calc(76px+52px+1rem)]">
            <motion.div
              variants={staggerContainer(0.05, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
            >
              <motion.div variants={fadeInUp}>
                <SectionHeader
                  label="Healing & Longevity"
                  title="Aftercare, healing & lasting results."
                  description="Beautiful PMU results depend on expert application and dedicated aftercare. Here is everything you need to know for a smooth healing journey and long-lasting colour."
                />
              </motion.div>

              <motion.div
                variants={staggerContainer(0.05, 0.08)}
                className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3"
              >
                {PMU_AFTERCARE.map((block, index) => (
                  <AftercareCard
                    key={block.title}
                    title={block.title}
                    description={block.description}
                    index={index}
                  />
                ))}
              </motion.div>
            </motion.div>
          </section>

          <SectionDivider />

          <section id="pmu-paramedical" className="scroll-mt-[calc(76px+52px+1rem)]">
            <motion.div
              variants={staggerContainer(0.05, 0.1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.12 }}
            >
              <motion.div variants={fadeInUp}>
                <SectionHeader
                  label={PARAMEDICAL_INTRO.title}
                  title={PARAMEDICAL_INTRO.subtitle}
                  description={PARAMEDICAL_INTRO.description}
                />
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-10">
                <ParamedicalCard variant="featured" {...PARAMEDICAL_TREATMENTS[0]} />
              </motion.div>

              <motion.div
                variants={staggerContainer(0.04, 0.08)}
                className="mt-8 space-y-5 sm:mt-10"
              >
                {PARAMEDICAL_TREATMENTS.slice(1).map((treatment) => (
                  <ParamedicalCard key={treatment.title} variant="compact" {...treatment} />
                ))}
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="mt-12 rounded-[1.25rem] border border-[#E8E2D6] bg-white/50 px-6 py-8 sm:px-8 sm:py-10"
              >
                <h3 className="font-heading text-[20px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[22px]">
                  Why Choose Our Paramedical PMU Procedures
                </h3>
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {PARAMEDICAL_INTRO.whyChoose.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-[14px] leading-[1.7] text-[color:var(--color-charcoal)]/78"
                    >
                      <span className="gold-dot mt-2 shrink-0" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </section>

          <motion.section
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="relative overflow-hidden rounded-[1.25rem] bg-[color:var(--color-forest)] px-6 py-10 text-[color:var(--color-cream)] sm:px-10 sm:py-12"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(201,168,76,0.18),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(245,240,232,0.06),transparent_50%)]"
              aria-hidden
            />
            <div className="relative max-w-2xl">
              <p className="label-luxury text-[color:var(--color-cream)]/70">Ready to Begin?</p>
              <h2 className="mt-3 font-heading text-[26px] font-[600] leading-[1.12] tracking-[-0.025em] sm:text-[32px]">
                Book your personalised PMU consultation today.
              </h2>
              <p className="mt-4 font-body text-[14px] leading-[1.75] text-[color:var(--color-cream)]/82 sm:text-[15px]">
                Discover hyper realistic PMU artistry with dermatologist-led care, premium pigments, and naturally refined healed results.
              </p>
              <a
                href="#booking"
                className="btn-luxury btn-luxury-gold focus-luxury mt-7 inline-flex h-11 items-center gap-2 px-8"
              >
                <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Book Consultation</span>
                <ArrowIcon />
              </a>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
}
