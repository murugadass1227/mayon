"use client";

import { motion } from "framer-motion";
import TreatmentCard from "../ui/TreatmentCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { LASER_TREATMENTS } from "@/lib/site-content";

export default function LaserTreatments() {
  return (
    <section id="laser" className="relative section-space">
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[radial-gradient(circle_at_20%_20%,rgba(201,168,76,0.10),transparent_55%),radial-gradient(circle_at_85%_70%,rgba(92,107,90,0.10),transparent_55%)]" />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <p className="label-luxury text-[color:var(--color-sage)]">Laser Treatments</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[58px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Advanced Laser Technologies
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[17px] leading-[1.9] text-[color:var(--color-charcoal)]/78">
              Q Switch, Pico, and laser hair removal — precision platforms for pigmentation, rejuvenation, and long-term
              smooth skin.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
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
