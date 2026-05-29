"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CLINIC_TAGLINE, HERO, HERO_STATS } from "@/lib/site-content";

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
      className="relative min-h-[100dvh] overflow-hidden bg-[#F7F6F0] pt-[76px] sm:pt-[88px]"
      aria-label="Hero"
    >
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.35]"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(45,74,62,0.12) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 lg:left-[32%]">
          <Image
            src="/images/heropage.jpg"
            alt="Luxury aesthetic portrait at Mayon Aesthetic Centre"
            fill
            priority
            className="object-cover object-[center_20%] sm:object-[65%_center] lg:object-[right_center]"
            sizes="100vw"
          />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(105deg,#F7F6F0_0%,#F7F6F0_38%,rgba(247,246,240,0.92)_48%,rgba(247,246,240,0.55)_58%,rgba(247,246,240,0.15)_72%,transparent_88%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_40%,rgba(245,240,232,0.95),transparent_55%)] lg:hidden" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(247,246,240,0.4)_0%,transparent_35%,transparent_70%,rgba(247,246,240,0.85)_100%)] md:hidden" />
      </div>

      <div className="container-luxury relative z-[2] flex min-h-[calc(100dvh-76px)] flex-col justify-center py-10 sm:min-h-[calc(100dvh-88px)] sm:py-14 lg:py-16">
        <motion.div
          className="max-w-[680px]"
          variants={staggerContainer(0.08, 0.1)}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-4">
            <span className="h-px w-10 bg-[color:var(--color-charcoal)]/25 sm:w-14" aria-hidden />
            <p className="font-body text-[10px] font-[500] uppercase tracking-[0.22em] text-[#5C5C5C] sm:text-[11px]">
              {CLINIC_TAGLINE}
            </p>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="mt-6 font-heading text-[34px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[44px] md:text-[52px] lg:text-[58px]"
          >
            {HERO.title}
          </motion.h1>

          {HERO.paragraphs.map((p) => (
            <motion.p
              key={p.slice(0, 40)}
              variants={fadeInUp}
              className="mt-4 max-w-[600px] font-body text-[15px] font-[400] leading-[1.85] text-[#4A4A4A] sm:text-[16px]"
            >
              {p}
            </motion.p>
          ))}

          <motion.div variants={fadeInUp} className="mt-6 flex flex-wrap gap-2">
            {HERO.trustLines.map((line) => (
              <span
                key={line}
                className="rounded-full border border-[color:var(--color-charcoal)]/12 bg-white/60 px-4 py-2 font-body text-[10px] font-[500] uppercase tracking-[0.1em] text-[color:var(--color-charcoal)]/80 sm:text-[11px]"
              >
                {line}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <motion.a
              href="#booking"
              className="btn-luxury focus-luxury inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[color:var(--color-forest)] px-7 text-[color:var(--color-cream)] shadow-[0_16px_40px_rgba(45,74,62,0.22)] hover:bg-[#264033]"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">
                Book Consultation
              </span>
              <ArrowIcon />
            </motion.a>

            <motion.a
              href="#treatments"
              className="btn-luxury focus-luxury inline-flex h-12 items-center justify-center rounded-full border border-[color:var(--color-charcoal)]/25 bg-transparent px-7 text-[color:var(--color-charcoal)] hover:bg-white/50"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">
                Explore Treatments
              </span>
            </motion.a>

            <motion.a
              href="#booking"
              className="btn-luxury focus-luxury inline-flex h-12 items-center justify-center rounded-full border border-[color:var(--color-forest)]/30 bg-[color:var(--color-forest)]/8 px-7 text-[color:var(--color-forest)] hover:bg-[color:var(--color-forest)]/12"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className="font-body text-[12px] font-[500] uppercase tracking-[0.14em]">
                Schedule Appointment
              </span>
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-10 grid grid-cols-3 gap-3 border-t border-[color:var(--color-charcoal)]/10 pt-8 sm:mt-12 sm:max-w-[520px] sm:gap-6"
          >
            {HERO_STATS.map((s) => (
              <div key={s.label} className="text-left">
                <p className="font-heading text-[26px] font-[700] tracking-[-0.02em] text-[color:var(--color-forest)] sm:text-[30px]">
                  {s.value}
                </p>
                <p className="mt-1 font-body text-[10px] font-[500] uppercase tracking-[0.14em] text-[#6B6B6B] sm:text-[11px]">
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
