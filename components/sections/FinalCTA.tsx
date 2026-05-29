"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { FINAL_CTA } from "@/lib/site-content";
import { SectionEyebrow } from "./shared";

export default function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="final-cta"
      className="relative flex min-h-[88dvh] items-center overflow-hidden bg-[color:var(--color-forest)] text-[color:var(--color-cream)]"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/treatments/skin.png"
          alt=""
          fill
          className="object-cover opacity-[0.14] transition-transform duration-[1.4s] [transition-timing-function:var(--ease-luxury)]"
          sizes="100vw"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(201,168,76,0.22),transparent_58%),radial-gradient(circle_at_70%_60%,rgba(245,240,232,0.08),transparent_52%)]"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[color:var(--color-forest)]/88" />
      </div>

      {!reduceMotion ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.14),transparent_65%)] blur-2xl"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
        />
      ) : null}

      <div className="container-luxury relative py-20 lg:py-28">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl"
        >
          <motion.div variants={fadeInUp}>
            <SectionEyebrow tone="light">Begin Your Journey</SectionEyebrow>
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="mt-5 font-heading text-[40px] font-[600] leading-[1.06] tracking-[-0.025em] sm:text-[56px] lg:text-[64px]"
          >
            {FINAL_CTA.title}
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-2xl font-body text-[16px] leading-[1.88] text-[color:var(--color-cream)]/80 sm:text-[18px]"
          >
            {FINAL_CTA.description}
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#booking" className="btn-luxury btn-luxury-gold focus-luxury h-12 px-9">
              {FINAL_CTA.cta}
            </a>
            <a
              href="#all-treatments"
              className="btn-luxury focus-luxury h-12 border border-white/25 bg-white/10 px-9 text-[color:var(--color-cream)] hover:bg-white/16"
            >
              Explore All Treatments
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
