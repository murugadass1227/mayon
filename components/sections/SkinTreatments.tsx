"use client";

import { motion } from "framer-motion";
import TreatmentCard from "../ui/TreatmentCard";
import ServiceBlock from "@/components/ui/ServiceBlock";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { SKIN_MAIN, SKIN_BACK, SKIN_FOOT } from "@/lib/site-content";

export default function SkinTreatments() {
  return (
    <section id="skin" className="relative section-space">
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[radial-gradient(circle_at_15%_70%,rgba(201,168,76,0.10),transparent_55%),radial-gradient(circle_at_90%_20%,rgba(92,107,90,0.10),transparent_55%)]" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Skin Treatments</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[58px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Advanced Skin Rejuvenation & Correction
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[17px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
              Medical-grade facials, advanced protocols, and targeted correction — designed for clarity, hydration, and
              refined radiance.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKIN_MAIN.map((t) => (
              <TreatmentCard
                key={t.title}
                title={t.title}
                description={t.description}
                imageSrc="/images/skin-hydra.jpg"
                imageFolder={t.imageFolder}
                tag={t.tag}
              />
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-16">
            <p className="label-luxury text-[color:var(--color-sage)]">Back Skin</p>
            <h3 className="mt-2 font-heading text-[28px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[32px]">
              Back Skin Refinement & Correction
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {SKIN_BACK.map((item) => (
                <ServiceBlock key={item.title} title={item.title} description={item.description} />
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-16">
            <p className="label-luxury text-[color:var(--color-sage)]">Foot Therapies</p>
            <h3 className="mt-2 font-heading text-[28px] font-[600] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[32px]">
              Luxury Foot Restoration Treatments
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {SKIN_FOOT.map((item) => (
                <ServiceBlock key={item.title} title={item.title} description={item.description} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
