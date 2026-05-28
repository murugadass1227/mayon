"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const stats = [
  { value: "25,000+", label: "Patients served" },
  { value: "Dermatologist-led", label: "Clinical oversight" },
  { value: "Doctor-led", label: "Aesthetic & PMU care" },
];

export default function CredibilityStrip() {
  return (
    <section aria-label="Clinic credibility" className="relative py-10 sm:py-12">
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.05, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {stats.map((s) => (
            <motion.div
              key={s.value}
              variants={fadeInUp}
              className="glass-luxury rounded-[24px] border border-white/55 bg-white/55 px-6 py-6 text-center shadow-[0_18px_55px_rgba(0,0,0,0.05)]"
            >
              <p className="font-heading text-[26px] font-[700] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[30px]">
                {s.value}
              </p>
              <p className="mt-2 font-body text-[11px] font-[600] uppercase tracking-[0.22em] text-[color:var(--color-sage)]">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

