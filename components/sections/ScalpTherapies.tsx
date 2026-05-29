"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import ServiceBlock from "@/components/ui/ServiceBlock";
import { SCALP_THERAPIES } from "@/lib/site-content";

export default function ScalpTherapies() {
  return (
    <section id="scalp" className="relative section-space">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <p className="label-luxury text-[color:var(--color-sage)]">Scalp Therapies</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[58px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Advanced Scalp Wellness & Hair Regrowth
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[17px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
              Doctor-led scalp detox, infusion, and growth factor protocols — designed for active hair fall, early
              thinning, and healthier follicles.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <div className="relative mb-8 overflow-hidden rounded-[28px]">
              <div className="relative h-[280px] w-full sm:h-[320px]">
                <RotatingImage
                  folder="Scalp Therapies"
                  alt="Scalp therapy at Mayon Aesthetic Centre"
                  className="absolute inset-0"
                  sizes="(max-width: 1024px) 92vw, 860px"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.18),transparent_65%)]" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SCALP_THERAPIES.map((t) => (
                <ServiceBlock
                  key={t.title}
                  title={t.title}
                  description={t.description}
                  idealFor={"idealFor" in t ? t.idealFor : undefined}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
