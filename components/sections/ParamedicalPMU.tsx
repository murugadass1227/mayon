"use client";

import { motion } from "framer-motion";
import TreatmentCard from "../ui/TreatmentCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { PARAMEDICAL_INTRO, PARAMEDICAL_TREATMENTS } from "@/lib/site-content";

export default function ParamedicalPMU() {
  return (
    <section id="paramedical-pmu" className="relative section-space bg-[color:var(--color-ivory)]/40">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Paramedical PMU</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[58px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              {PARAMEDICAL_INTRO.title}
            </h2>
            <p className="mt-3 font-heading text-[20px] italic text-[color:var(--color-charcoal)]/85 sm:text-[22px]">
              {PARAMEDICAL_INTRO.subtitle}
            </p>
            <p className="mt-6 font-body text-[16px] sm:text-[17px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
              {PARAMEDICAL_INTRO.description}
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

          <motion.div variants={fadeInUp} className="mt-14">
            <p className="label-luxury text-[color:var(--color-sage)]">Why Choose Our Paramedical PMU Procedures</p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PARAMEDICAL_INTRO.whyChoose.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#E8E2D6] bg-white/70 px-5 py-4"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--color-gold)]" aria-hidden />
                  <span className="font-body text-[14px] leading-[1.7] text-[color:var(--color-charcoal)]/85">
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
