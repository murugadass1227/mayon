"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC_TAGLINE, HERO, HERO_STATS } from "@/lib/site-content";
import { LuxuryBadge, SectionEyebrow } from "./shared";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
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

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] overflow-hidden bg-[#F7F6F0] pt-[72px] sm:pt-[76px]"
      aria-label="Hero"
    >
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.28]"
        aria-hidden
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(45,74,62,0.14) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 lg:left-[30%]">
          <Image
            src="/images/heropage.jpg"
            alt="Luxury aesthetic portrait at Mayon Aesthetic Centre"
            fill
            priority
            className="object-cover object-[center_20%] transition-transform duration-[1.2s] [transition-timing-function:var(--ease-luxury)] sm:object-[65%_center] lg:object-[right_center] lg:scale-[1.02]"
            sizes="100vw"
          />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(108deg,#F7F6F0_0%,#F7F6F0_36%,rgba(247,246,240,0.94)_46%,rgba(247,246,240,0.58)_58%,rgba(247,246,240,0.12)_74%,transparent_88%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_38%,rgba(245,240,232,0.96),transparent_52%)] lg:hidden" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(247,246,240,0.5)_0%,transparent_32%,transparent_68%,rgba(247,246,240,0.9)_100%)] md:hidden" />
        <div
          className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_80%_30%,rgba(201,168,76,0.08),transparent_45%)]"
          aria-hidden
        />
      </div>

      <div className="container-luxury relative z-[2] flex min-h-[calc(100dvh-72px)] flex-col justify-center py-10 sm:min-h-[calc(100dvh-76px)] sm:py-14 lg:py-16">
        <motion.div
          className="max-w-[700px]"
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeInUp}>
            <SectionEyebrow tone="default">{CLINIC_TAGLINE}</SectionEyebrow>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="mt-6 font-heading text-[34px] font-[600] leading-[1.06] tracking-[-0.025em] text-[color:var(--color-charcoal)] sm:text-[44px] md:text-[52px] lg:text-[58px]"
          >
            {HERO.title}
          </motion.h1>

          {HERO.paragraphs.map((p) => (
            <motion.p
              key={p.slice(0, 40)}
              variants={fadeInUp}
              className="mt-4 max-w-[580px] font-body text-[15px] font-[400] leading-[1.88] text-[#4A4A4A] sm:text-[16px] sm:leading-[1.9]"
            >
              {p}
            </motion.p>
          ))}

          <motion.div variants={fadeInUp} className="mt-7 flex flex-wrap gap-2.5">
            {HERO.trustLines.map((line) => (
              <LuxuryBadge key={line} className="!tracking-[0.12em] !text-[10px] sm:!text-[11px]">
                {line}
              </LuxuryBadge>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <motion.a
              href="#booking"
              className="btn-luxury btn-luxury-primary focus-luxury inline-flex h-12 items-center justify-center gap-2 px-8"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Book Consultation</span>
              <ArrowIcon />
            </motion.a>

            <motion.a
              href="#treatments"
              className="btn-luxury btn-luxury-outline focus-luxury inline-flex h-12 items-center justify-center px-8"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Explore Treatments</span>
            </motion.a>

            <motion.a
              href="#booking"
              className="btn-luxury btn-luxury-ghost focus-luxury inline-flex h-12 items-center justify-center px-8"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">Schedule Appointment</span>
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-8 grid grid-cols-3 gap-3 border-t border-[color:var(--color-charcoal)]/10 pt-6 sm:mt-9 sm:gap-4"
          >
            {HERO_STATS.map((s) => (
              <div
                key={s.label}
                className="card-luxury glass-luxury flex min-h-[92px] flex-col items-center justify-center rounded-2xl px-3 py-4 text-center sm:min-h-[100px] sm:px-5 sm:py-5"
              >
                <p className="font-heading text-[20px] font-[700] leading-none tracking-[-0.02em] text-[color:var(--color-forest)] sm:text-[26px]">
                  {s.value}
                </p>
                <p className="mt-2 font-body text-[9px] font-[600] uppercase leading-snug tracking-[0.14em] text-[#6B6B6B] sm:text-[10px] sm:tracking-[0.16em]">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
