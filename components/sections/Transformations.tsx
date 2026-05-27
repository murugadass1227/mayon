"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";

const highlights = [
  "Customized facial mapping",
  "Premium pigment selection",
  "Healed-result driven approach",
];

export default function Transformations() {
  return (
    <section id="results" className="relative section-space">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5">
            <p className="label-luxury text-[color:var(--color-sage)]">Real Transformations</p>
            <h2 className="mt-4 font-heading text-[38px] font-[600] leading-[1.1] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[48px]">
              See the difference drawn by skilled hands.
            </h2>
            <p className="mt-5 font-body text-[16px] leading-[1.85] text-[color:var(--color-charcoal)]/78">
              Drag the slider to reveal the artistry behind our signature microblading treatment — natural strokes,
              balanced symmetry, lasting refinement.
            </p>
            <ul className="mt-8 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 font-body text-[15px] text-[color:var(--color-charcoal)]/82">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--color-gold)]/30 bg-[color:var(--color-gold)]/8 text-[color:var(--color-gold)]">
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
