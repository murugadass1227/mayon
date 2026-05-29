"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";
import ServiceBlock from "@/components/ui/ServiceBlock";
import { SCALP_THERAPIES } from "@/lib/site-content";
import { ImageFrame, SectionHeader } from "./shared";

export default function ScalpTherapies() {
  return (
    <section id="scalp" className="relative section-space overflow-hidden">
      <div className="section-ambient-sage opacity-50" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <SectionHeader
              label="Scalp Therapies"
              title="Advanced Scalp Wellness & Hair Regrowth"
              description="Doctor-led scalp detox, infusion, and growth factor protocols — designed for active hair fall, early thinning, and healthier follicles."
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <ImageFrame className="mb-8" aspectClassName="relative h-[280px] w-full sm:h-[320px]">
              <RotatingImage
                folder="Scalp Therapies"
                alt="Scalp therapy at Mayon Aesthetic Centre"
                className="absolute inset-0 transition-transform duration-700 [transition-timing-function:var(--ease-luxury)] group-hover/frame:scale-[1.03]"
                sizes="(max-width: 1024px) 92vw, 860px"
              />
            </ImageFrame>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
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
