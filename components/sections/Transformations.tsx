"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import { SectionHeader } from "./shared";

const highlights = [
  "Customized facial mapping",
  "Premium pigment selection",
  "Healed-result driven approach",
];

export default function Transformations() {
  return (
    <section id="results" className="relative section-space overflow-hidden">
      <div className="section-ambient-gold opacity-45" aria-hidden />
      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <SectionHeader
              label="Real Transformations"
              title="See the difference drawn by skilled hands."
              description="Drag the slider to reveal the artistry behind our signature microblading treatment — natural strokes, balanced symmetry, lasting refinement."
            />
            <ul className="mt-9 space-y-3.5">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3.5 font-body text-[15px] text-[color:var(--color-charcoal)]/82">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[color:var(--color-gold)]/30 bg-[color:var(--color-gold)]/10 text-[13px] text-[color:var(--color-gold)]">
                    ✦
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7">
            <BeforeAfterSlider
              beforeSrc="/images/treatments/pmu.png"
              afterSrc="/images/treatments/pmu.png"
              beforeClassName="grayscale-[0.35] contrast-[0.92] brightness-[0.96]"
              alt="Microblading before and after at Mayon Aesthetic Centre"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
