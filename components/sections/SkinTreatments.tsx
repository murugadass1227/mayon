"use client";

import { motion } from "framer-motion";
import ServiceBlock from "@/components/ui/ServiceBlock";
import SkinTreatmentCard from "@/components/ui/SkinTreatmentCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { SKIN_MAIN, SKIN_BACK, SKIN_FOOT } from "@/lib/site-content";
import { SectionAmbient, SectionHeader, SubsectionHeader } from "./shared";

const [FEATURED_TREATMENT, ...COMPACT_TREATMENTS] = SKIN_MAIN;

export default function SkinTreatments() {
  return (
    <section id="skin" className="relative section-space overflow-hidden">
      <SectionAmbient variant="mixed" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              label="Skin Treatments"
              title="Advanced Skin Rejuvenation & Correction"
              description="Medical-grade facials, advanced protocols, and targeted correction — designed for clarity, hydration, and refined radiance."
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-10 space-y-5 sm:mt-12 sm:space-y-6">
            <SkinTreatmentCard variant="featured" {...FEATURED_TREATMENT} />

            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-6">
              {COMPACT_TREATMENTS.map((t) => (
                <SkinTreatmentCard key={t.title} variant="compact" {...t} />
              ))}
            </div>
          </motion.div>

          {/* <motion.div variants={fadeInUp} className="mt-16 sm:mt-20">
            <div className="card-luxury rounded-[1.75rem] p-6 sm:p-8">
              <SubsectionHeader label="Back Skin" title="Back Skin Refinement & Correction" />
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                {SKIN_BACK.map((item) => (
                  <ServiceBlock key={item.title} title={item.title} description={item.description} />
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8 sm:mt-10">
            <div className="card-luxury rounded-[1.75rem] p-6 sm:p-8">
              <SubsectionHeader label="Foot Therapies" title="Luxury Foot Restoration Treatments" />
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                {SKIN_FOOT.map((item) => (
                  <ServiceBlock key={item.title} title={item.title} description={item.description} />
                ))}
              </div>
            </div>
          </motion.div> */}
        </motion.div>
      </div>
    </section>
  );
}
