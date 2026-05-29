"use client";

import { motion, useReducedMotion } from "framer-motion";
import ParamedicalCard from "@/components/ui/ParamedicalCard";
import { fadeInUp, inViewViewport, staggerContainer } from "@/lib/animations";
import { PARAMEDICAL_INTRO, PARAMEDICAL_TREATMENTS } from "@/lib/site-content";
import { usePreferNativeScroll } from "@/lib/use-prefer-native-scroll";
import { GoldDot, SectionHeader } from "./shared";

const [FEATURED_TREATMENT, ...COMPACT_TREATMENTS] = PARAMEDICAL_TREATMENTS;

export default function ParamedicalPMU() {
  const reduceMotion = useReducedMotion();
  const preferNativeScroll = usePreferNativeScroll();
  const showImmediately = Boolean(reduceMotion || preferNativeScroll);

  return (
    <section id="paramedical-pmu" className="relative section-space overflow-hidden bg-[color:var(--color-ivory)]/40">
      <div className="section-ambient-gold opacity-40" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial={showImmediately ? false : "hidden"}
          animate={showImmediately ? "show" : undefined}
          whileInView={showImmediately ? undefined : "show"}
          viewport={inViewViewport}
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <SectionHeader label="Paramedical PMU" title={PARAMEDICAL_INTRO.title} />
            <p className="mt-3 font-heading text-[18px] italic leading-[1.45] text-[color:var(--color-charcoal)]/85 sm:text-[21px]">
              {PARAMEDICAL_INTRO.subtitle}
            </p>
            <p className="mt-5 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/76 sm:mt-6 sm:text-[16px]">
              {PARAMEDICAL_INTRO.description}
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10 space-y-5 sm:mt-12 sm:space-y-6">
            <ParamedicalCard variant="featured" {...FEATURED_TREATMENT} />

            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-6">
              {COMPACT_TREATMENTS.map((t) => (
                <ParamedicalCard key={t.title} variant="compact" {...t} />
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 sm:mt-16">
            <p className="label-luxury text-[color:var(--color-sage)]">Why Choose Our Paramedical PMU Procedures</p>
            <div className="divider-gold mt-4 max-w-[120px]" aria-hidden />
            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
              {PARAMEDICAL_INTRO.whyChoose.map((item) => (
                <li
                  key={item}
                  className="card-luxury glass-luxury-interactive flex items-start gap-3 rounded-2xl px-4 py-4 sm:px-5 sm:py-4"
                >
                  <GoldDot className="mt-1.5 sm:mt-2" />
                  <span className="font-body text-[13px] leading-[1.68] text-[color:var(--color-charcoal)]/85 sm:text-[14px] sm:leading-[1.72]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
