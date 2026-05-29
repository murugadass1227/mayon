"use client";

import { motion } from "framer-motion";
import TreatmentCard from "../ui/TreatmentCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { LASER_TREATMENTS } from "@/lib/site-content";
import { SectionAmbient, SectionHeader } from "./shared";

export default function LaserTreatments() {
  return (
    <section id="laser" className="relative section-space overflow-hidden">
      <SectionAmbient variant="gold" />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp}>
            <SectionHeader
              label="Laser Treatments"
              title="Advanced Laser Technologies"
              description="Q Switch, Pico, and laser hair removal — precision platforms for pigmentation, rejuvenation, and long-term smooth skin."
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {LASER_TREATMENTS.map((l) => (
              <TreatmentCard
                key={l.title}
                title={l.title}
                description={l.description}
                imageSrc="/images/laser-hair.jpg"
                imageFolder={l.imageFolder}
                tag={l.tag}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
