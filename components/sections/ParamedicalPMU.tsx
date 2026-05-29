"use client";

import { motion, useReducedMotion } from "framer-motion";
import TreatmentCard from "../ui/TreatmentCard";
import { fadeInUp, inViewViewport, staggerContainer } from "@/lib/animations";
import { PARAMEDICAL_INTRO, PARAMEDICAL_TREATMENTS } from "@/lib/site-content";
import { usePreferNativeScroll } from "@/lib/use-prefer-native-scroll";

export default function ParamedicalPMU() {
  const reduceMotion = useReducedMotion();
  const preferNativeScroll = usePreferNativeScroll();
  const showImmediately = Boolean(reduceMotion || preferNativeScroll);

  return (
    <section id="paramedical-pmu" className="relative section-space bg-[color:var(--color-ivory)]/40">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial={showImmediately ? false : "hidden"}
          animate={showImmediately ? "show" : undefined}
          whileInView={showImmediately ? undefined : "show"}
          viewport={inViewViewport}
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Paramedical PMU</p>
            <h2 className="mt-4 font-heading text-[36px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)] sm:text-[48px] lg:text-[54px]">
              {PARAMEDICAL_INTRO.title}
            </h2>
            <p className="mt-3 font-heading text-[18px] italic text-[color:var(--color-charcoal)]/85 sm:text-[21px]">
              {PARAMEDICAL_INTRO.subtitle}
            </p>
            <p className="mt-5 font-body text-[15px] leading-[1.85] text-[color:var(--color-charcoal)]/78 sm:mt-6 sm:text-[16px] sm:leading-[1.9]">
              {PARAMEDICAL_INTRO.description}
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {PARAMEDICAL_TREATMENTS.map((t) => (
              <TreatmentCard
                key={t.title}
                title={t.title}
                description={t.description}
                descriptionFollowUp={t.descriptionFollowUp}
                imageSrc="/images/paramedical-vitiligo.jpg"
                imageFolder={t.imageFolder}
                tag={t.tag}
                benefits={t.benefits}
              />
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 sm:mt-14">
            <p className="label-luxury text-[color:var(--color-sage)]">Why Choose Our Paramedical PMU Procedures</p>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
              {PARAMEDICAL_INTRO.whyChoose.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[#E8E2D6]/90 bg-white/75 px-4 py-3.5 sm:rounded-2xl sm:px-5 sm:py-4"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-gold)] sm:mt-2" aria-hidden />
                  <span className="font-body text-[13px] leading-[1.65] text-[color:var(--color-charcoal)]/85 sm:text-[14px] sm:leading-[1.7]">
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
