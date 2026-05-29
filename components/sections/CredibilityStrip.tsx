"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { CREDIBILITY_STATS } from "@/lib/site-content";

export default function CredibilityStrip() {
  return (
    <section aria-label="Clinic credibility" className="relative py-10 sm:py-14">
      <div className="section-flow-divider absolute inset-x-0 top-0 opacity-80" aria-hidden />
      <div className="container-luxury">
        <motion.div
          variants={staggerContainer(0.05, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5"
        >
          {CREDIBILITY_STATS.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeInUp}
              className="card-luxury glass-luxury-interactive relative overflow-hidden rounded-[1.5rem] px-6 py-7 text-center"
            >
              <div
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-[linear-gradient(to_right,transparent,rgba(201,168,76,0.45),transparent)]"
                aria-hidden
              />
              <p className="font-heading text-[28px] font-[700] tracking-[-0.02em] text-[color:var(--color-charcoal)] sm:text-[32px]">
                {s.value}
              </p>
              <p className="mt-2.5 font-body text-[11px] font-[600] uppercase tracking-[0.22em] text-[color:var(--color-sage)]">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
