"use client";

import { motion } from "framer-motion";
import { clipReveal, fadeInUp, staggerContainer } from "@/lib/animations";
import RotatingImage from "@/components/ui/RotatingImage";

const services = [
  "Microblading",
  "Ombre Brows",
  "Powder Brows",
  "Combination Brows",
  "Lip Blush",
  "Dark Lip Neutralisation",
  "Eyeliner PMU",
];

export default function PMU() {
  return (
    <section id="pmu" className="relative section-space">
      <div className="absolute inset-0 pointer-events-none opacity-60 bg-[radial-gradient(circle_at_18%_20%,rgba(201,168,76,0.10),transparent_55%),radial-gradient(circle_at_85%_70%,rgba(92,107,90,0.10),transparent_55%)]" />

      <div className="container-luxury relative">
        <motion.div
          variants={staggerContainer(0.06, 0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <p className="label-luxury text-[color:var(--color-sage)]">PMU</p>
            <h2 className="mt-4 font-heading text-[40px] sm:text-[52px] lg:text-[62px] font-[700] tracking-[-0.03em] text-[color:var(--color-charcoal)]">
              Permanent makeup, refined
            </h2>
            <p className="mt-6 font-body text-[16px] sm:text-[18px] text-[color:var(--color-charcoal)]/78">
              Shape. Softness. Symmetry. Our PMU is designed to enhance without looking “done” — a quiet correction that
              reads as effortless.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div variants={clipReveal} className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[28px]">
                <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[520px]">
                  <RotatingImage
                    folder="PMU — Permanent Makeup"
                    alt="Editorial PMU"
                    className="absolute inset-0"
                    sizes="(max-width: 1024px) 92vw, 860px"
                    priority
                  />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.22),transparent_65%)]" />
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="lg:col-span-5">
              <div className="glass-luxury rounded-[28px] p-6 sm:p-7">
                <p className="label-luxury text-[color:var(--color-sage)]">Services</p>
                <div className="mt-5 grid grid-cols-1 gap-3">
                  {services.map((s) => (
                    <div
                      key={s}
                      className="flex items-center justify-between rounded-2xl border border-white/30 bg-white/55 px-4 py-4"
                    >
                      <p className="font-heading text-[16px] font-[600] text-[color:var(--color-charcoal)]">
                        {s}
                      </p>
                      <span className="h-2 w-2 rounded-full bg-[color:var(--color-gold)]/85" aria-hidden />
                    </div>
                  ))}
                </div>
                <p className="mt-6 font-body text-[15px] leading-[1.9] text-[color:var(--color-charcoal)]/74">
                  Expect elegant mapping, calm technique, and aftercare designed to keep pigment tone subtle and
                  sophisticated.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

